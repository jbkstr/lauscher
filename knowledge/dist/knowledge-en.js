// Lauscher • Wissen (en) – erzeugt von scripts/build-knowledge.py
// Quelle: knowledge/ – nie von Hand bearbeiten!
"use strict";
function renderArrangingReferenceHTML_EN() {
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
}
function renderCircleOfFifthsTheoryHTML_EN() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. The Big Idea</span>
        <span class="k-ratio-chip">3:2 • 12 Keys</span>
      </div>
      <h4>What Is the Circle of Fifths — and Why a Circle?</h4>
      <p>
        Right after the octave (<code>2:1</code>), the <strong>perfect fifth (3:2)</strong> is the strongest acoustic bond in music. If you keep climbing up by fifths starting from <strong>C</strong> (<code>C → G → D → A → E → B → F♯…</code>), each step raises just one scale note to create the next key’s new leading tone — adding <strong>one sharp (♯)</strong> clockwise. Going counter-clockwise in fifths down (which is the same as up in <strong>fourths</strong>: <code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code>) softens tension step by step and adds <strong>one flat (♭)</strong> each move.
      </p>
      <p>
        After 6 steps in each direction, the sharp and flat sides meet at <strong>6 o’clock (F♯ / G♭)</strong>, where in equal temperament 6 sharps and 6 flats sound on the exact same piano keys. After 12 fifths you are back at C (<strong>enharmonic equivalence</strong>). Instead of memorizing 12 isolated scales, you get one single musical compass!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Clockwise (+1 ♯) • Fifths Up</h5>
          <p><code>C → G → D → A → E → B → F♯</code><br>Energy brightens step by step. Order of sharps: <code>F♯ – C♯ – G♯ – D♯ – A♯ – E♯</code> (mnemonic: <em>Father Charles Goes Down And Ends Battle</em>).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Counter-Clockwise (+1 ♭) • Fourths Up</h5>
          <p><code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code><br>Color warms and relaxes. Order of flats reverses it: <code>B♭ – E♭ – A♭ – D♭ – G♭ – C♭</code> (<em>Battle Ends And Down Goes Charles’ Father</em>).</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. How to Read It</span>
            <span class="k-ratio-chip">Clock Logic</span>
          </div>
          <h4>How to Read &amp; Use the Wheel in 20 Seconds</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Outer Ring = Major Keys, Inner Ring = Relative Minors:</strong> Every wedge pairs a major key with its <strong>relative minor</strong> directly underneath (<code>C / Am</code>, <code>G / Em</code>, <code>D / Bm</code>…). Both share the <em>exact same 7 notes and key signature</em> — minor simply centers 3 semitones lower (scale degree 6 / <em>La</em>).</li>
          <li><strong>The 1-Second Sharp Key Trick:</strong> Look at the <em>last sharp</em> in a key signature and move up <strong>one semitone</strong> — that’s your Major tonic! (e.g., 2 sharps <code>F♯, C♯</code> → one semitone above <code>C♯</code> = <strong>D Major</strong>).</li>
          <li><strong>The 1-Second Flat Key Trick:</strong> The <em>second-to-last flat</em> in a key signature names the Major key directly! (e.g., 3 flats <code>B♭, E♭, A♭</code> → second-to-last is <strong>E♭ Major</strong>; only <code>1♭ = F Major</code> is memorized solo).</li>
          <li><strong>Read Left, Center &amp; Right Like a Traffic Map:</strong> Any wedge you pick sits at <code>I</code> (Home). Its left neighbor is always the <strong>Subdominant (IV)</strong> and its right neighbor is always the <strong>Dominant (V)</strong>!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. Why It’s a Superpower</span>
            <span class="k-ratio-chip">Real Musical Payoff</span>
          </div>
          <h4>What Actually Improves Once You Understand the Circle?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. Instant Songwriting &amp; Jam Chord Map</strong>
            Look at the highlighted 3-wedge slice on the wheel above: your tonic plus its left and right neighbors give you <strong>all 6 main diatonic chords</strong> of the key (<code>IV – I – V</code> outside + <code>ii – vi – iii</code> inside)! Thousands of pop, rock, folk, and worship hits use nothing outside that compact pie slice.
          </div>
          <div class="physics-fact-item">
            <strong>2. Effortless Transposing &amp; Capo Math</strong>
            Too high to sing? Slide your 3-wedge chord block clockwise or counter-clockwise around the circle — relationships stay identical (<code>I–V–vi–IV</code> in C moves straight across as <code>G–D–Em–C</code>, or <code>F–C–Dm–B♭</code>).
          </div>
          <div class="physics-fact-item">
            <strong>3. Natural Key Changes (Modulations)</strong>
            Adjacent wedges differ by <strong>only one single note</strong> (6 shared notes out of 7!), making verse-to-bridge modulations feel seamless. Jumping straight across the circle (6 steps / tritone pole) changes almost every pitch for maximum cinematic shock.
          </div>
          <div class="physics-fact-item">
            <strong>4. Faster Ear Training &amp; Reading</strong>
            Notice how the roots of famous Jazz/Pop circle progressions (<code>iii – vi – ii – V – I</code>) walk <em>counter-clockwise</em> one wedge at a time (<code>E → A → D → G → C</code>)! Your ear starts anticipating chord roots geometrically instead of guessing blindly.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. Practice Moves</span>
            <span class="k-ratio-chip">Play &amp; Listen</span>
          </div>
          <h4>4 High-Impact Ways to Practice with the Circle</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Break the “Only C &amp; G” Habit:</strong> Take any new lick, scale, or chord turnaround and move clockwise one step per day (<code>C → G → D → A</code>) or counter-clockwise through the horn-friendly flat keys (<code>F → B♭ → E♭ → A♭</code>). Within 12 days you’ve touched the entire keyboard or fretboard.</li>
          <li><strong>Listen to Circle-of-Fifths Sequences (<code>vi–ii–V–I</code>):</strong> Count backward toward 12 o’clock: each chord acts like a miniature dominant pulling into the next wedge! Hit play below to hear this magnetic gravity in C Major.</li>
          <li><strong>Borrow One Neighbor Color (Secondary Dominants):</strong> Playing in C Major and want extra lift before <code>G (V)</code>? Step one notch clockwise to pick up <code>F♯</code>, turning minor <code>ii (Dm)</code> into a bright <strong>D7 (V/V)</strong> pointing straight at G!</li>
          <li><strong>Contrast Warm vs. Bright Pulls in Songs:</strong> Moving left around the wheel (<code>I → IV → ♭VII</code>) sounds grounded, soulful, and laid-back; climbing right (<code>I → V → V/V</code>) drives excitement and brightness forward.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ Hear Circle Gravity (Am–Dm–G7–C)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ Hear Clockwise Lift (C–D (V/V)–G–C)</button>
        </div>
      </div>
    </details>
  `;
}
function renderInstrumentModuleHTML_EN(refKey) {
  const mod = INSTRUMENT_MODULES_DATA_EN[refKey];
  if (!mod) return "";

  const introCard = mod.intro ? `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${mod.intro.tagClass}">${mod.intro.tag}</span>
        <span class="k-ratio-chip">${mod.intro.chip}</span>
      </div>
      <h4>${mod.intro.heading}</h4>
      <p>${mod.intro.body}</p>
    </article>
  ` : "";

  const itemCards = (mod.items || []).map(item => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${item.tagClass}">${item.tag}</span>
        <span class="k-ratio-chip">${item.role.split(" &")[0]}</span>
      </div>
      <h4>${item.name}</h4>
      <div class="inst-meta-row">
        <span class="inst-meta-pill">Range: ${item.range}</span>
        <span class="inst-meta-pill">${item.tuning}</span>
      </div>
      <p><strong>Role:</strong> ${item.role}</p>
      <p>${item.desc}</p>
      ${item.demos?.length ? `
        <div class="k-btn-row">
          ${item.demos.map(d => `
            <button class="btn-tool" data-play-inst="true" data-style="${d.style}" data-notes="${d.notes}" data-dur="${d.dur}" data-step="${d.step}">▶ ${d.label}</button>
          `).join("")}
        </div>
      ` : ""}
    </article>
  `).join("");

  const extraCard = mod.extraBox ? `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Technique &amp; Listening Tips</span>
        <span class="k-ratio-chip">Deep Dive</span>
      </div>
      <h4>${mod.extraBox.heading}</h4>
      <div class="physics-fact-grid">
        ${mod.extraBox.facts.map(f => `
          <div class="physics-fact-item">
            <strong>${f.title}</strong>
            ${f.text}
          </div>
        `).join("")}
      </div>
    </article>
  ` : "";

  return introCard + itemCards + extraCard;
}
function getIntervalNamingGuideHTML_EN() {
  const sym = k => (typeof formatIntervalSymbol === "function" ? formatIntervalSymbol(k) : k);
  const useGerman = typeof state !== "undefined" ? state?.profile?.intervalNotation !== "intl" : true;
  const activeSchemeLabel = useGerman ? "Active: P / G / k" : "Active: P / M / m";
  return `
    <details class="knowledge-card k-accordion" id="intervalNamingGuideAccordion" open>
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">Naming &amp; Symbols</span>
            <span class="k-ratio-chip">${activeSchemeLabel}</span>
          </div>
          <h4>How Interval Symbols Work (Letter + Number)</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <p>Every interval shorthand packs two facts into two characters: the <strong>number</strong> counts scale-letter steps, while the <strong>prefix letter</strong> defines its exact semitone size.</p>
        <ul class="k-physics-list">
          <li><strong>1. The Number (<code>1</code>–<code>9</code>) Counts Scale Steps:</strong> From <code>1</code> = Unison (same note), <code>2</code> = 2nd, <code>3</code> = 3rd, <code>4</code> = 4th, <code>5</code> = 5th, <code>6</code> = 6th, <code>7</code> = 7th, <code>8</code> = Octave up to <code>9</code> = 9th.</li>
          <li><strong>2. Perfect Intervals (<code>P</code>):</strong> <code>P1</code>, <code>P4</code>, <code>P5</code>, and <code>P8</code> occur in only one pure form — open, stable frequency ratios with no major/minor split.</li>
          <li><strong>3. Major &amp; Minor Pairs (<code>2</code>, <code>3</code>, <code>6</code>, <code>7</code>, <code>9</code>):</strong> These five sizes come in two shades separated by <strong>1 semitone</strong>:<br>
            – <strong>International (<code>P / M / m</code>):</strong> uppercase <strong><code>M</code></strong> (<em>Major</em>) marks the wider, brighter interval; lowercase <strong><code>m</code></strong> (<em>minor</em>) sits 1 semitone closer (e.g., <code>M3</code> vs. <code>m3</code>). Case matters completely here!<br>
            – <strong>German (<code>P / G / k</code>):</strong> uppercase <strong><code>G</code></strong> (<em>Groß</em> = major) vs. lowercase <strong><code>k</code></strong> (<em>klein</em> = minor, e.g., <code>G3</code> vs. <code>k3</code>).</li>
          <li><strong>4. Tritone (<code>TT</code>):</strong> Splits the octave cleanly in half at <strong>6 semitones</strong> right between <code>P4</code> and <code>P5</code> (augmented 4th / diminished 5th).</li>
        </ul>
        <div class="k-meta-box">
          <div><strong>Active Symbols:</strong> 2nds: <code>${sym("m2")}</code> (1 ST) vs. <code>${sym("M2")}</code> (2 ST) · 3rds: <code>${sym("m3")}</code> (3 ST) vs. <code>${sym("M3")}</code> (4 ST)</div>
          <div><strong>Customize:</strong> Switch anytime between <strong>International (P / M / m)</strong> and <strong>German (P / G / k)</strong> in <strong>App Settings → Musical Notation → Interval Naming</strong>.</div>
        </div>
      </div>
    </details>
  `;
}
function renderKeysReferenceHTML_EN(circleFilter = "all") {
  const keys = circleFilter === "all"
    ? KEYS_CIRCLE_DATA_EN
    : circleFilter === "sharps-flats"
      ? KEYS_CIRCLE_DATA_EN.filter(k => k.group === "sharp" || k.group === "flat")
      : KEYS_CIRCLE_DATA_EN.filter(k => k.group === circleFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Core Concept</span>
        <span class="k-ratio-chip">Tonality &amp; Key Signatures</span>
      </div>
      <h4>Scale vs. Key: What Actually Makes a Key?</h4>
      <p>
        A <strong>scale</strong> is just notes lined up in pitch order (e.g., C–D–E–F–G–A–B–C). A <strong>key</strong> describes the whole <em>magnetic gravity system</em> centered around a home note: it defines your resting point (<strong>Tonic / Root</strong>), your quality (bright <strong>Major</strong> vs. deep <strong>Minor</strong>), and which pitches stay raised (♯) or lowered (♭) via the <strong>key signature</strong>.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Why Do Key Signatures Exist?</strong>
          Every Major scale demands the exact same step formula: <code>W – W – H – W – W – W – H</code> (half steps between 3–4 and 7–8). Shift from C up to <code>G</code> and degree 7 (<code>F</code>) sits too low — raising it to <code>F#</code> restores the true leading tone.
        </div>
        <div class="physics-fact-item">
          <strong>Key Signatures vs. Accidentals</strong>
          <strong>Key signatures</strong> sit right next to the clef and apply throughout the entire piece. A local <strong>accidental</strong> inside a bar applies only until the barline for temporary harmonic color.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>Explore Visually &amp; By Ear:</strong> Open the interactive Circle of Fifths wheel with live chords &amp; modulations.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Open Circle of Fifths →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Logic of the Circle of Fifths</span>
        <span class="k-ratio-chip">3:2 → 12 Key Centers</span>
      </div>
      <h4>Why All 12 Keys Arrange Cleanly Into a Clock</h4>
      <p>
        Right after the octave (2:1), the <strong>Perfect 5th (3:2)</strong> is the tightest harmonic bond in music. Step clockwise up by fifths (<code>C → G → D → A → E → B → F#</code>) and each key adds one new <strong>sharp (♯)</strong>. Step counter-clockwise by fourths (<code>C → F → Bb → Eb → Ab → Db → Gb</code>) and each step adds one new <strong>flat (♭)</strong>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Clockwise: Sharp Keys (♯)</h5>
          <p><strong>Sharp Key Order:</strong> <em>G, D, A, E, B, F#</em>.<br><strong>Sharp Order:</strong> <code>F# – C# – G# – D# – A# – E#</code> (“<em>Father Charles Goes Down And Ends Battle</em>” — the newest sharp is always the 7th degree / leading tone!).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Counter-Clockwise: Flat Keys (♭)</h5>
          <p><strong>Flat Key Order:</strong> <em>F, Bb, Eb, Ab, Db, Gb</em>.<br><strong>Flat Order:</strong> <code>Bb – Eb – Ab – Db – Gb – Cb</code> (“<em>Battle Ends And Down Goes Charles’s Father</em>”). Shortcut: the <strong>second-to-last flat</strong> names the Major tonic!</p>
        </div>
      </div>
      <p class="k-tip"><strong>Pythagorean Comma &amp; Enharmonics:</strong> Stacking 12 pure 3:2 fifths overshoots 7 octaves by ~23.5 cents (the <em>Pythagorean Comma</em>). Modern <strong>12-tone equal temperament</strong> distributes that sliver evenly across all 12 fifths so <code>F# Major</code> (6♯) and <code>Gb Major</code> (6♭) meet seamlessly on the exact same piano keys.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. Complete 12-Key Atlas</h2>
    </div>

    <div class="k-filter-row" aria-label="Filter keys by signature">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">All 12 Keys</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">C / Am (0 Sig.)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">Sharps (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">Flats (♭)</button>
    </div>

    <div class="knowledge-list">
      ${keys.map(k => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${k.group === "sharp" ? "tag-peach" : k.group === "flat" ? "tag-lilac" : "tag-sage"}">${k.sigBadge}</span>
            <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
          </div>
          <h4>${k.majorName} &amp; Relative ${k.minorName}</h4>
          <p><strong>Key Signature:</strong> ${k.accidentalList}</p>
          <p><strong>Diatonic Triads:</strong> <code>${k.chords}</code></p>
          <p class="k-tip">${k.instrumentTip}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ ${k.majorName} Cadence</button>
            <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. The 3 Flavors of Minor</span>
        <span class="k-ratio-chip">Why Minor Has 3 Scales</span>
      </div>
      <h4>Natural, Harmonic &amp; Melodic Minor (Shown in A Minor)</h4>
      <p>
        While Major keeps one crisp shape, minor music taps into three complementary forms because natural minor lacks a tight half-step leading tone up to tonic (<code>G → A</code> is a whole step, pulling gently rather than snapping like <code>G# → A</code>):
      </p>
      <ul class="k-physics-list">
        <li><strong>Natural Minor (Aeolian):</strong> Uses the exact key signature of its relative major (<code>A–B–C–D–E–F–G–A</code>). Folky, natural, earthy.</li>
        <li><strong>Harmonic Minor:</strong> Raises the 7th degree (<code>G → G#</code>) so the V chord turns into a driving <strong>Major Dominant (E7)</strong>. Leaves an exotic 3-semitone jump between <code>F</code> and <code>G#</code>.</li>
        <li><strong>Melodic Minor:</strong> Smooths out that leap for fluid vocals and bass lines by raising the 6th too while ascending (<code>F → F#, G → G#</code>); classical lines often revert to natural minor coming back down, whereas jazz plays the raised scale both ways.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ Natural A Minor</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ Harmonic A Minor</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ Melodic A Minor</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Key Relationships &amp; Modulation</span>
        <span class="k-ratio-chip">Changing Keys</span>
      </div>
      <h4>How Keys Relate &amp; Pivot Smoothly Together</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Relative Minor / Major (3 Semitones Apart)</strong>
          Share the exact same notes and key signature: <code>C Major ↔ A Minor</code>, <code>G Major ↔ E Minor</code>. Shifting emphasis feels effortless and natural.
        </div>
        <div class="physics-fact-item">
          <strong>Parallel Major / Minor (Same Root)</strong>
          Keep the identical root note while flipping Major and Minor color: <code>C Major ↔ C Minor</code> (3 flats apart!). Delivers dramatic mood shifts like the bright “Picardy Third.”
        </div>
        <div class="physics-fact-item">
          <strong>Closely Related (Circle Neighbors)</strong>
          Neighbors one step clockwise or counter-clockwise (<code>C Major ↔ G</code> or <code>F</code>) differ by just one pitch. Pivot chords (like <code>Am</code>) bridge them invisibly.
        </div>
        <div class="physics-fact-item">
          <strong>Chromatic Mediants &amp; Truck-Driver Shift</strong>
          Moving a 3rd apart (<code>C → Ab</code> or <code>E</code>) swaps many accidentals at once for instant movie magic — while a direct half- or whole-step key lift late in a chorus surges energy.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ Parallel C ↔ Cm</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ Mediant Shift C → Ab → C</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. Transposing Instruments &amp; Key Color</span>
        <span class="k-ratio-chip">Ensemble Practice</span>
      </div>
      <h4>Why Horns Read Different Key Signatures Than Piano</h4>
      <p>
        While piano, strings, and flute read <strong>concert pitch (in C)</strong>, many winds transpose so identical written fingerings stay consistent across big and small horn sizes:
      </p>
      <ul class="k-physics-list">
        <li><strong>Bb Instruments (Trumpet, Clarinet, Tenor Sax):</strong> A written <code>C</code> sounds as concert <code>Bb</code> (a Major 2nd lower on trumpet and clarinet; tenor sax sounds an extra octave lower, a Major 9th). When the band plays in <code>Bb Major (2♭)</code>, trumpet reads clean <code>C Major (0 sig.)</code>!</li>
        <li><strong>Eb Instruments (Alto Sax, Bari Sax):</strong> A written <code>C</code> sounds as concert <code>Eb</code> (a Major 6th below on alto sax; bari sax sounds an extra octave lower). When the ensemble grooves in <code>Eb Major (3♭)</code>, alto sax breezes along in <code>C Major</code>.</li>
        <li><strong>F Instruments (French Horn, English Horn):</strong> A written <code>C</code> sounds a Perfect 5th lower on concert <code>F</code>.</li>
      </ul>
      <p class="k-tip"><strong>Key “Personality”:</strong> Before modern equal temperament, unequal interval tuning gave every key its own distinct flavor (warm <em>Db</em>, dazzling <em>D</em>). Today all 12 keys share exact math — yet real instruments still color each key uniquely through open strings, horn acoustics, and comfortable vocal ranges.</p>
    </article>
  `;
}
function renderModesReferenceHTML_EN(familyFilter = "all") {
  const list = familyFilter === "all"
    ? MODES_ENCYCLOPEDIA_EN
    : MODES_ENCYCLOPEDIA_EN.filter(m => m.family === familyFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Core Principle</span>
        <span class="k-ratio-chip">Relative vs. Parallel</span>
      </div>
      <h4>What Exactly Are Modes?</h4>
      <p>
        A <strong>mode</strong> happens when you use the exact same collection of pitches, yet elevate a different note as your resting <strong>home center (tonic)</strong>. Stick strictly to the white piano keys (C Major notes) and each starting note creates a distinct pattern of whole and half steps: start on <code>D</code> for <em>Dorian</em>, <code>E</code> for <em>Phrygian</em>, <code>F</code> for <em>Lydian</em>, <code>G</code> for <em>Mixolydian</em>, <code>A</code> for <em>Aeolian</em>, or <code>B</code> for <em>Locrian</em>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Relative (Same Keys)</h5>
          <p>Handy for keyboard geography: “D Dorian uses the exact same keys as C Major.” Tricky for your ear at first, though, because C still tries to sound like home.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Parallel (Same Root!)</h5>
          <p><strong>The Ear-Training Key:</strong> Play all 7 modes starting on <code>C</code>! Now one signature note reveals the mood immediately (e.g., <code>C → F#</code> = Lydian, <code>C → Bb</code> = Mixolydian).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">The Modal Brightness Spectrum</span>
        <span class="k-ratio-chip">Bright → Dark</span>
      </div>
      <h4>Sorted by Brightness (Along the Circle of Fifths)</h4>
      <p>
        Arrange the 7 church modes from brightest to darkest rather than steps 1–7, and each step swaps literally <strong>one single pitch down a semitone</strong> — matching the Circle of Fifths:
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. Lydian (♯4)</span>
        <span class="mode-spec-chip">2. Ionian</span>
        <span class="mode-spec-chip">3. Mixolydian (♭7)</span>
        <span class="mode-spec-chip">4. Dorian (♭3, ♭7)</span>
        <span class="mode-spec-chip">5. Aeolian (+♭6)</span>
        <span class="mode-spec-chip">6. Phrygian (+♭2)</span>
        <span class="mode-spec-chip is-dark">7. Locrian (+♭5)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Filter modes">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">All (${MODES_ENCYCLOPEDIA_EN.length})</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">Major Family (3)</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">Minor Family (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">Minor Variants (2)</button>
    </div>

    <div class="knowledge-list">
      ${list.map(m => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "minor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
            <span class="k-ratio-chip">${m.formula}</span>
          </div>
          <h4>${m.name} (Example on ${m.rootLabel})</h4>
          <p class="k-char">${m.stammton}</p>
          <p><strong>Color Note:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>Step Formula:</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
          <p>${m.desc}</p>
          <p>${m.usage}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-mode-scale="${m.id}">▶ Scale (${m.rootLabel})</button>
            <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ Chord loop: ${m.vamp}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Songwriting &amp; Modal Harmony</span>
        <span class="k-ratio-chip">Holding the Modal Center</span>
      </div>
      <h4>How to Write Modally Without Slipping Back Into Major</h4>
      <ul class="k-physics-list">
        <li><strong>Dodge the Parent-Key Tritone:</strong> Inside C Major’s notes, <code>F</code> and <code>B</code> form G7’s tritone that yanks ears straight back to C. Writing in D Dorian or G Mixolydian? Avoid dwelling on G7 → C so your chosen mode keeps center stage.</li>
        <li><strong>Lean on Two-Chord Modal Loops:</strong> Rather than long four-chord chains, modal grooves shuttle gently between the tonic chord and whichever neighbor showcases the <strong>color note</strong> (e.g., <code>Cm – F</code> in C Dorian spotlights bright <code>A</code>).</li>
        <li><strong>Anchor With a Pedal Drone:</strong> Holding an open root + 5th drone in the bass pins your modal home down immediately — making every melodic color pop cleanly above it.</li>
      </ul>
    </article>
  `;
}
function renderNotationReferenceHTML_EN() {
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
        <li><strong>Always Count Bottom-to-Top:</strong> Every staff uses <strong>5 lines</strong> (Line 1 at the bottom up to Line 5 at the top) framing <strong>4 spaces</strong> between them.</li>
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
        Instead of printing a <code>♯</code> or <code>♭</code> in front of every note, key signatures sit right <strong>next to the clef</strong> and automatically reshape those note letters across <strong>every octave</strong> unless canceled by a natural sign (<code>♮</code>).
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
}
function renderPhysicsReferenceHTML_EN() {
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
}
function renderRhythmInstrumentsHTML_EN(filterCat = "all") {
  const list = filterCat === "all"
    ? RHYTHM_INSTRUMENTS_DATA_EN
    : RHYTHM_INSTRUMENTS_DATA_EN.filter(i => i.category === filterCat);

  const ensembleCard = filterCat === "all" ? `
    <div class="article-highlight-box" style="margin-bottom:0.2rem;">
      <h4>How Percussion Shares One Groove (Frequency Division):</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-dark); line-height:1.4;">
        Every instrument claims its own sonic lane so the groove stays crisp: <strong>Kick</strong> at the bottom, <strong>Snare</strong> punching the midrange, <strong>Hi-Hat &amp; Shaker</strong> sparkling at the top.
      </p>
      <div class="k-btn-row" style="margin-top:0.35rem;">
        <button class="btn-tool" data-play-rhythm="band-groove">▶ Band Groove (Kick + Snare + Hat + Shaker)</button>
      </div>
    </div>
  ` : "";

  return ensembleCard + list.map(item => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${item.tagClass}">${item.tag}</span>
        <span class="k-ratio-chip">${item.role.split(" (")[0]}</span>
      </div>
      <h4>${item.name}</h4>
      <p><strong>Role:</strong> ${item.role}</p>
      <p>${item.desc}</p>
      ${item.rhythmKey ? `
        <div class="k-btn-row">
          <button class="btn-tool" data-play-rhythm="${item.rhythmKey}">▶ ${item.btnLabel}</button>
        </div>
      ` : ""}
    </article>
  `).join("");
}
function renderRhythmReferenceHTML_EN() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Beat &amp; Time Signatures</span>
        <span class="k-ratio-chip">Meter</span>
      </div>
      <h4>What Holds Every Piece Together in Time</h4>
      <p>
        Almost all music breathes with a steady heartbeat called the <strong>pulse (or beat)</strong>. How fast that pulse moves is measured in <strong>BPM</strong> (<em>Beats per Minute</em>). A <strong>time signature</strong> groups those beats into repeating bars — most clearly felt on the accented <strong>downbeat (Beat 1)</strong>.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>4/4 Time (Common Time)</strong>
          <span>Four quarter-note beats per bar (<strong>1</strong>–2–3–4). The backbone of almost all pop, rock, hip-hop, and funk.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>3/4 Time (Waltz Meter)</strong>
          <span>Three quarter-note beats per bar (<strong>1</strong>–2–3). Swirling and circular (<em>Blue Danube</em>, <em>Piano Man</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>6/8 Time (Compound Duple)</strong>
          <span>Six eighth notes grouped in two rolling triplets (<strong>1</strong>-2-3-<strong>4</strong>-5-6): signature feel for sweeping ballads (<em>Nothing Else Matters</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>5/4 Time (Odd Meter)</strong>
          <span>Unsymmetrical 3 + 2 (or 2 + 3) grouping, famous from Dave Brubeck’s jazz classic <em>Take Five</em> and the <em>Mission: Impossible</em> theme.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4 Common</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 Waltz</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 Rolling</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 Odd (3+2)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Note Values &amp; Subdivisions</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>How a Single Heartbeat Gets Divided</h4>
      <p>
        While the kick drum anchors the steady main pulse, players slice each beat into smaller ripples (<strong>subdivision</strong>). Adding a <strong>dot</strong> right after a note extends its length by half again — creating signature “long-short” skips.
      </p>
      <ul class="k-physics-list">
        <li><strong>Whole &amp; Half Notes:</strong> Broad sustains spanning 4 beats or 2 beats respectively.</li>
        <li><strong>Quarter Notes:</strong> Right on every main pulse (<em>1 – 2 – 3 – 4</em>).</li>
        <li><strong>Eighth Notes:</strong> Two equal hits per beat (<em>1-and – 2-and</em>).</li>
        <li><strong>Triplets:</strong> Three equal notes squeezed evenly into one beat (<em>1-trip-let – 2-trip-let</em>).</li>
        <li><strong>Sixteenth Notes:</strong> Four crisp hits per beat (<em>1-e-and-a</em>) — the engine behind funk grooves and trap hi-hats.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ Quarters (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ Eighths (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ Triplets (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Sixteenths (4×)</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. The Rhythm Wheel</span>
        <span class="k-ratio-chip">9 Patterns · 1 Beat</span>
      </div>
      <h4>Hear Every Subdivision Over the Same Steady Pulse</h4>
      <p>
        The steady quarter-note pulse sits in the center. Tap any outer pattern to switch seamlessly on the next beat – or turn on <strong>Auto-Tour</strong> clockwise.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Groove, Backbeat &amp; Swing</span>
        <span class="k-ratio-chip">Onbeat vs. Offbeat</span>
      </div>
      <h4>Why the Same 4/4 Bar Can Groove Night and Day</h4>
      <p>
        Whether a rhythm marches stiffly or makes your head nod immediately comes down to where the accents fall:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>March vs. Backbeat (2 &amp; 4)</h5>
          <p>Accenting beats <strong>1 &amp; 3</strong> sounds like a brass march. Flip that snare snap onto <strong>2 &amp; 4</strong> (the <em>backbeat</em>) and modern pop, rock, and soul are born!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ March (1 &amp; 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ Backbeat (2 &amp; 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Syncopation &amp; Swing / Shuffle</h5>
          <p><strong>Syncopation</strong> shifts emphasis onto weak upbeats (“and”). In <strong>swing</strong>, eighth notes roll unevenly (roughly 2:1 triplet bounce instead of straight 1:1).</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ Syncopated Groove</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ Swing Feel</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Polyrhythm &amp; Song Anchors</span>
        <span class="k-ratio-chip">3 against 2</span>
      </div>
      <h4>Two Clocks at Once + Iconic Song Cues</h4>
      <p>
        <strong>Polyrhythm</strong> layers two contrasting pulse grids simultaneously — most famously <strong>3 against 2</strong> (the woodblock divides the bar into 3 while the bass drum hits 2 even strokes across the very same span). Remember Physics &amp; Sound? That exact <code>3:2</code> ratio in pitch is a Perfect 5th!
      </p>
      <div class="k-meta-box">
        <strong>Lock Meters to Unforgettable Songs:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>4/4 Time:</strong> “We Will Rock You” (Queen) • “Billie Jean” (Michael Jackson)</li>
          <li><strong>3/4 Time:</strong> “Piano Man” (Billy Joel) • Classic Viennese Waltz</li>
          <li><strong>6/8 Time:</strong> “Nothing Else Matters” (Metallica) • “We Are the Champions” (Queen)</li>
          <li><strong>5/4 Time:</strong> “Take Five” (Dave Brubeck) • “Mission: Impossible”</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ Hear “3 Against 2” Polyrhythm</button>
      </div>
    </article>
  `;
}
function renderSingAndPlayReferenceHTML_EN() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. Why Coordination Trips Us Up</span>
        <span class="k-ratio-chip">Autopilot &amp; Focus</span>
      </div>
      <h4>Why Singing While Playing Feels So Hard at First</h4>
      <p>
        The second you play and sing simultaneously, two completely separate systems share the exact same beat: your <strong>hands</strong> (motor memory, chord shapes, strumming) and your <strong>voice</strong> (breath, pitch, lyrics). Working memory simply cannot micromanage two <em>brand-new</em> patterns at once.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Put At Least One Hand on Autopilot</strong>
          Whenever voice and hands collide, your brain is still actively steering both. Solution: drill the accompaniment (or vocal line) until it runs automatically like climbing stairs.
        </div>
        <div class="physics-fact-item">
          <strong>Lock Rhythm Before Pitch</strong>
          Most freeze-ups are rhythmic, not wrong notes! When a syllable lands between strums or keystrokes, hands stall — unless both rhythms were mapped out cleanly first.
        </div>
        <div class="physics-fact-item">
          <strong>Hum on “La” or “Doo” First</strong>
          Memorizing lyrics burns enormous brain bandwidth. Humming the tune on one neutral syllable first frees focus for true pitch and groove.
        </div>
        <div class="physics-fact-item">
          <strong>One Shared Internal Pulse</strong>
          Let a gentle foot tap or metronome be the boss — your voice doesn’t chase your hand and your hand doesn’t wait on your voice; <em>both</em> lock to the beat.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Practice Effectively in 5 Steps</span>
        <span class="k-ratio-chip">Step-by-Step Method</span>
      </div>
      <h4>The Proven 5-Step Routine for Any Song</h4>
      <p>
        Instead of restarting from bar 1 and stumbling at the same bridge every run, split coordination briefly into five focused steps:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. The Conversation Test (Automate Hands):</strong> Loop just your groove or chord pattern for 1–2 minutes until you can count out loud to 20 or hold small talk smoothly over it. If your hands falter while talking, give the instrument 5 more solo minutes first.
        </li>
        <li>
          <strong>2. Speak the Lyrics in Rhythm:</strong> Strum or comp your chords while <strong>speaking the lyrics strictly in time</strong> on one comfortable pitch. Removing vocal melody lets you feel immediately which syllables hit on beats vs. between strokes.
        </li>
        <li>
          <strong>3. Map Physical Anchor Points:</strong> Mark exact meeting spots: <em>“Bass thumb hits on the word ‘night’”</em> or <em>“‘free’ lands on the upstroke right between 2 and 3.”</em> Brains coordinate seamlessly around concrete anchors!
        </li>
        <li>
          <strong>4. Strip Chords Down &amp; Loop 1–2 Bars:</strong> Start with literally <strong>one chord strum on Beat 1</strong> and sing freely on top. Once solid, add Beat 3, then bring back the full strum or arpeggio — always in tight 1–2 bar loops!
        </li>
        <li>
          <strong>5. Slow Motion (60%) &amp; “Ghost Singing”:</strong> Cut tempo nearly in half. On tricky pickups, mouth or think the melody silently across one pass while playing, hum softly next pass, then sing full voice.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. Daily Independence Drills</span>
        <span class="k-ratio-chip">Try Right Now</span>
      </div>
      <h4>6 Targeted Coordination &amp; Independence Exercises</h4>
      <p>
        Just 5–8 minutes with one or two of these drills before diving into your repertoire unlocks independence dramatically faster than brute-force repetition:
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>Drill 1 – Talk &amp; Count Check:</strong> Play a smooth four-chord progression (<code>I – V – vi – IV</code>) with a steady strum or piano groove while reading a paragraph aloud or counting backward from 20 to 1. Rule: your groove cannot wobble a millimeter.
        </li>
        <li>
          <strong>Drill 2 – Beat-1 Diamond Anchor:</strong> Play each chord once on Beat 1 (held whole note) and sing the entire verse across the open ring. Builds phrasing, vocal breath control, and smooth chord shifts free of rush.
        </li>
        <li>
          <strong>Drill 3 – Pedal Drone Tuning:</strong> Sustain an open root + 5th drone (<code>C3 + G3</code>) on your instrument while singing melodies or intervals above it. Trains pitch independence with zero left-hand distraction.
        </li>
        <li>
          <strong>Drill 4 – Anticipations &amp; the “4-and” Trap:</strong> Pop and soul vocals frequently enter a half beat <em>early</em> (on <code>4-and</code>) while guitar or piano changes cleanly on Beat 1. Tap steady quarter beats while singing phrases starting squarely on “and.”
        </li>
        <li>
          <strong>Drill 5 – Moving Bass vs. Held Vocal Note:</strong> Walk a simple bass progression (e.g., <code>C – F – G – C</code>) while your voice holds one steady tone (<code>G</code>, briefly a 9th over F) — or flip it: hold one static chord while singing scales smoothly up and down.
        </li>
        <li>
          <strong>Drill 6 – The 20-Second Phone Check:</strong> Record one short loop on your phone and play it straight back. Listening outside the hot seat reveals hidden dropped beats or rushing immediately.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Drill 1: Groove to Speak Over</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ Drill 3: Drone + Melody</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ Drill 4: Pulse vs. Anticipation</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ Drill 5: Moving Bass, Held Note</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Instrument Tips &amp; Common Traps</span>
        <span class="k-ratio-chip">Guitar, Piano &amp; Voice</span>
      </div>
      <h4>Instrument-Specific Advice to Save Weeks of Frustration</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Guitar: Keep the Pendulum Swinging</strong>
          Your strumming forearm is an unbroken metronome pendulum (<em>Down – Up – Down – Up</em>). Even across rests or syncopated vocal pickups, never stop the arm — simply float past the strings on air strums.
        </div>
        <div class="physics-fact-item">
          <strong>Piano: Layer One Rhythm at a Time</strong>
          Start purely with <em>left-hand roots on Beat 1 + singing</em>. Add calm right-hand triads on 1 and 3 next. Busy eighth-note comping or counterlines join only at the very end.
        </div>
        <div class="physics-fact-item">
          <strong>Transpose for Effortless Range</strong>
          Straining on awkward high vocal notes wrecks hand coordination instantly. Never hesitate to slap on a <strong>capo</strong> or transpose ±2 semitones so your voice carries effortlessly.
        </div>
        <div class="physics-fact-item">
          <strong>Schedule Your Breaths Like Notes</strong>
          Stumbles often strike right between lines rather than mid-bar! Reserve one intentional quarter-beat inhale before launching the chorus while your instrument coasts steadily underneath.
        </div>
      </div>
      <p class="k-tip"><strong>Lauscher Bonus Tip:</strong> Inside Lauscher’s <strong>Solfège</strong> and <strong>Melodies</strong> drills, try singing the target note out loud <em>before</em> tapping the key — wiring your ear, voice, and hands into one connected reflex.</p>
    </article>
  `;
}
function renderVocalsReferenceHTML_EN() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">The Human Voice</span>
        <span class="k-ratio-chip">The First Instrument</span>
      </div>
      <h4>How the Human Voice Produces Sound</h4>
      <p>Your voice packs three mechanical-acoustic systems inside one living instrument. Unlike a guitar or flute, its “body” reshapes in milliseconds — sculpting pitch, loudness, harmonic sheen, and vowels and consonants all at once.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. The Power Source (Breath &amp; Support)</strong>
          On inhale, the <em>diaphragm</em> drops smoothly to open lung capacity. While singing, abdominal and intercostal muscles regulate steady <em>subglottal air pressure</em> (“breath support”) rather than squeezing the throat.
        </div>
        <div class="physics-fact-item">
          <strong>2. The Vibrator (Larynx &amp; Vocal Folds)</strong>
          Inside the voice box stretch two elastic <em>vocal folds</em>. Passing air pulls them gently shut and pulses them open (100–1,000 times per second via the <em>Bernoulli effect</em>), generating a raw buzz rich in harmonics.
        </div>
        <div class="physics-fact-item">
          <strong>3. The Resonator (Vocal Tract &amp; Formants)</strong>
          Your throat, mouth, and nasal cavity filter that buzz. Shifting tongue, jaw, lips, and soft palate moves acoustic resonance peaks called <em>formants</em> — turning a warm “Ooh” into a bright “Eee.”
        </div>
        <div class="physics-fact-item">
          <strong>4. The Singer’s Formant (~3,000 Hz)</strong>
          By widening the lower pharynx, trained classical singers focus extra acoustic energy around 2.8–3.2 kHz — right where an orchestra’s spectrum dips — letting one unamplified opera voice carry cleanly over 80 instruments!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Hear Choir Vowel Chord</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Registers &amp; Techniques</span>
        <span class="k-ratio-chip">Vocal Colors</span>
      </div>
      <h4>Vocal Registers &amp; Singing Techniques</h4>
      <p>Depending on which laryngeal muscles engage and whether the full vocal fold body vibrates or only its thin outer edges, your voice transforms completely:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Chest Voice (Modal Register, M1)</strong>
          The full muscle mass of the vocal folds vibrates together. Produces warm, grounded, overtone-rich tone — our natural speaking register and low/midrange power base.
        </div>
        <div class="physics-fact-item">
          <strong>Head Voice &amp; Falsetto (M2)</strong>
          The vocal folds lengthen and thin out so mainly their delicate outer margins vibrate. Yields a lighter, flute-like, floating tone (seamless lyrical head voice or distinct airy <em>falsetto</em>).
        </div>
        <div class="physics-fact-item">
          <strong>Mixed Voice (Mix / Voix mixte)</strong>
          Bridges smoothly across the vocal <em>passaggio</em> (register break). Balanced muscle engagement keeps timbre connected from low to high without a sudden flip.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (Pop, Musical Theater, Gospel)</strong>
          Carries chest-dominant richness upward into high territory using vigorous breath support and bright vowel shaping — bold, direct presence, typically up to about D5–F5 (women) or A4–C5 (men).
        </div>
        <div class="physics-fact-item">
          <strong>Vibrato</strong>
          A relaxed, natural periodic shimmer in pitch and amplitude around 5–7 Hz. Adds warmth to sustained notes and helps a solo voice stand out clearly in an ensemble.
        </div>
        <div class="physics-fact-item">
          <strong>Scat &amp; Overtone Singing</strong>
          Jazz <em>scat</em> mimics horn solos using rhythmic syllables (“shoo-be-doo”). In <em>overtone (throat) singing</em>, precise tongue shaping amplifies a narrow harmonic over a drone until two pitches sound at once!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Choral Writing (SATB)</span>
        <span class="k-ratio-chip">Voice Parts &amp; Ranges</span>
      </div>
      <h4>Inside a Choir: SATB Sections &amp; Vocal Ranges</h4>
      <p>Mixed choirs worldwide follow the <strong>SATB</strong> layout — named top to bottom after the four main sections. Large symphonic choirs often divide each part further into Divisi I (higher) and II (lower), forming eight parts: <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Soprano (S) • Typical Range C4–C6</strong>
          The highest female or treble voice. Usually carries the lead melody, top harmonies, and crystalline radiance across chords.
        </div>
        <div class="physics-fact-item">
          <strong>Alto (A) • Typical Range F3–E5</strong>
          The lower treble voice (or countertenor part). Supplies inner chord warmth (3rds, 7ths, rich suspensions) hugging closely beneath the melody.
        </div>
        <div class="physics-fact-item">
          <strong>Tenor (T) • Typical Range C3–A4</strong>
          The high male voice (often notated on treble clef sounding one octave lower!). Links upper and lower halves with lyrical counterlines or ringing high notes.
        </div>
        <div class="physics-fact-item">
          <strong>Bass (B) • Typical Range E2–E4</strong>
          The deepest male section and acoustic anchor of the choir. Bass pitches set the harmonic root — when basses lock their tuning, the rest of the chord snaps right into place.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzo-Soprano, Baritone &amp; Countertenor</strong>
          Three vital intermediate voices: <em>Mezzo</em> (A3–A5, rich bridge between Soprano and Alto), <em>Baritone</em> (G2–G4, the most common male tessitura), and <em>Countertenor</em> (male alto range via cultivated falsetto/head resonance).
        </div>
        <div class="physics-fact-item">
          <strong>Other Ensemble Formats</strong>
          <em>Treble choirs (SSAA)</em> and <em>men’s choruses (TTBB / Barbershop)</em> pack voices into close harmonies rich in ring. Modern <em>a cappella</em> groups add vocal percussion (beatboxing) in place of a drum kit.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Soprano Range</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Alto Range</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Tenor Range</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Bass Foundation</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Intonation &amp; Listening</span>
        <span class="k-ratio-chip">Just Intonation</span>
      </div>
      <h4>Why an A Cappella Choir Can Sound Purer Than a Piano</h4>
      <p>Pianos are tuned in <strong>12-tone equal temperament</strong>: their Major 3rds sit about 14 cents sharp (nearly one-seventh of a semitone) so all twelve keys remain usable. Singers aren’t locked to fixed frets or hammers.</p>
      <p>Singing unaccompanied, good choral voices instinctively adjust into pure <strong>just-intonation frequency ratios</strong> (2:1 octave, 3:2 fifth, 5:4 major third). The moment a Major 3rd locks in with zero beating, shared overtones reinforce — and the whole chord suddenly blossoms fuller and brighter (“barbershop ring”).</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Build Voice by Voice (Bass → Sop)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Full SATB Choir Chord</button>
        <button class="btn-tool" data-open-warmup="true">▶ Open 5-Min Vocal Warmup</button>
      </div>
    </article>
  `;
}
const INTERVAL_ENCYCLOPEDIA_EN = [{"key":"P1","symbol":"P1","name":"Perfect Unison","semitones":0,"ratio":"1 : 1","ratioExplain":"1 : 1 means both notes vibrate at the exact same speed. While note 1 completes one cycle, note 2 completes one cycle — they are the very same pitch.","category":"pure","mood":"Total fusion, resting point, identity","physics":"Both tones share the exact same frequency (e.g., 261.6 Hz and 261.6 Hz). Their sound waves overlap in complete alignment.","songsAsc":"“One Note Samba” (verse melody on a single pitch), opening of “Thank You for the Music” (ABBA – first two syllables)","songsDesc":"Any repeated note in rhythmic hooks (e.g., Lady Gaga’s “Poker Face” intro)"},{"key":"m2","symbol":"m2","name":"Minor 2nd","semitones":1,"ratio":"16 : 15","ratioExplain":"16 : 15 means the higher note vibrates just barely faster than the lower one. Their peaks only align once every 16 cycles (or 15 of the lower tone) — creating sharp acoustic beating in between.","category":"tension","mood":"Tightly wound, prowling, mysterious, urgent (Leading tone!)","physics":"The waves take 16 cycles to resync. Because both pitches sit so close together on the inner ear’s basilar membrane, they produce strong audible roughness.","songsAsc":"“Jaws” theme (du-dum…), “Pink Panther” (opening chromatic step), “Für Elise” (motive E–D#–E)","songsDesc":"“Für Elise” (Beethoven – first two notes E → D#), “Joy to the World” (first downward step)"},{"key":"M2","symbol":"M2","name":"Major 2nd","semitones":2,"ratio":"9 : 8","ratioExplain":"9 : 8 means 8 vibrations of the lower note line up with 9 vibrations of the upper note. Close enough to feel connected, yet open enough to sound like a clear melodic step.","category":"major","mood":"Natural walking step, storytelling, open, beginning of a melody","physics":"The 9:8 ratio arises naturally by stacking two pure 5ths and dropping an octave. It sounds like a gentle step away from home.","songsAsc":"“Happy Birthday” (“Hap-py BIRTH-day”), “Silent Night”, “Frère Jacques” (first two notes C → D)","songsDesc":"“Yesterday” (The Beatles – “Yes-ter-day”), “Mary Had a Little Lamb”"},{"key":"m3","symbol":"m3","name":"Minor 3rd","semitones":3,"ratio":"6 : 5","ratioExplain":"6 : 5 means while the lower note vibrates 5 times, the higher note vibrates 6 times. A compact, steady ratio that sounds warm, smooth, and deeply expressive.","category":"minor","mood":"Reflective, warm, melancholic, earthy and intimate","physics":"At 6:5 the ratio is still very smooth (consonant), yet sits lower than the major 3rd — the emotional core of every minor chord.","songsAsc":"“Seven Nation Army” (The White Stripes – first leap in the riff), “Greensleeves”, “Smoke on the Water” (first step)","songsDesc":"“Hey Jude” (The Beatles – “Hey Jude”), a classic cuckoo call in the woods, “This Old Man”"},{"key":"M3","symbol":"M3","name":"Major 3rd","semitones":4,"ratio":"5 : 4","ratioExplain":"5 : 4 means 5 cycles of the upper note fit cleanly into 4 cycles of the root. Because 5 and 4 are small whole numbers, both pitches blend into a bright, radiant major sound.","category":"major","mood":"Bright, friendly, warm, confident (the heart of every major triad)","physics":"The 5:4 ratio appears naturally right near the bottom of the harmonic overtone series (5th partial) in every sung or plucked tone.","songsAsc":"“When the Saints Go Marching In”, “Morning Has Broken” (Cat Stevens), “Kumbaya”","songsDesc":"“Summertime” (Gershwin), “Swing Low, Sweet Chariot”, Beethoven’s 5th Symphony opening"},{"key":"P4","symbol":"P4","name":"Perfect 4th","semitones":5,"ratio":"4 : 3","ratioExplain":"4 : 3 means while the lower note vibrates 3 times, the upper note vibrates 4 times. On every 3rd wave peak, both tones lock right back together!","category":"pure","mood":"Calling, ceremonial, fanfare-like, wide open","physics":"As the inversion of the Perfect 5th inside an octave, the 4th holds a clean 4:3 ratio. Alone it sounds rock solid, though above a bass it often wants to settle down a step to the 3rd.","songsAsc":"“Here Comes the Bride” (Bridal Chorus), “Harry Potter” (Hedwig’s Theme first leap), “Amazing Grace”","songsDesc":"“Eine kleine Nachtmusik” (Mozart – first interval), “O Come, All Ye Faithful”"},{"key":"TT","symbol":"TT","name":"Tritone (Aug. 4th / Dim. 5th)","semitones":6,"ratio":"approx. 45 : 32","ratioExplain":"45 : 32 means the two waves struggle to find common ground — they only realign after 32 and 45 cycles. Our ear hears that constant cross-current as crackling tension!","category":"tension","mood":"Floating, mysterious, electrifying, unresolved","physics":"On the piano, it splits the octave exactly in half (6 semitones). Because the waveforms lack a simple common multiple, it produces unmistakable harmonic friction — the engine inside Dominant 7th (V7) chords.","songsAsc":"“The Simpsons” theme (“The Simp-sons”), “Maria” (West Side Story)","songsDesc":"“Black Sabbath” (opening riff), “YYZ” (Rush)"},{"key":"P5","symbol":"P5","name":"Perfect 5th","semitones":7,"ratio":"3 : 2","ratioExplain":"3 : 2 means the upper pitch vibrates exactly one-and-a-half times (1.5×) faster than the root. Two long lower waves hold three upper waves with zero wobble — pure stability!","category":"pure","mood":"Heroic, powerful, grounded, crystal clear (the backbone of power chords)","physics":"Next to the octave, 3:2 is the simplest frequency ratio in music. That extreme clarity is why even heavily distorted electric guitars playing fifths (power chords) still sound tight.","songsAsc":"“Star Wars” (Main Theme), “Twinkle, Twinkle, Little Star”, “Also sprach Zarathustra” (2001)","songsDesc":"“The Flintstones” theme, “Game of Thrones” (Main Title – first downward leap)"},{"key":"m6","symbol":"m6","name":"Minor 6th","semitones":8,"ratio":"8 : 5","ratioExplain":"8 : 5 means 5 cycles of the root match 8 cycles of the upper pitch. The shape feels expansive, sweeping, and tinged with gentle longing.","category":"minor","mood":"Yearning, dramatic, bittersweet, cinematic-romantic","physics":"The inversion of the Major 3rd (8:5). It combines wide melodic reach with soft minor coloring.","songsAsc":"“The Entertainer” (Scott Joplin – after the pickup), “In My Life” (The Beatles – guitar intro)","songsDesc":"“Love Story” theme (Where Do I Begin)"},{"key":"M6","symbol":"M6","name":"Major 6th","semitones":9,"ratio":"5 : 3","ratioExplain":"5 : 3 means while the root vibrates 3 times, the upper note vibrates 5 times. Small whole numbers give this wide leap a particularly warm, vocal glow.","category":"major","mood":"Buoyant, warmhearted, pastoral, inviting","physics":"Closely related to the Minor 3rd (its inversion), the 5:3 ratio feels smooth, lyrical, and natural to sing.","songsAsc":"“My Bonnie Lies Over the Ocean”, “Dashing Through the Snow” (Jingle Bells), NBC chimes","songsDesc":"“The Music of the Night” (Phantom of the Opera), “Man in the Mirror” (Michael Jackson – “I’m gonna make a change”)"},{"key":"m7","symbol":"m7","name":"Minor 7th","semitones":10,"ratio":"16 : 9","ratioExplain":"16 : 9 (or 7 : 4 in the natural harmonic series) stops just shy of the octave’s 2:1 speed. That slight shortfall gives blues, soul, and funk their relaxed gravitational pull.","category":"tension","mood":"Bluesy, laid-back, soulful, with a gentle pull downward","physics":"Appears naturally as the 7th harmonic (7:4). Rather than sounding harsh, it softens harmonic stiffness and fuels Dominant 7th grooves.","songsAsc":"“The Winner Takes It All” (ABBA), “Somewhere” (West Side Story – “There’s a place for us”), original “Star Trek” theme","songsDesc":"“Watermelon Man” (Herbie Hancock)"},{"key":"M7","symbol":"M7","name":"Major 7th","semitones":11,"ratio":"15 : 8","ratioExplain":"15 : 8 is just one tiny semitone short of 16 : 8 (the 2:1 octave!). Because the tones almost — but don’t quite — lock into octave unison, they shimmer with crisp tension.","category":"tension","mood":"Dreamy and lush (inside a Maj7 chord) or biting and tense (isolated)","physics":"Only one semitone below the octave (15:8). Naked on its own it rubs sharply against the root, yet wrapped in a major triad (Cmaj7) it turns into effortless jazz warmth.","songsAsc":"“Take On Me” (a-ha – chorus opening), “Don’t Know Why” (Norah Jones), “Superman” (bridge)","songsDesc":"“I Love You” (Cole Porter)"},{"key":"P8","symbol":"P8","name":"Perfect Octave","semitones":12,"ratio":"2 : 1","ratioExplain":"2 : 1 means the upper tone vibrates exactly twice as fast as the lower tone (half the wavelength). Every long wave frames two short waves cleanly — they fuse almost as one pitch!","category":"pure","mood":"Spaciousness, clarity, completion — the same note on a higher plane","physics":"Exact frequency doubling (2:1). Whenever men sing the “same” melody together with women or children, they naturally sing an octave apart.","songsAsc":"“Somewhere Over the Rainbow” (The Wizard of Oz), “Singin’ in the Rain”","songsDesc":"“Willow Weep for Me”"},{"key":"m9","symbol":"m9","name":"Minor 9th","semitones":13,"ratio":"32 : 15","ratioExplain":"32 : 15 means the upper note vibrates slightly over twice as fast as the root (octave + minor 2nd). The awkward ratio produces intense, fiery harmonic bite.","category":"tension","mood":"Exotic, dramatic, high-tension (flamenco & altered jazz voicings)","physics":"An octave plus one semitone. Wider spacing softens the close-range crunch slightly compared to a minor 2nd, yet preserves its dark edge.","songsAsc":"Altered jazz dominant voicings (V7♭9) and Spanish flamenco guitar runs","songsDesc":"Dramatic film-score sting accents"},{"key":"M9","symbol":"M9","name":"Major 9th","semitones":14,"ratio":"9 : 4","ratioExplain":"9 : 4 means while the deep root vibrates 4 times, the upper note completes 9 cycles (more than double speed). Wide spacing creates an airy, luminous, modern color.","category":"major","mood":"Airy, modern, floating and lush (pop & neo-soul color)","physics":"An octave plus a major 2nd (or two stacked fifths: C → G → D). Adds shimmering breadth to add9 and maj9 chords.","songsAsc":"“Every Breath You Take” (The Police – the signature guitar arpeggio stretches straight up to the 9th!)","songsDesc":"Modern pop and R&B piano voicings"}];
const CADENCE_ENCYCLOPEDIA_EN = [{"id":"authentic","category":"classic","name":"The Classical Authentic Cadence","formula":"I – IV – V – I","tag":"Foundation & Home","tagClass":"tag-sage","bars":["I","IV","V","I"],"whyItWorks":"Tells a complete four-bar story: **I (Tonic)** introduces home. **IV (Subdominant)** opens the door and steps outside. **V (Dominant)** builds peak harmonic pull with its leading tone, and **I** brings everything cleanly to rest.","songs":["“Twist and Shout” – The Beatles (I – IV – V)","“La Bamba” – Ritchie Valens","“Three Little Birds” – Bob Marley","Countless folk songs and timeless standards"]},{"id":"plagal-amen","category":"classic","name":"The Plagal Cadence (“Amen” Ending)","formula":"I – IV – I","tag":"Warm & Solemn","tagClass":"tag-sage","bars":["I","IV","I"],"whyItWorks":"Unlike the tense Dominant (**V**), the **IV** chord lacks a sharp leading tone pulling back to the root. So moving **IV → I** doesn’t snap home dramatically — it settles warmly and gently, famously sung as “Amen” at the end of hymns.","songs":["“Hey Jude” – The Beatles (long “Na-na-na” outro with ♭VII–IV–I)","“Let It Be” – The Beatles (interlude F–C)","Traditional gospel and church hymn endings (“Amen”)"]},{"id":"half-cadence","category":"classic","name":"The Half Cadence (Open Question)","formula":"I – IV – ii – V","tag":"Suspended Tension","tagClass":"tag-peach","bars":["I","IV","ii","V"],"whyItWorks":"Stopping mid-phrase right on the **Dominant (V)** acts like a musical colon: “…⁠hold on, here it comes!” In a verse or pre-chorus, a half cadence makes the chorus drop on **I** feel exhilarating.","songs":["Classical sonata themes (Mozart, Haydn)","Almost every pop pre-chorus right before the chorus drops","“Ode to Joy” – Ludwig van Beethoven (end of the first line)"]},{"id":"pachelbel","category":"classic","name":"The Pachelbel Progression","formula":"I – V – vi – iii – IV – I – IV – V","tag":"Baroque to Pop","tagClass":"tag-lilac","bars":["I","V","vi","iii","IV","I","IV","V"],"stepMs":1500,"chordDur":1.38,"whyItWorks":"A stroke of bassline genius from around 1700: the bass steps down and leaps cleanly (**C → G → A → E → F → C → F → G**). Every link interlocks seamlessly, creating an eight-chord loop that sounds both serene and endlessly forward-moving.","songs":["“Canon in D” – Johann Pachelbel","“Basket Case” – Green Day","“Memories” – Maroon 5","“Go West” – Village People / Pet Shop Boys"]},{"id":"pop4","category":"pop","name":"The “4-Chord” Pop Anthem","formula":"I – V – vi – IV","tag":"Pop Classic","tagClass":"tag-peach","bars":["I","V","vi","IV"],"whyItWorks":"Arguably the most successful progression of the last 50 years! Its secret: hidden right in the middle is a **deceptive cadence (V → vi)** that delivers instant emotional ache. And ending on the open **IV** leaves it unresolved so the chorus loops effortlessly forever.","songs":["“Let It Be” – The Beatles (verse)","“Someone Like You” – Adele (chorus)","“With or Without You” – U2","“No Woman, No Cry” – Bob Marley","“Don’t Stop Believin’” – Journey"]},{"id":"doowop","category":"pop","name":"The ’50s / Doo-Wop Progression","formula":"I – vi – IV – V","tag":"Soul & Retro","tagClass":"tag-lilac","bars":["I","vi","IV","V"],"whyItWorks":"From bright Tonic (**I**), the harmony slips tenderly into its **relative minor (vi)** — sharing two of the exact same notes! From there, **IV** and **V** build an irresistible nostalgic pull back to bar one.","songs":["“Stand By Me” – Ben E. King","“Every Breath You Take” – The Police","“Unchained Melody” – The Righteous Brothers","“Happiness Is a Warm Gun” – The Beatles (outro)"]},{"id":"sad-pop","category":"pop","name":"The Emotional Minor-Start Loop","formula":"vi – IV – I – V","tag":"Melancholy & Drive","tagClass":"tag-lilac","bars":["vi","IV","I","V"],"whyItWorks":"Here’s the twist: these are the exact same four chords as “I – V – vi – IV” — simply rotated to begin on the **relative minor (vi)**! Starting in minor shifts the entire mood from sunlit optimism to brooding intensity while still surging powerfully through **I** and **V**.","songs":["“Zombie” – The Cranberries (Em – C – G – D)","“Save Tonight” – Eagle-Eye Cherry","“Numb” – Linkin Park","“Despacito” – Luis Fonsi"]},{"id":"minor-plagal","category":"pop","name":"The Bittersweet Minor Subdominant","formula":"I – IV – iv – I","tag":"Cinema & Nostalgia","tagClass":"tag-peach","bars":["I","IV","iv","I"],"whyItWorks":"One of harmony’s most heart-tugging moves: first we head optimistically to **IV (F Major)**, only for that exact chord to melt into **iv (F Minor)** — a move called *modal interchange* (borrowed from C minor). Inside the chord, **A** slips down a semitone to **Ab** and melts into **G** on the Tonic.","songs":["“In My Life” – The Beatles","“Don’t Look Back in Anger” – Oasis (pre-chorus F → Fm → C)","“Wake Me Up When September Ends” – Green Day","Classic Disney ballads & golden-age film endings"]},{"id":"creep-chromatic","category":"pop","name":"The Chromatic Line Climb (“Creep”)","formula":"I – III7 – IV – iv","tag":"Heartache Classic","tagClass":"tag-lilac","bars":["I","III7","IV","iv"],"whyItWorks":"Listen for the hidden inner voice: **C (I)** holds **G**; the unexpected major **E7 (III7)** lifts it to **G#**; **F (IV)** climbs up to **A**; and **Fm (iv)** drops poignantly to **Ab**. That subtle chromatic thread (**G → G# → A → Ab**) glues the entire progression together.","songs":["“Creep” – Radiohead","“The Air That I Breathe” – The Hollies","“Get Free” – Lana Del Rey"]},{"id":"royal-road","category":"pop","name":"The “Royal Road” (Ōdō Shinkō)","formula":"IV – V – iii – vi","tag":"J-Pop & Anime Anthem","tagClass":"tag-sage","bars":["IV","V","iii","vi"],"whyItWorks":"Revered in Japanese pop as the royal road of chord progressions: it launches right into motion on **IV**, charges past **V**, then sidesteps **I** completely to glide through **iii** and **vi**. Avoiding full resolution creates that breathless, soaring soundtrack momentum.","songs":["“Kimi wa Rock o Kikanai” – Aimyon (J-pop, chorus)","“Never Gonna Give You Up” – Rick Astley (chorus)","Countless anime openings & Nintendo themes (e.g., Mario Kart / Zelda)"]},{"id":"sus4-resolve","category":"pop","name":"The Suspended Dominant Resolution (sus4)","formula":"I – IV – Vsus4 – V – I","tag":"Elegant Suspension","tagClass":"tag-sage","bars":["I","IV","Vsus4","V","I"],"whyItWorks":"On **Vsus4**, the Dominant’s major 3rd (**B** in a G chord) is held back and replaced by the 4th (**C**). That shimmering, metallic suspension melts cleanly down one semitone (**C → B**) into pure **V** before releasing to **I**.","songs":["“Crazy Little Thing Called Love” – Queen","“Pinball Wizard” – The Who"]},{"id":"deceptive","category":"epic","name":"The Deceptive Cadence","formula":"I – IV – V – vi","tag":"Emotional Twist","tagClass":"tag-lilac","bars":["I","IV","V","vi"],"whyItWorks":"After **I – IV – V**, your brain is 100% wired to expect a triumphant **I** major arrival. The leading tone still resolves to C — yet underneath, the bass drops an **A** instead of C (giving **A Minor**). Instant spine-tingling surprise!","songs":["“Hallelujah” – Leonard Cohen (right on “the minor fall, the major lift…”)","“Livin’ on a Prayer” – Bon Jovi","Major film-score climaxes (Hans Zimmer, John Williams)"]},{"id":"mario-cadence","category":"epic","name":"The “Mario Cadence” (Victory Fanfare)","formula":"I – ♭VI – ♭VII – I","tag":"Video Game Fanfare","tagClass":"tag-peach","bars":["I","bVI","bVII","I"],"whyItWorks":"Two bold major chords borrowed straight from parallel minor — **♭VI (Ab Major)** and **♭VII (Bb Major)** — stride upward in whole steps (**Ab → Bb → C**), delivering an immediate rush of victory, adventure, and level-cleared triumph!","songs":["“Super Mario Bros.” – Level Clear Fanfare (Nintendo)","“With a Little Help from My Friends” – The Beatles / Joe Cocker (ending)","“P.S. I Love You” – The Beatles & classic arena-rock outros"]},{"id":"mixolydian-rock","category":"epic","name":"The Stadium-Rock Cadence (Mixolydian)","formula":"I – ♭VII – IV – I","tag":"Rock & Swagger","tagClass":"tag-sage","bars":["I","bVII","IV","I"],"whyItWorks":"No classical leading tone, no textbook stiffness: swapping V for **♭VII (Bb Major in C)** gives the tonic an earthy, rebellious Mixolydian rock strut. You drop effortlessly a whole step from **I** to **♭VII** and roll powerfully home through **IV**.","songs":["“Sweet Child o’ Mine” – Guns N’ Roses","“Sympathy for the Devil” – The Rolling Stones","“Hey Jude” – The Beatles (chorus vamp)","“Royals” – Lorde"]},{"id":"andalusian","category":"epic","name":"The Andalusian Cadence","formula":"vi – V – IV – III7","tag":"Flamenco & Drama","tagClass":"tag-peach","bars":["vi","V","IV","III7"],"whyItWorks":"Centuries of passion in four chords: the bass walks relentlessly down step by step (**A → G → F → E**) before lighting up on the fiery major dominant **E7 (III7)**, snapping attention sharply back to repeat the cycle.","songs":["“Hit the Road Jack” – Ray Charles","“Smooth Criminal” – Michael Jackson","“Sultans of Swing” – Dire Straits (verse)"]},{"id":"jazz251","category":"jazz","name":"The Jazz ii–V–I Progression","formula":"ii – V7 – I – I","tag":"Jazz & Soul","tagClass":"tag-sage","bars":["ii","V7","I","I"],"whyItWorks":"In jazz and soul, the warm minor supertonic (**ii**, Dm in C) steps in for IV. Moving **ii → V7 → I** drops the bass by a perfect 5th at every chord change (D → G → C) — the strongest natural root motion in Western harmony.","songs":["“Sunday Morning” – Maroon 5 (almost the entire song is ii – V7 – I!)","“Autumn Leaves” – Jazz Standard","“Fly Me to the Moon” – Frank Sinatra"]},{"id":"jazz1625","category":"jazz","name":"The Swing Standard (I–vi–ii–V)","formula":"Imaj7 – vi – ii – V7 – Imaj7","tag":"Swing & Standards","tagClass":"tag-lilac","bars":["Imaj7","vi","ii","V7","Imaj7"],"whyItWorks":"The grown-up jazz cousin of ’50s doo-wop: adding the major 7th to **Imaj7 (Cmaj7)** gives home a velvety shimmer before **vi → ii → V7** glides smoothly around the circle of fifths.","songs":["“I Got Rhythm” – George Gershwin (Rhythm Changes)","“Blue Moon” – Richard Rodgers","“Heart and Soul” – Hoagy Carmichael"]},{"id":"tritonesub","category":"jazz","name":"The Tritone Substitution","formula":"ii – ♭II7 – I – I","tag":"Jazz Secret Weapon","tagClass":"tag-peach","bars":["ii","bII7","I","I"],"whyItWorks":"How can **Db7 (♭II7)** replace **G7 (V7)** in C Major? Because both chords share the exact same **tritone** guide tones (**F and B/Cb**)! Meanwhile, the bass slides chromatically straight down to home: **D → Db → C**.","songs":["“The Girl from Ipanema” – Antônio Carlos Jobim","Signature closing turns in lo-fi hip-hop, neo-soul, and gospel"]},{"id":"blues12","category":"jazz","name":"The Dominant Blues Cadence","formula":"I7 – IV7 – I7 – V7 – IV7 – I7","tag":"Blues & Rock’n’Roll","tagClass":"tag-peach","bars":["I7","IV7","I7","V7","IV7","I7"],"whyItWorks":"Classical harmony reserves Dominant 7th chords solely for V. The blues throws that rule out the window and spices every main chord (**I7, IV7, V7**) with the gritty clash between major 3rd and flat 7th — pure blues attitude.","songs":["“Johnny B. Goode” – Chuck Berry","“Hound Dog” – Elvis Presley","“Sweet Home Chicago” – Robert Johnson / The Blues Brothers"]}];
const CADENCES_REFERENCE_COPY_EN = {"sec1Tag":"1. Rest & Tension","sec1Chip":"Four Endings","sec1Title":"Why Chord Progressions Have a Goal","sec1Lead":"In a key, chords take on three roles: the <strong>tonic</strong> (I) rests, the <strong>subdominant</strong> (IV) leads away, the <strong>dominant</strong> (V) pushes back. The last step decides most of all how a phrase feels.","sec1Aria":"Ending","sec1Captions":{"authentic":"<strong>V → I: arrived.</strong> The leading tone of the dominant rises to the root, and the tension resolves completely.","half":"<strong>… → V: open.</strong> The phrase stops on the tension, like a sentence stopping on a colon. The resolution (dashed) only comes afterward.","deceptive":"<strong>V → vi: redirected.</strong> The ear expects I (dashed). The leading tone does resolve, but the bass moves to the root of the relative minor.","plagal":"<strong>IV → I: gently home.</strong> IV has no leading tone. That is why this ending sounds calm and solemn, known as the “Amen”."},"sec2Tag":"2. Cadence Library","sec2Chip":"{n} Progressions to Hear","sec2Title":"Famous Progressions and What Is Inside Them","sec2Lead":"Tap a progression: you hear it in C major and see where each voice goes. Wide bands are notes that stay in place.","sec2GroupAria":"Style","sec2Aria":"Chord progression","sec2Line":"Bold line:","sec2Bass":"bass","sec2Inner":"inner voice","sec2Top":"top voice","sec3Tag":"3. Loops","sec3Chip":"Same Chords, New Start","sec3Title":"The First Chord Sets the Mood","sec3Lead":"Many pop songs circle through the same four chords. Shift the start of the loop and compare.","sec3Aria":"Start of the loop","sec3Major":"Start in Major","sec3Minor":"Start in Minor","sec3MajorCaption":"<strong>Bright and open</strong>, as in “Let It Be” or “With or Without You”. The loop ends on IV instead of I, never quite settles and wants to start again.","sec3MinorCaption":"<strong>Thoughtful and yearning</strong>, as in “Zombie” or “Numb”. The same chords, but the relative minor vi sets the mood. Energy builds up again through I and V."};
const CHORDS_ENCYCLOPEDIA_EN = [{"id":"maj","family":"triad","tagClass":"tag-peach","badge":"Triad • Level 1","formula":"1 – 3 – 5","name":"Major Triad (C / Cmaj)","notesC":"C · E · G","structure":"major 3rd (4 ST) + minor 3rd (3 ST)","character":"Bright, stable, open and grounded. Acoustically the most settled triad because its pitches mirror the lowest overtones (4:5:6) of a fundamental.","usage":"Home chord and resolution of almost every major-key song (Tonic I), uplifting choruses, hymns and folk melodies.","offsets":[0,4,7],"bassMidi":48},{"id":"min","family":"triad","tagClass":"tag-peach","badge":"Triad • Level 1","formula":"1 – ♭3 – 5","name":"Minor Triad (Cm / Cmin)","notesC":"C · E♭ · G","structure":"minor 3rd (3 ST) + major 3rd (4 ST)","character":"Warm, reflective, gently melancholic or serious. Dropping the middle note by just one semitone transforms the entire emotional color.","usage":"Home chord of minor keys (i) and the emotional relative minor (vi) in countless pop ballads.","offsets":[0,3,7],"bassMidi":48},{"id":"dim","family":"triad","tagClass":"tag-peach","badge":"Triad • Level 1","formula":"1 – ♭3 – ♭5","name":"Diminished Triad (C° / Cdim)","notesC":"C · E♭ · G♭","structure":"minor 3rd (3 ST) + minor 3rd (3 ST)","character":"Tight, tense, restless and mysterious. The root and ♭5 form a tense tritone (6 ST) that urgently pulls toward resolution.","usage":"Leading-tone chord on scale degree 7 in major (vii°) and degree 2 in minor (ii°), plus dramatic passing chords.","offsets":[0,3,6],"bassMidi":48},{"id":"aug","family":"triad","tagClass":"tag-peach","badge":"Triad • Level 1","formula":"1 – 3 – ♯5","name":"Augmented Triad (C+ / Caug)","notesC":"C · E · G♯","structure":"major 3rd (4 ST) + major 3rd (4 ST)","character":"Floating, dreamy, surreal and slightly eerie. Because both intervals are identical (dividing the octave into three equal parts), the ear briefly loses gravity.","usage":"Chromatic rising lines (e.g. C → C+ → C6 → C7), Beatles ballads (“Oh! Darling”), film scores and dream sequences.","offsets":[0,4,8],"bassMidi":48},{"id":"sus4","family":"sus","tagClass":"tag-sage","badge":"Suspended • Level 2","formula":"1 – 4 – 5","name":"Suspended 4th (Csus4 / Csus)","notesC":"C · F · G","structure":"perfect 4th (5 ST) + major 2nd (2 ST)","character":"Open, expectant and hovering — neither major nor minor, because the 3rd is replaced (suspended) by the 4th.","usage":"Classically resolves down to the major 3rd (Csus4 → C). Iconic in rock riffs (The Who “Pinball Wizard”), worship, folk and grand endings.","offsets":[0,5,7],"bassMidi":48},{"id":"sus2","family":"sus","tagClass":"tag-sage","badge":"Suspended • Level 3","formula":"1 – 2 – 5","name":"Suspended 2nd (Csus2)","notesC":"C · D · G","structure":"major 2nd (2 ST) + perfect 4th (5 ST)","character":"Airy, wide, clear and modern — even more open and less urgent than sus4, leaving generous space for vocals and melodies.","usage":"Acoustic pop, indie, ambient, shimmering guitar arpeggios (The Police, Coldplay, Tom Petty “Free Fallin’”).","offsets":[0,2,7],"bassMidi":48},{"id":"5","family":"sus","tagClass":"tag-sage","badge":"Practical Color • Dyad","formula":"1 – 5 (– 8)","name":"Power Chord (C5)","notesC":"C · G (· C)","structure":"perfect 5th (7 ST), deliberately without a 3rd","character":"Punchy, raw, direct and neutral. Without a 3rd, overtones lock tightly together even under heavy guitar distortion without getting muddy.","usage":"The backbone of rock, punk and metal — a single movable shape that slides effortlessly up and down the fretboard.","offsets":[0,7,12],"bassMidi":48},{"id":"6","family":"sus","tagClass":"tag-sage","badge":"Practical Color • 4-Note","formula":"1 – 3 – 5 – 6","name":"Major 6th Chord (C6)","notesC":"C · E · G · A","structure":"major triad + major 6th (9 ST)","character":"Sunny, charming, nostalgic and cozy — like a warm vintage smile without the bite of a 7th. (Shares the exact same notes as Am7!)","usage":"Swing, classic Beatles endings (“She Loves You”), Hawaiian guitar, chanson and as a gentle alternative to maj7 on the tonic.","offsets":[0,4,7,9],"bassMidi":48},{"id":"m6","family":"sus","tagClass":"tag-sage","badge":"Practical Color • 4-Note","formula":"1 – ♭3 – 5 – 6","name":"Minor 6th Chord (Cm6)","notesC":"C · E♭ · G · A","structure":"minor triad + major 6th (9 ST)","character":"Bittersweet, elegant and a little mysterious: the major 6th brightens the minor sound, and a tritone sits between the minor 3rd and the 6th. (Shares the exact same notes as Aø7!)","usage":"As a minor subdominant with added sixth before the dominant, as a minor tonic in jazz and bossa nova, and in film and crime scores.","offsets":[0,3,7,9],"bassMidi":48},{"id":"add9","family":"sus","tagClass":"tag-sage","badge":"Practical Color • 4-Note","formula":"1 – 3 – 5 – 9","name":"Add9 Chord (Cadd9)","notesC":"C · E · G · D","structure":"major triad + major 9th (14 ST), no 7th","character":"Sparkling, fresh, emotional and modern. Unlike sus2 it keeps the warm major 3rd; unlike maj9 it leaves out the jazzy 7th.","usage":"One of the most beloved pop and singer-songwriter voicings ever (Oasis “Wonderwall”, Green Day, acoustic ballads).","offsets":[0,4,7,14],"bassMidi":48},{"id":"7","family":"seventh","tagClass":"tag-lilac","badge":"7th Chord • Level 2","formula":"1 – 3 – 5 – ♭7","name":"Dominant 7th Chord (C7)","notesC":"C · E · G · B♭","structure":"major triad + minor 7th (10 ST)","character":"Energetic, bluesy and forward-driving. Between the major 3rd (E) and minor 7th (B♭) sits a tritone that pulls like a magnet toward the tonic (F).","usage":"The engine of Western harmony on the V degree (V7 → I) — and in the blues, the gritty home color on all three chords (I7, IV7, V7).","offsets":[0,4,7,10],"bassMidi":48},{"id":"maj7","family":"seventh","tagClass":"tag-lilac","badge":"7th Chord • Level 2","formula":"1 – 3 – 5 – 7","name":"Major 7th Chord (Cmaj7 / CΔ7)","notesC":"C · E · G · B","structure":"major triad + major 7th (11 ST)","character":"Silky, dreamy, lush, warm and floating. The gentle shimmer between major 7th and octave immediately adds depth and sophistication to major.","usage":"Bossa nova, neo-soul, lo-fi beats, jazz ballads and as a refined tonic or subdominant chord (Imaj7, IVmaj7).","offsets":[0,4,7,11],"bassMidi":48},{"id":"m7","family":"seventh","tagClass":"tag-lilac","badge":"7th Chord • Level 2","formula":"1 – ♭3 – 5 – ♭7","name":"Minor 7th Chord (Cm7 / Cmin7)","notesC":"C · E♭ · G · B♭","structure":"minor triad + minor 7th (10 ST)","character":"Velvety, relaxed, cool and smooth. The minor 7th softens the starkness of a plain minor triad, making it round and mellow.","usage":"Everywhere in funk, R&amp;B, soul, lo-fi and as the signature opening chord of the jazz ii7 – V7 – Imaj7 cadence.","offsets":[0,3,7,10],"bassMidi":48},{"id":"m7b5","family":"seventh","tagClass":"tag-lilac","badge":"7th Chord • Level 3","formula":"1 – ♭3 – ♭5 – ♭7","name":"Half-Diminished 7th (Cm7♭5 / Cø7)","notesC":"C · E♭ · G♭ · B♭","structure":"diminished triad + minor 7th (10 ST)","character":"Bittersweet, longing, pensive and darkly elegant. Less sharp than fully diminished — full of warm, autumnal tension.","usage":"The signature ii chord of every minor cadence (iiø7 – V7 – i), famous from “Autumn Leaves”, chanson and cinematic ballads.","offsets":[0,3,6,10],"bassMidi":48},{"id":"dim7","family":"seventh","tagClass":"tag-lilac","badge":"7th Chord • Level 3","formula":"1 – ♭3 – ♭5 – ♭♭7","name":"Fully Diminished 7th (C°7 / Cdim7)","notesC":"C · E♭ · G♭ · B♭♭ (A)","structure":"3 stacked minor 3rds (3 + 3 + 3 ST)","character":"Highly dramatic, edgy and theatrical — contains two interlocking tritones. Completely symmetrical: any of its 4 notes can act as the root!","usage":"Tension builder in classical and silent-film music, chromatic passing chord (e.g. C → C♯°7 → Dm7) and versatile modulation wildcard.","offsets":[0,3,6,9],"bassMidi":48},{"id":"mMaj7","family":"seventh","tagClass":"tag-lilac","badge":"7th Chord • Level 3","formula":"1 – ♭3 – 5 – 7","name":"Minor-Major 7th (Cm(maj7))","notesC":"C · E♭ · G · B","structure":"minor triad + major 7th (11 ST)","character":"Mysterious, cinematic, tense and noir-like. Hidden inside its top three notes (E♭–G–B) is an augmented triad!","usage":"The famous “James Bond” and film-noir final chord, plus descending chromatic minor lines (“Stairway to Heaven”, “My Funny Valentine”).","offsets":[0,3,7,11],"bassMidi":48},{"id":"maj9","family":"extended","tagClass":"tag-peach","badge":"Jazz &amp; Extension • Level 4","formula":"1 – 3 – 5 – 7 – 9","name":"Major 9th Chord (Cmaj9)","notesC":"C · E · G · B · D","structure":"major 7th chord + major 9th (14 ST)","character":"Lush, shimmering, weightless and luxurious. On top, a complete G major triad (G–B–D) floats over the warm C foundation.","usage":"Neo-soul, fusion, smooth jazz, R&amp;B and radiant closing chords in modern arrangements.","offsets":[0,4,7,11,14],"bassMidi":48},{"id":"7b9","family":"extended","tagClass":"tag-peach","badge":"Jazz &amp; Extension • Level 4","formula":"1 – 3 – 5 – ♭7 – ♭9","name":"Dominant 7♭9 (C7♭9)","notesC":"C · E · G · B♭ · D♭","structure":"dominant 7th chord + minor 9th (13 ST)","character":"Fiery, dramatic, spicy and intensely eager to resolve. Above the root C sits a complete fully diminished 7th chord (E–G–B♭–D♭)!","usage":"The classic jazz and flamenco dominant leading into a minor chord (V7♭9 → i) — pulls irresistibly home.","offsets":[0,4,7,10,13],"bassMidi":48},{"id":"7s9","family":"extended","tagClass":"tag-peach","badge":"Jazz &amp; Extension • Level 4","formula":"1 – 3 – 5 – ♭7 – ♯9","name":"Dominant 7♯9 • “Hendrix Chord” (C7♯9)","notesC":"C · E · G · B♭ · D♯","structure":"dominant 7th chord + augmented 9th (15 ST)","character":"Gritty, funky, biting and electrifying! Sounds like major and minor at the same time because the major 3rd (E) below clashes with the ♯9 (sounding like minor 3rd E♭) above.","usage":"Immortalized by Jimi Hendrix (“Purple Haze”), funk, blues-rock, soul and crunchy modern jazz dominants.","offsets":[0,4,7,10,15],"bassMidi":48}];
const CHORDS_REFERENCE_COPY_EN = {"sec1Tag":"1. Core Principle","sec1Chip":"Stacking Thirds","sec1Title":"What Is a Chord — and How Is It Built?","sec1Lead":"A <strong>chord</strong> needs at least <strong>three different notes</strong>, sounding together or in quick succession (<em>arpeggio</em>). The classic recipe is to stack <strong>thirds</strong>: take a note of the scale, skip the next one, add the one after that.","sec1Captions":{"maj":"<strong>Major 3rd below, minor 3rd above.</strong> The outer notes form a perfect 5th of 7 semitones (ST): bright, clear and stable.","min":"<strong>Minor 3rd below, major 3rd above.</strong> Only the middle note sits one semitone lower than in major. The 5th stays perfect, yet the sound turns warm and reflective.","dim":"<strong>Two minor 3rds.</strong> The outer notes are only 6 semitones apart, a tritone: tight, tense and restless.","aug":"<strong>Two major 3rds.</strong> The 5th grows to 8 semitones. Both steps are the same size, so the sound floats without firm ground."},"sec1After":"One more third on top turns the triad into a <strong>seventh chord</strong> (<code>7</code>).","sec1BtnBuild":"▶ Note by Note","sec1BtnCompare":"▶ Compare: Major ↔ Minor","lexTag":"2. Chord Encyclopedia","lexChip":"19 Playable Types","lexTitle":"Every Essential Chord Type at a Glance","lexIntro":"Tap a symbol to hear the chord and see which notes it needs above <code>C</code>.","filterTriad":"Triads","filterSus":"Sus & Color","filterSeventh":"7th Chords","filterExtended":"Jazz & Extensions","lblStructure":"Structure:","lblCharacter":"Character:","lblUsage":"Use & Ear Cue:","btnBlock":"▶ Full Chord","btnArpUp":"▶ Arpeggio ↗","btnArpDown":"▶ Arpeggio ↘","sec3Tag":"3. Inversions & Slash Chords","sec3Chip":"Bass: 1 • 3 • 5 • 7","sec3Title":"Why the Lowest Note Transforms a Chord’s Feel","sec3Lead":"A chord keeps its name even when its notes trade places. How settled it feels depends on the <strong>lowest note</strong>.","sec3Captions":["<strong>Root in the bass.</strong> As stable and grounded as it gets, ideal for openings and endings.","<strong>3rd in the bass</strong> (figured bass <code>6</code>). The root has moved to the top. Lighter and more fluid, it links neighboring chords smoothly.","<strong>5th in the bass</strong> (figured bass <code>6/4</code>). Suspended and expectant, before the dominant it often sets up the final cadence.","<strong>7th in the bass</strong>, possible only with seventh chords (figured bass <code>2</code>). It pulls one step down into the 3rd of the target chord: <code>G7/F → C/E</code>."],"sec3WalkTitle":"Inversions turn the bass into a line","sec3Slash":"<strong>Reading slash chords:</strong> the chord is left of the slash, the lowest note right of it. <code>C/E</code> is an inversion. In <code>F/G</code> the bass is not part of the chord, which creates the floating pop sound <code>G9sus4</code>.","sec3BtnWalkdown":"▶ Bass Walkdown (C – G/B – Am – C/G – F)","sec4Tag":"4. Diatonic Scale Chords","sec4Chip":"Scale → Chords","sec4Title":"Which Chords Live Naturally Inside Any Key","sec4Lead":"Stack two thirds on every degree of a scale using <em>only its own notes</em> and a fixed pattern appears. It is <strong>the same in every major key</strong>, and likewise in every natural minor key. Uppercase numerals mean major, lowercase minor, ° diminished.","sec4KeyMajor":"C major","sec4KeyMinor":"A minor (natural)","sec4Quality":{"major":"major triad,","minor":"minor triad,","dim":"diminished triad,"},"sec4Seventh":"with the 7th","sec4MajorNote":"Two steps of the scale are only a semitone wide: E–F and B–C. That is why the lower third is sometimes major, sometimes minor.","sec4MinorNote":"The same keys as C major, starting from degree vi. In minor, v is often replaced by E major or E7: its G♯ leads back to the root as the leading tone.","sec4MajorDegrees":[{"roman":"I","name":"C","sub":"Cmaj7 • Maj","cls":"is-major","seq":"48:60,64,67"},{"roman":"ii","name":"Dm","sub":"Dm7 • Min","cls":"is-minor","seq":"50:62,65,69"},{"roman":"iii","name":"Em","sub":"Em7 • Min","cls":"is-minor","seq":"52:64,67,71"},{"roman":"IV","name":"F","sub":"Fmaj7 • Maj","cls":"is-major","seq":"53:65,69,72"},{"roman":"V","name":"G","sub":"G7 • Maj","cls":"is-major","seq":"55:67,71,74"},{"roman":"vi","name":"Am","sub":"Am7 • Min","cls":"is-minor","seq":"57:69,72,76"},{"roman":"vii°","name":"B°","sub":"Bm7♭5 • Dim","cls":"is-dim","seq":"59:71,74,77"}],"sec4MinorDegrees":[{"roman":"i","name":"Am","sub":"Am7 • Min","cls":"is-minor","seq":"45:57,60,64"},{"roman":"ii°","name":"B°","sub":"Bm7♭5 • Dim","cls":"is-dim","seq":"47:59,62,65"},{"roman":"III","name":"C","sub":"Cmaj7 • Maj","cls":"is-major","seq":"48:60,64,67"},{"roman":"iv","name":"Dm","sub":"Dm7 • Min","cls":"is-minor","seq":"50:62,65,69"},{"roman":"v","name":"Em","sub":"Em7 (or E7)","cls":"is-minor","seq":"52:64,67,71"},{"roman":"VI","name":"F","sub":"Fmaj7 • Maj","cls":"is-major","seq":"53:65,69,72"},{"roman":"VII","name":"G","sub":"G7 • Maj","cls":"is-major","seq":"55:67,71,74"}],"sec4BtnMajScale":"▶ Hear All 7 Degrees in C Major (I → vii° → I)","sec4BtnMinScale":"▶ Hear All 7 Degrees in A Minor (i → VII → i)","sec5Tag":"5. Extensions, Voicings & Voice Leading","sec5Chip":"9 • 11 • 13 & Voice Leading","sec5Title":"From Basic Shapes to Pro-Sounding Harmony","sec5ExtTitle":"9, 11 and 13: counting past the octave","sec5ExtText":"Keep counting past the octave (<code>8</code>) and you meet 2, 4 and 6 again as the <strong>9th</strong>, <strong>11th</strong> and <strong>13th</strong>. Up there they hardly clash with the root and add color instead.","sec5ExtLow":"low","sec5ExtHigh":"above","sec5MixTitle":"sus2, add9, 9 or maj9?","sec5MixText":"<code>sus2</code> replaces the 3rd, <code>add9</code> keeps it. With a 7th, its size decides: <code>C9</code> has the minor one, <code>Cmaj9</code> the major one. Tap a symbol to hear it.","sec5Guide":"<strong>Guide tones:</strong> the 3rd and 7th define almost the entire character of a seventh chord. Full voicings can leave out the perfect 5th, because it already rings in the overtones of the root.","sec5VoiceTitle":"Voice leading: short steps instead of leaps","sec5VoiceAria":"Voice leading","sec5VoiceJumpy":"Root positions only","sec5VoiceSmooth":"Short steps","sec5JumpyCaption":"The whole hand jumps: together the three voices travel {n} semitones.","sec5SmoothCaption":"The same chords: <strong>shared notes stay put</strong> (wide lines) and the others move to the nearest note. Together that is only {n} semitones, and the progression sounds calm and singable.","sec6Tag":"6. Lead-Sheet Cheat Sheet","sec6Chip":"Reading Symbols","sec6Title":"How to Read Chord Symbols Anywhere","sec6Intro":"The same chord is often written in several ways. The most common ones at a glance:","sec6Rows":[{"code":"C","meaning":"Major triad (1–3–5)"},{"code":"Cm · Cmin · C-","meaning":"Minor triad (1–♭3–5)"},{"code":"C7","meaning":"Dominant 7th (major + minor 7th: 1–3–5–♭7)"},{"code":"Cmaj7 · CΔ · CΔ7 · CM7","meaning":"Major 7th (major + major 7th: 1–3–5–7)"},{"code":"Cm7 · C-7","meaning":"Minor 7th (minor + minor 7th: 1–♭3–5–♭7)"},{"code":"C° · Cdim / C°7","meaning":"Diminished triad / Fully diminished 7th"},{"code":"Cø7 · Cm7♭5","meaning":"Half-diminished 7th (1–♭3–♭5–♭7)"},{"code":"C+ · Caug · C(♯5)","meaning":"Augmented triad (1–3–♯5)"},{"code":"Csus4 (Csus) · Csus2","meaning":"Suspended: 3rd replaced by 4th or 2nd"},{"code":"Cadd9 · C6 · C/E","meaning":"Added 9th (no 7th) · Major 6th · Slash bass E"}],"sec6Note":"<strong>Capital or lowercase M?</strong> <code>CM7</code> means <em>Major 7</em>, <code>Cm7</code> means <em>Minor 7</em>. In German and Central European charts, international <code>B</code> is usually written <code>H</code>, and <code>B♭</code> is written <code>B</code>. Choose your naming style in Settings.","sec7Tag":"7. Ear-Training Compass","sec7Chip":"4-Step Method","sec7Title":"How to Identify Chords Reliably by Ear","sec7Steps":["<strong>1. Core color:</strong> Does the chord sound bright (major), warm (minor), open (sus2/sus4) or tense (diminished/augmented)?","<strong>2. Fifth:</strong> Is it sturdy (perfect), narrow (♭5: diminished, half-diminished) or stretched (♯5: augmented)?","<strong>3. Seventh:</strong> Do you hear a fine shimmer (<code>maj7</code>), a forward pull (<code>7</code>) or a soft, round sound (<code>m7</code>)?","<strong>4. Inversion:</strong> Hum the lowest note. Does it feel like solid ground (<code>1</code>), a light 3rd (<code>3</code>) or a floating 5th (<code>5</code>)?"],"sec7JumpIntervals":"To Intervals →","sec7JumpCadences":"To Cadences & Harmony →","sec7JumpCircle":"To Circle of Fifths →","sec7JumpArranging":"To Arranging →"};
const PRODUCTION_REFERENCE_COPY_EN = {"sec1Tag":"1. Frequency Map","sec1Chip":"63 Hz → 12 kHz","sec1Title":"The Frequency Spectrum: Where Every Instrument Lives","sec1Lead":"Human hearing spans roughly <strong>20 Hz to 20 kHz</strong> — and we perceive pitch and frequencies <strong>logarithmically in octaves</strong>: every doubling (e.g. <code>125 Hz → 250 Hz → 500 Hz → 1 kHz</code>) sounds like an equal step up. That is why EQ trainers use <strong>pink noise</strong>: it carries equal energy per octave. Tap any band to hear its EQ boost in pink noise or its pure reference tone:","btnEqAb":"▶ EQ A/B","btnTone":"▶ Tone","bands":[{"hz":63,"title":"63 Hz • Sub-Bass","range":"20 – 80 Hz","desc":"Felt more than heard: deep kick weight, 808 sub and cinema rumble. Too much eats up headroom fast and booms on small speakers."},{"hz":125,"title":"125 Hz • Bass & Punch","range":"80 – 180 Hz","desc":"Warmth and physical punch of bass guitar, kick body and low male vocals. Decides whether the low end feels tight or bloated."},{"hz":250,"title":"250 Hz • Body / Mud","range":"180 – 350 Hz","desc":"Fullness for guitars, piano and vocals — yet the classic <strong>mud zone</strong> when too many tracks stack up. Gentle cuts clear a mix instantly."},{"hz":500,"title":"500 Hz • Wood & Boxy","range":"350 – 750 Hz","desc":"Woody warmth in acoustic instruments; overdone, a mix quickly sounds hollow, boxy or cardboard-like."},{"hz":1000,"title":"1 kHz • Core & Nasal","range":"750 Hz – 1.5 kHz","desc":"Central anchor of almost every melody — translates even on tiny phone speakers. Too much turns nasal or honky."},{"hz":2000,"title":"2 kHz • Presence & Attack","range":"1.5 – 3 kHz","desc":"Vocal clarity, pick attack, snare crack and focus. Human ears are especially sensitive in this zone."},{"hz":4000,"title":"4 kHz • Bite & Directness","range":"3 – 5.5 kHz","desc":"Consonants, guitar edge and upfront closeness. Use with care — too much causes ear fatigue quickly."},{"hz":8000,"title":"8 kHz • Brilliance & Sheen","range":"6 – 10 kHz","desc":"Crisp S-sounds (sibilance around 6–7 kHz), cymbal shimmer and fresh studio sheen on acoustic guitar and vocals."},{"hz":12000,"title":"12 kHz • Air","range":"10 – 16 kHz","desc":"Open, silky “air” above the entire mix — like cracking open a window without adding harshness."}],"sec2Tag":"2. Understanding EQ","sec2Chip":"Filters • Q Factor • Cut vs. Boost","sec2Title":"The 4 Filter Shapes and “Clean Up Before Coloring”","sec2Lead":"An <strong>equalizer</strong> is essentially a precise volume control for specific frequency regions. Once you know the four basic shapes, you can hear every move immediately:","sec2Items":["<strong>Low-Cut (High-Pass Filter):</strong> Removes everything below a cutoff frequency. The #1 cleanup tool in mixing — strips handling rumble and low-end clutter from vocals, guitars, strings and cymbals.","<strong>High-Cut (Low-Pass Filter):</strong> Softens everything above a cutoff frequency. Tames harsh tracks or gently tucks background pads farther back.","<strong>Bell Filter &amp; Q Factor:</strong> Boosts or cuts around one chosen frequency. The <strong>Q factor</strong> sets the width: a <em>low Q</em> (e.g. <code>0.7</code>) shapes broadly and musically; a <em>high Q</em> (e.g. <code>4–6</code>) works narrowly and surgically on specific resonances.","<strong>Low &amp; High Shelf:</strong> Lifts or lowers the entire bass or treble end smoothly like a plateau (e.g. a +2 dB “air” shelf above 10 kHz).","<strong>Cut Before Boost &amp; Masking:</strong> When two instruments fight for the same band (e.g. kick and bass around 80–120 Hz), gently <em>cutting</em> the supporting part almost always sounds cleaner than endlessly boosting the lead."],"sec2BtnLowcut":"▶ A/B: Low-Cut (380 Hz)","sec2BtnHighcut":"▶ A/B: High-Cut (1.15 kHz)","sec2BtnWideQ":"▶ A/B: Wide Q (0.75)","sec2BtnNarrowQ":"▶ A/B: Narrow Q (4.6)","sec2BtnCutMid":"▶ A/B: Mid Cut (−11 dB at 500 Hz)","sec3Tag":"3. Stereo Image & Panning","sec3Chip":"Left • Center • Right","sec3Title":"Creating Width Without Losing Stability","sec3Lead":"With <strong>panning</strong> we place instruments anywhere from hard left (<code>L 100%</code>) through center (<code>C 0%</code>) to hard right (<code>R 100%</code>). Listen on headphones or stereo speakers to hear the spread:","sec3LeftTitle":"What Belongs in the Center","sec3LeftText":"<strong>Kick, bass, snare and lead vocals</strong> form the solid spine down the middle. Low frequencies carry huge energy — panned hard to one side they feel off-balance and lose punch on mono systems.","sec3RightTitle":"What Can Spread Left &amp; Right","sec3RightText":"<strong>Rhythm guitars, piano/keys, backing vocals, percussion and counter-melodies</strong> open up space around the lead. Mirroring partners (e.g. guitar left, piano right) keeps the stereo balance even.","sec3Note":"<strong>Check Mono Compatibility:</strong> Club PAs, Bluetooth speakers and phones often sum left and right to <em>mono</em>. If an ultra-wide effect suddenly turns hollow or thin in mono, its phase components are canceling out.","sec3BtnMono":"▶ 1. Narrow Mono Mix (all centered)","sec3BtnStereo":"▶ 2. Wide Stereo Mix (Guitar L · Piano R)","sec3BtnPanSweep":"▶ 3. Pan Sweep (Left → Center → Right)","sec4Tag":"4. Front-to-Back Depth","sec4Chip":"Reverb • Delay • Direct Sound","sec4Title":"The Third Dimension: Close Up Front vs. Floating in Back","sec4Lead":"A vivid mix has three axes: <strong>height</strong> (frequencies), <strong>width</strong> (panning) and <strong>depth</strong> (front ↔ back). Our brain judges distance from three simple cues:","sec4Steps":["<strong>1. Dry vs. Wet (Reverb):</strong> The more direct, dry sound arrives, the closer the player feels. Heavy <em>reverb</em> immediately pushes a sound farther back into the room.","<strong>2. Brightness (High-Frequency Roll-Off):</strong> Air absorbs high frequencies over distance. A bright sound feels close; a gently darkened sound (high-cut) feels farther away.","<strong>3. Pre-Delay &amp; Delay Instead of Endless Reverb:</strong> A short <em>pre-delay</em> (20–50 ms before the reverb tail) keeps vocals upfront while adding space. Rhythmic <em>delays</em> often create cleaner depth than huge reverb washes."],"sec4BtnDry":"▶ Close & Direct (dry, upfront)","sec4BtnWet":"▶ Distant & Soft (quieter, lush reverb)","sec5Tag":"5. Dynamics, Compression & Headroom","sec5Chip":"Threshold • Ratio • Attack • Release","sec5Title":"Controlling Levels Without Crushing the Music","sec5Lead":"<strong>Dynamics</strong> are the distance between quiet and loud moments. A <strong>compressor</strong> works like an ultra-fast automatic fader that gently tames loud peaks so quiet details stay audible:","sec5Facts":[{"title":"Threshold","text":"The level (e.g. −18 dBFS) where the compressor starts acting. Anything quieter passes untouched."},{"title":"Ratio","text":"How strongly peaks above threshold are reduced: <code>2:1</code> is gentle, <code>4:1</code> firm, and <code>10:1+</code> behaves like a limiter."},{"title":"Attack","text":"How fast it grabs: <em>fast</em> (1–5 ms) smooths sharp transients; <em>slow</em> (20–40 ms) lets the initial punch come through."},{"title":"Release","text":"How quickly gain returns to normal — most musical when timed to breathe with the song’s groove."}],"sec5Headroom":"<strong>Headroom &amp; Digital Clipping (<code>0 dBFS</code>):</strong> In digital audio, <code>0 dBFS</code> is an absolute ceiling — anything above distorts harshly (clipping). Leave around <code>6 dB</code> of headroom while mixing; only a clean <strong>limiter</strong> at the end raises final loudness safely.","sec6Tag":"6. Monitoring & Ear Care","sec6Chip":"Fletcher-Munson & Breaks","sec6Title":"Why Quiet Listening Protects Both Your Ears and Your Mixes","sec6Steps":["<strong>The Loudness Trap (Fletcher-Munson Curve):</strong> At higher volumes, human ears automatically perceive more bass and treble. That is why “1 dB louder” almost always fools us into thinking it sounds better — always level-match A/B comparisons!","<strong>Check at Low Volume:</strong> Turn the mix down to quiet conversation level. If vocals, snare and main melody still read clearly, your balance works.","<strong>Ear Care &amp; Fresh Ears:</strong> After 30–45 minutes of focused listening, ears adapt to harsh highs or heavy bass. Just 5 minutes of real silence resets your perception — and protects your hearing for life."],"sec6JumpArticle":"Article: Core, Edge & Air →","sec6JumpPhysics":"To Physics & Sound →","sec6JumpArranging":"To Arranging →"};
const MELODY_REFERENCE_COPY_EN = {"sec1Tag":"1. Steps, Leaps & Contour","sec1Chip":"Why Melodies Stick","sec1Title":"What Makes a Melody Unforgettable","sec1Lead":"Singable melodies keep a simple balance: many <strong>steps</strong> to the neighboring note and a few well-placed <strong>leaps</strong>. In the picture, height shows pitch and length shows duration. Leaps of a fourth or more are drawn bold.","sec1Aria":"Type of melody","sec1Options":{"steps":"Steps + One Leap","leaps":"Leaps Only"},"sec1Captions":{"steps":"<strong>Steps carry the line, the leap marks the peak.</strong> The ear follows stepwise motion like natural speech. The upward leap opens the space, then steps in the opposite direction balance it.","leaps":"<strong>Every move is a leap.</strong> The line sounds restless and is hard to remember."},"sec1ShapeTitle":"Four Classic Contours","sec1ShapeAria":"Contour","sec1ShapeOptions":{"arch":"Arch","wave":"Wave","rise":"Ascent","fall":"Descent"},"sec1ShapeCaptions":{"arch":"<strong>Arch:</strong> rises to a peak and settles calmly. The timeless classic.","wave":"<strong>Wave:</strong> moves gently up and down.","rise":"<strong>Ascent:</strong> builds energy, for example into a chorus.","fall":"<strong>Descent:</strong> sounds like a sigh and releases tension."},"sec2Tag":"2. Motif, Variation & Sequence","sec2Chip":"3 Notes Become a Song","sec2Title":"Repetition With a Twist: The Secret Behind Earworms","sec2Lead":"A <strong>motif</strong> is the smallest recognizable musical idea, often just 3 to 5 notes with a catchy rhythm like the <em>da-da-da-daaa</em> of Beethoven’s Fifth. Good melodies do not keep adding new ideas, they <strong>develop one</strong>.","sec2Aria":"What happens to the motif","sec2Options":{"repeat":"Repetition","sequence":"Sequence","rhythm":"New Rhythm","climax":"Climax"},"sec2Captions":{"repeat":"<strong>Exact repetition:</strong> The ear loves recognition. Hearing the motif a second time already locks it into memory.","sequence":"<strong>Sequence:</strong> The same motif moves up one scale step each time, and it works downward just as well. This creates forward drive and stays familiar.","rhythm":"<strong>Rhythmic variation:</strong> The same pitches, first dotted, then syncopated with a rest. It sounds fresh and stays related.","climax":"<strong>Climax:</strong> On the third pass the melody breaks out of the pattern and reaches its highest note."},"sec3Tag":"3. Phrasing & Question–Answer","sec3Chip":"Antecedent • Consequent • Breath","sec3Title":"Musical Punctuation: Why Rests Matter as Much as Notes","sec3Lead":"Without rests, a melody sounds like a text with no periods or commas. Usually 2 or 4 bars form a <strong>phrase</strong>. Two phrases often behave like a <strong>question (antecedent)</strong> and an <strong>answer (consequent)</strong>.","sec3BtnQuestion":"▶ Question","sec3BtnAnswer":"▶ Answer","sec3BtnPeriod":"▶ Question and Answer","sec3Question":"Question","sec3Answer":"Answer","sec3Caption":"<strong>Both begin the same way, only the ending differs.</strong> The question stays suspended on a note of the dominant (V), often Re or Ti: a half cadence. The rest lets it sink in, gives the voice air and leaves room for a short fill. The answer lands on the root over I: an authentic cadence.","sec4Tag":"4. Chord Tones vs. Tension Tones","sec4Chip":"Melody Meets Harmony","sec4Title":"How Melody Notes Rub Against and Resolve Into the Chords","sec4Lead":"Over every chord, the notes of the scale play different roles. The colored lanes show the notes of C major: <code>1</code>, <code>3</code> and <code>5</code>. Outlined notes do not belong to the chord.","sec4Aria":"Melody notes over C major","sec4Options":{"chord":"Chord Tones Only","passing":"Passing Tone","leaning":"Appoggiatura"},"sec4Captions":{"chord":"<strong>Chord tones are stable anchors.</strong> When the melody lands on them, especially on strong beats, it sounds clear and grounded, but also plain.","passing":"<strong>Passing and neighbor tones:</strong> D connects C and E. F only steps away briefly and returns to E. Both usually fall on weak beats.","leaning":"<strong>Appoggiatura (leaning tone):</strong> A lands right on the strong beat outside the chord and only then resolves one step down to G. That brief friction creates longing."},"sec5Tag":"5. Song Forms & Dramatic Arc","sec5Chip":"Intro • Verse • Chorus • Bridge","sec5Title":"The Architecture of Complete Songs","sec5Lead":"A song joins contrasting sections into one arc. Tap a building block to see where it appears. The taller the block, the more tension, as a rough outline.","sec5Parts":[{"name":"Intro","role":"Opening & Mood","desc":"Sets tempo, key and sonic world — often introducing the main riff or chord loop before vocals enter."},{"name":"Verse","role":"Story & Setup","desc":"Tells the story and usually sits in a calmer, lower vocal range so there is room to climb later."},{"name":"Pre-Chorus","role":"Tension Ramp","desc":"A short 2–4 bar lift that tightens harmony and melody to maximize anticipation for the chorus."},{"name":"Chorus","role":"Peak & Hook","desc":"The emotional heart of the song: catchiest melody, often higher register, clear rhythm and fuller arrangement."},{"name":"Bridge","role":"Contrast & Turning Point","desc":"Deliberately breaks away after the 2nd chorus (new chords, new contour) so the final chorus hits hard again."},{"name":"Outro","role":"Resolution & Ending","desc":"Gently winds energy down, repeats the hook or lands on a memorable final chord."}],"sec5FormLink":"Musical Form","sec5Note":"Modern songs mostly follow the <strong>verse–chorus form</strong> shown above. Jazz standards, musicals and many Beatles songs (like “Yesterday”) use <strong>AABA form</strong>: the main theme twice, a contrasting middle section (bridge), then back.","sec5Aria":"Song section","sec5AabaTitle":"AABA: The Other Classic Form","sec6Tag":"6. Ear-Training Compass for Melodies","sec6Chip":"4-Step Method","sec6Title":"How to Remember and Transcribe Melodies Reliably","sec6Steps":["<strong>1. Contour first:</strong> Where does the line rise, fall or leap? Single notes come later.","<strong>2. Start and goal:</strong> After the reference cadence, on which degree (<code>Do, Mi, Sol …</code>) does the phrase begin, and where does it land?","<strong>3. Separate rhythm from pitch:</strong> Tap or speak the pattern first, then fill in the pitches.","<strong>4. Sing it silently:</strong> What you can sing back in your head is stored. Now you can check every note calmly."],"sec6JumpSolfege":"To Solfège & Degrees →","sec6JumpIntervals":"To Intervals →","sec6JumpRhythm":"To Rhythm & Meter →","sec6JumpArranging":"To Arranging →"};
const COUNTERPOINT_REFERENCE_COPY_EN = {"sec1Tag":"1. What Is Counterpoint?","sec1Chip":"Punctus contra punctum","sec1Title":"When Two Melodies Hold an Equal Conversation","sec1Lead":"<strong>Counterpoint</strong> comes from the Latin <em>punctus contra punctum</em>, “point against point” (point = note). Instead of one tune with accompaniment, <strong>two or more independent lines</strong> interweave. Each stays singable on its own, and together they form coherent harmony.","sec1Aria":"Texture","sec1Options":{"homo":"Homophony","poly":"Counterpoint"},"sec1Captions":{"homo":"<strong>One line leads (vertical thinking).</strong> The other parts sit underneath as chords. Ideal when the lyrics take center stage.","poly":"<strong>Two equal lines (horizontal thinking, polyphony).</strong> Each has its own contour and rhythm. The ear can follow one voice or both together."},"sec2Tag":"2. The 4 Types of Motion","sec2Chip":"The Voice-Leading ABC","sec2Title":"How Two Voices Can Move Relative to Each Other","sec2Lead":"When two voices move to the next note, there are <strong>four types of motion</strong>. They decide whether the voices fuse or stay independent. The numbers below name the interval: 3 is a third, 8 an octave.","sec2Aria":"Type of motion","sec2Options":{"contrary":"Contrary","oblique":"Oblique","parallel":"Parallel","similar":"Similar"},"sec2Captions":{"contrary":"<strong>One rises, the other falls</strong> (<em>motus contrarius</em>). The heart of counterpoint: the greatest independence and space.","oblique":"<strong>One holds, the other moves</strong> (<em>motus obliquus</em>). This brings calm and orientation and is the basis for suspensions.","parallel":"<strong>Same direction, same interval</strong> (<em>motus parallelus</em>). In thirds and sixths this sounds warm and full, in fifths and octaves the voices fuse too strongly.","similar":"<strong>Same direction, different interval</strong> (<em>motus rectus</em>), here alternating thirds and sixths. Used sparingly, it keeps the balance."},"sec3Tag":"3. Consonance & Parallel Fifths","sec3Chip":"Acoustics, Not Bureaucracy","sec3Title":"Why Parallel Fifths and Octaves Are Avoided in Counterpoint","sec3Lead":"The rules of counterpoint have one goal: <strong>every voice should stay clearly audible and independent.</strong> Compare two upper voices over the same lower voice.","sec3Aria":"Upper voice","sec3Options":{"fifths":"Parallel Fifths","contrary":"Contrary Motion"},"sec3Captions":{"fifths":"<strong>Always 5: the upper voice becomes a copy.</strong> The ear briefly fuses both lines into a single, hollow-sounding voice. Polyphony collapses.","contrary":"<strong>Each line keeps its own profile.</strong> One reaches its highest note while the other is at its lowest. Rhythm can separate them too: when one voice rests on a long note, the other may bloom."},"sec3OvertoneTitle":"Why Fifths Fuse","sec3OvertoneText":"Every note carries a series of overtones. The simpler the frequency ratio of two notes, the more of them coincide. Linked overtones coincide, shown in just intonation above C.","sec3Groups":{"perfect":"Perfect consonance","imperfect":"Imperfect consonance","dissonant":"Dissonance"},"sec3OvertoneLabel":"Overtones of {a} and {b}: {n} of the first {max} partials of {a} coincide with {b}","sec3OvertoneCaptions":{"perfect":"Many overtones coincide, so the notes fuse. That is why voices lose their independence when they move in parallel.","imperfect":"Only a little overlaps. Thirds and sixths sound warm and colorful while both voices stay distinct. They are the backbone of counterpoint, minor thirds and sixths included.","dissonant":"Nothing overlaps in this range. The friction brings life and forward pull. In strict style it is prepared, as a passing tone or a tied suspension, and resolves by step.","fourth":"A special case: acoustically, the fourth is a consonance. Above the lowest voice, strict style still treats it as a dissonance."},"sec4Tag":"4. The 5 Species of Fux","sec4Chip":"Gradus ad Parnassum (1725)","sec4Title":"Step by Step Toward Free Counterpoint","sec4Lead":"Johann Joseph Fux created a training method that Haydn, Mozart and Beethoven all studied. Over a calm given melody, the <strong>cantus firmus</strong>, the second voice becomes more agile in five levels (<em>species</em>). Circled numbers are dissonances.","sec4Species":[{"name":"1st Species","role":"1 : 1 • Note against note","desc":"One consonant note against every cantus firmus note. Sharpens your feel for contrary motion and clean interval choices."},{"name":"2nd Species","role":"2 : 1 • Two against one","desc":"Two half notes per cantus note. Introduces flowing rhythm and smooth weak-beat passing dissonances."},{"name":"3rd Species","role":"4 : 1 • Four against one","desc":"Four quarter notes per cantus note. Builds lively melodic arcs with passing and neighbor tones."},{"name":"4th Species","role":"Syncopations & Suspensions","desc":"A consonant note ties across the barline, briefly rubs as a dissonance (e.g. 7–6 or 4–3) and melts gently down by step."},{"name":"5th Species","role":"Florid Counterpoint","desc":"Blends all four species freely into an expressive, supple countermelody — real living music!"}],"sec4Aria":"Species","sec4Hint":"Listen for the brief friction on each new bass note: 7, then 6. This <strong>suspension</strong> effect gives chills from Palestrina and Bach to film scores.","sec5Tag":"5. Imitation, Canon & Fugue","sec5Chip":"One Idea, Many Voices","sec5Title":"When Voices Echo and Mirror Each Other","sec5Lead":"Counterpoint becomes especially dense when the voices pass on <strong>the same theme</strong>. When voice 2 picks up the motif shortly after voice 1, this is called <strong>imitation</strong>, often at the same pitch, an octave lower or a fifth higher.","sec5Aria":"Form of imitation","sec5Options":{"canon":"Canon","fugue":"Fugue"},"sec5Theme":"Theme","sec5Countersubject":"Countersubject","sec5Captions":{"canon":"<strong>Canon: the same melody, only later.</strong> The strictest form of imitation, kept up through the whole piece, as in “Frère Jacques”. In Pachelbel’s Canon, three violins form the canon over a repeating bass.","fugue":"<strong>Fugue: answer on the fifth.</strong> One voice introduces the theme (<em>dux</em>) alone. The next answers a fifth higher (<em>comes</em>) while the first spins its own countermelody (<em>countersubject</em>). Perfected by Johann Sebastian Bach."},"sec5TransformTitle":"Transforming a Theme","sec5TransformAria":"Transformation","sec5TransformOptions":{"inversion":"Inversion","retrograde":"Retrograde","augmentation":"Augmentation"},"sec5TransformCaptions":{"inversion":"<strong>Turned upside down:</strong> Every move up becomes the same move down, mirrored at the dashed line.","retrograde":"<strong>Played backwards:</strong> The last note comes first.","augmentation":"<strong>In slow motion:</strong> Every note lasts twice as long."},"sec6Tag":"6. Counterpoint Today & Listening Compass","sec6Chip":"From Bach to Pop & Film","sec6Title":"Where You Hear Counterpoint Every Day — and How to Track It","sec6Lead":"A <strong>walking bass</strong> in jazz, Paul McCartney’s bass lines with the Beatles, two answering guitars in rock, countermelodies in pop choruses or film music: the same principles apply everywhere.","sec6Steps":["<strong>1. Track one voice at a time:</strong> Silently sing the top line on the first listen, only the bass on the second.","<strong>2. Opening and closing:</strong> When the top line rises and the bass falls, you hear contrary motion bloom.","<strong>3. Feel suspensions:</strong> brief tension on strong beats that relaxes one step lower.","<strong>4. Use it yourself:</strong> Keep one voice calm when the melody is busy, and let it answer in the breathing gaps."],"sec6JumpMelody":"To Melody & Song Form →","sec6JumpIntervals":"To Intervals →","sec6JumpChords":"To Chords →","sec6JumpArranging":"To Arranging →"};
const INTONATION_REFERENCE_COPY_EN = {"sec1Tag":"1. What Is Intonation?","sec1Chip":"Cents & Fine Tuning","sec1Title":"More Than “Right or Wrong” — the Art of Hitting Pitch Cleanly","sec1Lead":"<strong>Intonation</strong> means landing squarely on a pitch in musical context — relative to a root, a chord or an ensemble, not just in isolation. Musicians measure fine pitch offsets in <strong>cents</strong>: 100 cents equal one semitone, and 1,200 cents equal one octave.","sec1LeftTitle":"Too low (flat, − cents)","sec1LeftText":"Sounds dull, heavy or “sagging”. In choirs, strings and winds this most often happens when breath support drops or during descending lines.","sec1RightTitle":"Too high (sharp, + cents)","sec1RightText":"Sounds pinched, strained or bright. Often caused by too much tension, air pressure or grip force — especially in high registers and loud passages.","sec1BtnFlat":"▶ Too low (−25 ct)","sec1BtnClean":"▶ In tune (0 ct)","sec1BtnSharp":"▶ Too high (+25 ct)","sec2Tag":"2. Hearing Acoustic Beating","sec2Chip":"Built-In Compass","sec2Title":"Why Your Ear Feels Out-of-Tune Notes as a “Wobble”","sec2Lead":"When two pitches are slightly out of tune, their sound waves alternately reinforce and cancel each other, creating a rhythmic pulsing called <strong>beating</strong>. The further apart they are, the faster the flutter. As the note slides into tune, the waves slow down and vanish into a steady glow. How fast also depends on pitch: at A4 (440 Hz), 30 cents give about 8 beats per second and 10 cents about 2.5 — an octave lower, only half as many.","sec2Facts":[{"name":"±30–35 ct (clear)","desc":"Fast, restless flutter — easy to spot and ideal for starting out."},{"name":"±15–20 ct (moderate)","desc":"Distinct pulsing, like a gentle tremolo riding over the sound."},{"name":"±5–10 ct (fine)","desc":"Slow, lazy swelling — the precision zone for choirs, orchestras and studio work."},{"name":"0 ct (locked in)","desc":"Calm radiance and open resonance — the pitch “clicks into place”."}],"sec2BtnFast":"▶ Fast flutter (+30 ct)","sec2BtnSlow":"▶ Slow wobble (+10 ct)","sec2BtnLocked":"▶ Locked in (0 ct)","sec3Tag":"3. Just vs. Equal Temperament","sec3Chip":"Why 5 : 4 Locks In","sec3Title":"In a Chord, “In Tune” Sounds Different From a Piano","sec3Lead":"A piano uses <strong>equal temperament</strong> (every semitone is exactly 100 cents) so all 24 keys work equally well. Voices, strings and wind instruments can adjust every note live and tune chords in <strong>just intonation</strong> so the overtones align without beating:","sec3Ratios":[{"name":"Octave (2 : 1)","offset":"0 ct","desc":"Identical in both systems — completely still, open and friction-free."},{"name":"Pure Fifth (3 : 2)","offset":"+2 ct","desc":"Just a tiny 2 cents wider than on a piano — the steady backbone of any ensemble."},{"name":"Major Third (5 : 4)","offset":"−14 ct","desc":"Noticeably lower than on a piano! In a major chord, that slight relaxation creates the warm, glowing lock-in."},{"name":"Minor Third (6 : 5)","offset":"+16 ct","desc":"Noticeably higher than on a piano — gives minor chords clear calm instead of muddy tension."}],"sec3Note":"<strong>Good to know for training:</strong> In the Intonation Trainer, <em>just intonation</em> against the drone or chord counts as “in tune” — just the way choirs, string quartets and wind sections tune in real life.","sec3BtnThirdEt":"▶ Equal-tempered major 3rd (+14 ct)","sec3BtnThirdJust":"▶ Just major 3rd (5 : 4)","sec3BtnChordCompare":"▶ Major chord: equal → just","sec4Tag":"4. Context-Sensitive Intonation","sec4Chip":"Harmony & Melody","sec4Title":"The Same Note Needs Different Micro-Tuning Depending on Its Role","sec4Lead":"Great intonation is never rigid — musicians constantly balance <strong>vertical</strong> (chordal) and <strong>horizontal</strong> (melodic) listening:","sec4Items":["<strong>Chord thirds (vertical):</strong> Relax major thirds slightly (−14 ct) in sustained major chords and lift minor thirds gently (+16 ct) in minor chords until the flutter disappears.","<strong>Leading tones (horizontal):</strong> In melodic lines, the leading tone (e.g. B moving to C) often leans slightly upward into its target note for expressive pull.","<strong>Root &amp; fifth as anchors:</strong> Bass and fifth build the harmonic floor. When they sit rock-solid, thirds and sixths slot in almost automatically.","<strong>Volume &amp; register:</strong> Crescendos and high notes easily push voices and instruments sharp — stay physically relaxed and listen downward toward the bass."],"sec4BtnChordSharp":"▶ Major chord: 3rd too sharp (+18 ct over just)","sec4BtnChordJust":"▶ Major chord: justly tuned","sec4BtnMinorJust":"▶ Minor chord: justly tuned","sec5Tag":"5. Common Real-World Traps","sec5Chip":"Voice, Strings, Winds","sec5Title":"What Different Instruments Watch Out For","sec5Lead":"Every instrument has its own intonation quirks — knowing them lets you adjust by ear in a split second:","sec5Tips":[{"name":"Voice &amp; Choir","desc":"Descending phrases and long held notes tend to sag flat; conversely, keep final major thirds relaxed instead of pushing them sharp."},{"name":"Strings (Violin, Cello …)","desc":"Use open strings as pure fifth references and hear the target pitch inwardly before shifting positions."},{"name":"Winds (Woodwinds &amp; Brass)","desc":"Embouchure, airflow and room temperature shift specific notes — practicing scales over a drone builds automatic reflex correction."},{"name":"Guitar &amp; Frets","desc":"Pressing too hard or pulling strings sideways bends notes sharp; fret just behind the wire with minimal finger pressure."}],"sec6Tag":"6. Practice Compass for Fine Ears","sec6Chip":"Training Strategy","sec6Title":"4 Steps to Confident Intonation","sec6Lead":"Fine intonation isn’t an innate gift — it’s trained familiarity. Just a few minutes a day against a steady reference noticeably sharpens your hearing:","sec6Steps":["<strong>1. Let the foundation settle first:</strong> Absorb the drone or chord for a moment before judging — listen for calm “lock-in” rather than an isolated pitch.","<strong>2. Hum softly along:</strong> When unsure, hum the reference and then the target note — your voice often feels immediately whether it wants to move up or down.","<strong>3. Use headphones at moderate volume:</strong> Especially at ±5–15 cents, subtle beating is far clearer on headphones than through tiny phone speakers.","<strong>4. Pair the Drone with the Trainer:</strong> Play or sing slow scales over the <em>Drone &amp; Reference Pitch</em> tool, then sharpen your judgment from Level 1 to 5 in the <em>Intonation Trainer</em>."],"sec6JumpIntervals":"To Intervals →","sec6JumpVocals":"To Voice &amp; Singing →","sec6JumpPhysics":"To Physics &amp; Sound →","sec6JumpTemperament":"Article: Temperament &amp; Comma →"};
const TABLATURE_REFERENCE_COPY_EN = {"sec1Tag":"1. Six Lines, Six Strings","sec1Chip":"High string on top","sec1Title":"A Picture of the Fretboard","sec1Lead":"<strong>Tablature</strong>, or <strong>tab</strong> for short, shows you where to put your fingers on the guitar. Each line stands for one string: the thin, high <strong>e string</strong> at the top, the thick, low <strong>E string</strong> at the bottom.","sec1Memory":"<strong>Picture this:</strong> Lay the guitar flat on your lap with the strings facing the ceiling. From where you sit, the high e string is now farthest away, so it is on top, just like in the tab.","sec1FigTitle":"C major chord: note by note, then together","sec1FigText":"From the left: A string at fret 3, D string at fret 2, open G string, {h} string at fret 1, open high e string. On the far right, all five sound at once.","sec1BtnSeq":"One by one","sec1BtnAll":"Together","sec1Points":["The letters on the left are the string names. Many tabs leave them out.","“TAB” at the start only tells you that this is tablature, not a staff with notes."],"sec2Tag":"2. Reading the Numbers","sec2Chip":"Frets, not fingers","sec2Title":"Every Number Is a Fret","sec2Lead":"The number tells you at which <strong>fret</strong> to press the string. Frets are the spaces between the metal bars on the neck. You count them from the head of the guitar.","sec2Points":["<strong>3</strong> means: press at fret 3. It does not say which finger to use.","<strong>0</strong> means open string: pluck it without pressing.","<strong>x</strong> means muted: you only touch the string, and it clicks.","<strong>Side by side</strong> means one after another, from left to right. <strong>Stacked</strong> means at the same time.","If a line has no number, you do not play that string."],"sec2FigTitle":"A short riff to read along","sec2FigText":"It starts like this: open A string twice, A string at fret 3, open D string. At the end, two strings sound at once. The marker shows where you are.","sec2Btn":"Play the riff","sec3Tag":"3. Tab, Chord Diagram or Notes?","sec3Chip":"Three ways to write it","sec3Title":"The Same A Minor Chord, Three Times","sec3Lead":"Here, the tab and the notes show the chord note by note. The chord diagram shows it all at once.","sec3Btn":"Listen","sec3TabTitle":"Tab","sec3TabText":"<strong>Shows</strong> string, fret and order. <strong>Missing:</strong> the note names and often the rhythm.","sec3GripTitle":"Chord diagram","sec3GripLabel":"A minor chord diagram, from the low E string: do not play, open, fret 2, fret 2, fret 1, open","sec3GripText":"<strong>Shows</strong> the whole shape. The strings run vertically with the low E string on the left, and x means do not play. <strong>Missing:</strong> order and rhythm.","sec3NotesTitle":"Notes","sec3NotesText":"<strong>Show</strong> pitch and length, for any instrument. <strong>Missing:</strong> which string to play the note on.","sec3Tool":"The fretboard can show any chord as a tab too. Just tap “As Tab” there.","sec4Tag":"4. Rhythm in Tab","sec4Chip":"Sometimes there, sometimes not","sec4Title":"Same Numbers, Different Rhythm","sec4Lead":"The numbers tell you what to play, but not how long it lasts. You will come across three solutions:","sec4Points":["<strong>No rhythm:</strong> Many tabs on the internet look like this. The spacing of the numbers is a hint at best.","<strong>Stems on the tab:</strong> Strokes and beams sit right at the numbers or below the lines.","<strong>Notes above:</strong> The staff shows the rhythm, the tab shows where to play it."],"sec4LegendTitle":"How Lauscher writes it","sec4LegendText":"From the left: <strong>quarter note</strong> with a stem, two <strong>eighth notes</strong> with a beam, <strong>half note</strong> with a circle and stem, <strong>whole note</strong> with a circle and no stem. There is no fixed rule, and other books write it differently.","sec4ATitle":"Rhythm A","sec4AText":"Two quarter notes, two eighth notes, one quarter note.","sec4ABtn":"Play rhythm A","sec4BTitle":"Rhythm B","sec4BText":"Four eighth notes, then a half note.","sec4BBtn":"Play rhythm B","sec4Tip":"<strong>Tip:</strong> Listen first, then play. Once the sound is in your ear, the tab only has to show you where to find it.","sec4Article":"Article: Is This Tab Right? →","sec5Tag":"5. Playing Symbols","sec5Chip":"In print and online","sec5Title":"How a Note Is Played","sec5Lead":"Symbols at the numbers tell you the technique. The picture shows the printed sign, and next to the name you see how internet tabs write it.","sec5Hammer":"Pluck only the first note. For the second, hammer a finger down onto the string.","sec5Pull":"Pluck only the first note. Then pull the finger off, and the lower note sounds.","sec5Slide":"The finger slides along the string to the next number, up or down.","sec5Bend":"Push the string sideways until the pitch rises. ½ means one semitone higher.","sec5Vibrato":"The fretting finger moves the string slightly, and the note wavers.","sec5Palm":"The side of your picking hand rests lightly on the strings at the bridge. The sound is short and muffled.","sec5MuteName":"Muted note","sec5Mute":"The fretting hand only touches the string. You hear a click, not a clear note.","sec5Note":"Internet tabs are not consistent. There is often a key to the symbols at the beginning or end.","sec6Tag":"6. Tuning and Capo","sec6Chip":"Usually at the top","sec6Title":"Tune First, Then Play","sec6Lead":"If nothing is noted, the tab uses <strong>standard tuning</strong>, from low to high: E A D G {h} e. A different tuning or a capo is usually noted at the start of the tab.","sec6FigTitle":"Drop D","sec6FigText":"The low E string is tuned down a whole step to D. You can then play powerful chords on the three lowest strings with just one finger.","sec6Points":["<strong>With a capo,</strong> the numbers count from the capo: 0 is the string starting at the capo, 2 is the second fret after it.","With the capo at fret 2, everything sounds two semitones higher. The numbers stay the same."],"sec7Tag":"7. Bass and Other Instruments","sec7Chip":"Lines = strings","sec7Title":"Four Strings, Four Lines","sec7Lead":"Many plucked instruments use tabs, usually with one line per string. A <strong>bass</strong> tab has four: the high G string at the top, the low E string at the bottom.","sec7FigTitle":"Bass line in C major","sec7FigText":"On a phone, headphones make the low notes easier to hear.","sec7Btn":"Play the bass line","sec7Points":["<strong>Ukulele:</strong> also four lines, from the bottom G C E A. The G is usually tuned high, so the bottom line is not the lowest string.","<strong>One octave lower:</strong> Guitar and bass sound one octave lower than their notes are written. For tabs this makes no difference, because they show where to play."],"linkTitle":"Tabs for Guitar and Bass","linkText":"Besides notes, there is tablature: lines stand for strings, numbers for frets.","linkBtn":"Theory: Tablature →"};
const SOLFEGE_STEPS_EN = [{"syllable":"Do","degree":"1st Degree (Tonic Root)","semitones":0,"resolvePath":[0],"resolveDesc":"Already resting at home on Tonic (Do repeats to confirm stability)","color":"sage","character":"Rock solid, peaceful, arrival home","desc":"Every other scale degree borrows its tension solely from its relationship to Do. When a melody settles onto Do, your ear exhales."},{"syllable":"Re","degree":"2nd Degree (Supertonic)","semitones":2,"resolvePath":[2,0],"resolveDesc":"Resolves downward to Tonic: Re → Do","color":"peach","character":"Floating, inquisitive, in motion","desc":"Re sits comfortably between Do and Mi. Stopping a phrase on Re sounds open and questioning — it naturally leans one step down into Do."},{"syllable":"Mi","degree":"3rd Degree (Major 3rd)","semitones":4,"resolvePath":[4,2,0],"resolveDesc":"Steps gently down the scale: Mi → Re → Do","color":"sage","character":"Warm, luminous, comforting, stable","desc":"Mi defines the major quality of the key. Heading back home, it glides peacefully through Re down to the tonic Do."},{"syllable":"Fa","degree":"4th Degree (Subdominant)","semitones":5,"resolvePath":[5,4,2,0],"resolveDesc":"Resolves downward to Tonic: Fa → Mi → Re → Do","color":"peach","character":"Weighty, serious, pulled downward","desc":"Fa sits just one semitone above Mi! That tight step creates strong downward gravity: Fa drops into Mi first and walks home through Re to Do."},{"syllable":"Sol","degree":"5th Degree (Dominant)","semitones":7,"resolvePath":[7,9,11,12],"resolveDesc":"Climbs upward to upper Tonic: Sol → La → Ti → Do","color":"sage","character":"Radiant, open, strong, second anchor","desc":"From Sol upward, the upper half of the octave climbs toward high Do (Sol → La → Ti → Do)."},{"syllable":"La","degree":"6th Degree (Relative Minor Root)","semitones":9,"resolvePath":[9,11,12],"resolveDesc":"Climbs upward to upper Tonic: La → Ti → Do","color":"lilac","character":"Lyrical, tender, a touch bittersweet","desc":"La is also the root of the relative minor key. In functional major listening, La rises through the leading tone Ti into bright upper Do."},{"syllable":"Ti","degree":"7th Degree (Leading Tone)","semitones":11,"resolvePath":[11,12],"resolveDesc":"Direct leading-tone resolution up: Ti → Do","color":"peach","character":"Magnetic, urgent, yearning upward","desc":"Ti leans just one semitone beneath upper Do. No other note in the scale craves resolution as intensely as Ti → Do!"}];
const SOLFEGE_STEPS_MINOR_EN = [{"syllable":"Do","degree":"1st Degree (Tonic Root)","semitones":0,"resolvePath":[0],"resolveDesc":"Already resting on the minor tonic (Do repeats to confirm stability)","color":"sage","character":"Serious home, dark point of rest","desc":"In minor, Do is still the root everything falls back to. The minor triad Do – Me – Sol colors this home darker and more serious than in major."},{"syllable":"Re","degree":"2nd Degree (Supertonic)","semitones":2,"resolvePath":[2,0],"resolveDesc":"Resolves downward to Tonic: Re → Do","color":"peach","character":"Restless, searching, like a sigh","desc":"Re sits a whole step above Do. With the lower Me right above it, Re feels tighter and more restless in minor – it sinks back into Do."},{"syllable":"Me","degree":"♭3rd Degree (Minor 3rd)","semitones":3,"resolvePath":[3,2,0],"resolveDesc":"Steps down the scale: Me → Re → Do","color":"lilac","character":"Melancholic, dark and warm, thoughtful","desc":"Me is the minor third that makes the key minor – exactly one semitone below Mi in major. This single note colors the whole sound sad or reflective."},{"syllable":"Fa","degree":"4th Degree (Subdominant)","semitones":5,"resolvePath":[5,3,2,0],"resolveDesc":"Resolves downward to Tonic: Fa → Me → Re → Do","color":"peach","character":"Heavy, mournful, pulled downward","desc":"In minor, Fa sits a whole step above Me. It carries the minor subdominant (iv) and sinks through Me and Re back to Do."},{"syllable":"Sol","degree":"5th Degree (Dominant)","semitones":7,"resolvePath":[7,8,10,12],"resolveDesc":"Climbs upward to upper Tonic: Sol → Le → Te → Do","color":"sage","character":"Stable, open, second anchor","desc":"The fifth is the same in major and minor. From Sol, the line climbs through the upper half of the minor scale to high Do."},{"syllable":"Le","degree":"♭6th Degree (Minor 6th)","semitones":8,"resolvePath":[8,10,12],"resolveDesc":"Climbs upward to upper Tonic: Le → Te → Do","color":"lilac","character":"Longing, aching, dramatic","desc":"Le sits only a semitone above Sol, so it pulls strongly back down (Le → Sol) – typical of mournful minor melodies. Here you hear the way up through Te to high Do."},{"syllable":"Te","degree":"♭7th Degree (Minor 7th)","semitones":10,"resolvePath":[10,12],"resolveDesc":"Resolves upward to upper Tonic: Te → Do","color":"peach","character":"Soft, modal, no leading-tone pressure","desc":"Te sits a whole step below upper Do, so it pushes far less than Ti in major. For a strong ending, harmonic minor raises this degree back to Ti – you hear it in the major V chord of the cadence."}];
const KNOWLEDGE_ARTICLES_EN = [{"id":"art-why-ear-training","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 8.5a6 6 0 1 1 11.4 2.5c-.6 1.3-1.4 1.9-1.9 3.1-.4 1-.5 2.4-1.7 3.2A2.5 2.5 0 0 1 10 15\"/><path d=\"M10.5 8.5a2.2 2.2 0 0 1 4 1.2c0 .9-.6 1.4-1 2.2\"/><path d=\"M19.5 6.5a8 8 0 0 1 0 7\"/></svg>","badgeClass":"badge-sage","title":"Why Train Your Ear?","subtitle":"What trained ears unlock, who it helps most, and how to begin","tag":"Foundations & Motivation","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Why Ear Training?</span>
        <h2>The Bridge Between Your Imagination and Your Music</h2>
        <p class="article-lead">
          You’ve probably felt this before: you hear a catchy melody in your head or play a favorite track, yet at your instrument you fumble around searching for the right notes. <strong>Ear training</strong> wires those two worlds together so patterns, harmonic tension, and groove make instant sense by sound.
        </p>

        <h3>What Concrete Skills Does Ear Training Give You?</h3>
        <ul class="article-steps-list">
          <li><strong>Pick up melodies &amp; songs by ear faster:</strong> Instead of trial-and-error guessing every single note, you recognize leaps (<em>“That’s a Perfect 5th up!”</em>) and familiar progressions (<em>“That’s I–V–vi–IV!”</em>).</li>
          <li><strong>Play freer, improvise &amp; write songs:</strong> Once you recognize how a Subdominant, leading tone, or syncopation feels, jamming, songwriting, and DAW arranging flow straight from your ideas.</li>
          <li><strong>Better pitch &amp; tighter ensemble locking:</strong> You notice sooner whether you’re truly in tune, how two voices blend, and where the pocket sits inside a band.</li>
          <li><strong>Hear sheet music &amp; chord charts silently in your mind:</strong> Lead sheets stop being ink on paper — you hear what comes next before you ever play a key.</li>
        </ul>

        <h3>Who Benefits From This Training?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Beginners &amp; Curious Listeners (Ages 8+)</h5>
            <p>You don’t need years of formal lessons or fluent sight-reading. Learn through curious listening and direct comparison, building real musical intuition from day one.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Instrumentalists &amp; Singers</h5>
            <p>Great if you play guitar, piano, winds, or sing and want to rely less on sheet music while tuning deeper into band and choir harmony.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Songwriters, Beatmakers &amp; Producers</h5>
            <p>Sharpens DAW workflow for spotting chord loops, bass movement, drum grooves, and frequency balance across kick, snare, and percussion.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Advanced Musicians &amp; Exam Prep</h5>
            <p>Work up to tritone substitutions, all chromatic intervals, odd meters, surgical pink-noise EQ bands, and key changes in Solfège.</p>
          </div>
        </div>

        <h3>The Biggest Myth: Do You Need “Perfect Pitch”?</h3>
        <p>
          <strong>Not at all!</strong> Absolute/perfect pitch (naming an isolated note with zero context) is rare — and barely needed in everyday music-making. Almost all real music thrives on <strong>relative (functional) pitch</strong>: how pitches and chords behave <em>in relation to each other</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Instant Proof: Your Ear Already Hears Context</h4>
          <p>Whether in C Major or F Major, as soon as a key is set, your ear naturally feels the Dominant’s urge (<strong>V</strong>) and the relief of coming home to Tonic (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Hear Authentic Cadence (I – IV – V7 – I)</button>
        </div>

        <h3>How to Improve Steadily (The 10-Minute Habit)</h3>
        <ul class="article-steps-list">
          <li><strong>Short and frequent wins:</strong> 5 to 10 focused minutes four times a week beats one two-hour Sunday marathon every time.</li>
          <li><strong>Engage your body:</strong> Hum the target pitch softly, tap the pulse with your foot, and compare <strong>Your pick</strong> with <strong>Target</strong> after a miss.</li>
          <li><strong>Curiosity over pressure:</strong> Every wrong guess teaches just as much as a bullseye — side-by-side comparison is what rewires your ear.</li>
        </ul>
      </div>
    `},{"id":"art-talking-about-music","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z\"/><path d=\"M9.5 10v3\"/><path d=\"M12.5 8.5v6\"/><path d=\"M15.5 10.5v2\"/></svg>","badgeClass":"badge-peach","title":"How Do We Talk About Music?","subtitle":"Sharing feelings, imagery & impressions simply — zero music theory needed","tag":"Listening & Dialogue","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Perception &amp; Expression</span>
        <h2>Talking About Music Without Notes, Chords, or Jargon</h2>
        <p class="article-lead">
          A piece of music moves you, puts you on edge, or paints a vivid scene in your mind — yet the second someone asks, <em>“So what did you think?”</em>, all that comes out is a helpless <em>“Kind of nice”</em> or <em>“Not really my thing.”</em> Why is putting musical experience into words so tricky — and how do we make it effortless?
        </p>

        <p>
          Many people hold back because they assume you need note names, theory labels, or instrument trivia just to join the conversation. You don’t. Whether you’re chatting with friends, sitting in a lesson, or singing in a rehearsal, good dialogue rarely needs the technical <strong>why</strong>. What matters is the <strong>what</strong>: What lands in your ears? What shifts inside your body? How does the sound evolve from start to finish?
        </p>

        <div class="k-song-ref">
          <strong>Worth remembering:</strong> Even seasoned conductors, film composers, studio engineers, and choir directors rely heavily on <em>sensory imagery and physical metaphors</em> every day. Saying <em>“The opening feels like thick fog, then halfway through a window suddenly opens”</em> communicates far more than dry technical labels.
        </div>

        <h3>1. The Golden Shift: From Judgment to Perception</h3>
        <p>
          Blanket verdicts like <em>“boring”</em>, <em>“weird”</em>, or <em>“amazing”</em> shut conversations down because they tell the other person nothing about what actually reached you. Sharing a <strong>perception</strong> opens the door instead. This simple 3-step bridge works anywhere:
        </p>
        <ul class="article-steps-list">
          <li><strong>Where in the piece?</strong> Anchor the moment in time: <em>“Right at the start”</em>, <em>“When it swells in the middle”</em>, <em>“Just before the ending”</em>, or <em>“At that sudden drop.”</em></li>
          <li><strong>What hits me there?</strong> Speak gently from your own experience: <em>“To me it feels…”</em>, <em>“My ears notice…”</em>, <em>“Right there I feel a pull…”</em></li>
          <li><strong>What everyday image matches?</strong> Borrow ordinary words from space, light, touch, or motion: <em>“tight”</em>, <em>“warm”</em>, <em>“rushed”</em>, <em>“like finally exhaling.”</em></li>
        </ul>

        <h3>2. Six Everyday Dimensions of Listening</h3>
        <p>
          You don’t need a thick glossary. Almost anything you experience while listening fits cleanly into six sensory areas everyone instinctively understands:
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>A. Mood &amp; Emotional Shade</h5>
            <p>Look just past plain “happy vs. sad”: Does it feel <em>comforting, wistful, yearning, proud, playful, restless, fragile, solemn, wry, grounded, reconciling</em>, or <em>bittersweet</em>? Naming mixed feelings works wonders: <em>“Bright on the surface, yet tired underneath.”</em></p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>B. Space, Closeness &amp; Density</h5>
            <p>How crowded or intimate does the moment feel? Helpful contrasts: <em>tight, packed, heavy, crowded, dense</em> vs. <em>wide, airy, transparent, sparse, delicate</em> — or <em>whisper-close at your ear</em> vs. <em>distant, echoing across a vast hall</em>.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>C. Color, Temperature &amp; Texture</h5>
            <p>Imagine touching or seeing the sound: Is it <em>warm, golden, velvety, matte, earthy, smoky, soft</em> — or <em>cool, glassy, silvery, bright, glaring, sharp, grainy, brittle, metallic</em>? Weight helps too: <em>anchored like stone</em> vs. <em>feather-light</em>.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>D. Motion, Energy &amp; Pull</h5>
            <p>Notice how your body wants to respond: <em>driving forward, bouncing, dragging, stumbling, swaying, circling, breathless, laid-back, hesitant</em>. Ask: <em>Does it push me ahead, rock gently, or stop time altogether?</em></p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>E. Arc, Tension &amp; Breath</h5>
            <p>Music tells a tiny unfolding story: <em>gathering momentum, waiting, tipping point, sudden release, retreat, lingering echo, an unanswered question, coming home</em>. Phrases like <em>“I hold my breath there”</em> or <em>“the weight drops away”</em> always land clearly.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>F. How Voices Interact</h5>
            <p>Even without naming instruments, you can describe roles: <em>“One line steps forward to speak while the rest forms a soft cushion”</em>, <em>“like tossing a ball back and forth”</em>, <em>“moving as one solid block”</em>, or <em>“talking past each other.”</em></p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Sound Check: Hear Contrasting Words Directly</h4>
          <p>Ignore theory for ten seconds — just notice which <strong>everyday sensation</strong> pops into your mind on each pair:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-dense">▶ Tight &amp; crowded</button>
            <button class="btn-tool" data-play-custom="talk-open">▶ Wide &amp; airy</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-warm">▶ Warm &amp; cushioned</button>
            <button class="btn-tool" data-play-custom="talk-sharp">▶ Bright &amp; pointed</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-drive">▶ Driving ahead</button>
            <button class="btn-tool" data-play-custom="talk-float">▶ Floating &amp; still</button>
          </div>
        </div>

        <h3>3. What Helps Conversations Flow — and What Blocks Them</h3>
        <p>
          Certain habits quietly stall musical dialogue or trigger misunderstandings — especially between listeners with different backgrounds.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Unhelpful &amp; Blocking</h5>
            <p><strong>Empty pass/fail labels:</strong> “Good / bad / cheap / professional / unmusical.” They pass a verdict while leaving others guessing what you actually heard.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Clear &amp; Inviting</h5>
            <p><strong>Describe the shift:</strong> “The gentle start drew me right in, though halfway through it started feeling a bit rushed and glaring to me.”</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Guesswork Buzzwords</h5>
            <p>Dropping words like “wrong”, “atonal”, “clipping”, or “too dynamic” when you really mean “it rubs harshly”, “feels too harsh”, or “misses warmth” — pros often attach strict technical meanings to those terms.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Honest Everyday Imagery</h5>
            <p>Stay natural: “I don’t know the fancy term, yet right there it feels like two edges rubbing together before softening out again.”</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Personal Attacks &amp; Stereotypes</h5>
            <p>“No feeling at all” or “Sounds like elevator music / pure commercial fluff.” Putting labels on people or genres shuts curiosity down immediately.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Name the Texture &amp; Contrast</h5>
            <p>“For me the passage flows so smoothly and evenly that I find myself wishing for one small surprise or rough edge to grab onto.”</p>
          </div>
        </div>

        <h3>4. Phrase Translator: From “Sort Of…” to Vivid Clarity</h3>
        <p>
          Often you’re just one concrete image away from turning a vague hunch into something everyone gets right away:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Instead of: “Sounds kinda weird / off.”</strong>
              <span>Try: “Something rubs uncomfortably for me there — restless, almost like briefly losing balance.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Instead of: “Super boring.”</strong>
              <span>Try: “It stays in the exact same emotional room for a long stretch; I keep waiting for a spark or shift.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Instead of: “Just awesome!”</strong>
              <span>Try: “That transition opens out so wide it feels like finally stepping into fresh air.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Instead of: “It’s somehow too fast.”</strong>
              <span>Try: “To me things pile on top of each other there — it feels hurried even if the beat stays steady.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Instead of: “Too loud / annoying!”</strong>
              <span>Try: “In the louder passage everything crowds together and feels bright and piercing on my ears.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Instead of: “Just sad music.”</strong>
              <span>Try: “Not tragic — more quiet, reflective, and softly comforting, like dusk settling in.”</span>
            </div>
          </div>
        </div>

        <h3>5. Everyday Tips by Situation</h3>
        <ul class="article-steps-list">
          <li><strong>After a concert or listening with friends:</strong> Swap <em>“Did you like it?”</em> for warmer prompts like <em>“Which moment stayed with you?”</em>, <em>“What weather or movie scene fits that piece?”</em>, or <em>“Where did it grab you — and where did you drift away?”</em></li>
          <li><strong>In choir, band, or lessons:</strong> Reflect what is already working before asking for change (<em>“The opening sounds wonderfully hush and intimate — on the return I’d love even more glow and lift”</em>). And as a learner, never hesitate to say <em>“It feels tight / heavy / rushed to me there”</em> — great teachers can translate that sensory clue straight into helpful action.</li>
          <li><strong>When two listeners hear completely different things:</strong> Where you feel <em>peace</em>, someone else may hear <em>loneliness</em>. Personal memories, mood, and background always listen alongside our ears — comparing those honest impressions is what makes talking about music rich.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Pocket Cheat Sheet (4 Easy Questions Anywhere)</h4>
          <p>Whenever words run dry, pick just <strong>one</strong> of these four lenses:</p>
          <ul class="article-steps-list">
            <li><strong>Color &amp; Mood:</strong> Warm, soft, and dark — or bright, cool, and crisp?</li>
            <li><strong>Space:</strong> Tight and close-up — or wide, open, and airy?</li>
            <li><strong>Motion:</strong> Pushing forward, swaying, stumbling — or floating still?</li>
            <li><strong>Turning Point:</strong> Which single moment flips the feeling of the piece?</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-musical-form","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-melody",{size:24}):"","badgeClass":"badge-sage","title":"Musical Form","subtitle":"Hear how sections fit together in binary, ternary, rondo and variation forms","tag":"Listening to structure","extraCopy":{"sentence":["The sentence builds momentum","A sentence can begin with the same three notes. In music, this is a way of building a melody. The idea is repeated straight away, often at a different pitch. Then the building blocks get shorter and push towards the cadence. A period asks and answers, a sentence heads for a goal.","▶ Hear the sentence"],"strophic":["Strophic song","Each verse brings new words, but the music stays the same. After one verse you can already sing along. Many folk songs work this way, and so does Schubert’s “Heidenröslein”."],"through":["Through-composed","Here every section gets music of its own. This lets a song follow its story step by step, as in Schubert’s “Erlkönig”. There, the pounding piano holds everything together. Listen at each boundary: does anything familiar come back?"],"bar":["Bar form AAB","Two matching sections, called Stollen, lead to a new third one, the Abgesang. German minnesingers built their verses this way, and so did many later chorales, such as “Wachet auf, ruft uns die Stimme”. Unlike AABA, the music ends with B here."],"blues":["Twelve-bar blues","Many blues verses follow AAB too, here as three lines of four bars each. The first line is repeated, the third one answers. Underneath, the chords move between the first, fourth and fifth degrees: I, IV and V. Listen to the start of each line. The second begins on IV, the third on V."],"aaba":["AABA song form","Many jazz standards follow this plan, and so does “Yesterday” by the Beatles. The theme A comes twice, until it sticks in your ear. Then B, the bridge, brings something new and leaves the ending open. Hum what should come next before A returns. Each section often lasts eight bars. Here it is just two."],"verseChorus":"Pop and rock songs mostly alternate between verse and chorus. Each verse has new words, while the chorus returns with the same ones. Read here how the intro, pre-chorus and bridge fit in:","sonataKey":"Here is a whole movement in miniature. 1 is the primary theme, 2 is the secondary theme and the arrow is the transition. 1′ is the primary theme transformed.","sonataCompare":"The long note in the primary theme is C, the home note. Play the exposition and the recapitulation back to back and hum it at the end of each. In the exposition, the secondary theme ends on a different note, G. In the recapitulation you meet your C again, an octave lower."},"render":() => renderMusicalFormArticle({
      heading: "When does the opening come back?",
      lead: "Musical form is the way the sections of a piece fit together. Hum the opening, then listen for repetition, variation and contrast. What comes back exactly as you remember it? What changes? What sounds entirely new?",
      periodTitle: "From motif to period",
      period: "A motif is a short, distinctive idea. Several motifs can form a phrase you could sing in one breath. Listen for the same three notes at the start of each half of this period. The antecedent leaves a question hanging. The consequent answers with a stronger cadence.",
      periodPlay: "▶ Hear the question and answer",
      letters: "We use letters for larger sections. The first is A. If it returns unchanged, write A again. A modified return is A′ and a new section is B. Each section in these miniatures lasts two bars.",
      binary: ["Binary form", "A rises in two leaps and returns to its starting note. B starts high and descends in three longer notes. Here the music ends with B."],
      ternary: ["Ternary form", "The opening is the same. As B ends, hum the first notes of A. This time the whole opening section comes back, framing the middle."],
      rondo: ["Rondo", "A keeps coming back as the refrain. Different episodes alternate with it. Can you spot C by its three quick repetitions of a low note?"],
      variations: ["Theme and variations", "The theme A is still audible in each variation. Only the rhythm changes in A′. Extra notes fill in leaps in A″. Listen for the first and last notes."],
      sonataTitle: "Sonata form",
      sonata: "A sonata can have several movements. Sonata form describes the shape of a single movement. Listen for the key in which a familiar theme returns.",
      stages: [
        ["Exposition", "The primary theme might begin in C major. A transition leads to the secondary theme, here in G major."],
        ["Development", "A short motif travels through different keys. You might recognize it by its rhythm alone."],
        ["Recapitulation", "The primary theme returns. Now the secondary theme is in the home key of C major too. A coda may round off the movement."]
      ],
      tipTitle: "Map a piece by ear",
      tip: "Write a row of letters for a favorite song. On the first listen, mark boundaries at pauses or strong cadences. Listen again to check whether each boundary brings new music. If the words change but the tune stays the same in the next verse, keep the same letter.",
      more: "Melody & Song Form"
    })},{"id":"art-music-history","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("nav-knowledge",{size:24}):"","badgeClass":"badge-lilac","title":"Music History & Periods","subtitle":"Seven stops from the Middle Ages to today, with listening examples and works to explore","tag":"Listening & Learning","render":() => renderMusicHistoryArticle({
      heading: "How many voices can you hear?",
      lead: "Play the first two examples back to back. The tune stays the same. What changes when a second voice joins in?",
      examples: "The dates are a rough guide to Western art music. Styles overlap. The buttons play short examples written for this article. The listed works are suggestions for further listening.",
      since: "Since 1945",
      listen: "Try listening to",
      medieval: ["Middle Ages", "Hildegard of Bingen wrote chants for worship in her monastery. Even if many people sing the same tune together, you hear a single melodic line. This is monophony. Music with several independent parts also developed in the Middle Ages.", "One melody"],
      renaissance: ["Renaissance", "Printed music helped pieces travel far and wide. In the motets of Josquin des Prez, voices pick up ideas from one another. Hear how the lower voice echoes the start of the higher one. This is imitation.", "Two voices"],
      baroque: ["Baroque", "The first public opera houses opened in Venice. From Vivaldi to Bach, composers often used a basso continuo. Instruments such as the harpsichord or lute played chords over a bass line. Here a short figure moves down in steps above the bass. This is a sequence.", "Sequence"],
      classical: ["Viennese Classicism", "Haydn, Mozart and Beethoven shaped concert life in Vienna. Listen for the broken chords in the accompaniment. The melody above them starts the same way twice. Which ending sounds like a question and which like an answer?", "Question and answer"],
      romantic: ["Romantic period", "In salons and concert halls, pianists made melodies sing. Clara Schumann and Frédéric Chopin both performed as pianists. Follow the top voice as it falls in semitones before rising again at the end.", "Chromatic line"],
      modern: ["Early modernism", "Composers in Paris experimented with tone color and rhythm. Stravinsky’s ballet The Rite of Spring is full of unexpected accents. Count eight even beats here. The accents group them into two sets of three and one of two.", "Accents 3 + 3 + 2"],
      contemporary: ["Postwar music to today", "Electronic music, minimalism and many other styles coexist. Steve Reich works with repeating patterns. Caroline Shaw mixes singing, speech and whispers in Partita for 8 Voices. In this example the pattern gains a note with each repeat.", "Growing pattern"],
      tipTitle: "One clue is rarely enough",
      tip: "Compare the Baroque and minimalist examples. Both use repetition. Does the figure move to a new pitch or grow longer? Describe what you hear before you try to place the music in a period.",
      world: "Music systems of the world"
    })},{"id":"art-musical-genres","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-ensembles",{size:24}):"","badgeClass":"badge-peach","title":"Musical Genres","subtitle":"From sonatas to requiems. Who performs the music, and for what occasion?","tag":"Listening & Learning","render":() => renderMusicalGenresArticle({
      heading: "What can the instruments tell you?",
      lead: "A violin and a piano play together. Does that make the piece a sonata? The performers give you a first clue. The occasion, the text and the structure also help identify the genre, or kind of work.",
      exampleTitle: "One work, three questions",
      example: "What is Beethoven’s Fifth? A symphony, its genre. How is the first movement built? It follows sonata form. Which period does it belong to? The Classical period in Vienna.",
      demos: "The buttons play short examples written for this article. The recommendations are complete works you can explore separately.",
      listen: "Try listening to",
      instruments: "Who takes the melody?",
      sonata: ["Sonata", "A sonata often has several movements. It may be written for one instrument alone or for two. Here the piano answers the violin. They finish together.", "Violin and piano"],
      quartet: ["String quartet", "The name describes both the group and a work written for it. Two violins, a viola and a cello each play a separate part. Count the entries from the lowest instrument to the highest.", "Four entries"],
      symphony: ["Symphony", "A symphony is an orchestral work, usually in several movements. Individual instruments can take the spotlight briefly. Hear how the brass take over the tune from the strings.", "Orchestra"],
      concerto: ["Solo concerto", "A solo instrument partners the orchestra. The opening is the same as in the symphony example. This time a piano answers with a quick run, then the whole orchestra returns. Tutti means everyone together.", "Solo and tutti"],
      movement: "How does the music move?",
      march: ["March", "A steady walking beat drives a march, often in 2/4 or 4/4. Count one, two throughout the example. The low bass note falls on one.", "Duple meter"],
      waltz: ["Waltz", "A waltz is a dance in triple meter. The melody here uses the same pitches as the march. How many light chords follow each bass note now?", "Triple meter"],
      suite: ["Suite", "A suite brings together several individual pieces. A Baroque suite often includes dances such as the allemande, courante, sarabande and gigue. A suite can also draw on music from a ballet."],
      voices: "What story does the voice tell?",
      lied: ["Art song", "An art song, or Lied in German, often sets a poem for voice and piano. The piano can evoke the action or comment on the words. Here it echoes the wordless vocal line.", "Voice and piano"],
      opera: ["Opera", "Singers play characters in a drama on stage. Recitative often follows the rhythms of speech. In an aria, a character can linger over a feeling."],
      oratorio: ["Oratorio", "Soloists, choir and orchestra often tell a biblical story, usually without staging. Oratorios also have arias and recitatives. A single aria rarely tells you whether you are hearing an opera or an oratorio."],
      texts: "Which words are set to music?",
      cantata: ["Cantata", "A cantata often combines several sections for voices and instruments. It may be sacred or secular. Bach wrote many church cantatas for specific Sundays and feast days."],
      mass: ["Mass", "A Mass sets liturgical texts such as the Kyrie, Gloria, Credo, Sanctus and Agnus Dei. Hear four choral parts move together from chord to chord in the same rhythm.", "Four choral parts"],
      requiem: ["Requiem", "A requiem was originally a Mass for the dead. It takes its name from the opening words “Requiem aeternam”, meaning eternal rest. Later composers also wrote memorial works with freely chosen texts."],
      tipTitle: "Listen again",
      tip: "Compare the symphony and the solo concerto. Who answers the same opening? In a complete work, listen for that instrument taking the lead repeatedly. A brief solo alone is not enough to identify a concerto.",
      more: "Orchestras and ensembles"
    })},{"id":"art-4chords","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>","badgeClass":"badge-peach","title":"The 4-Chord Phenomenon","subtitle":"Why hundreds of chart hits lean on the exact same four chords","tag":"Cadences & Pop","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Harmony in Pop Music</span>
        <h2>Why Do 4 Chords Fuel 1,000 World Hits?</h2>
        <p class="article-lead">
          From The Beatles (<em>Let It Be</em>) to Adele (<em>Someone Like You</em>), Green Day, and Taylor Swift — one formula turns up everywhere: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Hear the formula straight away (in C Major: C – G – Am – F):</h4>
          <p>Listen to how the emotional color shifts from bar to bar:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Play Pop Progression (I – V – vi – IV)</button>
        </div>

        <h3>The Psychology Inside Those Four Bars</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Bar 1 – Tonic (I):</strong> Everything starts clear, grounded, and unmistakable. We immediately know where home is.
          </li>
          <li>
            <strong>Bar 2 – Dominant (V):</strong> Opens the horizon and adds crisp forward motion.
          </li>
          <li>
            <strong>Bar 3 – Relative Minor (vi):</strong> Here’s the emotional turn! Instead of heading straight back home, the harmony detours via a <em>deceptive cadence</em>, blending warm nostalgia into the chorus.
          </li>
          <li>
            <strong>Bar 4 – Subdominant (IV):</strong> Rather than closing the door, bar 4 stays open like a deep breath — launching seamlessly straight back into bar 1!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Rotating the Starting Point</h4>
          <p>
            Many producers keep those exact four chords yet start the loop on chord #3 (the relative minor: <strong>vi – IV – I – V</strong>), as Toto do in the chorus of <em>Africa</em>. Instantly the loop turns darker, moodier, and more dramatic (just like Linkin Park’s <em>Numb</em> or Eagle-Eye Cherry’s <em>Save Tonight</em>):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Compare Minor-Start Loop (vi – IV – I – V)</button>
        </div>
      </div>
    `},{"id":"art-gravity","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 4v7a6 6 0 0 0 12 0V4\"/><line x1=\"4\" y1=\"4\" x2=\"8\" y2=\"4\"/><line x1=\"16\" y1=\"4\" x2=\"20\" y2=\"4\"/><line x1=\"6\" y1=\"8\" x2=\"8\" y2=\"8\"/><line x1=\"16\" y1=\"8\" x2=\"18\" y2=\"8\"/></svg>","badgeClass":"badge-sage","title":"Musical Magnetism: Leading Tone & Tritone","subtitle":"How two semitones make your brain crave resolution","tag":"Tension & Release","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Harmonic Gravity</span>
        <h2>Why Does Music Pull Us Home Like Gravity?</h2>
        <p class="article-lead">
          When we listen to tonal music, we don’t hear pitches as isolated dots — we feel magnetic forces between them. Two tiny semitone mechanisms do most of the heavy lifting.
        </p>

        <h3>1. The Leading Tone (7 → 1)</h3>
        <p>
          In a major scale, just one single semitone separates the 7th degree (<strong>B</strong> in C Major) from the upper Tonic (<strong>C</strong>). Play a scale from C up to B and stop right there, and your ear practically demands the final note:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Scale Stopping on B (Unresolved!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Hear Resolution B → C</button>
        </div>

        <h3>2. The Tritone Collapse (V7 → I)</h3>
        <p>
          Add the minor 7th (<strong>F</strong>) to the Dominant chord (G Major) to form <strong>G7</strong>, and suddenly two notes clash across a <strong>tritone</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>B</strong> (7th degree) wants to pull up a semitone to <strong>C</strong>.</li>
          <li><strong>F</strong> (4th degree) wants to melt down a semitone to <strong>E</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Hear both guide tones collapse inward:</h4>
          <p>First F and B ring together in sharp tension, then they squeeze inward onto E and C (pure release):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Hear Tritone Collapse (F+B → E+C)</button>
        </div>
      </div>
    `},{"id":"art-minor-plagal","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z\"/></svg>","badgeClass":"badge-lilac","title":"The Goosebump Move: Minor iv → I","subtitle":"From The Beatles to Radiohead & Disney: major harmony turns bittersweet","tag":"Songwriting Secret","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmonic Color</span>
        <h2>Pop Music’s Most Heartfelt Chord Change?</h2>
        <p class="article-lead">
          Picture a sunny summer afternoon (major Tonic <strong>I</strong>), a bright cloud drifting across (Subdominant <strong>IV</strong>) — and for one poignant moment the light turns golden and nostalgic before sunshine returns.
        </p>

        <h3>What Happens in IV → iv → I?</h3>
        <p>
          In C Major, the Subdominant is an <strong>F Major triad (F – A – C)</strong>. Lower its middle note <strong>A</strong> down a semitone to <strong>Ab</strong> and it turns into <strong>F Minor (iv)</strong>. That borrowed <strong>Ab</strong> comes from C parallel minor and glides seamlessly downward onto <strong>G</strong> in C Major (creating a velvety chromatic line: <strong>A → Ab → G</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>Hear the side-by-side comparison:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Standard: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Minor Trick: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Iconic Songs Built Around This Move</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – “In My Life”</strong></li>
          <li><strong>Radiohead – “Creep”</strong> (the entire verse and chorus loop: G – B – C – Cm)</li>
          <li><strong>Oasis – “Don’t Look Back in Anger”</strong> (in the pre-chorus)</li>
          <li><strong>Green Day – “Wake Me Up When September Ends”</strong></li>
          <li>Countless golden-age <strong>Disney &amp; Pixar finales</strong></li>
        </ul>
      </div>
    `},{"id":"art-physics-waves","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 12c2.5-6 5.5-6 8 0s5.5 6 8 0 3.5-3 4-2\"/></svg>","badgeClass":"badge-sage","title":"Consonance & Dissonance: Dancing Sound Waves","subtitle":"From ratio simplicity to critical bandwidth and musical context","tag":"Physics & Acoustics","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Physics &amp; Psychoacoustics</span>
        <h2>Dissonance Isn’t “Wrong” — It’s Forward Motion!</h2>
        <p class="article-lead">
          Many beginners treat <strong>consonance</strong> as “pretty” and <strong>dissonance</strong> as “broken.” In truth, they are the yin and yang of storytelling in sound: consonance means <em>resting and arrival</em>, while dissonance is <em>propulsion, spice, and desire</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Quick Listening Test: Tension Needs Release</h4>
          <p>First hear pure static consonance — then hear suspended friction unlocking cleanly into home:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Pure Consonance Only (Static)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Friction → Resolution</button>
          </div>
        </div>

        <h3>1. Not Black &amp; White: The 4-Level Spectrum</h3>
        <p>
          Pythagoras discovered on a divided string: the smaller the whole numbers in a frequency ratio, the more seamlessly two pitches fuse together. Theory groups intervals into four vivid shades:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Perfect Consonance (Complete Fusion)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Octave (2:1), Perfect 5th (3:2) &amp; Perfect 4th (4:3): So pure and locked together that you almost hear one compound sound — built for power chords, drones, and resonant endings.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Octave (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ 5th (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ 4th (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Imperfect Consonance (Warm &amp; Colorful)</span>
              <span>5:4 · 6:5 · 5:3 · 8:5</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Major &amp; minor 3rds and 6ths: enough independence to shine with warm major or minor emotion. Fun fact: early medieval theorists actually treated 3rds as dissonances before the Renaissance made them harmony’s heart!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ Maj 3rd (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ Min 3rd (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ Maj 6th (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Soft Dissonance (Smooth Motion &amp; Soul)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">Major 2nd and minor 7th add gentle, mobile rubbing — essential to blues, soulful R&amp;B, and rich jazz 7th chords.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ Maj 2nd (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ Min 7th (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Sharp Dissonance (High Energy &amp; Roughness)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">Minor 2nd, major 7th, and tritone collide with fast acoustic beating — like the Jaws shark circling or a leading tone leaning urgently into home.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Tritone (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ Maj 7th (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ Min 2nd (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. What Happens Biologically Inside Your Ear?</h3>
        <ul class="article-steps-list">
          <li><strong>Critical Bandwidth (Cochlea):</strong> Along your inner ear’s basilar membrane, frequency sensors lie side by side. When two notes crowd within roughly 15–20% of each other in Hz, they excite the same hair cells simultaneously — creating perceived “roughness.”</li>
          <li><strong>The Low-End Mud Trap (Lower Interval Limit):</strong> In the deep bass, frequencies sit much closer in raw Hertz! Between <code>C2</code> (65 Hz) and <code>E2</code> (82 Hz) there’s only 17 Hz — so a normally “sweet” Major 3rd blurs into the same critical band and sounds muddy. Move up to the middle register (<code>C4 + E4</code>, 68 Hz apart) and it blooms cleanly.</li>
          <li><strong>Clashing Overtones:</strong> Every natural tone carries softer overtones. In <code>C4 + B4</code> (Major 7th), the first overtone of C4 (its 2nd harmonic) is <code>C5</code> — grinding just one semitone above <code>B4</code>!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Tight &amp; Gritty (Low Register)</h5>
            <p>Two pitches squeeze into the same critical band in the inner ear:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ Maj 3rd in Bass (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ Min 2nd in Bass (C2+Db2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Open &amp; Clear (Mid / Wide Voicing)</h5>
            <p>The very same interval separates crisply when lifted or spread apart:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ Maj 3rd in Midrange (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Wide Compound (C3+Db5)</button>
          </div>
        </div>

        <h3>3. Context Magic: Turning Friction Into Luster</h3>
        <p>
          Whether a pitch sounds biting or gorgeous depends just as much on harmonic context as on raw physics. Play two notes bare, then hear that exact interval framed inside a full chord:
        </p>

        <div class="article-highlight-box">
          <h4>Experiment: The Major 7th C + B (15 : 8)</h4>
          <p>Exposed by itself, <strong>C4 + B4</strong> bites sharply. Tuck E4 and G4 inside (forming <strong>Cmaj7</strong>), and your ear hears rich overtone support — transforming edge into golden jazz warmth!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Isolated: C4 + B4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ In Context: Cmaj7 (C–E–G–B)</button>
          </div>
        </div>
      </div>
    `},{"id":"art-song-tricks","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"Best Song Cues for Recognizing Intervals","subtitle":"From the Jaws motif to Star Wars and The Simpsons","tag":"Practice Guide","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Memory Anchors</span>
        <h2>Spot Intervals Instantly With Famous Openings</h2>
        <p class="article-lead">
          The fastest mental shortcut for identifying any leap is anchoring it to the opening of an unforgettable melody. In “Happy Birthday,” “Seven Nation Army” and “Twinkle, Twinkle, Little Star,” the first note repeats before the leap. Here is your ascending cheat sheet:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Minor 2nd (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>Jaws Theme / Pink Panther</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Listen</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Major 2nd (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Happy Birthday / Frère Jacques</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Listen</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Minor 3rd (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Listen</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Major 3rd (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Listen</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Perfect 4th (P4)</strong>
              <span>Harry Potter / Here Comes the Bride</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Listen</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tritone (TT)</strong>
              <span>The Simpsons (“The Simp-sons”) / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Listen</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Perfect 5th (P5)</strong>
              <span>Star Wars / Twinkle, Twinkle, Little Star</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Listen</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Major 6th (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Listen</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Perfect Octave (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Listen</button>
          </div>
        </div>
      </div>
    `},{"id":"art-functional","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><polygon points=\"15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5\"/></svg>","badgeClass":"badge-lilac","title":"Relative vs. Perfect Pitch","subtitle":"Why hearing harmonic roles beats raw note-naming every day","tag":"Method","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Listening Philosophy</span>
        <h2>Why Relationships Matter More Than Raw Frequencies</h2>
        <p class="article-lead">
          People often assume a “good ear” means hearing a clinking coffee mug and shouting “F#!” (so-called <em>perfect/absolute pitch</em>). In real musical life, emotion comes from harmonic function instead.
        </p>

        <h3>A Pitch Has No Emotion in Isolation</h3>
        <p>
          The very same note <strong>E</strong> sounds warm, bright, and serene inside <strong>C Major</strong> (because there it plays the relaxed Major 3rd, <em>Mi</em>). Play that exact same <strong>E</strong> inside <strong>F Major</strong>, however, and suddenly it aches with upward urgency (because now it’s the Leading Tone, <em>Ti</em>!).
        </p>

        <div class="article-highlight-box">
          <h4>Aha Experiment: The Exact Same E4 in Two Roles</h4>
          <p>Hear the exact same target pitch <strong>E4</strong> twice — once after a C Major chord (calm arrival) and once after an F Major chord (restless lean):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ E4 in C Major (Relaxed Mi)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ E4 in F Major (Urgent Ti)</button>
          </div>
        </div>

        <p>
          That’s why Lauscher builds <strong>functional (relative) listening</strong>: once your ear recognizes what <em>role</em> a pitch or chord plays inside a key, you can transpose that fluency instantly into all 12 keys!
        </p>
      </div>
    `},{"id":"art-world-music-cultures","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"/><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"/></svg>","badgeClass":"badge-lilac","title":"Musical Systems of the World: 12 Tones, Microtonality & Culture","subtitle":"Why the Western piano is only one of humanity’s sonic universes","tag":"World Music & Acoustics","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Cultures, Tuning &amp; Microtonality</span>
        <h2>The 12-Tone Grid Is an Invention — Not a Law of Nature</h2>
        <p class="article-lead">
          If you grow up around pianos, guitars, or Western pop, 12 fixed semitones per octave can feel like the natural architecture of all music. Look across the globe, however, and you discover a radically richer picture: traditions that divide the octave into 22 or 53 subtle steps, bend pitches right through the cracks between piano keys, tune paired orchestra instruments with deliberate acoustic beating, or unfold hour-long dramas without a single Western chord progression.
        </p>

        <h3>1. The Western Compromise: Why We Slightly “Detuned” the Piano</h3>
        <p>
          In raw physics, the purest intervals vibrate in simple whole-number ratios (<em>Just Intonation</em>): a pure fifth vibrates at <code>3:2</code> (~701.96 cents) and a pure major third at <code>5:4</code> (386.31 cents). Stack twelve pure fifths on top of each other, though, and you do not land neatly seven octaves higher — you overshoot by about <strong>23.5 cents</strong> (the <em>Pythagorean comma</em>). On a fixed-key instrument, tuning one key in crystal-clear pure ratios makes distant keys sound painfully out of tune.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>The Western Choice (19th c. → Today)</h5>
            <p>After centuries of unequal <em>well-tempered</em> tunings (as in Bach, where every key kept its own personality), the West standardized <strong>12-Tone Equal Temperament (12-TET)</strong>: every semitone is mathematically locked to <code>100 cents</code>. The ear pays a subtle acoustic price — every major third is about <strong>+14 cents</strong> sharp and every fifth <strong>−2 cents</strong> narrow — in exchange for unlimited modulation across all 12 keys and towering multi-voice harmony (<em>vertical</em> architecture).</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>The Path of Many Global Traditions</h5>
            <p>Musics centered on masterful melodic storytelling (<em>horizontal</em> architecture) over a sustained reference pitch (<em>drone / bordun</em>) never need to modulate chords through all 12 keys. By avoiding equal-sized semitones, they keep ringingly pure overtones, unlock expressive micro-shades between Western notes, and build vast tonal worlds (<em>Maqamat</em>, <em>Ragas</em>, <em>Dastgāh</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Listening Lab: Pure Natural Triad vs. Western 12-TET Tuning</h4>
          <p>First listen to the acoustically pure major triad (<code>4:5:6</code> — fifth <code>3:2</code>, major third <code>5:4</code>), then immediately hear the same C major chord in equal temperament (12-TET). Notice the subtle shimmer inside the 12-TET major third!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Pure Just Triad (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Equal-Tempered 12-TET</button>
          </div>
        </div>

        <h3>2. What Does “Microtonality” Actually Mean? (Cents &amp; Commas)</h3>
        <p>
          To measure pitch outside the Western keyboard grid, acousticians split every octave into exactly <strong>1,200 cents</strong>. Each standard piano semitone equals <code>100 cents</code> — yet between those marks lies a vast expressive cosmos:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>What Human Ears Can Detect</strong>
            In the mid-register, trained listeners reliably perceive pitch shifts as tiny as <strong>3 to 6 cents</strong> — especially against sustained drones through subtle beating or color changes.
          </div>
          <div class="physics-fact-item">
            <strong>Quarter-Tones &amp; Neutral Steps</strong>
            A true <strong>quarter-tone</strong> measures <code>50 cents</code>, while a neutral <strong>three-quarter-tone</strong> sits at <code>150 cents</code> — exactly halfway between a semitone and a whole tone, which gives melodies a color all their own.
          </div>
          <div class="physics-fact-item">
            <strong>The Comma (~22–24 Cents)</strong>
            Turkish Makam theory divides a whole tone into <strong>9 Holdrian commas</strong> (~22.6 cents each) — forming an ultra-fine <strong>53-tone grid per octave</strong>!
          </div>
          <div class="physics-fact-item">
            <strong>Pitch as Motion, Not a Dot</strong>
            Across much of the world, a note is not a static key-press but a living gesture of slides, vibratos, and gravitational pulls around a focal pitch center.
          </div>
        </div>

        <h3>3. Arabic, Persian &amp; Turkish Traditions: Maqam, Makam &amp; Dastgāh</h3>
        <p>
          From Morocco through Cairo, Baghdad, and Tehran to Istanbul, classical art music lives not in chord progressions, but in deeply expressive melodic pathways: <strong>Maqamat</strong> (Arabic), <strong>Makamlar</strong> (Turkish), and <strong>Dastgāh-hā</strong> (Persian, featuring microtonal signs like <em>Koron</em> and <em>Sori</em>). Rather than treating a seven-note scale as static raw material, musicians compose with intimate 3- to 5-note building blocks called <strong>Jins</strong> (pl. <em>Ajnas</em>). A Maqam defines the tuning nuances, preferred melodic journey (<em>Sayr</em> — where the phrase begins, pivots, and resolves), and emotional ethos all at once.
        </p>
        <p>
          Its most iconic sonic signature is the <strong>neutral interval</strong> — especially the <em>neutral third</em> around <strong>350 cents</strong> (midway between a 300-cent minor third and a 400-cent major third!). On a Western piano, that pitch simply does not exist; on the fretless <em>Oud</em> or the end-blown <em>Ney</em> flute, it radiates a luminous, bittersweet warmth that sits at the heart of centuries of repertoire.
        </p>

        <div class="article-highlight-box">
          <h4>Microtonal Lab: Three Thirds Side-by-Side (Maqam Rast &amp; Bayati)</h4>
          <p>Compare the same root with a Western major third (<code>400 ct</code>), an Arabic neutral third (<code>350 ct</code>), and a Western minor third (<code>300 ct</code>) — then explore <strong>Maqam Rast</strong> (using neutral 3rd &amp; 7th degrees) and the signature quarter-tone inflection of <strong>Maqam Bayati</strong>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ Major vs. Neutral vs. Minor 3rd</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqam Rast (350 &amp; 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqam Bayati (150-ct Turn)</button>
          </div>
        </div>

        <h3>4. South Asia (Pakistan &amp; India): Raga, 22 Shrutis, Tanpura &amp; Tala</h3>
        <p>
          In North Indian and Pakistani classical traditions — spanning <em>Khyal</em> vocal artistry, devotional <em>Qawwali</em>, Sitar, Sarangi, and Bansuri — the entire musical canvas rests atop one unbroken, overtone-saturated reference: the shimmering drone of the <strong>Tanpura</strong> (typically tonic <code>Sa</code> and fifth <code>Pa</code>). Because harmony never jumps from root to root, performers never need tempered compromises.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 Shrutis (Microtonal Anchors):</strong> While a <em>Raga</em> uses 5, 6, or 7 main scale steps (<em>Svara</em>), intonation draws from <strong>22 delicate microtonal positions (Shrutis)</strong> across the octave. For example, the deeply lowered <code>Ati-Komal Re</code> in Raga Bhairav sits about 90 cents above the tonic <code>Sa</code> — a touch closer than a piano’s minor second (100 cents) — unlocking its solemn, dawn-lit gravity.</li>
          <li><strong>The Living Space Between Notes (Meend, Andolan &amp; Gamak):</strong> On a Sitar or voice, a rigid, unornamented note often feels bare. True artistry dwells in <em>Meend</em> (seamless gliding curves between notes), <em>Andolan</em> (slow, meditative oscillation around a microtone), and <em>Gamak</em> (vigorous ornamental arcs). Music lives in the curving bridges between pitches as much as in the destinations.</li>
          <li><strong>Raga &amp; Time of Day:</strong> A Raga is an entire melodic personality defined by ascending (<em>Aroha</em>) and descending (<em>Avaroha</em>) rules, a principal note (<em>Vadi</em>), and even its ideal hour (morning Ragas like <em>Bhairav</em> vs. midnight Ragas like <em>Darbari Kanada</em>).</li>
          <li><strong>Tala (Cyclical Time):</strong> Rather than marching straight down barlines, rhythm on the <em>Tabla</em> revolves in closed cycles — such as 16 beats (<em>Teental</em>), 10 beats (<em>Jhaptal</em>), or 7 beats (<em>Rupak</em>) — continuously returning home to beat one, the magnetic <strong>Sam</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Listening Lab: Raga Bhairav over Resonant Tanpura Drone (Sa–Pa)</h4>
          <p>Focus closely on the extra-low second degree (<code>Ati-Komal Re</code>) and the lowered sixth degree (<code>Komal Dha</code>) as the line settles back into <code>Sa</code>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Raga Bhairav (Tanpura + 22-Shruti Intonation)</button>
          </div>
        </div>

        <h3>5. Indonesia (Java &amp; Bali): Gamelan, Sléndro, Pélog &amp; Ocean Waves</h3>
        <p>
          Few traditions challenge Western assumptions more boldly than the bronze <strong>Gamelan</strong> ensembles of Java and Bali. There is no universal concert pitch like <code>A = 440 Hz</code>: <strong>every prominent Gamelan orchestra possesses its own bespoke, closely guarded tuning!</strong> Two different orchestras generally cannot even perform side-by-side — much as each ensemble safeguards a living vocal identity of its own.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Sléndro: Five Nearly Equidistant Steps</h5>
            <p>Divides the octave not into 12 slices, but roughly into <strong>5 broad steps</strong> averaging around <code>240 cents</code> each. Crucially, an ideal Sléndro scale contains neither a standard Western major third nor a pure fifth or fourth — training the ear to let go of Western triadic habits altogether.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pélog &amp; Ombak (The Shimmering “Wave”)</h5>
            <p><strong>Pélog</strong> spans 7 asymmetric pitches (mixing tight steps with wide leaps), from which 5-tone modes are drawn. In Balinese Gamelan, bronze metallophones are tuned in pairs: one <em>Pengumbang</em> (slightly lower) and its twin <em>Pengisep</em> (~<strong>5–8 Hz higher</strong>). Struck together, they produce <strong>Ombak</strong> (“ocean wave”) — an intentional acoustic pulsation where slight detuning is prized as the soul of ensemble resonance.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Sléndro Scale (~240 ct Equidistant)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Balinese Ombak Beating (~7 Hz)</button>
        </div>

        <h3>6. Sub-Saharan Africa &amp; East Asia: Polyrhythm, Blue Notes &amp; the Art of Silence</h3>
        <ul class="article-steps-list">
          <li><strong>Sub-Saharan Africa — Interlocking Cycles &amp; Timeline Patterns:</strong> Where European symphonies weave vertical chord harmonies, traditional West and Central African ensembles build breathtaking architectural rhythm webs. Musicians lock contrasting pulses together simultaneously (<strong>3 against 4</strong> or <strong>3 against 2</strong> — true <em>polyrhythm</em>), anchored by an asymmetric iron bell guide known as a <strong>Bell Timeline</strong> (like the classic 12/8 pattern <code>x . x . x x . x . x . x</code>). No single voice dominates; collective interlocking and <em>Call &amp; Response</em> forge the living groove.</li>
          <li><strong>How West Africa Transformed Blues, Jazz &amp; Pop (Blue Notes!):</strong> When enslaved African musicians encountered Western guitars, pianos, and brass in North America, their vocal, fluidly lowered 3rds, 5ths, and 7ths refused to fit neatly onto rigid equal-tempered frets and keys. That cultural collision birthed microtonal <strong>Blue Notes</strong> — the expressive heartbeat behind Blues, Gospel, Jazz, Soul, and Rock today.</li>
          <li><strong>East Asia — Timbre, Finger Inflection &amp; “Ma”:</strong> Classical Chinese music (<em>Guqin</em> zither with over 100 touch and slide techniques) and Japanese music (<em>Shakuhachi</em> bamboo flute) often build around pentatonic anchors, pouring immense nuance into pitch bends, breath textures, and the aesthetic of <strong>Ma (間)</strong> — the charged silence <em>between</em> notes carrying just as much expressive gravity as sound itself.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ 12/8 Bell Timeline + 4-vs-3 Polyrhythm</button>
        </div>

        <h3>7. Four Axes Across Cultures — &amp; What It Gives Your Ears</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Pitch Material &amp; Tuning</strong>
              <span>West: 12 fixed 100-cent steps (12-TET). Global: 5-tone Sléndro (~240 ct), 22 Shrutis, 53-comma Makam, or fluid vocal pitch centers.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Vertical vs. Horizontal Architecture</strong>
              <span>Western harmony moves through stacked chords. Maqam and Raga weave intricate microtonal lines over an unbroken tonal anchor.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Sound Ideal</strong>
              <span>Clean harmonic blend vs. Balinese <em>Ombak</em> shimmering beats, Sitar buzz-bridge (<em>Jawari</em>) overtones, or breathy bamboo resonance.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Sense of Musical Time</strong>
              <span>Linear 3/4 and 4/4 bars vs. circular <em>Tala</em> cycles, asymmetric 12/8 timelines, or spacious contemplative silence (<em>Ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>What does your ear gain from this?</strong> Each tradition trains a distinct musical superpower: Western harmony sharpens chord-function &amp; modulation listening; Maqam and Raga tune your <strong>microtonal radar</strong> and vocal/string intonation; Gamelan and African polyrhythm break rigid barline counting and anchor groove in your whole body. Whenever you train intervals in Lauscher, you are listening for <em>relationships rather than rigid labels</em> — and that curiosity unlocks every musical culture on earth.
        </div>
      </div>
    `},{"id":"art-mnemonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/><path d=\"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1.1 2h5.8c.1-.8.5-1.5 1.1-2A7 7 0 0 0 12 2z\"/></svg>","badgeClass":"badge-peach","title":"Musical Mnemonics & Memory Tricks","subtitle":"Classic memory phrases for the Circle of Fifths, staff reading, open strings, intervals & rhythm","tag":"Memory Aids & Practice","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Memory Aids &amp; Practice</span>
        <h2>Musical Mnemonics &amp; Memory Tricks That Stick for Life</h2>
        <p class="article-lead">
          Why can we recall a quirky sentence about cows eating grass or Father Charles in ten seconds — while raw lists of note letters fade in five minutes? The human brain is wired for <strong>vivid images, stories, rhyme, and rhythm</strong>. Here are the most popular English music-education mnemonics in one complete guide.
        </p>

        <h3>1. Circle of Fifths &amp; Order of Sharps and Flats</h3>
        <p>
          Sharps (<strong>♯</strong>) and flats (<strong>♭</strong>) always appear in the exact same order on the staff — and the two orders are simple mirror images of each other:
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Order of Sharps (♯): F – C – G – D – A – E – B</h5>
            <p>
              <strong>“<u>F</u>ather <u>C</u>harles <u>G</u>oes <u>D</u>own <u>A</u>nd <u>E</u>nds <u>B</u>attle”</strong><br>
              <em>Alternative:</em> “<strong>F</strong>at <strong>C</strong>ats <strong>G</strong>o <strong>D</strong>own <strong>A</strong>lleys <strong>E</strong>ating <strong>B</strong>irds”.<br>
              Clockwise major keys from C (0): <strong>G</strong> (1♯), <strong>D</strong> (2♯), <strong>A</strong> (3♯), <strong>E</strong> (4♯), <strong>B</strong> (5♯), <strong>F♯</strong> (6♯).
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Order of Flats (♭): B – E – A – D – G – C – F</h5>
            <p>
              <strong>“<u>B</u>attle <u>E</u>nds <u>A</u>nd <u>D</u>own <u>G</u>oes <u>C</u>harles’ <u>F</u>ather”</strong><br>
              <em>Math shortcut:</em> The word <strong><u>BEAD</u></strong> + <strong><u>G</u></strong>reatest <strong><u>C</u></strong>ommon <strong><u>F</u></strong>actor!<br>
              Counter-clockwise major keys: <strong>F</strong> (1♭), <strong>B♭</strong> (2♭), <strong>E♭</strong> (3♭), <strong>A♭</strong> (4♭), <strong>D♭</strong> (5♭), <strong>G♭</strong> (6♭).
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Two Instant Key-Signature Reading Shortcuts</h4>
          <ul class="article-steps-list">
            <li><strong>For Sharps (♯):</strong> The <em>last sharp on the right</em> is always the <strong>leading tone (Ti / 7th degree)</strong>. Go up <strong>one semitone</strong> to name the Major key! (Example: Last sharp is <em>C♯</em> → one semitone up = <strong>D Major</strong>).</li>
            <li><strong>For Flats (♭):</strong> The <em>second-to-last flat</em> directly names the Major key! (Example: 3 flats = B♭, <strong>E♭</strong>, A♭ → <strong>E♭ Major</strong>. Only 1♭ = <strong>F Major</strong> stands alone).</li>
            <li><strong>Relative Minor Key:</strong> Drop <strong>3 semitones (a minor 3rd) down</strong> from the Major root (C Major → A minor, G Major → E minor).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Open the Interactive Circle of Fifths</button>
        </div>

        <h3>2. Staff Lines &amp; Spaces (Treble, Bass &amp; Alto Clefs)</h3>
        <p>
          Always read staff mnemonics <strong>from the bottom line/space to the top</strong>:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Treble Clef • 4 Spaces: F – A – C – E</strong>
              <span>Spells the word <strong>“FACE”</strong> right in the spaces (“Face in the space!”).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Treble Clef • 5 Lines: E – G – B – D – F</strong>
              <span><em>“<strong>E</strong>very <strong>G</strong>ood <strong>B</strong>oy <strong>D</strong>oes <strong>F</strong>ine”</em> (or <em>“<strong>E</strong>very <strong>G</strong>ood <strong>B</strong>ird <strong>D</strong>eserves <strong>F</strong>udge”</em>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Bass Clef • 5 Lines: G – B – D – F – A</strong>
              <span><em>“<strong>G</strong>ood <strong>B</strong>oys <strong>D</strong>o <strong>F</strong>ine <strong>A</strong>lways”</em> (or <em>“<strong>G</strong>reat <strong>B</strong>ig <strong>D</strong>ogs <strong>F</strong>ight <strong>A</strong>nimals”</em>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Bass Clef • 4 Spaces: A – C – E – G</strong>
              <span><em>“<strong>A</strong>ll <strong>C</strong>ows <strong>E</strong>at <strong>G</strong>rass”</em> (or <em>“<strong>A</strong>ll <strong>C</strong>ars <strong>E</strong>at <strong>G</strong>as”</em>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>The 3 Clef Landmarks (G, F &amp; C Clefs)</strong>
              <span>• <strong>Treble = G Clef:</strong> The inner spiral curls around Line 2 (<strong>G4</strong>).<br>• <strong>Bass = F Clef:</strong> The two dots straddle Line 4 (<strong>F3</strong>).<br>• <strong>Alto = C Clef:</strong> The center notch points straight at Line 3 = <strong>Middle C (C4)</strong>!</span>
            </div>
          </div>
        </div>

        <h3>3. Open Strings on Guitar, Bass, Strings &amp; Ukulele</h3>
        <p>
          All string mnemonics are read <strong>from lowest-pitched (thickest) to highest-pitched (thinnest) string</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>Guitar (6 strings: E – A – D – G – B – E):</strong> <em>“<strong>E</strong>ddy <strong>A</strong>te <strong>D</strong>ynamite, <strong>G</strong>ood <strong>B</strong>ye <strong>E</strong>ddy”</em> (or <em>“<strong>E</strong>lephants <strong>A</strong>nd <strong>D</strong>onkeys <strong>G</strong>row <strong>B</strong>ig <strong>E</strong>ars”</em>).</li>
          <li><strong>Bass Guitar &amp; Double Bass (4 strings: E – A – D – G):</strong> <em>“<strong>E</strong>at <strong>A</strong>ll <strong>D</strong>ay <strong>G</strong>et (Big)”</em> — one octave below the lowest four guitar strings, tuned in Perfect 4ths.</li>
          <li><strong>Violin (4 strings: G – D – A – E):</strong> <em>“<strong>G</strong>ood <strong>D</strong>ogs <strong>A</strong>lways <strong>E</strong>at”</em> — tuned in ascending Perfect 5ths!</li>
          <li><strong>Viola &amp; Cello (4 strings: C – G – D – A):</strong> <em>“<strong>C</strong>ats <strong>G</strong>o <strong>D</strong>own <strong>A</strong>lleys”</em> — ascending Perfect 5ths starting from C.</li>
          <li><strong>Ukulele (G – C – E – A):</strong> <em>“<strong>G</strong>ood <strong>C</strong>ooks <strong>E</strong>at <strong>A</strong> Lot”</em> — traditionally checked by ear with the tune <em>“My Dog Has Fleas”</em>! The exception to the rule: the G string is tuned high, so C is the lowest string.</li>
        </ul>

        <h3>4. Interval Song Anchors (With Live Audio)</h3>
        <p>
          Link every interval leap to the opening of a song you already know by heart:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Minor 2nd (1 ST) &amp; Major 2nd (2 ST)</strong>
              <span>• <strong>Minor 2nd:</strong> <em>Jaws (Theme)</em> ascending / <em>Für Elise</em> descending.<br>• <strong>Major 2nd:</strong> <em>Happy Birthday</em> (notes 2→3) or <em>Frère Jacques</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ m2</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Minor 3rd (3 ST) &amp; Major 3rd (4 ST)</strong>
              <span>• <strong>Minor 3rd:</strong> <em>Greensleeves</em> ascending / <em>Hey Jude</em> descending.<br>• <strong>Major 3rd:</strong> <em>Oh When the Saints</em> ascending / <em>Summertime</em> descending.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ M3</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Perfect 4th (5 ST) &amp; Tritone (6 ST)</strong>
              <span>• <strong>Perfect 4th:</strong> <em>Here Comes the Bride</em> or <em>Amazing Grace</em>.<br>• <strong>Tritone (Aug 4 / Dim 5):</strong> <em>The Simpsons (“The Simp-sons”)</em> or <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Tritone</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Perfect 5th (7 ST), Major 6th (9 ST) &amp; Octave (12 ST)</strong>
              <span>• <strong>Perfect 5th:</strong> <em>Star Wars (Main Title)</em> or <em>Twinkle, Twinkle, Little Star</em> (from the first “twinkle” to the second).<br>• <strong>Major 6th:</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Octave:</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ P5</button>
          </div>
        </div>

        <h3>5. Modes, Triads &amp; Rhythm Word Syllables</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>The 7 Modes in Order (White Keys C to B)</h5>
            <p>
              <strong><u>I</u>onian – <u>D</u>orian – <u>P</u>hrygian – <u>L</u>ydian – <u>M</u>ixolydian – <u>A</u>eolian – <u>L</u>ocrian</strong><br>
              Phrase: <em>“<strong>I</strong> <strong>D</strong>on’t <strong>P</strong>articularly <strong>L</strong>ike <strong>M</strong>odes <strong>A</strong> <strong>L</strong>ot”</em>.<br>
              <strong>Color-Note Ear Shortcuts:</strong><br>
              • Major + bright <strong>♯4</strong> = <strong>Lydian</strong><br>
              • Major + bluesy <strong>♭7</strong> = <strong>Mixolydian</strong><br>
              • Minor + bright <strong>♮6</strong> = <strong>Dorian</strong><br>
              • Minor + exotic <strong>♭2</strong> = <strong>Phrygian</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Rhythm Food Words &amp; Triad Formulas</h5>
            <p>
              <strong>Speak subdivisions out loud:</strong><br>
              • Quarter note (♩): <em>“Pie”</em> / <em>“Walk”</em><br>
              • Eighth pair (♪♪): <em>“Ap-ple”</em> / <em>“Run-ning”</em><br>
              • Eighth triplet (3 per beat): <em>“Pine-ap-ple”</em> / <em>“Tri-po-let”</em><br>
              • Four sixteenths (4 per beat): <em>“Wa-ter-me-lon”</em> / <em>“A-vo-ca-do”</em><br>
              <strong>Triad Semitone Recipe:</strong><br>
              • <strong>Major = 4 + 3</strong> • <strong>Minor = 3 + 4</strong><br>
              • <strong>Diminished = 3 + 3</strong> • <strong>Augmented = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `},{"id":"art-nashville-number-system","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3.5\" width=\"18\" height=\"17\" rx=\"2.5\"/><line x1=\"3\" y1=\"12\" x2=\"21\" y2=\"12\" opacity=\"0.55\"/><line x1=\"12\" y1=\"3.5\" x2=\"12\" y2=\"20.5\" opacity=\"0.55\"/><text x=\"7.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">1</text><text x=\"16.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"7.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"16.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"5.8\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">6-</text></svg>","badgeClass":"badge-peach","title":"The Nashville Number System","subtitle":"How scale-degree numbers let an entire studio band transpose in seconds","tag":"Studio & Practice","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Studio Practice &amp; Harmony</span>
        <h2>The Nashville Number System (NNS)</h2>
        <p class="article-lead">
          Picture a recording session: five musicians hear a song for the very first time, jot down a single page of numbers like <strong>1 – 5 – 6- – 4</strong> in three minutes — and when the singer says <em>“Let’s drop it down a whole step!”</em>, nobody changes a single digit. That is the magic of the <strong>Nashville Number System</strong>.
        </p>

        <h3>1. How Did It Start?</h3>
        <p>
          The system was born in <strong>late-1950s Nashville</strong> along the famous <em>Music Row</em>:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. &amp; The Jordanaires (late 1950s):</strong> Backing Elvis Presley and countless country stars meant adapting vocal harmonies to different singers and last-minute key changes every single day. Neal Matthews began writing chord degrees as simple scale numbers instead of fixed letter names.
          </li>
          <li>
            <strong>Charlie McCoy &amp; the Studio Rhythm Section (1960s):</strong> Harmonica virtuoso and multi-instrumentalist <strong>Charlie McCoy</strong> picked up the idea and refined it into a full chart language for rhythm sections (guitar, bass, piano, pedal steel, drums). In tight 3-hour union sessions, Nashville’s legendary studio players (the <em>Nashville A-Team</em>) often tracked three or four songs per session with zero printed sheet music.
          </li>
          <li>
            <strong>From Studio Shorthand to Global Standard:</strong> Because one chart works in all 12 keys instantly, the system spread far beyond country into pop, rock, gospel, worship, and touring bands worldwide.
          </li>
        </ul>

        <h3>2. How Does It Work?</h3>
        <p>
          Instead of writing fixed chord letters (like <em>G, C, D, Em</em>), you number the <strong>7 degrees of the major scale</strong> from <strong>1 to 7</strong>. The key is written just once at the top of the page (e.g. <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — The Three Major Chords (Tonic, Subdominant, Dominant)</strong>
              <span>Written as plain numbers: in C Major that means <strong>C (1)</strong>, <strong>F (4)</strong>, and <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — The Three Minor Chords</strong>
              <span>A minus sign (<strong>-</strong>) or <strong>m</strong> marks minor: in C Major, <strong>Dm (2-)</strong>, <strong>Em (3-)</strong>, and <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — The Diminished Degree (or 5/7)</strong>
              <span>Degree 7 is naturally diminished (in C Major: <strong>B°</strong>). In pop and country, studios often use the first-inversion slash chord <strong>5/7</strong> (G/B) instead.</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Numbers vs. Roman Numerals (I – V – vi – IV)</h4>
          <p>
            Harmonic meaning is identical: <strong>I – V – vi – IV</strong> and <strong>1 – 5 – 6- – 4</strong> describe the exact same chords. Arabic numerals simply win in fast studio life — they are quicker to scribble by hand and unmistakable from across a dimly lit music stand (nobody confuses <code>4</code> and <code>6-</code>, whereas handwritten <code>iv</code> and <code>vi</code> look dangerously alike).
          </p>
        </div>

        <h3>3. Essential Chart Symbols (Studio Shorthand)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Minus (or m) = minor chord</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Slash = chord over alternate bass note</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Underlined = 2 chords sharing one bar (split bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Diamond = strum once &amp; let ring</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Circle = diminished triad</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = anticipated beat (syncopation)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li>
            <strong>One Number = One Full Bar:</strong> Writing <code>1  4  5  1</code> gives each chord one full measure (typically 4 beats).
          </li>
          <li>
            <strong>Underline = Split Bar:</strong> Two numbers underlined together (<u>4 &nbsp; 5</u>) share a single bar (2 beats each).
          </li>
          <li>
            <strong>Minor Songs in NNS:</strong> Many Nashville players still chart minor-key songs in the <em>relative major</em>. A song in A Minor is often written under “Key: C” as <strong>6- – 4 – 1 – 5</strong> so familiar visual patterns stay intact.
          </li>
        </ul>

        <h3>4. Common Studio Colors &amp; Slash Chords</h3>
        <p>
          Beyond the 7 diatonic chords, these six studio staples appear on modern country, pop, and gospel charts every day (shown in <strong>C Major</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1/3 (C/E) — First Inversion Bass Walk</strong>
              <span>Smoothly connects <strong>1 → 1/3 → 4</strong> (C → C/E → F) with a melodic bass walk up (C → E → F).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4/5 (F/G) — Gospel &amp; Pop Suspension (9sus4)</strong>
              <span>Warm, floating tension right before resolving home — a hallmark of classic pop and soul ballads.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5/7 (G/B) — Leading-Tone Bass to 1</strong>
              <span>Frequently replaces diminished 7° in bands, driving classic walk-downs like <strong>1 → 5/7 → 6-</strong>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>♭7 (B♭) — Rock &amp; Southern Country Borrowed Chord</strong>
              <span>Borrowed from Mixolydian (<strong>1 – ♭7 – 4 – 1</strong>), giving instant swagger and lift.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4- (Fm) — Minor Subdominant</strong>
              <span>Moving <strong>4 → 4- → 1</strong> (F → Fm → C) delivers bittersweet, cinematic warmth.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2 (D Major instead of Dm) — Secondary Dominant → 5</strong>
              <span>Written without a minus sign, major <strong>2</strong> leans eagerly into the <strong>5</strong> chord (D → G → C).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Explore It Live in the Interactive Diagram</h4>
          <p>
            In the <strong>Nashville Number System tool</strong>, tap any of the 12 keys and play every degree — and use the standalone <strong>Capo Translator</strong> to convert sounding key, capo fret, and chord shapes directly:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Open Nashville Diagram Tool</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Open Capo Translator</button>
        </div>
      </div>
    `},{"id":"art-review-mistakes","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 12a8.5 8.5 0 0 1 14.6-5.9L20.5 8.5\"/><path d=\"M20.5 3.5v5h-5\"/><path d=\"M20.5 12a8.5 8.5 0 0 1-14.6 5.9L3.5 15.5\"/><path d=\"M3.5 20.5v-5h5\"/><path d=\"M10 12.2l1.6 1.6 3-3.3\"/></svg>","badgeClass":"badge-sage","title":"Why Do My Mistakes Keep Coming Back?","subtitle":"How Lauscher brings back what you mix up – and why spaced practice works so well","tag":"Learning & Method","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Learning with a System</span>
        <h2>Your mistakes are your personal practice plan</h2>
        <p class="article-lead">
          Maybe you have noticed it already: you just mistook a minor sixth for a major sixth, and a few questions later that very minor sixth shows up again. That is no coincidence. Lauscher remembers what you confuse and keeps bringing it back until it sticks – no points, no counters, quietly in the background.
        </p>

        <h3>What happens behind the scenes</h3>
        <ul class="article-steps-list">
          <li><strong>First a short break:</strong> A confused item never returns right away, but 2–3 questions later at the earliest. That way you have to truly recognize it instead of just remembering your last answer.</li>
          <li><strong>Then with growing gaps:</strong> After the first correct answer it waits 5–8 questions, then 8–11. Each gap is a little longer – exactly how knowledge moves into long-term memory.</li>
          <li><strong>Until it really sticks:</strong> It only counts as learned after 2 correct first-try answers. If you mixed it up several times, it takes 3.</li>
          <li><strong>The other side, too:</strong> The answer you picked by mistake also comes up once. Every mix-up has two sides – you practice both.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>What this can look like in one session:</strong></div>
          <div>Question 4: You hear the minor sixth as a major sixth. ✗</div>
          <div>Question 7: The minor sixth returns – correct this time. ✓</div>
          <div>Question 8: For contrast, the major sixth plays once.</div>
          <div>Question 14: The minor sixth once more – correct again. ✓ Learned!</div>
        </div>

        <h3>Across days: your weak-spot weights</h3>
        <p>
          The memory for the current session only lasts while the app is open. So that difficult items don’t simply vanish after a restart, Lauscher also keeps small <strong>weak-spot weights</strong>: every mistake raises an item’s weight, every correct first-try answer lowers it. In the normal random selection, difficult candidates are then picked up to four times as often.
        </p>
        <p>
          And because progress is real, the weights fade on their own: after four days an old mistake only counts half as much. Whatever you have mastered in the meantime automatically moves back into the normal mix.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Where it works</h5>
            <p>In every exercise with fixed answers: intervals, chords, cadence degrees, modes, solfège, note reading, time signatures and frequency bands.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Where it deliberately doesn’t</h5>
            <p>Exams stay fairly random, and Listen-Only mode isn’t scored. The weights only live locally on your device and travel with your profile backup.</p>
          </div>
        </div>

        <h3>Why this works so well</h3>
        <ul class="article-steps-list">
          <li><strong>Spaced repetition:</strong> Hermann Ebbinghaus described the forgetting curve back in the 19th century. Memory research has confirmed it again and again since: what we repeat with growing breaks stays with us far longer than what we cram in one go.</li>
          <li><strong>Recall beats re-listening:</strong> Every repetition is a small test. Actively remembering strengthens the memory trace more than simply hearing something again.</li>
          <li><strong>Then keep listening on the side:</strong> The two probably work best together. After practicing, turn on “Listen Only” and let the same sounds play for a few more minutes while you do something else.</li>
          <li><strong>Contrast sharpens the ear:</strong> Hearing similar sounds right next to each other teaches your ear exactly the difference that matters.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Listening check: a typical mix-up</h4>
          <p>Minor and major sixths are just one semitone apart. Listen to both in a row and focus on the color: soft and wistful – or open and bright?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Minor sixth</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Major sixth</button>
          </div>
        </div>

        <h3>How to get the most out of it</h3>
        <ul class="article-steps-list">
          <li><strong>Don’t skip past mistakes:</strong> After a wrong answer, use the A/B comparison buttons and listen to both sounds on purpose.</li>
          <li><strong>Short and often:</strong> Several short sessions spread over the week fit the growing gaps perfectly.</li>
          <li><strong>Listen, don’t guess:</strong> An honest mistake helps more than a lucky hit – it shows exactly where your ear still needs food.</li>
        </ul>
      </div>
    `},{"id":"art-modes-colors","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 20h4v-3.5h4V13h4V9.5h4V6\"/><circle cx=\"19\" cy=\"4.5\" r=\"1.6\"/><path d=\"M3 20h18\"/></svg>","badgeClass":"badge-lilac","title":"Why Does Dorian Sound Like Santana?","subtitle":"One single note makes the difference: how to recognize modes by their characteristic note","tag":"Modes & Color","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Hearing Modes</span>
        <h2>Seven colors from the same seven notes</h2>
        <p class="article-lead">
          Play only the white keys on a piano – once from C to C, once from D to D. They are exactly the same notes, and yet one sounds like a nursery rhyme and the other like Santana’s <em>“Oye Como Va”</em>. The reason: when the root moves, home moves with it, and the half steps land in different places. That is what gives every mode its color.
        </p>

        <h3>The trick: always compare with major or minor</h3>
        <p>
          Nobody memorizes seven scales by ear. Trained ears ask two questions instead: <strong>Does the home chord sound major or minor?</strong> And then: <strong>Which single note differs from normal major or minor?</strong> That note is called the <strong>characteristic note</strong> – it is the whole personality of the mode.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lydian = major with ♯4</h5>
            <p>The raised fourth lifts major off the ground: floating, full of wonder, cinematic. Typical of John Williams’ film scores, <em>The Simpsons</em> theme and Joe Satriani.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Characteristic turn</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Vamp I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Mixolydian = major with ♭7</h5>
            <p>The lowered seventh makes major earthy, relaxed and rocking – without the pushy leading tone. Hear it in <em>“Sweet Home Alabama”</em>, <em>“Norwegian Wood”</em> and countless rock and folk riffs.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Characteristic turn</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Vamp I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dorian = minor with ♮6</h5>
            <p>The major sixth brightens minor: cool, groovy, a little hopeful. <em>“Oye Como Va”</em>, Miles Davis’ <em>“So What”</em> and <em>“Scarborough Fair”</em> live on it.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Characteristic turn</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Vamp i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Phrygian = minor with ♭2</h5>
            <p>The lowered second right above the root sounds dark, Spanish and menacing – flamenco and metal riffs love it.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Characteristic turn</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Vamp i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Neighbors with just one difference</h3>
        <p>Most mix-ups happen between two modes that differ in a single note. Listen to the pairs back to back, each starting on C:</p>
        <p><strong>Ionian ↔ Lydian:</strong> only the fourth (F or F♯)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C Ionian</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ C Lydian</button>
        </div>
        <p><strong>Ionian ↔ Mixolydian:</strong> only the seventh (B or B♭)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C Ionian</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ C Mixolydian</button>
        </div>
        <p><strong>Aeolian ↔ Dorian:</strong> only the sixth (A♭ or A)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C Aeolian</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ C Dorian</button>
        </div>
        <p><strong>Aeolian ↔ Phrygian:</strong> only the second (D or D♭)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C Aeolian</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ C Phrygian</button>
        </div>

        <h3>From bright to dark</h3>
        <p>
          Sort the seven modes by how many notes are lowered compared with Lydian, and you get a ladder from the brightest to the darkest sound: <strong>Lydian → Ionian → Mixolydian → Dorian → Aeolian → Phrygian → Locrian</strong>. Each step to the right lowers exactly one note. Locrian sits at the very bottom: with its diminished fifth it has no stable home chord and turns up almost only in metal and jazz.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Go to the Modes reference →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Tips for the modes exercises</h4>
          <ul class="article-steps-list">
            <li><strong>Decide major or minor first:</strong> The third above the root cuts the choices in half right away.</li>
            <li><strong>Switch on the root drone:</strong> Over a sustained root you hear every rub of the characteristic note much more clearly.</li>
            <li><strong>Hum the root along:</strong> Notice which note feels “foreign, but beautiful”. That is almost always the characteristic note.</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-frequency-words","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 21v-6\"/><path d=\"M5 11V3\"/><path d=\"M12 21v-9\"/><path d=\"M12 8V3\"/><path d=\"M19 21v-4\"/><path d=\"M19 13V3\"/><path d=\"M2.5 15h5\"/><path d=\"M9.5 8h5\"/><path d=\"M16.5 17h5\"/></svg>","badgeClass":"badge-peach","title":"Core, Edge & Air","subtitle":"How sound engineers talk about frequencies – and what the bands in the production exercises mean","tag":"Production & Mixing","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Hearing Frequencies</span>
        <h2>A map from 20 Hz to 20 kHz</h2>
        <p class="article-lead">
          In the studio, hardly anyone says: “Add 3 dB at 2.5 kHz, please.” Instead you hear: “The guitar needs more edge”, “The mix is muddy” or “Give the vocal some air”. Behind these images are fairly precise frequency ranges. Once you know them, mixing tips make sense instantly – and you place the bands faster in the production exercises.
        </p>

        <p>
          Our ears hear roughly from 20 Hz to 20 kHz, and the upper limit drops with age. Because we perceive pitch in ratios rather than linearly, every doubling of the frequency is one octave: 63 → 125 → 250 → 500 Hz are equal steps to your ear, even though the numbers jump further and further.
        </p>

        <div class="article-highlight-box">
          <h4>Listening check: once across the spectrum</h4>
          <p>A sine tone climbs in big steps from 63 Hz to 12 kHz. For the very bottom and top you need good headphones – phone speakers barely reproduce the extremes. Please start quietly!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Sine sweep 63 Hz → 12 kHz</button>
        </div>

        <h3>The bands and their nicknames</h3>
        <p>Each button plays pink noise, first flat and then with a strong boost in that band – just like in the EQ exercise. Notice what changes, and find your own word for it.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Lows: foundation &amp; punch</h5>
            <p>This is home to the kick drum, the bass and the fundamentals of low instruments. You feel sub-bass in your body more than you hear it. Too much: boomy, rumbling. Too little: thin and weak.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Low mids: warmth or mud</h5>
            <p>Almost every instrument has energy here, so this range piles up quickly. A little sounds warm and full, too much sounds muddy or boxy. This is where mixes get cut most often.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Mids: body &amp; core</h5>
            <p>The center of guitar, piano and voice. Too much sounds nasal, tinny or like a telephone, too little sounds hollow. This decides whether an instrument stays recognizable.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Presence: edge &amp; clarity</h5>
            <p>Our ears are most sensitive here. A small boost pushes voice and guitar forward and makes consonants clear. Too much quickly gets harsh, aggressive and tiring.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Highs: sparkle &amp; air</h5>
            <p>Around 6–8 kHz live the S sounds and cymbals (too much: sharp and hissy), above that sparkle and the “air” that makes a mix sound open and expensive.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Why words instead of numbers?</h3>
        <p>
          Numbers are precise, words describe what you hear. And every frequency figure is really a range: a wide EQ (as in level 1 of the EQ exercise) works across almost an octave, a surgical EQ (level 3) only on a narrow strip. A word like “edge” therefore means a neighborhood, not an exact point.
        </p>
        <div class="k-song-ref">
          <strong>Pro trick “boost &amp; sweep”:</strong> Engineers boost a narrow band hard and slowly sweep it through the spectrum until the problem jumps out. That is exactly where they cut. The EQ exercise trains this kind of listening.
        </div>

        <h3>Protect your ears</h3>
        <p>
          Frequency training works best at low volume. When it’s loud, lows and highs stand out more, and your ears tire quickly. Set the volume so you could still hold a normal conversation next to it, and take a break after 20–30 minutes.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Go to the Production reference →</button>
        </div>
      </div>
    `},{"id":"art-temperament","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 2.5v8a3.5 3.5 0 0 0 7 0v-8\"/><path d=\"M12 14v7.5\"/><path d=\"M9.5 21.5h5\"/><path d=\"M18.5 5.5c1 1.2 1 3 0 4.2\"/><path d=\"M20.8 3.8c2 2.2 2 5.4 0 7.6\"/></svg>","badgeClass":"badge-sage","title":"Why Is the Piano Deliberately Out of Tune?","subtitle":"Just and equal temperament, the Pythagorean comma and what “Sweetened” means in the tuner","tag":"Tuning & Acoustics","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Tuning &amp; Acoustics</span>
        <h2>A compromise you hear every day</h2>
        <p class="article-lead">
          Strictly speaking, a freshly tuned piano is slightly out of tune in almost every interval – and that is entirely on purpose. It is the only way to play in all 24 major and minor keys on the same keyboard. Behind it lies a math problem that has kept musicians busy for more than 2,000 years.
        </p>

        <h3>Pure intervals: simple number ratios</h3>
        <p>
          When two notes sound especially calm together, their frequencies form a simple ratio: octave <strong>2 : 1</strong>, fifth <strong>3 : 2</strong>, major third <strong>5 : 4</strong>. Their overtones then line up exactly, and nothing beats.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Go to “Consonance &amp; Dissonance” →</button>
        </div>

        <h3>The problem: twelve fifths don’t add up</h3>
        <p>
          Stack twelve pure fifths (C – G – D – A – E – …) and you arrive back at C, seven octaves higher. In theory. In reality the tower of fifths is a tiny bit too tall: (3/2)¹² is about 129.75, but seven octaves are exactly 2⁷ = 128. This gap of about 23.5 cents – almost a quarter of a semitone – is called the <strong>Pythagorean comma</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Listening check: the comma</h4>
          <p>First the normal C, then both at once: the C at the end of twelve pure fifths (brought back to the starting octave) together with the original. The wobble is the gap that has to disappear somewhere in the system.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Original C</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ Fifths C + original C</button>
          </div>
        </div>

        <h3>The solution: all semitones the same size</h3>
        <p><strong>Equal temperament</strong> shares the comma fairly among all twelve fifths. Every semitone is exactly the same size (100 cents). The consequences:</p>
        <ul class="article-steps-list">
          <li><strong>Fifths:</strong> just under 2 cents too small – practically pure. At most you hear a slow beat.</li>
          <li><strong>Major thirds:</strong> about 14 cents too wide. Listen closely and you notice a fast shimmer in the sound.</li>
          <li><strong>In return:</strong> every key sounds equally good, and modulating or transposing has no limits.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Listening check: pure versus equal</h4>
          <p>Listen for the fast flutter in the equal-tempered third – in the pure third the sound stands still. With the fifths the difference is much smaller.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Pure major third (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Equal-tempered major third</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Pure fifth (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Equal-tempered fifth</button>
          </div>
        </div>

        <h3>A look back in history</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pythagorean (Middle Ages)</h5>
            <p>Pure fifths, but very sharp thirds – fitting for music built mainly on fifths and octaves.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Meantone (Renaissance &amp; early Baroque)</h5>
            <p>Pure major thirds, but an unusable “wolf fifth”. Remote keys sounded sour and were avoided.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Well-tempered &amp; equal</h5>
            <p>Bach’s <em>Well-Tempered Clavier</em> (1722) showed that you can play in all 24 keys – still with slight differences in color. Fully equal temperament took over in the 19th century and is the standard today.</p>
          </div>
        </div>

        <h3>What the tuner has to do with it</h3>
        <ul class="article-steps-list">
          <li><strong>Equal:</strong> the default setting. Every string is tuned to its equal-tempered pitch.</li>
          <li><strong>Sweetened (guitar, under “Intonation”):</strong> The frets are placed for equal temperament, but when you fret, string tension and finger pressure pull many notes slightly sharp. Sweetened tuning therefore lowers most strings by 0.5 to just over 2 cents, with the B string as the reference. Open chords in first position sound rounder as a result.</li>
          <li><strong>Railsback (piano, under “Stretch”):</strong> Piano strings are stiff, so their overtones sit slightly sharp. Piano tuners therefore stretch the octaves: the bass lower, the treble higher – by up to 30 cents at the extremes. The curve is named after the physicist O. L. Railsback.</li>
          <li><strong>Concert pitch:</strong> 440 Hz for A is the international standard. Many orchestras tune slightly higher to 442 or 443 Hz, Baroque ensembles often lower to 415 Hz. In the tuner you set the value with the A control.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Open the tuner →</button>
        </div>
      </div>
    `},{"id":"art-jazz-voicings","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 19h18M3 12h18M3 5h18\"/><circle cx=\"7\" cy=\"19\" r=\"2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"currentColor\"/><circle cx=\"17\" cy=\"5\" r=\"2\" fill=\"currentColor\"/></svg>","badgeClass":"badge-peach","title":"Hearing jazz voicings","subtitle":"How the third and seventh shape the sound and when the fifth matters","tag":"Jazz harmony","render":() => `
      <div class="article-body">
        <h2>One chord, two voicings</h2>
        <p class="article-lead">A voicing is the way chord tones are distributed among the voices. Listen to C7 twice. The root C stays in the bass. Which note moves up?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Close C7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Open C7</button>
          <p>The third, E, jumps up an octave. The minor seventh now lies below the third. This note is called B♭ in international notation and B in German notation.</p>
        </div>
        <h3>What you can leave out</h3>
        <p>Both examples omit the fifth, G. Above C, the major third and minor seventh already identify C7. Raise the seventh by a semitone to get Cmaj7. Add D, the major ninth, to make Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 without the fifth</button>
        <h3>When one semitone matters</h3>
        <p>The next two chords share the same root, minor third and minor seventh. Listen for the fifth, G, among the other notes. In the second example it drops a semitone.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>That diminished fifth is what makes the half-diminished chord stand out.</p>
        </div>
        <p>For more practice with maj9, 7♭9 and 7♯9, try level 4 of “Chords (Simultaneous)”.</p>
      </div>`},{"id":"art-jazz-progressions","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 8h4m3 4h4m3 4h4M3 14h4m3 4h4m3 4h4M3 2h4m3 4h4m3 4h4\"/></svg>","badgeClass":"badge-sage","title":"Hearing jazz progressions","subtitle":"From ii–V–I to turnarounds and tritone substitution","tag":"Jazz harmony","render":() => `
      <div class="article-body">
        <h2>Two paths to C major</h2>
        <p class="article-lead">Follow the bass. Does it start on D or F? Both progressions lead through G7 back to the tonic Cmaj7. These examples start right away. In the exercise you hear the tonic first for orientation.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 is built on the second degree. We call ii7–V7–Imaj7 a ii–V–I for short. The F in Dm7 stays in G7 and then drops a semitone to E. In the second example the bass starts on the fourth degree.</p>
        </div>
        <h3>In minor</h3>
        <p>Above D you now hear F, A♭ and C. The diminished fifth A♭ turns Dm7 into a half-diminished chord (iiø7). Compare it with Fm7 (iv7). Here G7 resolves to a plain C minor triad.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>A turnaround leads back to the start</h3>
        <p>Play the progression twice in a row. The open ending on G7 pulls back to Cmaj7. In the second example the third of Am7 rises from C to C♯. This turns vi7 into the secondary dominant A7 (VI7), leading to Dm7.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Tritone substitution</h3>
        <p>Replace G7 with D♭7 (♭II7). Their roots G and D♭ are a tritone apart. Both guide tones of G7, B and F, still sound. In D♭7 we spell B as C♭. The third and seventh swap roles. The bass moves down two semitones from D through D♭ to C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – D♭7 – Cmaj7</button>
      </div>`},{"id":"art-jazz-phrasing","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V6l10-2v12\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"16\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"Jazz phrasing and swing","subtitle":"Chord tones, chromatic approaches, syncopation and straight vs. swung eighths","tag":"Jazz & melody","render":() => `
      <div class="article-body">
        <h2>Chord tones and target notes</h2>
        <p class="article-lead">A jazz line rarely wanders through the scale at random. It aims for audible anchor notes in the harmony — especially the third and seventh. When a motif over Cmaj7 lands on the major seventh B, you immediately hear that unmistakable jazz color.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Motif over Cmaj7 (target note B)</button>
          <p>Lock onto the starting note first, then notice which chord tone the phrase settles on.</p>
        </div>
        <h3>Chromatic approach tones and syncopation</h3>
        <p>To lead into a target tone with extra pull, players often place a non-diatonic note a semitone away right before it — such as F♯ leading to G, or E♭ leading to E. At the same time, jazz lines love placing accents on off-beats (“and” subdivisions) and tying them across the next beat. These syncopations give the melody forward momentum.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Syncopation and chromatic approach</button>
        <h3>Phrasing over ii–V–I</h3>
        <p>Across Dm7 – G7 – Cmaj7, guide tones connect by semitone: F (the seventh of G7) resolves smoothly down to E (the third of Cmaj7). Tracking the chord changes while taking dictation makes those target notes much easier to hear.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Straight phrase over ii–V–I</button>
        <h3>Straight vs. swung eighths — same notation, different feel</h3>
        <p>In jazz notation, swung eighth notes are almost always written as regular straight eighths. The characteristic long–short feel happens in performance within each beat, while rests, ties, barlines and the harmonic accompaniment stay metrically steady.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Same phrase: straight</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Same phrase: swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Swung melody alone</button>
          <p><strong>Practice note:</strong> The 2:1 ratio used here (like a triplet quarter plus eighth) is a simplified training model for ear training. In live jazz, swing is never a rigid grid — depending on tempo, style and phrasing it can feel lighter, deeper or straighter. In dictation, you write the exact same eighth notes either way.</p>
        </div>
      </div>`},{"id":"art-enharmonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 5v14M9.5 4v14M3 10l9-2M3 15.5l9-2\"/><path d=\"M16 3.5V19c3-1.6 5-3.6 5-5.7 0-2.6-3.2-2.9-5-.6\"/></svg>","badgeClass":"badge-lilac","title":"Enharmonics: Is F♯ the Same as G♭?","subtitle":"One key, two names: why the spelling tells you where a note wants to go","tag":"Harmony & Notation","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmony &amp; Notation</span>
        <h2>One key, two names</h2>
        <p class="article-lead">
          There is a single black key between F and G on the piano. Sometimes it is called F♯, sometimes G♭. Notes that sound the same but are written differently are called <strong>enharmonic equivalents</strong>. Swapping one name for the other is called <strong>enharmonic respelling</strong>.
        </p>

        <h3>These notes share a key</h3>
        <ul class="article-steps-list">
          <li><strong>Black keys:</strong> C♯ = D♭, D♯ = E♭, F♯ = G♭, G♯ = A♭, A♯ = B♭. In German, B♭ is simply called B.</li>
          <li><strong>White keys:</strong> E♯ = F, F♭ = E, B♯ = C, C♭ = B. So white keys can carry an accidental too.</li>
          <li><strong>Double accidentals:</strong> F double sharp = G, B double flat = A.</li>
        </ul>

        <h3>Why one name is not enough</h3>
        <p>
          Major and minor scales use each letter name exactly once. That is why D major is spelled D – E – <strong>F♯</strong> – G – A – B – C♯. With G♭, the scale would contain two different Gs and no F at all. In D♭ major it is the other way round: D♭ – E♭ – F – <strong>G♭</strong> – A♭ – B♭ – C. Here, F♯ would break the pattern.
        </p>
        <p>
          The same goes for chords. Triads are built from thirds, which means every other letter name. C minor is written C – E♭ – G. C – D♯ – G sounds the same on the piano, but it no longer looks like a triad.
        </p>

        <h3>The spelling shows the direction</h3>
        <p>
          A sharp often points up, a flat often points down: G♯ leans toward A, A♭ toward G. Listen to the key on its own first, then in two different settings.
        </p>
        <div class="article-highlight-box">
          <h4>Listening check: G♯ or A♭?</h4>
          <p>The middle chord contains the same key both times. In A minor it is the third of E7 and pulls up to A as the leading tone. In C major it is the third of F minor and sinks down to G.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Just the note</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ As G♯: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ As A♭: C – Fm – C</button>
          </div>
        </div>
        <p>
          Intervals change their names in the same way. F – A♭ is a <strong>minor third</strong>, F – G♯ an <strong>augmented second</strong>. Both span three semitones. Your ear decides from the context, and the notation records that decision.
        </p>

        <h3>One tritone, two destinations</h3>
        <p>
          The tritone makes this especially exciting. The keys B and F are part of G7 and, spelled C♭ and F, also part of D♭7. The two chords share their tensest core, yet they resolve to completely different keys.
        </p>
        <div class="article-highlight-box">
          <h4>Listening check: same tension, two resolutions</h4>
          <p>B – F is a diminished fifth and closes in to C – E. C♭ – F is an augmented fourth and opens out to B♭ – G♭.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Just the tritone</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ D♭7 → G♭</button>
          </div>
        </div>
        <p>
          Composers use this kind of ambiguity to slip into distant keys by surprise. This is called <strong>enharmonic modulation</strong>. Jazz musicians often replace G7 directly with D♭7, which is known as <strong>tritone substitution</strong>.
        </p>

        <h3>Keys have doubles too</h3>
        <p>
          F♯ major (6 ♯) and G♭ major (6 ♭) use the same piano keys and meet at the bottom of the circle of fifths. With other pairs, the spelling with fewer accidentals usually wins: D♭ major (5 ♭) rather than C♯ major (7 ♯), B major (5 ♯) rather than C♭ major (7 ♭).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">To the circle of fifths →</button>
        </div>

        <h3>Do they really always sound the same?</h3>
        <p>
          On pianos and keyboards they do, because equal temperament makes every semitone the same size. In just intonation they do not: go up two pure major thirds from C and you reach a G♯. A♭ lies one pure major third below the upper C and is about 41 cents higher, which is almost half a semitone.
        </p>
        <div class="article-highlight-box">
          <h4>Listening check: pure G♯ against pure A♭</h4>
          <p>Compare the single notes first. Together they clash clearly.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Pure G♯</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ Pure A♭</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ Both together</button>
          </div>
        </div>
        <p>
          This is why some Renaissance and Baroque organs and harpsichords had split black keys. Singers and string players still adjust their pitch to the context today. In melodies, a leading tone such as G♯ often moves even closer to its target and ends up higher than A♭.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">To the article on tuning →</button>
        </div>

        <h3>How to find the right spelling</h3>
        <ul class="article-steps-list">
          <li><strong>Check the key:</strong> If the note belongs to the scale, use the scale’s accidental.</li>
          <li><strong>Check the chord:</strong> Spell triads and seventh chords so that they stack up in thirds.</li>
          <li><strong>Check the direction:</strong> Chromatic passing notes are usually written with ♯ going up (F – F♯ – G) and with ♭ going down (G – G♭ – F).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">See accidentals on the staff →</button>
        </div>
      </div>
    `},{"id":"art-check-tabs","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18M3 10h18M3 15h6M3 20h6\"/><path d=\"m12.5 17.5 3 3 5.5-6\"/></svg>","badgeClass":"badge-peach","title":"Is This Tab Right?","subtitle":"Five steps to check by ear whether the numbers are right","tag":"Practice","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Practice</span>
        <h2>Is This Tab Right?</h2>
        <p class="article-lead">Tabs on the internet are often written by fans, by ear. Some are very accurate, others contain wrong numbers. These five steps show you whether you can trust a tab.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Our example</h4>
          <p>This is the riff as the tab has it. When it is played, one spot sounds different. Can you find it before you read on?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">As written</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">As played</span></button>
          </div>
        </div>

        <h3>1. Check tuning and capo</h3>
        <p>Look at the top of the tab first. That is usually where you find the tuning and the capo fret. If <strong>everything sounds too high or too low by the same amount</strong>, the numbers are probably right and only the capo or tuning is missing.</p>
        <div class="article-highlight-box tab-example">
          <h4>Same shapes, with and without a capo</h4>
          <p>With a capo on fret 2, the whole riff sounds a whole step higher.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">No capo</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Capo on fret 2</span></button>
          </div>
        </div>

        <h3>2. Compare the first note</h3>
        <p>Play only the first note and sing it back. Then listen to the start of the recording. Is it the same note? The rest is only worth checking once the start is right.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">First note</span></button>
        </div>

        <h3>3. Follow the melody</h3>
        <p>Hum the melody and trace the tab with your finger. When your finger moves to a higher string or a higher fret, the melody usually goes up. Watch out when the string changes: fret 5 on the A string sounds exactly like the open D string.</p>

        <h3>4. Tap the rhythm</h3>
        <p>Many internet tabs leave out the rhythm. Tap along with the recording and say the numbers as you go. That tells you which notes are short.</p>
        <div class="article-highlight-box tab-example">
          <h4>Same numbers, different rhythm</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Our riff</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Different rhythm</span></button>
          </div>
        </div>

        <h3>5. Check suspicious spots one by one</h3>
        <p>If something sounds off, play only that note and the one before it. Then try one fret higher and one fret lower. Often it is just one fret or the neighboring string.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>The answer</h4>
          <p>The third note was wrong: the tab had fret 2 on the A string, but fret 3 is played.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">As written</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">As played</span></button>
          </div>
        </div>

        <h3>Your fingering may differ too</h3>
        <p>The same note can often be played in several places. If someone in a video uses a different spot than the tab, both can still be right. What counts is what you hear.</p>

        <div class="article-highlight-box">
          <h4>Tabs are older than you think</h4>
          <p>Lute players were already writing tablature more than 500 years ago. In 1507, the first printed lute books were published in Venice, by Francesco Spinacino. In Italy, the highest string was usually at the <strong>bottom</strong> back then. In France, <strong>letters</strong> were used instead of numbers: a for the open string, b for fret 1. In 1536, the Spaniard Luis de Milán wrote numbers and put the highest string at the top, just like today.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Theory: Tablature →</button>
        </div>
      </div>
    `},{"id":"art-piano-comping","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M9 13v7M15 13v7\"/><path d=\"M7.5 4v9h3V4M13.5 4v9h3V4\"/></svg>","badgeClass":"badge-sage","title":"Piano: from chord sheet to song","subtitle":"Why bass on the left and triads on the right don’t sound like the song yet","tag":"Piano practice","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Practice</span>
        <h2>From chord sheet to song</h2>
        <p class="article-lead">You know the chords. You play the bass on the left and the triad on the right, and it still doesn’t sound like the song. Your chord shapes are not the problem. The chord sheet leaves out most of what you hear on the recording.</p>
        <p>What’s missing is where the bass is heading, how the notes are spread, the rhythm, the fills and the build-up. Here they are added one after another, layer by layer, always over the same four chords.</p>
        <div class="article-highlight-box comping-example">
          <h4>Both times the sheet says C, G, Am, F</h4>
          <p>Listen to both versions first. In the chart, each row is one key, from high to low, and the boxes show when it sounds. Tap a chord to hear just that bar.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">As on the sheet</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">As in a song</span></button>
          </div>
        </div>
        <h3>1. Listen first: who plays what?</h3>
        <p>On the recording, there is usually a whole band. You have two hands. So don’t try to copy everything. Translate what matters most.</p>
        <ul class="article-steps-list">
          <li><strong>Bass and kick drum</strong> become your left hand.</li>
          <li><strong>Snare or claps</strong> become right-hand accents, usually on 2 and 4.</li>
          <li><strong>Hi-hat or guitar</strong> become soft notes in between, often played with the thumb.</li>
          <li><strong>Strings and pads</strong> become held notes and pedal.</li>
          <li><strong>The riff everyone recognizes</strong> goes on top in your right hand.</li>
          <li><strong>The vocals</strong> are not yours to play. You leave room for them.</li>
        </ul>
        <p>Listen to the chorus three times: once for the bass only, once for the drums only, and once for whatever you would hum along to. From that, pick <strong>one bass line, one rhythm and one signature element</strong>. You rarely need more.</p>
        <h3>2. Left hand: the bass is going somewhere</h3>
        <p>If you only put the root on beat 1, you get four separate chords. In a song, the bass plays a line that connects them. There are three ways to do that:</p>
        <ul class="article-steps-list">
          <li><strong>Borrow the rhythm of the kick drum.</strong> A very common one is 1, the “and” of 2, and 3.</li>
          <li><strong>Walk instead of jumping.</strong> Put a B in the bass under the G chord, and the line runs C, B, A. On a chord sheet, that is written G/B.</li>
          <li><strong>Play a connecting note just before the change.</strong> Here, a G leads from A to F, and later from F back to C.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>From roots to a line</h4>
          <p>The right hand stays the same. Only the left hand changes.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Roots only</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Bass line</span></button>
          </div>
        </div>
        <h3>3. Right hand: sound, not triads</h3>
        <p>In pop songs, you hear plain triads less often than the sheet suggests. Three things make the difference:</p>
        <ul class="article-steps-list">
          <li><strong>One note stays put.</strong> Here, the G fits all four chords. It turns Am into Am7, and without its third, A, the F sounds open and wide (Fsus2).</li>
          <li><strong>Doubled notes are dropped.</strong> If the B is already in the bass, you don’t need it again on the right.</li>
          <li><strong>The top note matters most.</strong> People hear it as a small melody, here C, D, C, C. If it clashes with the vocals, find another position.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Triads or an open sound?</h4>
          <p>The bass line is the same. On the right, only the notes that have to move still move.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Triads</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Open sound</span></button>
          </div>
        </div>
        <h3>4. Both hands play one groove</h3>
        <p>This is often the hardest part. Many people practice right and left separately and then put them together. But the groove only happens <strong>between</strong> the hands. So split your right hand: the upper notes go on the beats, and the thumb plays softly in between. Together with the bass, that gives you steady eighth notes, like a hi-hat.</p>
        <p>Tap it on a table first and say: “both, thumb, top, both, both, thumb, top, thumb.” Add the keys only once that feels smooth.</p>
        <div class="article-highlight-box comping-example">
          <h4>Held or in the groove?</h4>
          <p>The same notes, just spread differently across the bar.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Chords held</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">With groove</span></button>
          </div>
        </div>
        <h3>5. The chord arrives earlier than you think</h3>
        <p>In many pop songs, the chord doesn’t change on beat 1 but already on the “and” of 4. The bass still lands on 1. This small shift pushes the music forward, and without it a song can sound stiff. In the chart, a dashed outline marks a note that is still held from the bar before.</p>
        <div class="article-highlight-box comping-example">
          <h4>On beat 1 or early?</h4>
          <p>Listen to the moment between two bars. Practice the early change in just one place at first, for example before the F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Change on beat 1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Early change</span></button>
          </div>
        </div>
        <h3>6. Play into the gaps</h3>
        <p>When nobody is singing, the piano can answer. Three to five notes are enough, and the last one leads into the next chord. In C major, <strong>C, D, E, G and A</strong> fit over all four chords. If the song has a well-known riff, use that instead of a fill of your own. It tells people which song this is faster than any beautiful chord.</p>
        <div class="article-highlight-box comping-example">
          <h4>The fourth bar answers</h4>
          <p>The chart shows the bar with the fill.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Without fill</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">With fill</span></button>
          </div>
        </div>
        <h3>7. Verse and chorus are not the same</h3>
        <p>Often the same few chords come around for the whole song. It still goes somewhere because of four controls: how many notes, how high, how loud, and how busy the bass is.</p>
        <ul class="article-steps-list">
          <li><strong>Intro:</strong> the riff, or just the upper notes.</li>
          <li><strong>Verse:</strong> long bass notes, few notes on top, plenty of room for the words.</li>
          <li><strong>Before the chorus:</strong> the groove comes in and gets louder. Or you leave one beat of silence.</li>
          <li><strong>Chorus:</strong> octaves on the left (single bass notes if your hand is small), full chords on the right, accents on 2 and 4.</li>
          <li><strong>Last verse or bridge:</strong> almost nothing once more. That makes the final chorus count.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Four bars of verse, four bars of chorus</h4>
          <p>Both parts use the same chords and the same tempo.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Verse, then chorus</span></button>
          </div>
        </div>
        <h3>8. What type is your song?</h3>
        <p>Not every song rocks along in eighth notes. Keep the bass line and the voicing, and just change the rhythm. The songs named here stand for a way of playing. The examples are small patterns of our own.</p>
        <div class="article-highlight-box comping-example">
          <h4>Broken sixteenths</h4>
          <p>You hear an even ripple, as in “Someone Like You” by Adele. The right hand alternates bottom, top, middle, top over a long bass note. Only the first note of each group of four is stressed.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Broken sixteenths</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Three, three, two</h4>
          <p>You hear a circling pattern that pulls against the beat, as in “Clocks” by Coldplay. Divide eight eighth notes into 3 + 3 + 2 and stress the top note each time. Your foot keeps tapping steady quarter notes.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Three, three, two</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Ballad in six-eight</h4>
          <p>You can count “1 2 3 4 5 6” and sway on 1 and 4, as in “Hallelujah” by Leonard Cohen. The bass comes on 1 and 4, and the right hand runs up the chord and back down.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Ballad in six-eight</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Guitar song</h4>
          <p>The original is mostly a guitar. Transfer its strumming pattern instead of holding triads. A very common one is “down, down up, up down up”: right hand on 1, 2, the “and” of 2, the “and” of 3, 4, and the “and” of 4. There is no strum on 3, so your left hand fills in.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Guitar song</span></button>
          </div>
        </div>
        <h3>How to approach a new song</h3>
        <ol class="article-steps-list">
          <li><strong>Listen:</strong> the chorus three times, as above. Mark on the sheet where the bass plays and whether the chord changes on beat 1 or earlier.</li>
          <li><strong>Bass:</strong> play only the bass line and hum the melody.</li>
          <li><strong>Voicing:</strong> find the note that can stay put, and write down the top notes.</li>
          <li><strong>Groove:</strong> loop it over just two chords, slowly, until you can talk while playing.</li>
          <li><strong>Song:</strong> play it all the way through. Then thin out the verse, and add the riff and fills last.</li>
        </ol>
        <h3>When you get stuck</h3>
        <ul class="article-steps-list">
          <li><strong>It’s too much at once:</strong> take layers away in this order: fills, early changes, thumb. The bass stays.</li>
          <li><strong>The groove stumbles at the change:</strong> practice only the seam, the last beat of one bar and the first beat of the next.</li>
          <li><strong>It sounds stiff:</strong> check your volumes. The bass and upper notes carry the sound, and the thumb is barely there.</li>
          <li><strong>It sounds muddy:</strong> lift the pedal with every new bass note and press it again right after. And low down in the left hand, play single notes, fifths or octaves instead of close triads.</li>
          <li><strong>It all falls apart when you sing:</strong> go back one layer until both work together.</li>
          <li><strong>Nobody is singing:</strong> play the melody on top in your right hand, with one or two chord notes below it on the beats. Your left hand takes over the notes in between.</li>
          <li><strong>It still sounds wrong:</strong> trust your ear more than the sheet. Chord sheets from the internet often leave out bass notes and quick changes.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Tool: Piano Guide →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Knowledge: Sing &amp; Play →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Article: The 4-Chord Phenomenon →</button>
        </div>
      </div>
    `},{"id":"art-earworms","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12a9 9 0 1 1-2.6-6.4\"/><polyline points=\"18.4 2.6 18.4 5.6 15.4 5.6\"/><circle cx=\"10.2\" cy=\"14.8\" r=\"2\"/><path d=\"M12.2 14.8V8.4l3.6 1.2\"/></svg>","badgeClass":"badge-lilac","title":"Why Do We Get Earworms?","subtitle":"How repetition, expectation, and musical memory keep a melody looping in your head","tag":"Listening & Memory","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Listening &amp; Memory</span>
        <h2>A loop your brain builds all by itself</h2>
        <p class="article-lead">
          You catch a few bars of a song in passing – and hours later that exact line is still spinning in your head. Music psychologists call this <strong>involuntary musical imagery</strong>; in everyday life, it is an <strong>earworm</strong>. A melody sticking like that is not a glitch in the system, but the result of <strong>repetition</strong>, <strong>expectation</strong>, and <strong>musical memory</strong> working closely together.
        </p>

        <h3>1. Repetition: Why your brain loves patterns</h3>
        <p>
          An earworm is almost never a full song. It is usually a compact snippet – a chorus hook or a short motif of two to four bars. Pieces of that size fit easily into working memory and replay effortlessly:
        </p>
        <ul class="article-steps-list">
          <li><strong>Short, singable contour:</strong> Catchy tunes move mostly in small, easy-to-sing steps and leaps (seconds and thirds). Your ear follows the line as naturally as a spoken phrase.</li>
          <li><strong>One memorable hook:</strong> Too smooth feels predictable; too jumpy is hard to hold onto. A melody sticks best when a calm stepwise line is paired with <em>one</em> distinctive leap or rhythmic twist.</li>
          <li><strong>Repetition with a gentle turn:</strong> When the same motif returns right away – slightly shifted or landing on a fresh note – it feels instantly familiar while staying engaging.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Listen &amp; compare: What sticks more easily?</h4>
          <p>Both examples share the same key and tempo. The first builds on a repeating motif with one clear upward hook; the second wanders through wide leaps with no repetition:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Catchy loop (motif + hook)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Contrast: no repetition</button>
          </div>
        </div>

        <h3>2. Expectation: The pull of an open loop</h3>
        <p>
          Your brain never listens to music passively – it is always predicting one step ahead. It anticipates the next beat, the next scale degree, and above all the harmonic release back to the home note (the <strong>tonic</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>Unfinished thoughts stay active:</strong> When a familiar phrase pauses on a tense degree – such as the dominant or the leading tone – your ear notices the missing landing. Much like the <strong>Zeigarnik effect</strong> for unfinished tasks, the brain keeps open musical ideas closer to the surface than neatly resolved ones.</li>
          <li><strong>Built to circle back:</strong> Many pop choruses and 4-chord loops never settle onto a final resting tonic. Instead, the last chord and pickup notes lean straight back into bar one – an intentional endless loop.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Feel the pull: open or settled?</h4>
          <p>Hear the open version first: it stops on the leading tone <strong>B</strong> over the dominant, so your mind almost supplies the missing <strong>C</strong> on its own. Then hear the same phrase come peacefully to rest:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Open ending (pulls forward)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Closed ending (comes to rest)</button>
          </div>
        </div>

        <h3>3. Musical memory: The inner listening loop</h3>
        <p>
          The reason you can hear a tune inside your head without speakers is the <strong>phonological loop</strong> in working memory. It is the same short mental scratchpad you use to hold a phone number by silently repeating it – only here it stores pitch, timbre, and rhythm.
        </p>
        <p>
          Listening and movement are tightly linked in that loop: even silent mental singing activates motor areas for voice, breath, and pulse. Once a melody is well worn into long-term memory, it tends to surface whenever your attention is lightly occupied – brushing your teeth, going for a walk, showering, or drifting toward sleep.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Common everyday triggers</h5>
            <p>A stray word from the lyrics, a matching rhythm like footsteps or a turn signal, a familiar place, or simple quiet routine when your mind is idling.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Why this helps your ear training</h5>
            <p>That exact inner listening loop powers <strong>audiation</strong> – hearing intervals, scale degrees, and melodies silently in your mind. Getting earworms means your musical memory is already wide awake.</p>
          </div>
        </div>

        <h3>4. Turning earworms into practice – and letting them go</h3>
        <p>
          Instead of fighting a stubborn melody, try treating it as a quick listening exercise: which leap creates the hook? Does the phrase end suspended, or does it settle calmly on the tonic? Often that shift to curious listening is enough to untangle the loop.
        </p>
        <p>
          When a tune still refuses to move on, four simple steps usually help:
        </p>
        <ul class="article-steps-list">
          <li><strong>Listen all the way to a real ending:</strong> Give your brain the resolution it keeps reaching for. Hearing the song finish cleanly often closes the open expectation.</li>
          <li><strong>Give working memory a different job:</strong> A quick word puzzle, reading aloud, or a bit of mental math uses the same inner loop and gently nudges the tune aside.</li>
          <li><strong>Play a short, resolved tune instead:</strong> A simple melody with a clear final cadence can overwrite the stuck snippet in working memory.</li>
          <li><strong>Avoid forcing it away:</strong> Trying hard <em>not</em> to think of a melody makes you keep checking whether it is still there – restarting the loop each time.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">To the Melody reference →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Article: Musical Magnetism →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Article: Why Do My Mistakes Keep Coming Back? →</button>
        </div>
      </div>
    `},{"id":"art-major-mood","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-chords",{size:24}):"","badgeClass":"badge-lilac","title":"Why can a major key sound sad?","subtitle":"Four chords, three versions. How do tempo and melody change the mood?","tag":"Major keys & mood","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Listening experiment</span>
        <h2>A reunion or a goodbye?</h2>
        <p class="article-lead">Two people wave to each other at a train station. Is the train pulling in or pulling away? Listen to both versions. Which one fits each scene for you?</p>

        <div class="article-highlight-box">
          <h3>What changes the second time?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Brisk</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Slow</button>
          </div>
        </div>

        <p>Both versions use <strong>C major, F major, G major and C major again</strong>. Even the top notes rise in exactly the same way. In B, though, each new chord takes two and a half times as long to arrive. Sing along with the top notes. On the third chord, can you feel the wait for the last note?</p>

        <h3>What does “major” tell you?</h3>
        <p>Play C, E and G together and you hear a C major triad. E is a major third above C. That interval tells you this triad is major. Whether the music feels cheerful, calm or wistful also depends on <strong>how the notes move</strong>.</p>

        <div class="article-highlight-box">
          <h3>Now follow the top note</h3>
          <p>Compare B and C. Both are equally slow. Hum along with one line, then the other.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Rising</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · Falling</button>
          </div>
        </div>

        <p>In B the top line climbs step by step to the tonic <strong>(G – A – B – C)</strong>. In C it falls <strong>(C – A – G – E)</strong>. All the other parts stay the same. The falling line might sound like a sigh. You might even hear relief in it.</p>
        <p>Try it with your own voice. Say “See you soon” twice, first quickly with a rising voice, then slowly with a falling voice. The second time you might hear a hint of sadness in the goodbye. We can hear those familiar patterns of speech in a melody, too.</p>
        <h3>Back at the station</h3>
        <p>Play C again and picture someone finally stepping off the train. Then listen to that same version as you imagine the train pulling away. Does it feel different? The story you have in mind shapes what you feel, too.</p>
        <p><strong>Next time you hear a song,</strong> describe its mood first. Then listen for the tempo and sing along with the melody. Only then check whether the final chord is major or minor. That way you can tell the two questions apart, even when a goodbye is in a major key.</p>
      </div>
    `},{"id":"art-missing-fundamental","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"The note that isn’t there","subtitle":"What do you hear when Lauschebär takes away the lowest note?","tag":"Psychoacoustics","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Listening experiment</span>
        <h2>Can you keep humming the same note?</h2>
        <p class="article-lead">Lauschebär has mixed five pure tones into one sound. The second time around, he leaves out the lowest one. Listen at a moderate volume. Try headphones if you like.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Listen first, then hum</h3>
          <p>Play sound 1 and hum the note that sticks in your ear. Now play sound 2. Do you need to hum a higher note?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Sound 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Sound 2</button>
          </div>
        </div>

        <p>The second sound may seem thinner or brighter, yet you can keep humming at the same pitch. In that case, the main change you hear is in the <strong>timbre</strong>. If you hear separate high notes, try the comparison again after listening to the low note on its own.</p>

        <h3>Which note is missing?</h3>
        <p>The lowest tone in sound 1 vibrates 220 times a second. That’s the <strong>fundamental</strong>, an A at 220 Hz. Above it are four <strong>overtones</strong> at 440, 660, 880 and 1100 Hz. In sound 2, Lauschebär plays just those four.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Take sound 2 apart</h3>
          <p>Listen to the missing note first. Then notice how high the four overtones sound on their own. Can you pick out the low A again when all four play together?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ 220 Hz alone</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Overtones one by one</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Overtones together</button>
          </div>
        </div>

        <h3>Where does the low A come from?</h3>
        <p>Picture four wheels, each with a red dot on its rim. All the dots start at the top. By the time the first wheel has turned twice, the others have turned exactly three, four and five times. Now all the dots are back at the top.</p>
        <p>The four overtones vibrate two, three, four and five times as fast as the missing fundamental. Their combined pattern repeats <strong>220 times a second</strong>. Your ear can pick up a pitch of 220 Hz even though the app plays no sine wave at that frequency. This is called the <strong>missing fundamental</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Will the A stay low this time?</h3>
          <p>Compare sound 2 with sound 3. The lowest tone played is still 440 Hz. The numbers below the bars are frequencies in hertz. Dashed lines mark missing tones.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Sound 2 · Four overtones
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Sound 3 · Only 440 and 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Take away 660 and 1100 Hz and you have just two wheels left. By the time one has turned once, the other has turned twice. Both dots are back at the top in half the time. The pattern now repeats 440 times a second. If you heard the low A before, you may hear the pitch jump <strong>up an octave</strong>.</p>
        <h3>Bass from a phone speaker</h3>
        <p>You may have noticed this on a small speaker. It barely reproduces the lowest notes of a bass line, yet you can still hum along. The overtones often tell you where the bass is going.</p>
      </div>
    `},{"id":"art-song-intervals","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Why can’t I recognize intervals in songs?","subtitle":"Find a major third in a melody and sing the missing note.","tag":"Intervals in songs","render":() => `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Listening experiment</span>
        <h2>Where’s the leap?</h2>
        <p class="article-lead">Two notes, a moment to think, and you know the answer. In a song, the melody has already moved on by three notes while you’re still thinking. Try a few ways to find that spot again.</p>

        <div class="article-highlight-box">
          <h3>On its own, then in a phrase</h3>
          <p>Listen to the two flute notes and hum them back. From C up to E is four semitones, a <strong>major third</strong>. Now play the melody with piano. Lift a finger when you hear the flute make that same leap.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ C and E alone</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Flute with piano</button>
          </div>
        </div>

        <h3>What makes it harder?</h3>
        <p>In an exercise, you already know which two notes to compare. In a song, you first have to <strong>follow one part</strong> and <strong>pick two consecutive notes</strong> in it. If you switch from a low piano note to the flute, you’ll hear a very different interval.</p>
        <p>Rhythm matters, too. You had time to hum the C in the first example. In the melody the E comes just a quarter of a second after the C. That long E stands out much more. That gives you a place to start.</p>

        <div class="article-highlight-box">
          <h3>Work back one note from the long note</h3>
          <p>Listen to the flute without the piano. Sing along with the long E in the middle. Listen again and add the short note just before it.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Flute alone</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>The flute plays E – D – <strong>C – E</strong> – F – D – C. The third and fourth notes form the major third you’re looking for.</p>
        </div>

        <h3>Can you already hear the next note?</h3>
        <p>This time the flute stops after C. Imagine the next note, then sing it on “la.” Play the whole phrase and sing along over the piano.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Up to C</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Check with piano</button>
        </div>

        <h3>How can a familiar song help?</h3>
        <p>The start of a familiar song can help you name a third. But you might only recognize the leap when the rhythm and the notes that follow also match the song. Try singing just the two notes of the leap. Stop after the second one. Sing the pair quickly, then slowly, then from a different starting note.</p>

        <div class="article-highlight-box">
          <h3>Listening test with a new starting note</h3>
          <p>Both melodies start with G and F. Listen for the leap from the <strong>second note to the third</strong>. In which melody does the flute go up a major third from F?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Melody A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Melody B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Listening test answer</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Melody B.</strong> From F to A is four semitones, just like C to E. In melody A the flute goes from F to A♭, up just three semitones. That’s a minor third. Sing the F in both examples and notice how far up you have to go next.</p>
            </div>
          </details>
        </div>

        <h3>Try it with your next song</h3>
        <p>Find a long note in the chorus. Go back a few seconds. Sing just the note before it and then the long note itself. Repeat the two notes on “la” without the words. You’ve just turned a song into your own interval exercise.</p>
      </div>
    `},{"id":"art-downbeat","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-rhythm",{size:24}):"","badgeClass":"badge-sage","title":"Where’s beat one?","subtitle":"Jump into a groove mid-bar and find the downbeat.","tag":"Pulse & meter","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Listening experiment</span>
        <h2>Your foot is tapping. When do you say “one”?</h2>
        <p class="article-lead">You turn on the radio. The band is already playing, and within seconds you’re tapping along. Now try saying “one” at just the right moment. What tells you when a new bar begins?</p>
        <div class="article-highlight-box">
          <h3>Jump in mid-bar</h3>
          <p>Tap your foot to the bright, steady hits of the hi-hat. Keep your foot going and tap your hand only where you think beat one falls. Your hand should tap once for every four foot taps.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Play</span></button>
          <p>Does the clip start on beat one, two, three or four? Listen again if you like before checking your answer.</p>
        </div>

        <h3>What each instrument tells you</h3>
        <p>The <strong>hi-hat</strong> gives you the pulse here. The hits are evenly spaced. In <strong>4/4 time</strong> you group those beats into fours. The first beat of each group is the downbeat, or beat one.</p>
        <p>The <strong>snare</strong> sounds like a sharp handclap. In this groove it lands on beats two and four. Say “two” and “four” in turn with each clap. Swap them around and they still fit the snare.</p>
        <p>Now listen to the low <strong>kick drum</strong>. It alternates between a single hit and two hits close together. Which one lines up with the piano?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Check groove A and count along</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>You come in on <strong>beat two</strong>. Count “two – three and – four – <strong>one</strong>.” The second low hit lands on “and.” Keep your foot steady. It’s only on your fourth foot tap that you hear the piano join the single kick.</p>
            <p>A bright wooden click now marks each downbeat. The numbers show where you are in the bar.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Count groove A</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Play</span></button>
          </div>
        </details>

        <h3>Does beat one have to be the loudest?</h3>
        <p>No. Beat one is a position in the bar. A band can play softly there or even leave a rest. Count “one, two, three, four” out loud. Next time, think “one” silently and come back in on “two.” Your foot keeps the place of the missing beat.</p>

        <div class="article-highlight-box">
          <h3>Try it without a kick on beat one</h3>
          <p>The second clip starts in a different place. The kick drum now plays only the double hit. Tap your hand on beat one again. Which beat does the clip start on?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Play</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Check groove B and count along</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>The double hit gives away <strong>beat three</strong>. Count “three and – four – <strong>one</strong>.” The piano comes in on your third foot tap. That’s the start of the new bar, even though the kick is silent.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Count groove B</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Play</span></button>
          </div>
        </details>

        <h3>Try it with your next song</h3>
        <p>Tap along without counting at first. Listen for a bass pattern starting over or a chord change. Try counting from one there and keep going for a few bars. Does it still fit the next time around? If all you hear is a steady pulse, several ways of counting may fit. Wait for another part to come in.</p>
      </div>
    `},{"id":"art-finding-key","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-sage","title":"How do you find the key by ear?","subtitle":"Hum the home note and tell major from minor","tag":"Finding the key","render":() => `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Listening experiment</span>
        <h2>How would you finish the tune?</h2>
        <p class="article-lead">The flute and piano stop just before the ending. Hum the note that would bring the tune to a satisfying end. You can put a name to it in a moment.</p>

        <div class="article-highlight-box">
          <h3>Match your note</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Tune without the ending</button>
          </div>
          <p>Keep humming and play these notes one at a time. Which one matches yours? An octave higher or lower counts too.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ D</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ E</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Which note feels like home?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>The flute stops on E. Did you keep humming that E? Try coming down a whole tone to <strong>D</strong>. Listen to the tension in the piano part release as you land. D is the <strong>tonic</strong>, the home note of this key.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Check the ending</button>
            </div>
          </details>
        </div>

        <h3>Major or minor?</h3>
        <p>Hum the same home note over both endings. The flute lands on D both times. Listen for the highest piano note in the final chord.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ D major</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ D minor</button>
        </div>
        <p>You hear F♯ right at the start. The <strong>D major</strong> ending brings it back. In the second ending, just that F♯ drops a semitone to F. The major third above D becomes a minor third. The color of the final chord changes while the note you hum stays the same.</p>

        <div class="article-highlight-box">
          <h3>Try it again without hints</h3>
          <p>The flute starts on E. Where do you want to land at the end? Hum your final note and find it on an instrument. Listen again to the first piano chord. Does it sound major or minor?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Second tune</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Reveal the key</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>From G♯, the last note you heard on the flute, go up a semitone to <strong>A</strong>. The piano returns to its opening chord. A, C and E make <strong>A minor</strong>. For A major you’d raise C to C♯.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Hum along on A</button>
            </div>
          </details>
        </div>

        <h3>Try it with a song</h3>
        <p>Pause just before the end of a line in the chorus. Hum the note you’d end the line on. Find it on a piano, one key at a time. You don’t need perfect pitch for this. Build a major and a minor triad on that note and compare each with the point where the chorus comes to rest.</p>
        <p>Try a second spot in the song. A melody can also end on the third or fifth. Even a list of all the notes can leave you guessing. C major and A natural minor share the same seven notes. What matters is whether you keep wanting to come back to C or to A.</p>
        <p>Do both seem possible? Some chord loops leave the question open. And if a different note feels like home in the verse and the chorus, the key may have changed.</p>
      </div>`},{"id":"art-hearing-the-band","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Why do I only hear the melody?","subtitle":"Pick out the bass, drums and piano when the whole band plays.","tag":"Focused listening","render":() => `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Listening experiment</span>
        <h2>What will you hum back?</h2>
        <p class="article-lead">Let the band play once. When it goes quiet, hum or tap the first thing that stuck in your ear.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>The whole band</span><span class="demo-action">Play</span></button>
        <p>Was it four high notes getting lower each time? You were following the strings. Maybe the quick piano notes or the thump of the kick drum caught your ear instead.</p>

        <h3>One voice among many</h3>
        <p>Imagine sitting at a crowded table with friends. Everyone is talking at once. Then you hear your name and suddenly you can follow the conversation at the far end.</p>
        <p>You can shift your attention in music too. When notes share a tone color and stay at the same pitch or move in small steps, it’s easy to hear them as a single line. Once you start singing along in your head, you tend to stick with it.</p>
        <p>So how do you find the bass? Give your ear something it can recognize. Lauschebär will ask the rest of the band to sit out for a moment.</p>

        <div class="article-highlight-box">
          <h3>First solo, then together</h3>
          <p>Choose an instrument. After two bars it starts over and the others join in. Stick with your part. Headphones can make the bass easier to hear than a phone speaker.</p>
          <p><strong>Bass</strong> · Hum along with the four low notes. Which way does the last note leap?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Bass, then band</span><span class="demo-action">Play</span></button>
          <p><strong>Drums</strong> · Tap your knee on the low thump and clap on the brighter stroke. Can you keep alternating when the band joins in?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Drums, then band</span><span class="demo-action">Play</span></button>
          <p><strong>Piano</strong> · Walk your fingers across the table with the first four notes. Can you hear the next group start lower again?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Piano, then band</span><span class="demo-action">Play</span></button>
        </div>

        <h3>Now without a head start</h3>
        <p>Here’s the same mix you heard at the start. Follow the bass all the way through. Do the bass and strings move in the same direction on their last note?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Hear the band again</span><span class="demo-action">Play</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Compare the last two notes</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>The bass leaps <strong>up</strong>. A moment later the strings take another step <strong>down</strong>. Play the clip twice and trace each movement in the air with your hand, one at a time.</p>
          </div>
        </details>

        <h3>Try it with your favorite song</h3>
        <p>Pick a chorus you can sing along to. Listen once and tap just the rhythm of the bass. The second time, sing along. Where does the bass do something interesting while you hold a long note?</p>
        <p>Direction can help you pick out an instrument too. In <strong>Soundstage &amp; Panorama</strong>, use headphones to tell where it sits between left and right.</p>
      </div>`},{"id":"art-shepard","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"The scale that never ends","subtitle":"Hear the Shepard scale and discover how three voices build an endless staircase.","tag":"Auditory illusion","render":() => `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Listening experiment</span>
        <h2>How high does the scale go?</h2>
        <p class="article-lead">Lauschebär has built a staircase out of sound. Close your eyes and move your hand a little with each step. Where is your hand when the last note fades?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>The sound staircase</span><span class="demo-action">Play</span></button>
        <p>How much higher does the last note sound than the first? Take a guess. A small step, an octave or even several octaves?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Just the first and last notes</span><span class="demo-action">Play</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>How far did you get?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>You’re back where you started. After twelve semitones you hear exactly the same sound as at the start. You went around three times in this example. If your hand is way up in the air, the illusion worked.</p>
          </div>
        </details>

        <h3>Who takes the next step?</h3>
        <p>Imagine three people singing the same melody. One voice sings low, the second an octave higher and the third another octave above that. All three climb together, one semitone at a time.</p>
        <p>Now the highest voice gets quieter and quieter. At the same time a soft voice down below comes through more clearly. You can follow the climb even though the sound as a whole stays in the same range. This illusion is called the <strong>Shepard scale</strong>.</p>

        <div class="article-highlight-box">
          <h3>Listen to the three layers</h3>
          <p>Lauschebär uses pure sine tones for the voices. Each bar represents one sound in the cycle. Its height shows the level of that layer in the mix. Start at the top.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>High layer</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Play</span></button>
          <p>The notes rise and fade almost imperceptibly. When do you lose track of them?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Low layer</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Play</span></button>
          <p>This one starts in silence. Can you hear the low notes gradually coming to the fore?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Middle layer</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Play</span></button>
          <p>This voice is strongest halfway through. It ties the other two together.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>One cycle together</span><span class="demo-action">Play</span></button>
          <p>At the end, the low voice matches the pitch and level of the middle voice at the start. The middle voice has taken the place of the high one. Now the next cycle can begin.</p>
        </div>

        <h3>Can you go down too?</h3>
        <p>Turn the staircase around. Which end needs to fade away now for the descent to keep going?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Down the stairs</span><span class="demo-action">Play</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Check the direction</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>This time the lowest voice fades away. A new one comes in at the top. If you hear the changeover, try listening just to the distance between successive sounds next time.</p>
          </div>
        </details>

        <h3>Next time you listen to music</h3>
        <p>Listen to the bass the next time you hear a long climb into a chorus. Does it rise with the melody, stay on one note or start again lower down along the way? Play the passage twice and follow a different voice each time.</p>
        <p>In frequency training you can practice telling low, middle and high registers apart using individual sine tones.</p>
      </div>`},{"id":"art-matching-pitch","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("type-mic",{size:24}):"","badgeClass":"badge-sage","title":"Why can I hear the note but miss it when I sing?","subtitle":"Hold a note in your mind and hum it back without a microphone","tag":"Matching pitch","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Listening experiment</span>
        <h2>Can you still hear the note when it goes quiet?</h2>
        <p class="article-lead">Pick a note you can hum comfortably. Let it fade away. Play it again in your head, then hum it on “mmm.” You won’t need a microphone for this experiment.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Low note</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Middle note</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ High note</button>
        </div>
        <p>Keep humming and tap the same button again. Is your voice above the note, below it, or right on it? If you’re unsure, slide up a little as you hum. If the gap gets wider, try sliding down.</p>

        <div class="article-highlight-box">
          <h3>Is the second note higher or lower?</h3>
          <p>Listen to both pairs and decide which way each one goes. Just listen for now. Then play each pair again and hum back only the second note.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Note pair A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Note pair B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Where do the two pairs end up?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Pair <strong>A</strong> goes up and pair <strong>B</strong> goes down. Both land on the same note. Keep humming the second note of A while you play B. The first note will sound above your voice. If you’ve held the pitch, the second will match it.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Check the target note</button>
            </div>
          </details>
        </div>

        <h3>Why can you hear it before you can sing it?</h3>
        <p>To say “higher,” all you have to do is <strong>compare</strong> two notes. To sing one back, you also need to <strong>imagine</strong> the pitch in the silence. Then your voice has to <strong>start</strong> right on that pitch from the very first “mmm.” You can hear right away that you started too low and still need a moment to find the note.</p>
        <p>Try again. This time, hum along while your note is still playing. Stop humming for a moment and come back in during the silence. Once that feels easy, wait an extra breath before you start.</p>

        <h3>A little sharp or a whole octave up?</h3>
        <p>Both examples start on the low note from earlier. How far would you have to move your voice up in each one?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Small difference</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ One octave</button>
        </div>
        <p>In the first example, the second note is less than a semitone higher. A small adjustment will do. In the second, both notes are <strong>D</strong>. The higher D vibrates twice as fast. The two notes blend so well that you might sing along a whole octave higher without noticing at first.</p>
        <p>If the low D feels too low, pick the high D as your target. Now you can listen for small adjustments up or down in a range that feels comfortable.</p>

        <h3>Coming in on the chorus</h3>
        <p>Play the start of a familiar chorus and pause just after the first note. Go back a few seconds. Hum the note softly before the singer comes in. Where do you land when you try it again, this time singing the first word straight away?</p>
        <p>If you’d like feedback through your microphone, try <strong>Sing Degrees</strong>.</p>
      </div>`},{"id":"art-kodaly-method","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-lilac","title":"The Kodály Method","subtitle":"Building inner hearing with singing, syllables, and hand signs","tag":"Method","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Music Pedagogy &amp; Ear Training</span>
        <h2>Music belongs to everyone — starting with your own voice</h2>
        <p class="article-lead">
          <em>“Music belongs to everyone”</em> — that conviction guided the Hungarian composer and educator <strong>Zoltán Kodály</strong> (1882–1967). Rather than starting with an instrument or dry theory rules, his approach begins with the instrument everyone already carries: <strong>the human voice</strong>. Sing and hear first, name and read second — that is how <strong>inner hearing</strong> grows.
        </p>

        <div class="article-highlight-box">
          <h3>Listening experiment: From the So–Mi call to a full scale</h3>
          <p>
            Kodály does not begin with all twelve semitones. The starting point is the most natural interval in childhood songs worldwide: the falling minor third <strong>So–Mi</strong> (called <strong>Sol–Mi</strong> in Lauscher’s exercises), like a playful <em>“cuckoo!”</em> call. Next comes <strong>La</strong>, then <strong>Do</strong> and <strong>Re</strong> — giving you the semitone-free <strong>pentatonic scale</strong>. Only once those five pitches feel effortless do <strong>Fa</strong> and <strong>Ti</strong> enter with their semitone pull.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (minor third)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentatonic (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ With Fa &amp; Ti (major scale)</button>
          </div>
          <p>
            Hum <strong>So–Mi</strong> back softly first. Then listen to how open and settled the pentatonic scale feels — and how <strong>Fa</strong> and <strong>Ti</strong> in the fourth example suddenly introduce tension pulling toward Mi and Do.
          </p>
        </div>

        <h3>Four tools that reinforce each other</h3>
        <p>
          Kodály did not invent every piece of his method from scratch. Together with Hungarian teachers and colleagues, he gathered proven ideas from across Europe and wove them into one coherent path from first songs to fluent sight-singing.
        </p>

        <h3>1. Movable-do solfège (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Tracing back to <em>Guido of Arezzo</em> and English <em>Tonic Sol-fa</em> (Sarah Glover and John Curwen), movable-do always places <strong>Do</strong> on the tonic of a major key — whether a song is in C major, F major, or E♭ major. Your ear learns each pitch’s <strong>role</strong> in the key instead of isolated letter names.
        </p>
        <div class="article-highlight-box">
          <h4>Listening comparison: Different key, same syllables</h4>
          <p>
            Both examples play the exact same motif <strong>Do–Mi–So–La–So–Mi–Do</strong> — first with C as Do, then with F as Do. Focus on the feeling of the scale degrees rather than the note letters:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Motif in C major (Do = C)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Motif in F major (Do = F)</button>
          </div>
        </div>
        <p>
          <strong>What about minor keys?</strong> In Hungarian Kodály teaching, the relative minor starts on <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), keeping the same syllables across relative major and minor keys. In Lauscher, English and German solfège default to <strong>Do-based minor</strong> (<em>Do–Re–Me–Fa–Sol–Le–Te</em> with ♭3, ♭6, ♭7), while Hungarian, Japanese, and Korean use <strong>La-based minor</strong>. Both train the same functional ear.
        </p>

        <h3>2. Curwen hand signs</h3>
        <p>
          Developed by John Curwen in the 19th century and popularized worldwide through Kodály teaching, hand signs pair every syllable with a distinct shape at a matching height in front of your body. You can literally see and feel melodic tension: <strong>Fa</strong> points its thumb downward toward Mi, while <strong>Ti</strong> points its index finger upward toward high Do.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Closed fist at waist height — calm anchor</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Flat hand angled upward — gentle lift</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Horizontal flat hand — warm and settled</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Thumb pointing down — clear pull toward Mi</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Palm facing inward — open and bright</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Softly arched hand — gentle and floating</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Index finger pointing up — leads to high Do</span>
          </div>
        </div>

        <h3>3. Rhythm syllables (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Adapted from the French system of Aimé Paris and Émile Chevé, rhythm syllables let you speak rhythms out loud before doing any fraction math. Each duration has its own spoken feel — in Hungarian classrooms the quarter note is spoken <em>tá</em>, a half note is sustained (<em>ta-a</em>), and a rest is felt with a quiet <em>sh</em> or open hands.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Quarter note (1 beat)</strong>
              <span>One steady step landing right on the pulse.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (quarter)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — Two eighth notes (2 per beat)</strong>
              <span>Two crisp, even syllables fitting inside a single beat.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (eighths)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Four sixteenth notes (4 per beat)</strong>
              <span>Four quick, even syllables across one pulse beat.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (sixteenths)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Combined pattern: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Speak the syllables aloud twice over the steady pulse.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Play pattern</button>
          </div>
        </div>

        <h3>4. Experience first, notation second</h3>
        <p>
          At the heart of Kodály pedagogy sits a three-step sequence:
        </p>
        <ul class="article-steps-list">
          <li><strong>Prepare:</strong> You sing, clap, and hear a new musical element inside simple songs long before naming it.</li>
          <li><strong>Present:</strong> Once your ear already knows the sound, it receives its name, hand sign, and written symbol.</li>
          <li><strong>Practice:</strong> You recognize, read, and sing the pattern in fresh melodies — often starting with <strong>stick notation</strong> (rhythm stems with just the syllable initials <code>d r m s l</code> underneath) as a bridge to the full five-line staff.</li>
        </ul>

        <h3>Folk songs and the goal: inner hearing</h3>
        <p>
          Alongside <strong>Béla Bartók</strong>, Kodály collected thousands of folk songs. He believed that simple melodies shaped over generations form a musical “mother tongue” — the most natural foundation for choir singing, art music, and harmony. His unaccompanied two-part singing exercises also train clean, attentive intonation without leaning on a piano.
        </p>
        <p>
          Every step serves one goal: <strong>inner hearing</strong> (audiation). You look at a written phrase and hear it in your mind — and when you hear music, its scale degrees and rhythms immediately take shape.
        </p>

        <h3>How to use the Kodály approach in Lauscher</h3>
        <ul class="article-steps-list">
          <li><strong>Solfège &amp; Sing Degrees:</strong> Hum the note back softly on its syllable before tapping your answer.</li>
          <li><strong>Rhythm Wheel with Kodály syllables:</strong> Open <strong>Rhythm &amp; Meter</strong>, switch the <strong>Rhythm Wheel</strong> to <strong>Kodály</strong>, and speak <em>Ta</em>, <em>Ti-ti</em>, and all nine figures along with the steady beat.</li>
          <li><strong>Sing short phrases whole:</strong> In melody and rhythm exercises, take in the little phrase as a whole — sing or clap it internally before entering the notes.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Go to the Solfège reference →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Go to the Rhythm Wheel (Kodály syllables) →</button>
        </div>
      </div>
    `}];
const PHYSICS_WAVE_EXPLANATIONS_EN = {"2,1":"<strong>Octave (2 : 1):</strong> Two long green root waves fit exactly <strong>4 half-length orange waves</strong>. In Track 3, the combined shape repeats identically at every dashed vertical mark — that’s why octaves almost fuse into one note.","3,2":"<strong>Perfect 5th (3 : 2):</strong> While the root completes 2 long green waves, the upper tone draws exactly <strong>3 orange waves</strong>. They lock cleanly together again every 2 cycles — steady, open, and full of power.","4,3":"<strong>Perfect 4th (4 : 3):</strong> 3 green cycles line up neatly with 4 orange cycles, then the whole pattern restarts in sync.","5,4":"<strong>Major 3rd (5 : 4):</strong> 4 green cycles meet 5 orange cycles. Track 3 draws a smooth, rolling wave — the warm sound behind major chords.","6,5":"<strong>Minor 3rd (6 : 5):</strong> 5 green cycles against 6 orange cycles — slightly tighter overlap than the Major 3rd, giving minor harmony its soulful color.","5,3":"<strong>Major 6th (5 : 3):</strong> Ratio 1.67 : 1 — the inversion of the Minor 3rd. Wide, singing, and nicely settled.","45,32":"<strong>Tritone (45 : 32):</strong> The orange wave crests refuse to line up cleanly with the green grid — watch Track 3 turn spiky and restless with tension!","16,15":"<strong>Minor 2nd (16 : 15):</strong> Both waves move at nearly the same speed, drifting slowly in and out of sync — creating those pulsing thick-and-thin swells in Track 3 (beating)."};
const PHYSICS_OVERTONES_EN = [{"num":1,"note":"C2","ratio":"1× · Root","freq":65.41,"special":false},{"num":2,"note":"C3","ratio":"2× · Octave","freq":130.82,"special":false},{"num":3,"note":"G3","ratio":"3× · Perf. 5th","freq":196.23,"special":false},{"num":4,"note":"C4","ratio":"4× · 2nd Oct.","freq":261.64,"special":false},{"num":5,"note":"E4","ratio":"5× · Maj 3rd","freq":327.05,"special":false},{"num":6,"note":"G4","ratio":"6× · Perf. 5th","freq":392.46,"special":false},{"num":7,"note":"~Bb4*","ratio":"7× · Nat. 7th","freq":457.87,"special":true},{"num":8,"note":"C5","ratio":"8× · 3rd Oct.","freq":523.28,"special":false},{"num":9,"note":"D5","ratio":"9× · Maj 2nd","freq":588.69,"special":false},{"num":10,"note":"E5","ratio":"10× · Maj 3rd","freq":654.1,"special":false},{"num":11,"note":"~F5/F#*","ratio":"11× · Alphorn Fa","freq":719.51,"special":true},{"num":12,"note":"G5","ratio":"12× · Perf. 5th","freq":784.92,"special":false}];
const CATEGORY_HELP_GUIDES_EN = {"cadence":{"tagClass":"tag-sage","tag":"How It Works • Cadences","title":"How Cadence Training Works","lead":"Instead of guessing chords in isolation, you hear a complete four-bar progression in context — in both <strong>Major</strong> and <strong>Minor</strong> — and identify the missing harmonic function at the question mark. You also practice cadence endings, modulations, jazz progressions and dictation.","sections":"\n      <h3>Finding the Missing Chord (Major &amp; Minor)</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Major • Find the Last Chord</h5>\n          <p>Bars 1–3 are shown to establish the Major key. Listen to all four bars and pick the missing chord for <strong>Bar 4</strong>.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Major • Random Bar (1–4)</h5>\n          <p>The question mark moves unpredictably across Bars 1–4. Even when Bar 1 is hidden, a visible Tonic (<strong>I</strong>) remains to ground your ear.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Minor • Find the Last Chord</h5>\n          <p>The same contextual drills in true Minor keys (e.g. <code>i–iv–V</code>): hear three bars of setup and choose the missing Minor chord in <strong>Bar 4</strong>.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Minor • Random Bar (1–4)</h5>\n          <p>The hidden bar shifts anywhere across Bars 1–4; at least one visible Minor Tonic (<strong>i</strong>) stays on screen for clear orientation.</p>\n        </div>\n      </div>\n\n      <h3>Difficulty Levels (Major &amp; Minor)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Level 1 – Basics (I–V / i–V):</strong> The four core pillars: <code>I, IV, V, vi</code> in Major, or <code>i, iv, V, VI</code> in Minor.</li>\n        <li><strong>Level 2 – Diatonic (ii–vi / ii°–VII):</strong> More chords of the key (Major adds <code>ii</code> &amp; <code>iii</code>; Minor includes <code>ii°, III, v, V, VII</code>).</li>\n        <li><strong>Level 3 – Extended (V/V / N6):</strong> Adds Dominant 7th (<code>V7</code>) and secondary dominant <code>V/V</code>, plus the Neapolitan chord <code>N6</code> in Minor.</li>\n        <li><strong>Level 4 – Jazz &amp; Tritone (♭II7 / iiø7):</strong> Full harmonic palette up to tritone substitution <code>♭II7</code> and Minor <code>ii–V</code> (<code>iiø7</code>).</li>\n        <li><strong>Level 5 – Inversions (I⁶, I⁶₄–V, V⁶₅ …):</strong> Name the chord <em>and</em> its position: first inversions (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), six-five chords (<code>ii⁶₅</code>, <code>V⁶₅</code>) and the cadential six-four <code>I⁶₄</code> before the dominant – in four-part writing with a moving bass line (minor: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>\n      </ul>\n\n      <h3>Identifying cadence endings</h3>\n      <p>Here, bars 3 and 4 are hidden. You decide <strong>how the phrase ends</strong>. <strong>Authentic cadence</strong> (<code>V → I</code>, arrived), <strong>half cadence</strong> (<code>… → V</code>, open), <strong>deceptive cadence</strong> (<code>V → vi</code> or <code>V → VI</code>, a surprise) and <strong>plagal cadence</strong> (<code>IV → I</code> or <code>iv → i</code>, like an “Amen”). Level 1 starts with authentic and half, level 4 mixes all four with inversions and the cadential six-four. In minor you always hear the major dominant with its leading tone.</p>\n\n      <h3>Identify the modulation</h3>\n      <p>Four chords establish the starting key. Four more lead to a new key. From C major, the dominant key is G major, the subdominant F major and the relative A minor. From A minor the destinations are E minor, D minor and C major. The last two chords confirm the new tonic.</p>\n\n      <h3>More exercises</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Endings and chords:</strong> You hear the tonic, then the ending. Name the cadence type first, then the chords.</li>\n        <li><strong>Which chord fits?</strong> Listen to a short melody and choose a chord for each bar. “Play” includes the chords you have chosen. Often more than one fits, and after checking you can listen to another accompaniment.</li>\n        <li><strong>Jazz progressions:</strong> Listen to the tonic, then the progression. Fill in the missing chords, from <code>ii–V–I</code> to the tritone substitution.</li>\n        <li><strong>Chord Progression Dictation:</strong> Notate four-part chord progressions. At first the symbols are enough, later you add inversion, bass and soprano.</li>\n      </ul>\n\n      <h3>Degrees or functions?</h3>\n      <p>Above the level list (or in Settings under “Chord Labels”) you can switch between Roman numerals (<code>I – IV – V</code>) and German function symbols (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, in minor <code>t – s – D</code>). A subscript number names the bass note (<code>T₃</code> = third in the bass). Your progress stays the same.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Controls, Listen Only &amp; Exam</h4>\n        <p>Above the stage, adjust <strong>Key</strong> and <strong>Tempo (BPM)</strong> anytime. Below, <strong>Tonic (I)</strong> / <strong>Tonic (i)</strong> and <strong>Replay Chord</strong> anchor your ear; at the bottom, <strong>Loop</strong> repeats continuously and <strong>Listen Only</strong> plays and reveals solutions automatically. After a miss, <strong>Your pick</strong> and <strong>Target</strong> play both chords for comparison, and <strong>Hear Bass Note</strong> plays just the bass. The <strong>Category Exam</strong> gives you one try per question.</p>\n      </div>\n    "},"interval":{"tagClass":"tag-peach","tag":"How It Works • Intervals","title":"How Interval Training Works","lead":"Train your ear on pure two-note distances — melodic ascending, melodic descending, simultaneous dyads, and tones above a sustained strings pad. Melodic drills start on C at first, and the starting pitch begins to vary with a little practice. Above the root pad it shifts every round, always within a clear mid-piano register. (Looking for full chords &amp; inversions? They have their own dedicated <strong>Chords</strong> section!)","sections":"\n      <h3>Hearing Intervals</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-peach\">\n          <h5>Melodic Intervals (Ascending)</h5>\n          <p>Two pitches sound one after another climbing upward: Bar 1 gives the starting note (<code>F3–E4</code>), Bar 2 asks you to name the upward leap.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Melodic Intervals (Descending)</h5>\n          <p>Two pitches drop one after another downward: Bar 1 starts on an upper note (<code>F#4–F5</code>), Bar 2 asks for the downward drop — a classic ear challenge! Measured down from the upper note. Major and minor describe the size of the intervals here, not the key: a major third below C is A♭.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Harmonic Intervals</h5>\n          <p>Both pitches sound together as a dyad. Listen for fusion vs. beating — solved cards display both pitches (e.g., <code>C4 + G4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Intervals Over Root Pad (Strings ➔ Piano)</h5>\n          <p>A warm <strong>strings pad</strong> sustains the root note as a harmonic bed. After a short delay, <strong>piano</strong> plays the target tone above it — with dedicated sliders for <strong>Root Drone Pad</strong> (default 50%) and <strong>Interval</strong> to balance the mix anytime.</p>\n        </div>\n      </div>\n\n      <h3>More exercises</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Intonation:</strong> A second note sounds above a sustained one. Is it flat, in tune or sharp?</li>\n        <li><strong>Reading intervals:</strong> Two notes appear on the staff. Choose the matching interval.</li>\n        <li><strong>Sing Intervals:</strong> The starting note plays, you sing the interval shown. Lauscher listens through the microphone.</li>\n        <li><strong>Play Intervals:</strong> Play the interval shown on your keyboard or on the on-screen keyboard.</li>\n      </ul>\n\n      <h3>Levels: Major, Minor, Range, Chromatic &amp; Custom Mode</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Beginner (Level 1 in Major / Minor 1):</strong> Four cornerstone triad intervals: Unison (<code>P1</code>), Major 3rd (<code>M3</code> in Major) or Minor 3rd (<code>m3</code> in Minor), Perfect 5th (<code>P5</code>), and Octave (<code>P8</code>).</li>\n        <li><strong>Lower Half 1–4 (Level 2 in Major / Minor 2):</strong> The lower tetrachord (4 intervals): Unison (<code>P1</code>), Major 2nd (<code>M2</code>), Major or Minor 3rd (<code>M3</code> / <code>m3</code>), and Perfect 4th (<code>P4</code>).</li>\n        <li><strong>Upper Half 5–8 (Level 3 in Major / Minor 3):</strong> The upper tetrachord (4 intervals): Perfect 5th (<code>P5</code>), Major or Minor 6th (<code>M6</code> / <code>m6</code>), Major or Minor 7th (<code>M7</code> / <code>m7</code>), and Octave (<code>P8</code>).</li>\n        <li><strong>All Intervals 1–8 (Level 4 in Major / Minor 4):</strong> All 8 diatonic intervals from Unison up to Octave in Major or Natural Minor.</li>\n        <li><strong>By range:</strong> Fixed sets without the unison, as in many exams: first up to the fifth, then up to the octave, finally with the tritone.</li>\n        <li><strong>Level 5 – Chromatic:</strong> All 15 intervals from Unison up to Major 9th (<code>M9</code>), including all minor/major intervals and the Tritone (<code>TT</code>).</li>\n        <li><strong>Custom Key &amp; Modes (Custom Interval Trainer):</strong> Pick a fixed <strong>Root Key</strong> (<code>C</code> through <code>B</code>) or <strong>Random</strong>, choose any <strong>Scale or Church Mode</strong> (<em>Major/Ionian</em>, <em>Natural/Harmonic/Melodic Minor</em>, <em>Dorian</em>, <em>Phrygian</em>, <em>Lydian</em>, <em>Mixolydian</em>, <em>Locrian</em>, <em>Chromatic</em>), select a <strong>Range</strong> (<em>Beginner</em>, <em>1–4</em>, <em>5–8</em>, <em>1–8</em>), or build your own set of 2 to 8 intervals — from the unison up to the major 10th (<code>M10</code>). Root, scale and range can also be changed live inside the exercise via the top-right badge.</li>\n      </ul>\n\n      <h3>How Interval Symbols Work</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Letter = Quality (perfect, major, minor), Number = Scale Distance (<code>1</code>–<code>9</code>):</strong> The number counts letter-name steps from the starting note (<code>1</code> = Unison, <code>2</code> = 2nd, <code>3</code> = 3rd … up to <code>9</code> = 9th), while the prefix clarifies the exact semitone width.</li>\n        <li><strong><code>P</code> = Perfect:</strong> Applies to Unison (<code>P1</code>), 4th (<code>P4</code>), 5th (<code>P5</code>), and Octave (<code>P8</code>). Perfect intervals don’t split into major/minor — they lock together with open acoustic clarity.</li>\n        <li><strong><code>M</code> &amp; <code>m</code> (International) or <code>G</code> &amp; <code>k</code> (German):</strong> Used for 2nds (<code>2</code>), 3rds (<code>3</code>), 6ths (<code>6</code>), 7ths (<code>7</code>), and 9ths (<code>9</code>):<br>\n          – <strong>Uppercase <code>M</code></strong> (<em>Major</em>, German <strong><code>G</code></strong> = <em>Groß</em>) marks the wider, brighter version (e.g., <code>M3</code> / <code>G3</code> = Major 3rd, 4 semitones).<br>\n          – <strong>Lowercase <code>m</code></strong> (<em>Minor</em>, German <strong><code>k</code></strong> = <em>klein</em>) is always <strong>1 semitone narrower</strong>, warmer or more tense (e.g., <code>m3</code> / <code>k3</code> = Minor 3rd, 3 semitones). Watch the case difference in <code>m</code> vs. <code>M</code> — they represent completely distinct sounds!</li>\n        <li><strong><code>TT</code> = Tritone:</strong> The electric 6-semitone midpoint splitting the octave cleanly between <code>P4</code> and <code>P5</code>.</li>\n      </ul>\n      <p><em>Switch Notation:</em> You can toggle between <strong>International (P / M / m)</strong> and <strong>German (P / G / k)</strong> anytime under <strong>App Settings → Musical Notation → Interval Naming</strong>.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Sing Along, Comparing &amp; Exam</h4>\n        <p>The top <strong>Sing along</strong> chip (with optional hum pause) invites your voice to feel the distance. Below, <strong>Starting Note</strong> replays the starting pitch anytime; after a miss, <strong>Your pick</strong> and <strong>Target</strong> play both intervals from the exact same starting pitch and in the same direction. Use <strong>Loop</strong> to repeat continuously (enable <strong>Auto-Next</strong> in Settings to jump straight to the next question on a hit), try <strong>Listen Only</strong> for passive review, or take the <strong>Category Exam</strong> for major, minor, both mixed, chromatic, by range, or your custom key.</p>\n      </div>\n    "},"chords":{"tagClass":"tag-sage","tag":"How It Works • Chords","title":"How Chord Training Works","lead":"Build instant recognition for chord qualities whether rolled note by note (upward or downward arpeggios) or struck simultaneously — plus learn to spot which chord tone is anchoring the bass.","sections":"\n      <h3>The Exercises</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Chord Arpeggio (Ascending ↗)</h5>\n          <p>Chord tones sound one after another from bottom to top so you can trace every 3rd, 5th, and 7th clearly — once solved, the app locks them together into a full block chord.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Chord Arpeggio (Descending ↘)</h5>\n          <p>The chord unwinds downward from top to bottom. Great for breaking reading-direction habits — after answering, the full simultaneous chord reveals the unified harmony.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Chords (Simultaneous)</h5>\n          <p>Three to five notes chime together as one color. Listen for overall brightness or tension — solved cards cascade through an ascending arpeggio showing every note (e.g., <code>C4 · E4 · G4 · B4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Chord Inversions</h5>\n          <p>Spot which chord tone holds the bottom bass voice: <code>Bass: 1</code> (Root Position), <code>Bass: 3</code> (1st Inversion), <code>Bass: 5</code> (2nd Inversion), or <code>Bass: 7</code> (3rd Inversion). The bass pitch stays centered in mid-register so you judge voicing tension rather than pitch height.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Chord Quality + Inversion</h5>\n          <p>Name both at once: tap the chord quality and the inversion in any order – it is checked as soon as both are chosen. Impossible pairs such as a triad in 3rd inversion are locked; after a miss, the correct part stays selected.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Jazz voicings</h5>\n          <p>Listen for thirds, sevenths and tensions in changing voicings and name the chord quality.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Play Chords</h5>\n          <p>Play the chord shown on your keyboard or on the on-screen keyboard, later with inversions and seventh chords too.</p>\n        </div>\n      </div>\n\n      <h3>Chord Quality Difficulty</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Starter level – Major or minor:</strong> Just these two colors, bright or soft. Ideal before diminished and augmented join in.</li>\n        <li><strong>Level 1 – Basic Triads:</strong> The four core triads: Major (<code>maj</code>), Minor (<code>m</code>), Diminished (<code>dim</code>), and Augmented (<code>aug</code>).</li>\n        <li><strong>Level 2 – 7ths &amp; Sus:</strong> Adds Suspended 4th (<code>sus4</code>), Dominant 7th (<code>7</code>), Major 7th (<code>maj7</code>), and Minor 7th (<code>m7</code>).</li>\n        <li><strong>Level 3 – Extended 7ths:</strong> Adds <code>sus2</code>, Half-Diminished (<code>m7♭5</code>), Fully Diminished (<code>°7</code>), and Minor-Major 7th (<code>m(maj7)</code>).</li>\n        <li><strong>Level 4 – Jazz &amp; Tensions:</strong> All 15 chord colors including lush jazz extensions like <code>maj9</code>, <code>7♭9</code>, and <code>7♯9</code>.</li>\n        <li><strong>Level 5 – Exam-style four-part:</strong> Major, Minor, Augmented, <code>7</code>, <code>maj7</code>, <code>m7</code>, <code>°7</code> plus major and minor with an added sixth (<code>6</code>, <code>m6</code>) – root position, four-part close voicing between G3 and C6.</li>\n      </ul>\n\n      <h3>Inversion Difficulty</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Level 1 – Major Triad (3):</strong> Root position (<code>Bass: 1</code>), 1st inversion (<code>Bass: 3</code>), and 2nd inversion (<code>Bass: 5</code>).</li>\n        <li><strong>Level 2 – Major &amp; Minor (3):</strong> All three triad positions mixed across bright Major and warm Minor chords.</li>\n        <li><strong>Level 3 – 7th Chords (4):</strong> Four-note seventh chords (<code>7</code>, <code>maj7</code>, <code>m7</code>) introducing 3rd inversion with the 7th in the bass (<code>Bass: 7</code>).</li>\n        <li><strong>Level 4 – Major, Minor &amp; Diminished (3):</strong> Now including the diminished triad. Augmented is left out on purpose: its inversions sound like other augmented triads in root position.</li>\n        <li><strong>Level 5 – Four-part, close voicing:</strong> Bass plus three upper voices within an octave; the bass note is doubled.</li>\n        <li><strong>Level 6 – Four-part, open voicing:</strong> The upper voices spread over more than an octave – as in choral writing.</li>\n      </ul>\n\n      <h3>Chord Quality + Inversion Difficulty</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Level 1 – Triads:</strong> Major, minor and diminished in root position, 1st or 2nd inversion.</li>\n        <li><strong>Level 2 – Four-part triads:</strong> The same chords in close and open voicing.</li>\n        <li><strong>Level 3 – Seventh chords:</strong> <code>7</code>, <code>maj7</code>, <code>m7</code> and <code>ø7</code> including 3rd inversion.</li>\n        <li><strong>Level 4 – Triads &amp; sevenths:</strong> All seven chord qualities mixed, in close and open voicing.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Practice Tips</h4>\n        <p><strong>Chord Root</strong> replays the chord root pitch anytime; after a miss, <strong>Your pick</strong> and <strong>Target</strong> play both chords on the exact same root, and in inversions <strong>Hear Bass Note</strong> isolates the lowest voice cleanly. You can also toggle <strong>Loop</strong>, <strong>Listen Only</strong>, and the <strong>Category Exam</strong>.</p>\n      </div>\n    "},"melody":{"tagClass":"tag-lilac","tag":"How It Works • Melodies","title":"How Melody Training Works","lead":"Combine your Solfège ear with real musical phrasing directly on a 5-line musical staff: after a short cadence and a one-bar count-in, you hear a phrase and solve it note by note. Other exercises let you compare phrases, follow single voices and sing.","sections":"\n      <h3>Solving melodies by ear</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Cadence, Count-In &amp; Musical Staff:</strong> A fixed 4-chord progression (<code>I – vi – IV – V</code> in major, <code>i – VI – iv – V</code> in minor) grounds your ear in the key, followed by a 1-bar count-in and a short phrase shown right on the staff.</li>\n        <li><strong>2. Selectable Styles:</strong> On the category screen, pick <strong>Rhythmic Melody</strong> (note durations appear directly on the staff while you solve pitch), <strong>Full Dictation</strong> (solve both pitch on the keyboard <em>and</em> note value — <code>1/8</code>, <code>1/4</code>, <code>1/4.</code>, <code>1/2</code> — below in either order), or <strong>Steady (Basics)</strong> (even half notes for a gentle start).</li>\n        <li><strong>3. Step-by-Step Staff Discovery:</strong> Once a note is fully solved, its <strong>Solfège name</strong> (or degree number <code>1–7</code>) appears below the staff and focus moves cleanly to the next question mark.</li>\n        <li><strong>4. Replay &amp; Tap Notes Directly:</strong> Tap <strong>▶ Play</strong> anytime to re-hear the full phrase while solved notes stay visible. <strong>Replay Tone</strong> (or tapping a solved/current note right on the staff) isolates just that note with a short pulse reference.</li>\n      </ul>\n\n      <h3>Levels, Keys &amp; Controls</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Level 1 – Do–Fa:</strong> Short phrases drawn from the lower tetrachord (<code>Do, Re, Mi, Fa</code>).</li>\n        <li><strong>Level 2 – Sol–Do:</strong> Short phrases focused on the upper tension space (<code>Sol, La, Ti, Do</code>).</li>\n        <li><strong>Level 3 – Full Key:</strong> All seven Solfège degrees (<code>Do</code> through <code>Do</code>).</li>\n        <li><strong>Level 4 – Harmonic Minor:</strong> The minor scale with a raised 7th degree as leading tone (<code>Ti</code>).</li>\n        <li><strong>Levels 5 &amp; 6 – Long Phrases:</strong> More notes and triad leaps, first in major, then in harmonic minor.</li>\n        <li><strong>Key and range:</strong> Above the level list, choose <strong>C Major / C minor</strong> or <strong>Random keys</strong>, and <strong>1 Octave</strong> or <strong>Multi-Octave</strong>. Progress counts separately for each combination. “Also practiced” on a level names the other combinations you already know.</li>\n        <li><strong>Helpers:</strong> Above the staff, control <strong>Key</strong>, <strong>Pulse: On/Off</strong>, and <strong>Tempo (BPM)</strong>; below sit <strong>Tonic (Do)</strong>, <strong>Auto-Next</strong> (bottom left), <strong>Listen Only</strong> and the <strong>Category Exam</strong>.</li>\n      </ul>\n\n      <h3>Comparing phrases and identifying features</h3>\n      <p><strong>Spot the change:</strong> Compare A with B. In level 3 each pair of beats forms one bar. In level 5 you hear just one version. Count from the left to find the wrong note in the score.</p>\n      <p><strong>Musical features:</strong> Is the phrase getting louder or softer? Listen for gaps to judge articulation and the time between attacks to judge tempo. The third above the final note helps you tell major from minor.</p>\n\n      <h3>Several voices, jazz and singing</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Hear voices:</strong> Several voices sound together. Pick the notation of the voice you are asked for.</li>\n        <li><strong>Two listening questions:</strong> Listen to one phrase and answer both questions before checking.</li>\n        <li><strong>Jazz phrases:</strong> Short jazz motifs, from recognizing and completing them to swing dictation.</li>\n        <li><strong>Sing a voice back:</strong> Hear several voices, then sing the one you are asked for on your own. Only pitch order counts.</li>\n        <li><strong>Sing Melodies:</strong> Lauscher plays a short melody and you sing it back. The microphone gives you feedback on every note.</li>\n      </ul>\n    "},"solfege":{"tagClass":"tag-sage","tag":"How It Works • Solfège","title":"How Functional Solfège Works","lead":"Movable-Do Solfège builds relative pitch in both Major and Minor: you learn to recognize each scale degree (Do–Ti, Do–Re–Me–Fa–Sol–Le–Te, or scale numbers) by its signature tension and pull inside a key.","sections":"\n      <h3>How Every Round Works</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Context Cadence:</strong> A short reference progression tunes your ear cleanly into the key — <code>I – vi – IV – V</code> in Major or <code>i – VI – iv – V</code> in Minor.</li>\n        <li><strong>2. Target Degree:</strong> After a brief pause, you hear one isolated degree from the active scale range.</li>\n        <li><strong>3. Play It on the Keyboard:</strong> Only active notes carry labels (Major: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, Minor: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em>, or optional <em>Scale Numbers</em>), framed neatly with one border key on each side; inactive keys stay dimmed.</li>\n        <li><strong>4. Silent Misses &amp; Natural Resolution:</strong> Wrong keys are marked silently so your tonal memory stays clean. The right key lights up and plays its functional resolution back home (<code>Do–Fa</code> downward, <code>Sol–Ti/Te</code> upward).</li>\n      </ul>\n\n      <h3>Sing Degrees</h3>\n      <p>Here you sing yourself: after the cadence a scale degree appears, and you hit it with your voice. Lauscher listens through the microphone.</p>\n\n      <h3>Major, Minor &amp; Custom Key (Level Progression)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Levels 1 &amp; 2 – Scale Halves (4 Notes Each):</strong> Gentle starter stages with just 4 active keys — first the lower half <code>Do–Fa</code>, then the upper half <code>Sol–Do</code> in fixed <code>C Major</code> or <code>C Minor</code>.</li>\n        <li><strong>Levels 3 &amp; 4 – Full Scale (1 Octave):</strong> All 7 degrees in fixed <code>C Major</code> / <code>C Minor</code> (Level 3) or a steady random key for the whole session (Level 4).</li>\n        <li><strong>Levels 5 &amp; 6 – Multi-Octave:</strong> Target degrees jump into lower or higher octaves — in fixed <code>C Major</code> / <code>C Minor</code> (Level 5) or a fixed random key (Level 6).</li>\n        <li><strong>Levels 7 &amp; 8 – Key Modulations:</strong> Every solved question modulates into a brand-new key — first within 1 octave (Level 7), then across multiple octaves (Level 8).</li>\n        <li><strong>Full Major &amp; Minor Parity:</strong> All levels are available symmetrically for both Major and Natural Minor.</li>\n        <li><strong>Custom Key (Major &amp; Minor):</strong> Freely choose Major or Minor, any of the 12 keys (or Random), scale range (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>Full Scale</code>), and octave register — either before starting or anytime via the clickable badge in the top right of the exercise.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Helpers, Sing Along, Labels &amp; Exam</h4>\n        <p>At the top, the <strong>Sing along</strong> chip (with optional hum pause) invites you to sing back to Do / 1, while <strong>BPM</strong> sits right beside it. Above the keyboard sit the <strong>Key Badge</strong> (tap for the Major or Minor tonic triad), <strong>Tonic (Do)</strong>, and <strong>Replay Tone</strong>. Below, the <strong>Loop button</strong> repeats the target note every 3 seconds, and <strong>Listen Only</strong> reveals and resolves automatically. Switch between <strong>Syllables</strong> and <strong>Numbers</strong> (<code>1–7</code> / <code>♭3, ♭6, ♭7</code>) or <strong>Auto-Next</strong> anytime in <strong>App Settings</strong> — and take the <strong>Category Exam</strong> across Major, Minor, Halves, Major &amp; Minor mixed, or your Custom Key.</p>\n      </div>\n    "},"rhythm":{"tagClass":"tag-sage","tag":"How It Works • Rhythm","title":"How Rhythm Training Works","lead":"Train pulse and meter, rhythmic dictation, tap-back &amp; sight-tapping, and groove feel — cleanly drawn on a single-line percussion staff and adjustable in real time by tempo (BPM).","sections":"\n      <h3>The Exercises at a Glance</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Time Signature &amp; Meter:</strong> Listen to two bars of percussion (with an accented Beat <code>1</code>) and distinguish <code>4/4</code> &amp; <code>3/4</code> (Level 1), <code>2/4</code> &amp; <code>6/8</code> (Level 2), and odd meters <code>5/4</code> &amp; <code>7/8</code> (Level 3). Use <strong>Quarter Pulse</strong> anytime as a neutral reference.</li>\n        <li><strong>Rhythm Dictation:</strong> After one count-in bar, a rhythm plays on clave. Up to level 4 you solve one pattern beat by beat, from quarters, eighths &amp; rests through offbeats &amp; triplets to 16th notes and syncopations. From level 5 you hear several bars and choose the matching notation for each one. <strong>Metronome (1–4)</strong>, <strong>Replay Beat</strong> or <strong>Replay bar</strong>, and <strong>Auto-Next</strong> help you along.</li>\n        <li><strong>Pulse and echo:</strong> Tap along with the beat until all boxes are full. Later you also name the meter or echo two bars.</li>\n        <li><strong>Rhythm Tap-Back:</strong> Lauscher counts in and plays the pattern, then you tap it back on the <strong>Tap Pad</strong> (or <code>Spacebar</code>). <strong>Click: On/Off</strong> and <strong>Play Pattern</strong> help you; on level 4 (<em>Blind Mode</em>) the click drops out during your turn.</li>\n        <li><strong>Tap Rhythms from Notation:</strong> There is no audio demo here. Read the rhythm straight off the staff and tap it to the metronome after 1 bar of count-in (level 4: <em>No Metronome</em>).</li>\n        <li><strong>Timeline:</strong> After tapping, you see for every beat whether it was <code>exact</code>, <code>close</code>, <code>missed</code>, or <code>extra</code>.</li>\n        <li><strong>Groove, Accents &amp; Micro-Timing:</strong> Level 1 spots <em>Groove Styles</em> (march, backbeat, syncopation, swing, 3-against-2), Level 2 finds the <em>Offbeat Cowbell Accent</em> (<code>1</code>–<code>4+</code>), Level 3 trains <em>Micro-Timing (±55 ms)</em> and Level 4 <em>Pro Timing (±28 ms)</em> (rushing / early, in the pocket, or laid-back).</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Practice Tips &amp; Category Exam</h4>\n        <p>Start <strong>Rhythm Tap-Back</strong> with the <strong>Click helper ON</strong> around 80–95 BPM and toggle <strong>Auto-Next</strong> bottom-left if desired. Once your clock feels solid, tackle <strong>Blind Mode</strong>, <strong>Tap Rhythms from Notation without a metronome</strong>, <strong>Listen Only</strong>, or the <strong>Category Exam</strong>.</p>\n      </div>\n    "},"production":{"tagClass":"tag-lilac","tag":"How It Works • Production & Mixing","title":"How Production & Mixing Training Works","lead":"Train your studio ears from fundamentals straight into a band mix: isolated sine waves and pink-noise EQ plus soundstage panning, EQ boost/cut, volume balance, reverb depth, and compression on real multi-track grooves.","sections":"\n      <h3>The Exercises</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Frequency Recognition (Sine Wave):</strong> Hear a level-matched sine tone from Sub-Bass (<code>63 Hz</code>) to Air highs (<code>12 kHz</code>) across <strong>5 Main Bands</strong>, <strong>8 Octave Bands</strong>, or <strong>12 Bands</strong>. Tap <strong>“Ref: 1 kHz”</strong> anytime to recalibrate your ear.</li>\n        <li><strong>Pink Noise EQ Boost:</strong> In <strong>free practice</strong>, continuous pink noise starts straightaway <strong>with the active EQ boost</strong> (Level 1: Wide EQ <code>+10 dB / Q 1.6</code>, Level 2: Octave EQ <code>+8.5 dB / Q 2.6</code>, Level 3: Surgical <code>+7 dB / Q 4.2</code>). Toggle between boosted and raw sound smoothly anytime via the upper <strong>Neutral</strong> card or the <strong>“Hear Neutral”</strong> button. In <strong>Listen Only</strong> mode, the app plays neutral noise first, then switches to the longer <em>EQ boost</em> before automatically revealing the band.</li>\n        <li><strong>Soundstage &amp; Panorama:</strong> Listen to short multi-track band grooves (<em>Soul-Funk, Acoustic Pop, Jazz Bossa, Chamber Pop</em>) and pinpoint the target instrument from Left to Right: <strong>Level 1</strong> uses <strong>5 zones</strong> (<code>L 100%</code> to <code>R 100%</code>), <strong>Level 2</strong> sharpens to <strong>7 nuanced positions</strong>, <strong>Level 3</strong> gives you a <strong>continuous pan slider</strong> (<code>±15%</code> tolerance), and <strong>Level 4</strong> asks you to map <strong>3 instruments at once</strong> on the soundstage. <strong>Loop</strong> turns on automatically, <strong>“L / R Check”</strong> verifies headphone orientation, and after solving, the <strong>semicircle stage</strong> plus <strong>“Full Mix” / “Solo”</strong> let you inspect the mix.</li>\n        <li><strong>EQ in Band Mix (Boost &amp; Cut):</strong> Spot parametric EQ moves directly on the full band bus or on a single track — from <strong>5 main bands (+Boost)</strong> to <strong>Boost &amp; Cut</strong>, <strong>7 bands</strong>, and <strong>Single Track in Mix</strong> (with live A/B switching against <strong>Neutral</strong> and solo comparison after solving).</li>\n        <li><strong>Volume Balance:</strong> Judge level offsets of a target instrument in <strong>5 or 7 dB zones</strong>, or on <strong>Levels 3 and 4</strong> ride <strong>one or two live faders</strong> until the track matches the balanced reference mix (<code>±1.5 dB</code> tolerance).</li>\n        <li><strong>Reverb Depth &amp; Space:</strong> Hear the third dimension in a mix — how close or far back an instrument sits (<strong>3 or 4 depth layers</strong>), tell apart <strong>room sizes</strong> (<em>Dry · Small Room · Plate · Concert Hall</em>), and on <strong>Level 4</strong> place <strong>3 instruments</strong> from front to back.</li>\n        <li><strong>Compression &amp; Dynamics:</strong> Train dynamic listening without loudness tricks (using automatic makeup gain): pick the compressed mix in <strong>A/B comparison</strong>, distinguish <strong>compression amount</strong>, <strong>attack time</strong> (<em>Fast / soft</em> vs. <em>Slow / snappy</em>), and <strong>dynamics character</strong> (<em>Punchy · Smooth · Pumping</em>) — complete with transfer curve and live gain-reduction meter once solved.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Headphones, Hearing Safety &amp; Exam</h4>\n        <p>Use <strong>headphones</strong> (or balanced stereo monitors) for <strong>Soundstage &amp; Panorama</strong>; the band-mix exercises are also calibrated so differences stay unmistakable on mobile speakers and everyday headphones. A built-in -14 dBFS safety limiter, equal-loudness compensation around 2–4 kHz, and smooth fades protect your ears. After a miss, <strong>Why? (with answer)</strong>, live <strong>Neutral</strong> comparison, and optional gentle <strong>focus lift</strong> on the soundstage target track help you lock in. Once you feel confident, test yourself in the <strong>Category Exam</strong> — including the studio-mix exams at <strong>Level 5 (EQ &amp; Balance)</strong> and <strong>Level 6 (Space &amp; Dynamics)</strong>.</p>\n      </div>\n    "},"modes":{"tagClass":"tag-peach","tag":"How It Works • Scales & Modes","title":"How Scales & Modes Training Works","lead":"Skip dry fingerboard memorization: hear every church mode in live musical color — anchored over one root or transposed across keys, with an optional sustained strings root pad underneath.","sections":"\n      <h3>The Exercises at a Glance</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Mode / Scale Recognition:</strong> A neutral <strong>Anchor Fifth</strong> rings out first (root + 5th, intentionally without a 3rd), followed by the ascending 8-note scale: Level 1 teaches 4 core modes (<code>Ionian, Aeolian, Dorian, Mixolydian</code>), Level 2 covers all 7 in <code>C</code>, and Level 3 rotates root pitches.</li>\n        <li><strong>Characteristic Note &amp; Color:</strong> After the anchor fifth, a melodic turn highlights each mode’s signature tone (<code>♯4</code> Lydian, <code>♭7</code> Mixolydian, <code>♮6</code> Dorian, <code>♭2</code> Phrygian, or leading <code>♮7</code> in <strong>Harmonic Minor</strong>) across Major modes (Level 1), Minor modes (Level 2), and All 7 + Harmonic Minor on random roots (Level 3).</li>\n        <li><strong>Modal Cadences &amp; Chord Loops:</strong> Hear signature modal loops (e.g. <code>i – IV</code> Dorian, <code>I – ♭VII</code> Mixolydian, <code>I – II</code> Lydian, <code>i – ♭II</code> Phrygian) — starting with 4 standard chord loops in <code>C</code> (Level 1) up to all 6 transposed modal chord loops (Level 2). A chord loop here is a short chord progression that reveals the color of the mode.</li>\n        <li><strong>Play Scales &amp; Modes:</strong> Play the scale shown step by step upward, on your keyboard or on the on-screen keyboard. Major and minor come first, then the church modes, then harmonic and melodic minor and the pentatonic scales.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Root Pad, Anchor Fifth &amp; Comparing</h4>\n        <p>Think parallel, not relative: compare modes starting on the <strong>same root</strong> (e.g., <strong>C Ionian</strong> vs. <strong>C Mixolydian</strong>). Toggle <strong>“Root Pad: On/Off”</strong> at the top of the stage to sustain a warm strings drone under any task; tap <strong>“Anchor Fifth”</strong> (or the left card) anytime, and after a miss use <strong>Your pick</strong> and <strong>Target</strong> to hear both modes over that exact root. <strong>Loop</strong>, <strong>Listen Only</strong>, and the <strong>Category Exam</strong> are ready too.</p>\n      </div>\n    "},"warmup":{"tagClass":"tag-sage","tag":"How It Works • Vocal Warmup","title":"How the Guided Vocal Warmup Works","lead":"Built for choir rehearsals, voice lessons, and home practice: choose one of 5 vocal ranges (SATB) and launch any of 7 structured routines — complete with pacing breath orb, live keyboard, and instant key control.","sections":"\n      <h3>7 Selectable Routines &amp; 4 Warmup Phases</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>7 Programs to Choose From:</strong> Pick <strong>Arpeggio &amp; Register Drill</strong> for agility, <strong>Scales (Major &amp; Minor)</strong>, <strong>Breath &amp; Support</strong> (4–7–8 relaxation, Farinelli ladder 4–10 s, long hiss sustain up to 20 s &amp; core pulse-to-sustain), <strong>Vocal Sirens &amp; Register Flow</strong> (smooth gliding with live pitch curve), <strong>Compact Warmup (~3 Min.)</strong> for a fast lesson opener, the <strong>5-Min Complete Vocal Warmup</strong> (all 4 phases incl. major &amp; minor scales), or <strong>Choir Breath &amp; Intonation</strong>.</li>\n        <li><strong>Phase 1 – Breath &amp; Body:</strong> A pacing breath orb on <code>ffff / ssss</code> and gentle rhythmic articulation pulses (<code>P – T – K</code>) wake up breath support without pressing the throat.</li>\n        <li><strong>Phase 2 – Resonance &amp; Placement:</strong> Easy humming / lip trills (<code>Mmm / Brrr</code>) and descending 5th sighs (<code>5–4–3–2–1</code>) blend chest and head resonance gently.</li>\n        <li><strong>Phase 3 &amp; 4 – Scales, Arpeggios &amp; Choral Blend:</strong> Full octave scales in <strong>major as well as natural, harmonic &amp; melodic minor</strong> plus triad and octave arpeggios automatically modulate by semitone in your chosen <strong>Choir Mid, Soprano, Alto, Tenor, or Bass</strong> range, followed by vowel morphing (<code>Oo → Oh → Ah → Eh → Ee</code>) and a layered SATB closing chord.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Live Teaching Controls &amp; Keyboard</h4>\n        <p>Use the top chips anytime to switch <strong>Vocal Range (SATB)</strong>, <strong>Sound</strong> (Piano, Piano + Voice, or Voice), and <strong>Tempo</strong>, or jump straight between sections using the <strong>phase pills</strong>. Tap <strong>“−1 / +1 Semitone”</strong> and <strong>“Replay”</strong> mid-exercise, or play single reference tones directly on the <strong>live keyboard</strong> below.</p>\n      </div>\n    "},"notation":{"tagClass":"tag-sage","tag":"How It Works • Notation & Sight-Reading","title":"How Sight-Reading Training Works","lead":"Read notes, intervals and chords in different clefs, write them yourself and notate what you hear.","sections":"\n      <h3>Reading notes</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Single notes:</strong> In <strong>Treble</strong>, <strong>Bass</strong>, <strong>Alto</strong>, <strong>Tenor</strong>, <strong>Mixed Clefs</strong> (switches every 3 notes with a small clef preview), and two-line <strong>Grand Staff</strong> (Treble + Bass joined by a piano brace), the leftmost band marks the target note. Play it on the keyboard below to hear its true octave and advance the flow.</li>\n        <li><strong>Chord Reading:</strong> Stacked triads and seventh chords appear on the staff. Instead of individual keys, pick matching <strong>chord symbol tiles</strong> (e.g., <code>E, Em, E7, Esus4</code>): Level 1 (Triads in Treble), Level 2 (Triads in Bass), Level 3 (Inversions in both clefs), and Level 4 (All Types &amp; 7th Chords).</li>\n        <li><strong>Reading intervals:</strong> Melodic notes appear side by side, harmonic notes are stacked. Count both notes. From level 3, name the quality too. Random keys change after eight pairs.</li>\n        <li><strong>Key-Signature Sight-Reading:</strong> Read whole phrases with sharps or flats at the start of the staff.</li>\n        <li><strong>Sight-Singing:</strong> You hear the first note and sing the notes at your own pace. The microphone checks the pitches.</li>\n        <li><strong>Wrong Picks &amp; Skip:</strong> Wrong keys or tiles are marked as wrong and pause the row so you can check the staff position, clef or inversion calmly. Tap <strong>Skip</strong> to see the answer and continue.</li>\n      </ul>\n\n      <h3>Writing notes</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Writing intervals:</strong> Tap the second note onto the staff, choose its accidental and check it.</li>\n        <li><strong>Writing chords:</strong> Add the missing notes in close position above the bass. To change a note, select it below.</li>\n        <li><strong>Writing scales:</strong> The eight notes are already there. Add the missing sharps and flats, and listen to your scale before you check it.</li>\n      </ul>\n\n      <h3>Dictation</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Melody gaps:</strong> Listen to the whole melody, select a gap and tap its pitch on the staff. The rhythm is given.</li>\n        <li><strong>Rhythm notation:</strong> Write each bar freely on the rhythm line, with note values, rests, dots, ties and triplets.</li>\n        <li><strong>Free melody dictation:</strong> Pick a note value and tap the pitch on the staff. Here you write both rhythm and notes yourself.</li>\n        <li><strong>Two-Voice Dictation:</strong> Two voices sound together. At first you notate one of them, later both.</li>\n      </ul>\n\n      <h3>Music theory and tablature</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Identify the key:</strong> Read the key from its signature. The same signature can stand for major or minor.</li>\n        <li><strong>Identify the scale:</strong> The semitones reveal the type.</li>\n        <li><strong>Read the meter:</strong> Each bracket marks one beat. For example, 2/2 (alla breve) has two half-note beats and 4/4 has four quarter-note beats.</li>\n        <li><strong>Symbols &amp; Markings:</strong> Dynamics, tempo, articulation, ornaments and roadmap signs such as <strong>Segno</strong> and <strong>Coda</strong>. To look them up, open <strong>Expression Marks &amp; Symbols</strong> in the Knowledge hub, with audio examples.</li>\n        <li><strong>Tablature:</strong> Read numbers and chords for guitar and bass, place fingerings and write down phrases by ear. It has its own guides.</li>\n      </ul>\n\n      <h3>Difficulty Levels &amp; Key Signatures</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Single notes:</strong> Level 1 (5 staff lines &amp; 4 spaces), Level 2 (<code>±2 Ledger Lines</code>), Level 3 (<code>±3 Ledger Lines</code>), and Level 4 with local sharps/flats (<code>♯</code>/<code>♭</code>) or <strong>natural cancellations (<code>♮</code>)</strong> when a key signature is active — in International (<code>B / B♭ / F♯</code>) or German spelling (<code>H / B / Fis</code>).</li>\n        <li><strong>Key signatures (1–6 ♯/♭):</strong> Pick any individual key or rotating pool (Easy, Medium, All 12) on the Notation page or via the live <strong>Key</strong> chip in the header. Sharps and flats appear only at the clef like real sheet music.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Audio Controls, Listen Only &amp; Exam</h4>\n        <p>Above the input area, <strong>Note Audio: On/Off</strong> lets you mute playback completely for silent sheet-reading practice. Below, <strong>▶ Hear Note</strong> / <strong>▶ Hear Chord</strong> gives an optional audio hint in free practice — while inside the <strong>Category Exam</strong> it switches to <strong>▶ Anchor Pitch</strong> (<code>G4</code> / <code>F3</code> / <code>C4</code>) so answers aren’t given away. On the right, <strong>Listen Only</strong> drives automatic sight-reading at your chosen <strong>Pace</strong> (<em>Very slow</em> to <em>Very fast</em>).</p>\n      </div>\n    "},"tablature":{"tagClass":"tag-sage","tag":"How It Works • Tablature","title":"How “Reading tabs” works","lead":"A tab shows you where to play. Here you learn to name the string and the note.","sections":"\n      <h3>How a round works</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Look at the first number:</strong> The question is always about the first, bold number. The pale numbers after it come next.</li>\n        <li><strong>2. Answer:</strong> At level 1 you tap the string, from level 2 the note on the keyboard. The octave does not matter.</li>\n        <li><strong>3. Listen:</strong> After a correct answer the note sounds and the row moves on. Tap <strong>Hear Note</strong> to hear it beforehand.</li>\n        <li><strong>4. Mistakes:</strong> The stage shows you how to count to the answer. The same spot comes back later.</li>\n      </ul>\n\n      <h3>The four levels</h3>\n      <ul class=\"article-steps-list\">\n        <li data-tab-instrument=\"guitar\"><strong>Level 1, lines and strings:</strong> The high e string is at the top, the low E string at the bottom. String 1 is the highest.</li>\n        <li data-tab-instrument=\"bass\"><strong>Level 1, lines and strings:</strong> The high G string is at the top, the low E string at the bottom. String 1 is the highest.</li>\n        <li><strong>Level 2, notes up to fret 3:</strong> Count up from the open string, each fret is a semitone.</li>\n        <li><strong>Level 3, first position with ♯ and ♭:</strong> Now all notes up to fret 4 are included.</li>\n        <li data-tab-instrument=\"guitar\"><strong>Level 4, frets 5 to 12:</strong> Fret 5 sounds like the next higher open string, on the G string it is fret 4. At fret 12 the string’s own name comes round again.</li>\n        <li data-tab-instrument=\"bass\"><strong>Level 4, frets 5 to 12:</strong> Fret 5 sounds like the next higher open string. At fret 12 the string’s own name comes round again.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Practicing without sound</h4>\n        <p>Use <strong>Note Audio: On/Off</strong> above the answers to mute the note after each answer. <strong>Listen Only</strong> plays the numbers one after another and tells you the answer.</p>\n      </div>\n    "},"tablature-ear":{"tagClass":"tag-sage","tag":"How It Works • Tablature","title":"How “Tab by ear” works","lead":"You hear a short phrase and check which tab matches it. That is also how you can tell when a number in a tab from the internet is wrong.","sections":"\n      <h3>How a round works</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Listen:</strong> Tap <strong>Play</strong>. All three tabs start in the same place. <strong>First note</strong> plays only the first note, <strong>Phrase</strong> plays everything again.</li>\n        <li><strong>2. Compare:</strong> Find the spots where the tabs differ and listen closely right there.</li>\n        <li><strong>3. Answer:</strong> Tap the matching tab. The phrase then sounds once more and a marker follows along. A tap moves on straight away.</li>\n        <li><strong>4. Mistakes:</strong> The number that differs gets a frame. <strong>Your pick</strong> and <strong>Target</strong> let you hear both side by side. The same phrase comes back later.</li>\n      </ul>\n\n      <h3>The four levels</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Level 1, up or down:</strong> Three or four notes. What counts is where the melody rises and where it falls.</li>\n        <li><strong>Level 2, exactly the right fret:</strong> Five notes. One number is one or two frets off, or two notes are swapped.</li>\n        <li><strong>Level 3, riffs with rhythm:</strong> One bar after four quiet clicks. Stems and beams show which notes are short.</li>\n        <li><strong>Level 4, find the mistake:</strong> Now there is only one tab, and one number in it is wrong. Find the note that sounds different. The first one is always right. After a mistake, compare <strong>As written</strong> with <strong>As played</strong>.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Too fast?</h4>\n        <p>Turn the tempo down. Humming along helps: if you sing a note, it is easier to tell whether the next one is higher or lower.</p>\n      </div>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>Hearing the low notes</h4>\n        <p>Headphones are best here. Phone speakers play low bass notes only quietly.</p>\n      </div>\n    "},"tablature-symbols":{"tagClass":"tag-lilac","tag":"How It Works • Tablature","title":"How “Playing Symbols” works","lead":"Numbers tell you where to put your fingers. Signs tell you how to play the note. Here you learn both forms: in print and the way they look in internet tabs.","sections":"\n      <h3>How a round works</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Read:</strong> Sometimes you see a sign and look for its meaning, sometimes it is the other way round. <strong>Hint</strong> gives you a tip.</li>\n        <li><strong>2. Answer:</strong> The stage then shows the name of the sign, and you hear what it sounds like. Before that, both would give the answer away.</li>\n        <li><strong>3. Mistakes:</strong> You find out which sign your pick belongs to and can try again. Both come back later.</li>\n      </ul>\n\n      <h3>Level 1: Basic symbols</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Open string</strong> <code>0</code>: You play the string without fretting it.</li>\n        <li><strong>Muted note</strong> <code>x</code>: The fretting hand only touches the string. You hear a click, not a clear note.</li>\n        <li><strong>Stacked numbers:</strong> You pluck all the notes at the same time.</li>\n        <li><strong>Hammer-on</strong> <code>5h7</code>: You pluck only the first note. For the second, a fretting finger strikes the string.</li>\n        <li><strong>Pull-off</strong> <code>7p5</code>: You pull the finger off, and the lower note sounds.</li>\n        <li><strong>Slide</strong> <code>5/7</code> and <code>7&#92;5</code>: The finger slides along the string to the next number, up or down.</li>\n        <li><strong>Bend</strong> <code>7b8</code>: You push the string sideways until the pitch rises.</li>\n        <li><strong>Vibrato</strong> <code>7~</code>: The fretting finger moves the string slightly, and the note wavers.</li>\n      </ul>\n\n      <h3>Level 2: More symbols</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Half-step bend</strong> <code>7b8</code>: The arrow says ½. You bend up by a half step, as far as one fret.</li>\n        <li><strong>Whole-step bend</strong> <code>7b9</code>: The arrow says “full”. You bend up by a whole step, as far as two frets.</li>\n        <li><strong>Bend and release</strong> <code>7b9r7</code>: You bend up and let the string back down.</li>\n        <li><strong>Palm mute</strong> <code>PM---</code>: The side of your picking hand rests lightly on the strings at the bridge. The sound is short and muffled. The dashed line shows for how long.</li>\n        <li><strong>Let ring</strong> <code>let ring---</code>: The notes keep sounding and overlap.</li>\n        <li><strong>Natural harmonic</strong> <code>&lt;12&gt;</code>: You touch the string right above the fret wire without pressing it down. The note is bright, like a bell.</li>\n        <li><strong>Tapping</strong> <code>12t</code>: A finger of the picking hand strikes the fret.</li>\n        <li><strong>Trill</strong> <code>5tr7</code>: You switch quickly between two notes.</li>\n        <li><strong>Downstroke</strong> <code>d</code>: You strike downwards, towards the floor. In print the sign is square and open at the bottom.</li>\n        <li><strong>Upstroke</strong> <code>u</code>: You strike upwards. In print the sign looks like a V.</li>\n        <li><strong>Number in brackets</strong> <code>(5)</code>: The note just keeps ringing, or you play it softly. The key in the tab tells you which.</li>\n      </ul>\n\n      <h3>Level 3: By ear</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Listen:</strong> All answers start on the same fret. Listen closely and choose the matching symbol.</li>\n        <li><strong>Going up:</strong> With a hammer-on the second note jumps up without a pluck, with a slide it moves fret by fret, and with a bend it rises without steps.</li>\n        <li><strong>Going down:</strong> Do you hear a second pluck? Then both notes are plucked. With a pull-off, the pitch drops straight down. With a slide, you briefly hear the fret in between.</li>\n        <li><strong>One note:</strong> Does it stay, does it waver, or does it rise by one fret or two?</li>\n        <li><strong>Compare:</strong> After a mistake, <strong>Your pick</strong> and <strong>Target</strong> play both sounds.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>No fixed standard</h4>\n        <p>Tabs are not consistent. The same sign can look different or mean something else. There is often a key at the beginning or end, and that is what counts.</p>\n      </div>\n    "},"tablature-chords":{"tagClass":"tag-lilac","tag":"How It Works • Tablature","title":"How “Chords in tabs” works","lead":"In a tab, a chord is a pattern of numbers. Here you learn to recognize that pattern at a glance instead of reading every number.","sections":"\n      <h3>How a round works</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Look:</strong> You strum stacked numbers together and pick numbers side by side one after another. A line without a number means that string stays silent.</li>\n        <li><strong>2. Listen if you like:</strong> <strong>Hear Chord</strong> plays the chord. That way you can also hear whether it sounds major or minor.</li>\n        <li><strong>3. Answer:</strong> Tap the matching name. The stage then tells you the notes in the chord.</li>\n        <li><strong>4. Mistakes:</strong> The stage tells you how to spot the chord you picked. Use <strong>Your pick</strong> and <strong>Target</strong> to compare how they sound.</li>\n      </ul>\n\n      <h3>The four levels</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Level 1, open chords:</strong> Eight chords with open strings, first together, then note by note.</li>\n        <li><strong>Level 2, seventh chords:</strong> Eight open chords with a seventh, which adds tension to the sound.</li>\n        <li><strong>Level 3, broken chords:</strong> Chords from levels 1 and 2 as picking patterns. Put the numbers back together into one chord in your mind.</li>\n        <li><strong>Level 4, barre and power chords:</strong> You can move these shapes, and the name moves with them. A power chord has only the root and the fifth, so it is neither major nor minor.</li>\n      </ul>\n\n      <h3>What to look for</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>The bottom number:</strong> In every chord in this exercise, the lowest note is the root.</li>\n        <li><strong>Same numbers, different strings:</strong> E major and A minor have almost the same pattern. For A minor it sits one line higher.</li>\n        <li><strong>Major or minor:</strong> The difference is a single number, one fret apart.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>One chord, many shapes</h4>\n        <p>You can play every chord in several places. In levels 1 to 3 you always see the same shape, in level 4 some chords appear in two places. You will find more on the fretboard under “Tools”.</p>\n      </div>\n    "},"tablature-place":{"tagClass":"tag-lilac","tag":"How It Works • Tablature","title":"How “Find the frets” works","lead":"Here you do the placing: you read a note or chord and tap the string and fret on the fretboard.","sections":"\n      <h3>How a round works</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Read:</strong> The stage names a note or chord. The fretboard is laid out like a tab, with the high string at the top.</li>\n        <li><strong>2. Place:</strong> Tap a string and fret. Every note sounds. For chords, a second tap turns the note into an <strong>X</strong>: you don’t play this string. The third tap clears the spot again. Tap another fret on the same string to move the finger.</li>\n        <li><strong>3. Check:</strong> Notes count right away. For chords, tap <strong>Check</strong> once your shape is ready.</li>\n        <li><strong>4. Mistakes:</strong> Only what doesn’t fit is marked. <strong>Target</strong> then lets you hear how the chord should sound. <strong>Next</strong> shows you the answer.</li>\n      </ul>\n\n      <h3>The five levels</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Level 1, one note:</strong> Natural notes up to fret 4. One correct spot is enough, and the rings then show you the others.</li>\n        <li><strong>Level 2, every spot:</strong> All twelve notes in sections up to fret 12. Here you look for every spot where the note sits.</li>\n        <li><strong>Level 3, open chords:</strong> Eight chords with open strings.</li>\n        <li><strong>Level 4, seventh chords:</strong> Eight open chords with a seventh.</li>\n        <li><strong>Level 5, barre and power chords:</strong> Movable shapes up to fret 9, without open strings.</li>\n      </ul>\n      <p>Levels 1 and 2 are also available for bass, the chord levels are for guitar only.</p>\n\n      <h3>When a shape counts</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Chord notes only:</strong> No note is out of place and none is missing. In seventh chords the fifth may be left out, as in the usual C7.</li>\n        <li><strong>Root at the bottom:</strong> The lowest note is the root note.</li>\n        <li><strong>Playable:</strong> Four fingers are enough. It doesn’t have to be the best-known shape, and three strings are often enough.</li>\n        <li><strong>Silent strings:</strong> A string with an X and an untouched string count the same, neither one sounds. The X helps you think it through, but it isn’t required. An open string that rings carries the 0.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Using a keyboard</h4>\n        <p>The arrow keys move you around the fretboard, Enter or Space taps the spot, and Delete clears the string. With keyboard shortcuts turned on, a number key places that fret on the current string.</p>\n      </div>\n    "},"tablature-dictation":{"tagClass":"tag-lilac","tag":"How It Works • Tablature","title":"How “Tab dictation” works","lead":"You hear a short phrase and write it down as a tab, note by note. That’s the skill you need to work out songs by ear.","sections":"\n      <h3>How a round works</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Listen:</strong> The phrase plays right away. <strong>Hear phrase</strong> repeats it as often as you like. A marker moves along the tab and shows which note is sounding.</li>\n        <li><strong>2. Write:</strong> Tap a string and fret on the fretboard. The note sounds, its number appears at the marked spot in the tab, and the next spot is up.</li>\n        <li><strong>3. Compare:</strong> <strong>My tab</strong> plays what you have written so far. Tap a spot in the tab to hear it and change it. The delete key removes a note.</li>\n        <li><strong>4. Check:</strong> Nothing counts until you tap <strong>Check</strong>. Correct notes get a check mark and stay. For the first wrong note you learn whether it is too high or too low.</li>\n      </ul>\n      <p><strong>Next</strong> solves the task and shows you the whole tab.</p>\n\n      <h3>The four levels</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Level 1, short phrase:</strong> Three or four notes. The first one is given.</li>\n        <li><strong>Level 2, five notes:</strong> Short melodies. The first note is given.</li>\n        <li><strong>Level 3, riffs:</strong> One bar. The rhythm is written below the lines, you find the notes. Four quiet beats count you in.</li>\n        <li><strong>Level 4, no first note:</strong> Melodies and riffs where you find the first note yourself too.</li>\n      </ul>\n\n      <h3>When a note counts</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>The sound decides:</strong> Many notes can be played on more than one string. Every spot with exactly the same pitch is correct.</li>\n        <li><strong>The section helps:</strong> All notes of the phrase are within the five frets you see.</li>\n        <li><strong>The first try counts:</strong> After that you can take your time to improve it.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>For bass</h4>\n        <p>Headphones are best here. Phone speakers play low bass notes only quietly.</p>\n      </div>\n\n      <div class=\"article-highlight-box\">\n        <h4>Using a keyboard</h4>\n        <p>The arrow keys move you around the fretboard, Enter or Space writes the note, and Delete removes it. With keyboard shortcuts turned on, a number key writes that fret on the current string.</p>\n      </div>\n    "}};
const RHYTHM_INSTRUMENTS_DATA_EN = [{"category":"drumset","tag":"Drum Kit • Low-End Anchor","tagClass":"tag-peach","name":"Bass Drum / Kick","role":"Weight & chest punch (Low band ~50–120 Hz)","earTip":"Deep, dry chest thump on the heavy beats — locking together with the bass to form the bottom end.","desc":"The largest drum in the kit, played with a foot pedal. Anchors heavy beats (usually 1 & 3, or a steady four-on-the-floor pulse in dance music) and locks tightly with the bass guitar.","rhythmKey":"inst-kick","btnLabel":"Hear Kick Pulse"},{"category":"drumset","tag":"Drum Kit • Backbeat Snap","tagClass":"tag-peach","name":"Snare Drum","role":"Crisp accent on Beats 2 & 4","earTip":"Short, whipping wire crack right in the middle of the mix — giving nearly every pop and rock beat its backbone.","desc":"Stranded metal snare wires stretched across the bottom head buzz against it on impact, creating that sharp pop/rock crack, subtle ghost notes, and tight rolls.","rhythmKey":"inst-snare","btnLabel":"Hear Snare & Roll"},{"category":"drumset","tag":"Drum Kit • Subdivisions","tagClass":"tag-peach","name":"Hi-Hat & Cymbals (Ride / Crash)","role":"Fine timekeeping & section cues","earTip":"Silvery, bright shimmer right at the top of the spectrum — tight and crisp when closed, broad and splashy when open.","desc":"Two foot-controlled cymbals (hi-hat) tick flowing eighth or sixteenth subdivisions. A large ride cymbal carries shimmering jazz swing, while crash cymbals ignite chorus downbeats.","rhythmKey":"inst-hat","btnLabel":"Hear Hi-Hat Subdivision"},{"category":"drumset","tag":"Drum Kit • Melodic Fills","tagClass":"tag-peach","name":"Toms (Rack & Floor Toms)","role":"Transitions, fills & tumbling rolls","earTip":"Round, hollow drum hits with no snare buzz, cascading down in pitched steps from high to low.","desc":"Graded drums without snare wires beneath them. Tuned from high to low, they cascade down in pitch to link verses into choruses.","rhythmKey":"inst-toms","btnLabel":"Hear Tom Fill"},{"category":"world","tag":"Hand Percussion • All-Rounder","tagClass":"tag-lilac","name":"Cajón (Box Drum)","role":"Portable acoustic mini-kit","earTip":"Alternating between a warm, woody bass thump in the center and a dry wooden snare slap near the top edge.","desc":"A wooden box drum from Peru you sit on: striking near the center produces deep kick-like thump, while tapping the top edge snaps internal snare wires.","rhythmKey":"inst-cajon","btnLabel":"Hear Cajón Groove"},{"category":"world","tag":"Hand Percussion • Latin & Pop","tagClass":"tag-lilac","name":"Congas & Bongos","role":"Rolling grooves & crisp embellishments","earTip":"Warm, clearly pitched hand-played pairs — rolling and organic rather than metallic.","desc":"Tall paired Afro-Cuban hand drums. Congas carry singing, rolling tumbao grooves while smaller bongos sparkle above with sharp high accents.","rhythmKey":"inst-conga","btnLabel":"Hear Conga Tumbao"},{"category":"world","tag":"Hand & Orchestral","tagClass":"tag-lilac","name":"Djembe, Darbuka & Timpani","role":"Whisper to thunder dynamics","earTip":"Whipping high slaps alongside a rich low boom; on timpani you can even hear a clear, definite musical pitch.","desc":"Goblet drums like the West African djembe combine subby bass tones with cracking slaps. In symphony orchestras, pedal-tuned timpani add unmistakable definite pitch to thunderous rhythms.","rhythmKey":"inst-djembe-timpani","btnLabel":"Hear Djembe & Timpani"},{"category":"world","tag":"Mallet Percussion • Melodic","tagClass":"tag-lilac","name":"Marimba, Xylophone, Vibraphone & Glockenspiel","role":"Rhythm with full melody & chords","earTip":"Marimba sounds warm, woody, and short; vibraphone shimmers softly and metallically with a floating motor tremolo.","desc":"Wooden or metal bars arranged like a piano keyboard, mostly with resonator tubes below (the glockenspiel does without them). <strong>Marimba</strong> (deep, warm) and <strong>xylophone</strong> (bright, dry) are made of hardwood; <strong>vibraphone</strong> (with sustain pedal &amp; motor tremolo, beloved in jazz) and <strong>glockenspiel</strong> are made of metal.","demos":[{"label":"Marimba (Wood Arpeggio)","style":"marimba","notes":"C4,E4,G4,B4,C5,G4,E4,C4","dur":0.55,"step":155,"articulation":"arpeggio"},{"label":"Vibraphone (Jazz Shimmer)","style":"vibraphone","notes":"F4,A4,C5,E5,G5","dur":1.55,"step":170,"articulation":"arpeggio"}]},{"category":"small","tag":"Timekeeper • Wood","tagClass":"tag-sage","name":"Claves & Woodblock","role":"Laser-sharp timing compass","earTip":"Ultra-dry, high wooden click with zero tail that slices straight through even the loudest horn sections.","desc":"Two resonant hardwood sticks clicked together. Despite fitting in one hand, their bright crack cuts through an entire big band — forming the 3–2 Son Clave backbone of salsa and Latin groove.","rhythmKey":"inst-clave","btnLabel":"Hear 3–2 Son Clave"},{"category":"small","tag":"Small Percussion • Motion","tagClass":"tag-sage","name":"Shaker, Maracas & Tambourine","role":"Forward momentum & airy texture","earTip":"Steady, fine-grained rustle in the upper frequencies that keeps the pulse gliding effortlessly forward.","desc":"Bead-filled shakers weave continuous sixteenth-note ripples that bridge kick and snare hits, injecting instant drive even into slow tracks.","rhythmKey":"inst-shaker","btnLabel":"Hear Shaker Layer"},{"category":"small","tag":"Small Percussion • Metal","tagClass":"tag-sage","name":"Cowbell, Agogô & Triangle","role":"Piercing offbeats & bright accents","earTip":"Bright, slightly damped metallic strike with an unmistakable resonant ring that pops right out of the mix.","desc":"High-cut metallic voices loved across funk, disco, and Latin hooks — including the two-toned call-and-response of agogô bells.","rhythmKey":"inst-cowbell","btnLabel":"Hear Cowbell Riff"},{"category":"small","tag":"Don’t Overlook These!","tagClass":"tag-sage","name":"Bass Guitar, Upright Bass & Rhythm Guitar","role":"The bridge between rhythm & harmony","earTip":"Low bass notes lock straight onto the kick drum, while crisp guitar chords on Beats 2 & 4 act like a second snare.","desc":"Groove isn’t only for drummers! Kick drum and bass lock together as the Rhythm Section’s engine, while crisp muted strums on guitar or clavinet act just like pitched percussion.","ensembleKey":"ens-rhythm-section","btnLabel":"Hear Rhythm Section Together"}];
const INSTRUMENT_MODULES_DATA_EN = {"strings":{"title":"Bowed Strings","subtitle":"Physics of the bow, orchestral string family, ranges & articulations","intro":{"tag":"Physics & Craft","tagClass":"tag-peach","chip":"Helmholtz Slip-Stick Motion","heading":"How a Bow Makes Strings Sing","body":"Horsehair rubbed with sticky <em>rosin</em> catches and releases the string hundreds of times per second in a crisp stick-slip cycle. A carved maple <em>bridge</em> channels those vibrations into the hollow spruce top, shaped inside by the soundpost and bass bar. With no frets, string players adjust every pitch freely into pure intonation."},"items":[{"name":"Violin","tag":"Soprano of the Strings","tagClass":"tag-peach","range":"G3 – A7","tuning":"Tuned in 5ths: G3 – D4 – A4 – E5","role":"Lead melody, sparkle & agile virtuosity","earTip":"Radiant, singing, and agile in the highest string register; rapid runs speak with feather-light ease.","desc":"The highest, fastest member of the family. Orchestras divide violins into Violin I (often soaring on high melodies) and Violin II (inner voices and harmony). Short, light strings respond cleanly to lightning-fast passages.","demos":[{"label":"Violin Bowed (Legato)","style":"violin","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":310,"articulation":"legato"},{"label":"Violin Plucked (Pizzicato)","style":"pizzicato","notes":"G4,B4,D5,G5,D5,B4","dur":0.45,"step":210}]},{"name":"Viola","tag":"Alto of the Strings","tagClass":"tag-sage","range":"C3 – E6","tuning":"Tuned in 5ths: C3 – G3 – D4 – A4","role":"Inner harmonic warmth & smoky counterlines","earTip":"Softer, more velvety, and slightly more veiled and melancholic than the violin — the warm middle link.","desc":"Pitched a 5th lower than the violin and traditionally written in <em>alto clef</em>. Its body is slightly smaller than ideal physics would call for its low range — giving the viola its signature dusky, velvety, expressive tone.","demos":[{"label":"Viola (Velvety Legato)","style":"viola","notes":"C3,E3,G3,A3,G3,D4","dur":1,"step":350,"articulation":"legato"}]},{"name":"Violoncello (Cello)","tag":"Tenor & Baritone","tagClass":"tag-lilac","range":"C2 – A5","tuning":"Tuned in 5ths: C2 – G2 – D3 – A3","role":"Rich foundation & lyrical solo melodies","earTip":"Uncannily close to the human singing voice — deep, resonant, and earthy down low; warm and passionate up high.","desc":"One full octave below the viola and remarkably close to the human vocal range. Its low strings supply deep warmth while its top A string sings aching, baritone-to-tenor solos.","demos":[{"label":"Cello Cantilena (Legato)","style":"cello","notes":"C2,G2,E3,D3,C3,G3","dur":1.05,"step":370,"articulation":"legato"}]},{"name":"Double Bass (Upright Bass)","tag":"Sub Foundation","tagClass":"tag-peach","range":"E1 (or C1 w/ extension) – G4","tuning":"Tuned in 4ths: E1 – A1 – D2 – G2","role":"Orchestral bass & jazz walking bass","earTip":"Deep, earthy growl under the bow, or a round, woody pulse when plucked in a jazz walking bassline.","desc":"Tuned <em>in 4ths</em> rather than 5ths to keep finger stretches playable, sounding <strong>one octave lower</strong> than written. Bowed slowly it gives orchestras vast depth; plucked pizzicato it drives jazz and acoustic swing.","demos":[{"label":"Double Bass Arco (Orchestral)","style":"contrabass","notes":"E1,A1,D2,G2","dur":1.05,"step":420,"articulation":"legato"},{"label":"Jazz Walking Bass (Pizzicato)","style":"pizzicato","notes":"C2,E2,G2,A2,Bb2,A2,G2,E2","dur":0.42,"step":270}]},{"name":"Viola da Gamba, Hardanger Fiddle & Electric Violin","tag":"Historical, Folk & Electric","tagClass":"tag-sage","range":"A1 – A7 (depending on build)","tuning":"Gamba: 6–7 fretted strings • Electric Violin: same as violin","role":"Early music, Nordic folk tradition & live rock/pop","earTip":"Gambas sound silvery, intimate, and delicate; Hardanger sympathetic strings add a shimmering halo; electric violins take effects like an electric guitar.","desc":"Before the modern violin family, <em>viols (violas da gamba)</em> with 6–7 gut strings and tied frets ruled Renaissance and Baroque music. In Norway, the <em>Hardanger fiddle</em> enriches its voice with resonating sympathetic strings. Modern <em>electric violins</em> and <em>electric cellos</em> drop the hollow body for pickups plus reverb, delay, or overdrive.","demos":[{"label":"Hear Ethereal Harmonics","style":"strings-harmonics","notes":"E5,B5,E6","dur":1.25,"step":440,"articulation":"legato"}]}],"extraBox":{"heading":"Key String Articulations in Direct Listening Comparison","facts":[{"title":"Arco vs. Pizzicato","text":"<em>Arco</em> means bowed smoothly for sustained lines; <em>pizzicato</em> means plucked with a finger for short, warm percussive notes."},{"title":"Spiccato & Martelé","text":"<em>Spiccato</em> bounces the bow lightly off the string for sparkling agility; <em>martelé</em> attacks sharply with crisp bite."},{"title":"Tremolo & Sul Ponticello","text":"Rapid back-and-forth bow strokes create shivering suspense (classic film tension). Bowing right by the bridge (<em>sul ponticello</em>) turns glassy and ghostly."},{"title":"Harmonics & Con Sordino","text":"Touching the string lightly at node points isolates eerie, bell-like overtones. Clipping a mute (<em>con sordino</em>) onto the bridge veils the tone into silk."}],"demos":[{"label":"Arco (Bowed)","style":"violin","notes":"D4,F#4,A4,D5","dur":0.9,"step":300,"articulation":"legato"},{"label":"Spiccato (Bouncing)","style":"violin","notes":"D4,F#4,A4,D5,A4,F#4","dur":0.4,"step":190,"articulation":"staccato"},{"label":"Tremolo (Suspense)","style":"strings","notes":"D4,F4,A4","dur":1.6,"step":0,"articulation":"tremolo"},{"label":"Con Sordino (Muted)","style":"strings-sordino","notes":"D4,F#4,A4,D5","dur":0.95,"step":320,"articulation":"legato"}]}},"woodwinds":{"title":"Woodwinds","subtitle":"Air reeds, single & double reeds, tone colors & saxophone","intro":{"tag":"Air-Column Acoustics","tagClass":"tag-sage","chip":"3 Excitation Principles","heading":"Why a Metal Saxophone Counts as a Woodwind","body":"Membership isn’t decided by material (modern flutes are silver or gold, saxophones brass), but by <strong>sound production and tone holes</strong>: either a jet of air splits against a sharp edge (flutes), or one or two springy cane reeds buzz inside the mouthpiece to excite the air column."},"items":[{"name":"Flute & Piccolo","tag":"Edge-Blown Air Jet (Reedless)","tagClass":"tag-peach","range":"C4 – D7 (Piccolo D5 – C8)","tuning":"Concert Pitch in C (Piccolo +1 octave)","role":"Silvery top lines, trills & birdsong color","earTip":"Airy, pure, silvery tone with a soft breath halo and almost no harsh edge — cleaner than any reed instrument.","desc":"Your breath splits against the embouchure hole edge, oscillating rapidly in and out. Low notes sound breathy and dark, while the third octave cuts cleanly with silvery brilliance. Tiny piccolos regularly top the entire orchestra.","demos":[{"label":"Flute (Lyrical Legato)","style":"flute","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":290,"articulation":"legato"}]},{"name":"Recorder & Pan Flute","tag":"Fipple & Pan Flutes","tagClass":"tag-sage","range":"F3 – D7 sounding (Bass to Soprano Recorder)","tuning":"Usually C (Soprano/Tenor) or F (Alto/Bass)","role":"Baroque chamber music, folk & early learning","earTip":"Direct, purely woody, and straight without vibrato — crisper than a concert flute with a gentle breath puff on attack.","desc":"In a <em>recorder</em>, a fixed wooden block (fipple) channels the airstream directly across a sharp labium edge. A complete recorder consort spans from tiny sopranino to human-sized sub-bass. On a <em>pan flute</em>, each pitch has its own tube of distinct length.","demos":[{"label":"Recorder (Clear Wood Tone)","style":"recorder","notes":"C5,D5,E5,G5,E5,C5","dur":0.85,"step":260,"articulation":"legato"}]},{"name":"Oboe & English Horn","tag":"Double Reed (Narrow Conical)","tagClass":"tag-lilac","range":"Bb3 – A6 (English horn in F: sounding E3 – C6)","tuning":"Oboe in C • Gives Tuning A4","role":"Orchestral pitch anchor & poignant solos","earTip":"Instantly recognizable by its focused, slightly nasal, soulful core that slices cleanly through the whole orchestra.","desc":"Two wafer-thin bound cane blades vibrate against each other inside a slim conical bore, producing an intense, overtone-rich, plaintive singing tone. Because its pitch barely drifts with breath changes, the whole symphony tunes to the <strong>oboe’s A4</strong>. Its larger alto cousin, the English horn, has a pear-shaped bell built for melancholic solos.","demos":[{"label":"Oboe (Double-Reed Legato)","style":"oboe","notes":"A4,C5,E5,D5,C5,A4","dur":0.95,"step":330,"articulation":"legato"}]},{"name":"Clarinet & Bass Clarinet","tag":"Single Reed (Cylindrical)","tagClass":"tag-sage","range":"D3 – Bb6 sounding (Bass Clarinet down to Bb1)","tuning":"Usually in Bb or A (transposing)","role":"Velvety low warmth to fiery jazz & klezmer","earTip":"Velvety, hollow, and woody down low (mostly odd harmonics), turning clear, round, and nimble up high.","desc":"One cane reed beats against a rigid mouthpiece on a cylindrical bore. Acoustic quirk: it behaves like a closed-end pipe! So its dark <em>chalumeau</em> register favors odd harmonics only — and when overblowing, it leaps a <strong>12th (octave + 5th)</strong> instead of a standard octave.","demos":[{"label":"Clarinet (Chalumeau → Bright)","style":"clarinet","notes":"D3,F3,A3,C4,E4,A4","dur":0.95,"step":300,"articulation":"legato"}]},{"name":"Bassoon & Contrabassoon","tag":"Double Reed (Bass)","tagClass":"tag-peach","range":"Bb1 – E5 (Contra down to Bb0)","tuning":"Concert Pitch in C (folded U-tube)","role":"Dry staccato bass & singing baritone tenor","earTip":"Dry, crisp, and mischievous when tongued short; warm and woody like a melancholic baritone when played legato.","desc":"Nearly 2.6 m (8.5 feet) of conical wooden tubing folded into a U-bend. Tongued short in the basement it sounds crisp and witty; played legato in mid-register it sings warmly like a human baritone. The contrabassoon sounds an octave below written and reaches down to sub-contra Bb0.","demos":[{"label":"Bassoon Staccato (Dry)","style":"bassoon","notes":"Bb1,F2,Bb2,D3,F3,D3","dur":0.5,"step":240,"articulation":"staccato"},{"label":"Bassoon Legato (Tenor)","style":"bassoon","notes":"F2,A2,C3,D3,C3","dur":0.95,"step":340,"articulation":"legato"}]},{"name":"Saxophone Family (Soprano, Alto, Tenor, Baritone)","tag":"Modern Woodwind Bridge","tagClass":"tag-lilac","range":"Db2 to Eb6 sounding (across sizes)","tuning":"Alternating Eb (Alto/Bari) & Bb (Sop/Tenor)","role":"Jazz, big band, funk, soul & pop leads","earTip":"Warmer and punchier than clarinet, rounder than oboe — with an unmistakable vocal bite.","desc":"Invented around 1840 by Adolphe Sax as an acoustic hybrid: pairing the clarinet’s easy single reed with a wide conical body made of brass. It overblows normally at the octave, cuts like brass with woodwind agility, and bends fluidly from whisper subtone to gritty growl.","demos":[{"label":"Alto/Tenor Sax (Blues Phrase)","style":"sax","notes":"C4,Eb4,F4,F#4,G4,Bb4","dur":0.95,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Timbre Comparison & Transposing Winds","facts":[{"title":"Same Pitch A4, Four Different Worlds","text":"Hear the exact same pitch <strong>A4 (440 Hz)</strong> back to back below: the <em>flute</em> stays airy and pure, the <em>oboe</em> is focused and nasal, the <em>clarinet</em> round and hollow, and the <em>saxophone</em> warm and punchy."},{"title":"Why Are Winds Written in Bb, Eb, or F?","text":"So a saxophonist switching between Alto and Baritone — or clarinetist switching horns — keeps identical fingerings! Play a written <em>C</em> on a Bb trumpet or clarinet, and concert pitch <em>Bb</em> sounds (one whole step lower)."},{"title":"Orchestral Color Blending","text":"Unlike the unified string family, every woodwind has a bold harmonic fingerprint — orchestrators love blending them: Flute + Oboe merges shimmer with core; Clarinet + Horn creates molten velvet."}],"demos":[{"label":"Flute on A4","style":"flute","notes":"A4","dur":1.35,"step":0},{"label":"Oboe on A4 (Tuning Pitch)","style":"oboe","notes":"A4","dur":1.35,"step":0},{"label":"Clarinet on A4","style":"clarinet","notes":"A4","dur":1.35,"step":0},{"label":"Saxophone on A4","style":"sax","notes":"A4","dur":1.35,"step":0}]}},"brass":{"title":"Brass","subtitle":"Harmonic series, valves, slides & mutes in listening comparison","intro":{"tag":"Lip Vibration","tagClass":"tag-lilac","chip":"Overtones + Tubing","heading":"Not the Metal Vibrates — Your Lips Do!","body":"On trumpet, horn, trombone, or tuba, the player’s buzzed lips act as a living membrane pressed into a cup or funnel mouthpiece. With zero valves pressed, a brass horn plays only the natural <strong>harmonic overtone series</strong> of its tube length (like a bugle). <strong>Valves</strong> or a telescoping <strong>slide</strong> add calibrated loops of tubing on the fly to unlock all 12 chromatic pitches."},"items":[{"name":"Trumpet & Flugelhorn","tag":"High Brass (Cylindrical vs. Conical)","tagClass":"tag-peach","range":"E3 – C6 (sounding)","tuning":"Most commonly in Bb or C","role":"Fanfare shine, big-band lead & radiant melodies","earTip":"The trumpet shines bright, sharp, and heraldic; on the very same notes the flugelhorn sounds noticeably softer, darker, and more velvety.","desc":"About two-thirds of a trumpet’s tubing stays tightly cylindrical before flaring out — making loud notes bright, biting, and electric. The twin-sister <em>flugelhorn</em> tapers wider from end to end, wrapping the exact same notes in dark, warm jazz ballad velvet.","demos":[{"label":"Trumpet Fanfare (Bright)","style":"trumpet","notes":"C4,G4,C5,E5","dur":0.95,"step":290,"articulation":"legato"},{"label":"Flugelhorn (Soft & Dark)","style":"flugelhorn","notes":"C4,G4,C5,E5","dur":1,"step":340,"articulation":"legato"}]},{"name":"French Horn (F / Bb Double Horn)","tag":"Narrow Conical + Hand in Bell","tagClass":"tag-sage","range":"B1 – F5 (sounding)","tuning":"F / Bb Double Horn","role":"Epic film themes & seamless orchestral glue","earTip":"Expansive, noble, and round with a soft bloom on attack — glowing like gold between the woodwinds and brass.","desc":"Evolved from coiled ~3.7 m (12-foot) hunting horns. Playing high up inside its harmonic series gives the French horn a noble, glowing roundness that glues woodwinds and heavy brass together. Placing the right hand inside the bell shades the tone dark or unleashes brassy <em>stopped/cuivré</em> snarl.","demos":[{"label":"Horn Call (5th & 3rd)","style":"horn","notes":"F3,C4,F4,A4","dur":1.05,"step":380,"articulation":"legato"}]},{"name":"Trombone (Tenor & Bass)","tag":"Stepless Slide (7 Positions)","tagClass":"tag-lilac","range":"E2 – F5 (to C2 with F-trigger, bass trombone to B1)","tuning":"Non-transposing concert pitch (Bb fundamental)","role":"Rich chord pads, smooth glissando & jazz punch","earTip":"Bold, clear low-mid brass — and unmistakable the moment a seamless slide glissando glides from pitch to pitch.","desc":"Instead of valves, a smooth U-slide lengthens the cylindrical tube across 7 semitone positions. Players can micro-adjust intonation purely by ear and execute unmistakable stepless <strong>glissandi</strong>.","demos":[{"label":"Trombone (Low-Mid Brass)","style":"trombone","notes":"Bb2,F3,Bb3,D4","dur":1,"step":330,"articulation":"legato"},{"label":"Trombone Glissando (Slide)","style":"trombone-gliss","notes":"F3,Bb3","dur":1.2,"step":520}]},{"name":"Tuba & Euphonium","tag":"Wide Conical Bass","tagClass":"tag-peach","range":"D1 – F4 (Contrabass Tuba down to Bb0)","tuning":"Built in F, Eb, C, or Bb","role":"Majestic sub weight & buttery low harmonies","earTip":"Full, round, and velvety-deep without sharp buzz — cradling the entire brass section like a plush cushion.","desc":"Roughly 3.7 m (F tuba) to 5.5 m (Bb tuba) of gently flaring wide conical brass yields an astonishingly warm, round, plush foundation without harsh metallic rasp. In concert bands, tuba and singing <em>euphonium</em> form the velvety bottom end.","demos":[{"label":"Tuba Foundation (Octave + 5th)","style":"tuba","notes":"F1,C2,F2","dur":1.05,"step":420,"articulation":"legato"}]}],"extraBox":{"heading":"Transforming Brass With Mutes in Listening Comparison","facts":[{"title":"Straight Mute","text":"Cone-shaped aluminum or fiber mute: trims lows and turns trumpet/trombone bright, metallic, and razor-edged (jazz & film scores)."},{"title":"Harmon (Wah-Wah) Mute","text":"Made iconic by Miles Davis: seals the bell tightly with only a small center stem open — intimate, buzzy, and waving a hand over the stem creates the classic “wah-wah” vocal cry. Miles himself played it with the stem removed."},{"title":"Cup Mute & Plunger","text":"A cup mute rounds off glare into smoky softness; big-band players literally make horns “talk” by opening and closing a rubber <em>plunger</em> over the bell."}],"demos":[{"label":"Open Trumpet","style":"trumpet","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Straight Mute (Pointed)","style":"brass-mute","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Harmon / Wah-Wah Mute","style":"brass-wah","notes":"G4,Bb4,C5,G4","dur":1.05,"step":340,"articulation":"legato"}]}},"keyboards":{"title":"Keyboard Instruments","subtitle":"Hammers, plucked quills, organ pipes, electromechanics & bellows","intro":{"tag":"Polyphonic Powerhouses","tagClass":"tag-peach","chip":"Shared Key Interface","heading":"One Keyboard — Completely Different Sound Worlds","body":"Piano, harpsichord, pipe organ, Fender Rhodes, and accordion all share the same intuitive 12-key octave layout (7 white, 5 black), letting one player cover bass, full chords, and melody at once. Yet what happens under the hood when you press a key differs like night and day physically."},"items":[{"name":"Acoustic Upright & Concert Grand Piano","tag":"Struck Strings (Hammer Action)","tagClass":"tag-peach","range":"A0 – C8 (88 Keys • 27.5 – 4,186 Hz)","tuning":"12-TET with stretch tuning (~230 strings)","role":"Universal workhorse of classical, jazz, pop & songwriting","earTip":"Clear, dynamic hammer attack followed by a long, natural decay — wildly expressive from whisper-soft to thunderous.","desc":"Felt-tipped hammers <strong>strike</strong> high-tension steel strings (up to 3 unison strings per note!) and rebound instantly so strings ring freely. Pressing the right <em>sustain pedal</em> lifts every damper simultaneously, letting unplayed strings shimmer in sympathetic resonance.","demos":[{"label":"Grand Piano (Pedal Arpeggio)","style":"piano","notes":"C3,G3,E4,G4,B4,D5","dur":1.25,"step":210,"articulation":"arpeggio"}]},{"name":"Harpsichord","tag":"Plucked Strings (Plectra / Quills)","tagClass":"tag-sage","range":"F1 – F6","tuning":"Often historical temperaments (Werckmeister / Vallotti)","role":"Baroque basso continuo & crisp silvery attack","earTip":"Metallic, silvery, rapid pluck with a short decay and barely any volume change — unmistakably Baroque.","desc":"Rather than hammers, a tiny plectrum (traditionally crow quill, now Delrin) <strong>plucks</strong> the string at key press. Finger force barely changes loudness — contrast comes from pulling register stops (4', 8', couplers) and thinning or thickening chords. Rich in bright upper harmonics.","demos":[{"label":"Harpsichord Silver Pluck","style":"cembalo","notes":"D4,F4,A4,D5,C#5,D5","dur":0.72,"step":195,"articulation":"arpeggio"}]},{"name":"Pipe Organ & Harmonium","tag":"Aerophone (Windchest & Stops)","tagClass":"tag-lilac","range":"Pedal down to 32' (C0 ≈ 16.4 Hz), stops up to 1'","tuning":"Flue & Reed Pipes by Footage","role":"Monumental polyphony with endless sustain","earTip":"The note never fades after attack — it fills the room at steady full strength until you lift the key.","desc":"Pressing keys and pedals opens valves feeding pressurized air into hundreds or thousands of metal and wood pipes. <em>Flue pipes</em> whistle like giant recorders; <em>reed pipes</em> snarl like clarinets or trumpets. A note holds at steady full volume until the instant your finger lifts! The <strong>harmonium</strong>, by contrast, sounds through free-beating metal reeds — a cousin of the accordion and harmonica.","demos":[{"label":"Pipe Organ (Full Registration)","style":"organ","notes":"C3,G3,C4,E4,G4","dur":2,"step":0}]},{"name":"Fender Rhodes & Stage Piano","tag":"Electromechanical Metal Tines","tagClass":"tag-peach","range":"73 to 88 Keys (E1 – E7)","tuning":"Metal tines above magnetic pickups","role":"Jazz, neo-soul, pop ballads & lo-fi","earTip":"Bell-like, warm attack (like a delicate metal chime) over a soft fundamental, often swimming in gentle tremolo.","desc":"The legendary <strong>Fender Rhodes</strong> strikes real metal tuning tines with felt/rubber hammers right over magnetic guitar-style pickups. Played softly it glows crystal-velvety; hit harder it unlocks that classic warm “bark”. Modern stage pianos recreate Rhodes, Wurlitzer, and grand pianos in portable form.","demos":[{"label":"Fender Rhodes (Neo-Soul Voicing)","style":"rhodes","notes":"F3,A3,C4,E4,G4","dur":1.75,"step":110,"articulation":"arpeggio"}]},{"name":"Hammond B3 & Clavinet","tag":"Tonewheels, Drawbars & Funk Icons","tagClass":"tag-sage","range":"2 Manuals + Bass Pedals (C2 – C7)","tuning":"9 Drawbars + Rotary Leslie Cabinet","role":"Gospel, soul, jazz trio, funk & classic rock","earTip":"Crisp percussive key click on onset, creamy organ harmonics, and swirling Leslie cabinet shimmer.","desc":"The <strong>Hammond B3</strong> blends sine waves generated electromagnetically by spinning tonewheels via 9 <em>drawbars</em> (in organ footages!) and sends them through a rotating <em>Leslie speaker</em>. The electromechanical <strong>Clavinet</strong> strikes real strings with rubber pads — Stevie Wonder’s unmistakable funk weapon.","demos":[{"label":"Hammond Drawbars (Jazz Voicing)","style":"hammond","notes":"G3,B3,D4,F4,A4","dur":1.65,"step":0}]},{"name":"Accordion & Bandoneon","tag":"Free Reeds + Bellows","tagClass":"tag-lilac","range":"F3 – A6 (treble keyboard; basses sound lower)","tuning":"Free-reed ranks (often detuned for musette shimmer)","role":"Tango, chanson, world music, folk & contemporary classical","earTip":"Warm, breathing bellows tone with a delicate beating shimmer (tremolo) between slightly detuned reed ranks.","desc":"Pulling and pushing the <em>bellows</em> drives air past dozens of tiny metal free reeds. Just like bowed strings, the player can swell a note while holding it (crescendo on a sustained pitch!). The <em>bandoneon</em>, invented in Germany, carries the poignant voice of tango.","demos":[{"label":"Accordion (Musette Melody)","style":"accordion","notes":"A3,C4,E4,A4,G4,E4","dur":0.9,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"One Key, Four Physical Worlds in Direct Comparison","facts":[{"title":"The Envelope Makes All the Difference","text":"Hear the exact same C major chord on all four instruments below: <em>piano</em> strikes and decays slowly, <em>harpsichord</em> plucks bright and short, <em>organ</em> sustains endlessly, and <em>Rhodes</em> rings bell-soft."},{"title":"Dynamics via Fingers vs. Air","text":"On piano and Rhodes, key velocity controls volume directly. On harpsichord and pipe organ, stops alter fullness, while on accordion bellows pressure shapes every phrase."}],"demos":[{"label":"Piano (C Major)","style":"piano","notes":"C4,E4,G4","dur":1.5,"step":0},{"label":"Harpsichord (C Major)","style":"cembalo","notes":"C4,E4,G4","dur":1.2,"step":0},{"label":"Organ (C Major)","style":"organ","notes":"C4,E4,G4","dur":1.6,"step":0},{"label":"Rhodes (C Major)","style":"rhodes","notes":"C4,E4,G4","dur":1.6,"step":0}]}},"plucked":{"title":"Plucked Strings & Guitars","subtitle":"Nylon, steel, pickups, electric bass, harp & world plucked strings","intro":{"tag":"Plucked Impulse","tagClass":"tag-sage","chip":"Crisp Attack & Natural Decay","heading":"Where You Pluck Reshapes the Tone","body":"Plucking a string with flesh, nail, or pick creates a punchy transient (attack), followed by high overtones fading faster than the root. Pluck tight by the <strong>bridge</strong> (<em>sul ponticello</em>) for bright metallic twang; pluck softly over the <strong>fingerboard</strong> (<em>sul tasto</em>) for round, harp-like warmth."},"items":[{"name":"Classical Guitar (Nylon) & Steel-String Acoustic","tag":"Acoustic Resonant Bodies","tagClass":"tag-peach","range":"E2 – B5 (sounding • written +1 octave)","tuning":"Standard: E2 – A2 – D3 – G3 – B3 – E4","role":"Strumming, fingerpicking, flamenco & songwriting","earTip":"Nylon sounds soft, round, and woody; steel strings sparkle noticeably brighter, longer, and more metallic.","desc":"Nylon-strung <em>classical guitars</em> charm with mellow warmth, clear polyphonic separation, and soft touch. <em>Steel-string acoustics</em> carry higher tension, slicing cleanly through dense mixes with sparkling, shimmering chord strums.","demos":[{"label":"Classical Guitar (Nylon, Warm)","style":"nylon","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"},{"label":"Steel-String Acoustic (Bright)","style":"guitar","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"}]},{"name":"Electric Guitar & Signal Chain","tag":"Magnetic Pickups + Amp","tagClass":"tag-lilac","range":"E2 – E6 (sounding • written +1 octave; plus bends & harmonics)","tuning":"E – A – D – G – B – E (plus drop tunings)","role":"Funk riffs, chimey cleans, crunch & singing leads","earTip":"Clean, it chimes crystal-clear and direct; with overdrive or distortion, dense harmonics turn notes into singing rock riffs.","desc":"A solid-body electric guitar makes almost no acoustic room sound on its own: wire coils (<em>pickups</em>) translate vibrating steel strings into electric current. <strong>Single coils</strong> (Strat/Tele) sound snappy and glassy; twin-coil <strong>humbuckers</strong> (Les Paul) kill hum and pump thick creamy mids — brought to life by amps, overdrive, and effects.","demos":[{"label":"Electric Guitar Clean (Quartal Voicing)","style":"eguitar-clean","notes":"A2,D3,G3,C4,E4","dur":1.35,"step":120,"articulation":"arpeggio"},{"label":"Electric Guitar Overdrive (Rock Riff)","style":"eguitar-overdrive","notes":"E2,G2,A2,E2,G2,B2,A2","dur":0.55,"step":220,"articulation":"legato"}]},{"name":"Electric Bass (4-, 5-String & Fretless)","tag":"Bridge Between Kick & Harmony","tagClass":"tag-sage","range":"E1 (or B0 on 5-string) – G4 (sounding • written +1 octave)","tuning":"E1 – A1 – D2 – G2","role":"Groove anchor with drums, harmonic bottom across styles","earTip":"Firm, defined low attack one octave beneath the guitar — fusing rhythm and chord roots into one anchor.","desc":"Pitched an octave beneath guitar and tuned like an upright bass — yet fitted with frets for dead-on intonation. Finger-plucked it glows round and fat; picked it bites cleanly through rock mixes; <strong>slap &amp; pop</strong> (thumb thump + plucked snap) ignites funk; and <em>fretless bass</em> glides with liquid vocal vibrato.","demos":[{"label":"Electric Bass Groove (Octave & 5th)","style":"ebass","notes":"E1,E1,G1,A1,B1,E2","dur":0.65,"step":260,"articulation":"legato"}]},{"name":"Concert Harp (Double-Action Pedal Harp)","tag":"47 Strings & 7 Double Pedals","tagClass":"tag-peach","range":"Cb1 – Gb7 (over 6.5 octaves)","tuning":"Diatonic (red = C, blue/black = F)","role":"Shimmering glissandos, arpeggios & orchestral glow","earTip":"Weightless, bell-like flowing ripple with a long ring — unmistakable in sweeping harp glissandos.","desc":"Each of a concert harp’s 47 strings corresponds to one diatonic scale degree. Seven foot pedals with three notches each (♭, ♮, ♯) instantly retune every octave of a letter name mechanically — allowing a shimmering glissando across every string in one single chord.","demos":[{"label":"Harp Glissando (Pentatonic)","style":"harp","notes":"C3,D3,E3,G3,A3,C4,D4,E4,G4","dur":1.15,"step":115,"articulation":"arpeggio"}]},{"name":"Ukulele, Mandolin & Banjo","tag":"Compact Folk & Acoustic Colors","tagClass":"tag-sage","range":"D3 – A6 (banjo from D3, mandolin from G3, ukulele from C4)","tuning":"Ukulele: G4–C4–E4–A4 • Mandolin: same as violin","role":"Sunny accompaniment, bluegrass, folk & indie pop","earTip":"Ukulele is light, high, and breezy; mandolin shimmers with double-course tremolo; banjo snaps brightly off its drumhead.","desc":"The Hawaiian <strong>ukulele</strong> uses 4 soft nylon strings in re-entrant tuning (the top string is tuned high!). The <strong>mandolin</strong> pairs four double steel courses tuned like a violin. On a <strong>banjo</strong>, the bridge drives a taut drumhead — giving it that ultra-direct, snappy twang.","demos":[{"label":"Ukulele (Sunny Pluck)","style":"ukulele","notes":"G4,C4,E4,A4,G4,C5","dur":0.85,"step":150,"articulation":"arpeggio"},{"label":"Banjo (Crisp Twang)","style":"banjo","notes":"G4,D3,G3,B3,D4,B3","dur":0.55,"step":155,"articulation":"arpeggio"}]},{"name":"World Plucked Strings: Oud, Sitar & Koto","tag":"Global String Traditions","tagClass":"tag-lilac","range":"Approx. D2 – G5 (depending on tradition)","tuning":"Oud: fretless (Maqam) • Sitar: sympathetic strings","role":"Arabic Maqam music, Indian Ragas & classical Japanese music","earTip":"Oud sounds warm, round, and woody without frets; sitar buzzes with shimmering overtones over sympathetic strings.","desc":"The fretless Arabic <strong>oud</strong> is the historical ancestor of the European lute — its smooth fingerboard unlocks quarter-tones and neutral thirds. The Indian <strong>sitar</strong> adds up to 13 sympathetic strings that weave a shimmering harmonic halo, while Japan’s <strong>koto</strong> plucks 13 long silk or nylon strings across movable bridges.","demos":[{"label":"Oud (Warm Maqam Phrase)","style":"oud","notes":"D3,Eb3,F#3,G3,A3,G3,F#3,D3","dur":0.85,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Hear Plucking Position Directly: Sul Tasto vs. Sul Ponticello","facts":[{"title":"Sul Tasto (Over the Fingerboard)","text":"Plucking near the middle of the string emphasizes the fundamental and warm lower overtones — round, bell-like, and mellow."},{"title":"Sul Ponticello (Close to the Bridge)","text":"Plucking right beside the bridge excites upper harmonics — the exact same pitch turns bright, metallic, lean, and cutting."}],"demos":[{"label":"Sul Tasto (Soft Over Fingerboard)","style":"sul-tasto","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"},{"label":"Sul Ponticello (Bright at Bridge)","style":"sul-ponticello","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"}]}},"electronic":{"title":"Electronic & Studio Instruments","subtitle":"Synthesizer building blocks, FM, samplers, effects & DAW","intro":{"tag":"Sound Design & Production","tagClass":"tag-sage","chip":"Electrophonic & Digital","heading":"From Physical Resonance to Sculpting Waveforms Directly","body":"Acoustic instruments inherit their timbre from wood, brass, or skin. Electronic instruments start from raw electric voltages or digital waveforms — letting you sculpt exactly how many overtones exist, how fast a note hits, and how it evolves over time."},"items":[{"name":"Subtractive Synthesizers (Analog & Virtual Analog)","tag":"Oscillator + Filter + Envelope","tagClass":"tag-sage","range":"Full audible range (20 Hz sub-bass to ultra highs)","tuning":"Volt/Octave or MIDI (including microtonal)","role":"Massive basses, saw leads, lush analog pads","earTip":"Rich, overtone-packed core that sweeps smoothly from dark and muted to radiant as the resonant filter opens and closes.","desc":"The classic Minimoog architecture: <strong>1. Oscillator (VCO)</strong> generates harmonically rich raw waveforms like <em>Sawtooth</em> (all harmonics — fat &amp; string-like), <em>Square/Pulse</em> (square: odd harmonics only, narrower pulse adds even ones — hollow to nasal), or <em>Triangle/Sine</em> (pure/sub). <strong>2. Filter (VCF)</strong> sculpts brightness via <em>Cutoff</em> and <em>Resonance</em> sweeps! <strong>3. Envelope (ADSR)</strong> shapes Attack, Decay, Sustain, and Release.","demos":[{"label":"Sawtooth Lead (Legato)","style":"synth-saw","notes":"C3,E3,G3,B3,C4","dur":0.85,"step":240,"articulation":"legato"},{"label":"Filter Sweep (Cutoff + Resonance)","style":"synth-filter","notes":"C2,G2,C3,E3","dur":2.2,"step":0},{"label":"Warm Analog Pad","style":"synth-pad","notes":"C3,G3,B3,D4,E4","dur":2.2,"step":0}]},{"name":"FM, Wavetable & Granular Synthesis","tag":"Digital Sound Worlds","tagClass":"tag-lilac","range":"Clean tones to evolving cinematic textures","tuning":"Sample-accurate / microtunable","role":"’80s glass bells & electric pianos, modern bass & soundscapes","earTip":"Glassy, bell-like, or metallic shimmering overtones that morph rapidly during the initial attack.","desc":"<strong>FM Synthesis</strong> (legendary in the Yamaha DX7) modulates one waveform’s speed at audio rate with another — creating icy metallic bells, crisp ’80s electric pianos, and rubbery slap basses with no filter. <strong>Wavetable synths</strong> glide smoothly across morphed wave frames, while <strong>Granular synths</strong> slice recordings into tiny 10–50 ms grains and re-weave shimmering clouds.","demos":[{"label":"FM Bells / DX7 Character","style":"fm-bell","notes":"C5,G4,E5,B4,C5","dur":1.25,"step":260,"articulation":"arpeggio"},{"label":"Floating Pad Voicing","style":"synth-pad","notes":"A2,E3,G3,B3,D4","dur":2.2,"step":0}]},{"name":"Samplers, Mellotron & Drum Machines (808 / 909 / MPC)","tag":"Sampling & Step Sequencing","tagClass":"tag-peach","range":"Full pitched range via resampling","tuning":"Playable chromatically via keys & pads","role":"Hip-hop, house, techno, pop beats & orchestral mockups","earTip":"You recognize an 808 sub-bass line by its round, deep sine weight with a short kick punch right at the start.","desc":"A <strong>sampler</strong> captures any real-world sound — choirs, vinyl breaks, footsteps — and maps it across a keyboard (prefigured by the tape-based <em>Mellotron</em>!). Classic drum machines like the Roland <em>TR-808</em> gave us iconic synthetic snares, claps, and cowbells — and sustaining its decaying sine kick turns right into modern hip-hop and trap sub-bass melodies!","demos":[{"label":"Hear 808 Sub-Bass Line","style":"sub-808","notes":"C2,C2,Eb2,G2,C2","dur":0.72,"step":310,"articulation":"legato"}]},{"name":"Effects & Sound Shaping (Reverb, Delay, Chorus, Drive)","tag":"Space, Motion & Saturation","tagClass":"tag-lilac","range":"After any signal — acoustic or electronic","tuning":"Dry / Wet blend ratio","role":"Spatial depth, rhythmic echoes & tonal color","earTip":"Reverb wraps the note in a smooth room tail; delay repeats it distinctly as a rhythmic echo.","desc":"Effects have become instruments in their own right: <strong>Reverb</strong> simulates real acoustic spaces from cozy rooms to vast cathedrals. <strong>Delay</strong> creates rhythmic echoes. <strong>Chorus &amp; phaser</strong> shimmer through tiny time and phase shifts, while <strong>saturation / overdrive</strong> adds warm harmonic grit.","demos":[{"label":"Dry Signal","style":"fx-dry","notes":"A3,C4,E4,A4","dur":1,"step":140,"articulation":"arpeggio"},{"label":"+ Reverb (Space)","style":"fx-reverb","notes":"A3,C4,E4,A4","dur":1.1,"step":140,"articulation":"arpeggio"},{"label":"+ Delay (Echo)","style":"fx-delay","notes":"A3,C4,E4,A4","dur":0.9,"step":160,"articulation":"arpeggio"}]},{"name":"DAW, Virtual Instruments & Studio Mix","tag":"The Modern Studio Workbench","tagClass":"tag-sage","range":"Computer-based music environment","tuning":"Real-time pitch & automation","role":"Composing, arranging, mixing & mastering","earTip":"Great mixes feel clean and open because EQ, compression, and panning give every sound its own clear spot.","desc":"A modern <em>Digital Audio Workstation (DAW)</em> packs tape decks, racks of outboard gear, and full virtual orchestras into one screen. Over <strong>MIDI</strong> you drive software synths or multi-gigabyte sample libraries, then sculpt frequency space with <strong>Equalizers (EQ)</strong>, tame peaks with <strong>Compressors</strong>, and keep songs alive with <strong>Automation</strong>.","demos":[{"label":"Hear Warm Synth Layer","style":"synth-pad","notes":"F2,C3,A3,E4","dur":1.9,"step":0}]}],"extraBox":{"heading":"The 4 Core Building Blocks of Every Synthesizer","facts":[{"title":"1. Oscillator (OSC)","text":"Generates the raw waveform (sine, triangle, sawtooth, square) and sets pitch and starting harmonic content."},{"title":"2. Filter (VCF)","text":"Sculpts brightness like a chisel: a low-pass trims highs, while <em>resonance</em> boosts the cutoff frequency."},{"title":"3. Envelope (ADSR)","text":"Shapes volume or filter over time: <em>Attack</em> (rise), <em>Decay</em> (drop), <em>Sustain</em> (hold level), and <em>Release</em> (fade-out)."},{"title":"4. LFO (Modulation)","text":"A sub-audible slow oscillator (0.1–10 Hz) that rhythmically moves pitch (vibrato), volume (tremolo), or filter cutoff."}]}},"ensembles":{"title":"Orchestras, Bands & Ensembles","subtitle":"Why dozens of instruments together stay clear instead of turning to mud","intro":{"tag":"Arrangement & Frequency Space","tagClass":"tag-peach","chip":"Sonic Division of Labor","heading":"The Secret of Great Instrumentation: Frequency + Role","body":"When 80 symphony players or 5 rock bandmates perform simultaneously, each instrument must claim its own <strong>frequency lane</strong> (lows, mids, highs) and clear <strong>rhythmic or harmonic job</strong>. Every classic ensemble evolved to solve that exact puzzle."},"items":[{"name":"The Symphony Orchestra (~70–100 Musicians)","tag":"4 Classic Families","tagClass":"tag-peach","range":"Contrabass sub-lows to piccolo shine (~29 Hz – > 4 kHz)","tuning":"Concert A4 = 440–443 Hz","role":"Vast dynamic sweep & orchestral color palette","earTip":"A broad, sustaining string bed as the foundation, topped by distinct woodwind colors and radiant brass climaxes.","desc":"Why sit over 50 string players across from just 2–4 winds or brass? Because a single trumpet cuts straight through ten violins! Large string sections weave the warm sustaining <em>fabric</em>, individually voiced woodwinds sketch agile melodies, brass raises towering climaxes, and timpani &amp; percussion drive drama.","demos":[{"label":"String Bed + Brass Fanfare","ensembleKey":"ens-orchestra"}]},{"name":"Chamber Music (String Quartet & Woodwind Quintet)","tag":"Soloistic Transparency","tagClass":"tag-sage","range":"4–5 equal conversational voices","tuning":"Pure adaptive ensemble intonation","role":"Intimate interplay just like four-part SATB singing","earTip":"Every single voice remains crystal-clear to follow — like an intimate conversation among four equals.","desc":"A classic <strong>string quartet</strong> (2 violins, viola, cello) mirrors a four-part choir cleanly: unified timbre, razor clarity, and agile counterpoint. The <strong>woodwind quintet</strong> (flute, oboe, clarinet, bassoon + French horn!) embraces the exact opposite — five contrasting voices blended smoothly together by the warm horn.","demos":[{"label":"String Quartet (4 Voices Building)","ensembleKey":"ens-quartet"}]},{"name":"Big Band & Jazz Combo","tag":"Rhythm Section vs. Horn Section","tagClass":"tag-lilac","range":"Tight jazz section writing (block voicings)","tuning":"Swing phrasing & call-and-response","role":"Driving walking bass & drums beneath stacked horns","earTip":"A continuous swing pulse from ride cymbal and walking bass beneath tight, syncopated horn punches.","desc":"Big bands split cleanly in two: the <strong>rhythm section</strong> (drums, upright/electric bass, piano, guitar) supplies nonstop groove, swing, and changes, while the <strong>horn section</strong> (5 saxophones, 4 trombones, 4 trumpets) tosses punchy jazz voicings (like <em>Drop-2 chords</em>) back and forth in thrilling call-and-response.","demos":[{"label":"Big Band (Walking Bass + Horn Section)","ensembleKey":"ens-bigband"}]},{"name":"Modern Pop, Rock & Funk Band","tag":"Focused Sonic Lanes","tagClass":"tag-peach","range":"Sub-bass floor to vocal presence air","tuning":"Locked pocket between kick & bass","role":"Tight groove, memorable hooks & clear vocal spotlight","earTip":"Kick and electric bass weld the floor together, snare marks 2 & 4, and keys/guitars fill the mids with space for the vocal.","desc":"<strong>Kick + bass guitar (or 808)</strong> lock into the low-end pocket (40–250 Hz). <strong>Snare &amp; hi-hat</strong> snap the rhythmic frame. <strong>Guitars, keys, or synths</strong> fill warm mids (300 Hz – 3 kHz) while ducking politely back in verses to leave open breathing room for the <strong>lead vocal</strong> (1–4 kHz).","demos":[{"label":"Band Groove (Drums + Bass + Piano)","ensembleKey":"ens-rockband"}]},{"name":"Choir & Vocal Ensemble (SATB)","tag":"Voices as an Instrument","tagClass":"tag-lilac","range":"Bass E2 to Soprano C6 (SATB)","tuning":"Flexible pure intonation without fixed keys","role":"Seamless chord blend, text & human warmth","earTip":"Seamless blend of soprano, alto, tenor, and bass — often purer and more radiant a cappella than any keyboard.","desc":"A mixed choir divides like a string quartet into four ranges (<strong>soprano, alto, tenor, bass</strong>). Because human voices can adjust pitch continuously, pure thirds and fifths lock in beat-free — a ring you hear most vividly in barbershop and a cappella singing.","demos":[{"label":"SATB Choir (Bass → Soprano)","ensembleKey":"ens-choir"}]}],"extraBox":{"heading":"Golden Rules for Transparent Ensemble Playing","facts":[{"title":"Give Everyone Their Own Frequency Floor","text":"If bass, piano left hand, and trombone all play thick chords below 150 Hz at once, mud appears instantly. Great arrangements space lows, mids, and highs cleanly."},{"title":"Question and Answer (Call & Response)","text":"Instead of everyone playing nonstop, sections take turns: while the vocal carries the melody, horns rest — and jump in during the gaps."},{"title":"Stage & Stereo Depth","text":"In a concert hall, softer strings sit up front while loud brass and percussion sit in the back; in the studio, stereo panning spreads instruments left, center, and right."}]}}};
const MODES_ENCYCLOPEDIA_EN = [{"id":"lydian","name":"Lydian","family":"major","familyLabel":"Major Family","brightness":"1 / 7 • Radiant & Floating","badgeClass":"badge-peach","rootLabel":"C","stammton":"4th mode of the Major scale (like C Major starting on F)","formula":"1 · 2 · 3 · ♯4 · 5 · 6 · 7","steps":"W – W – W – H – W – W – H","charNote":"Augmented 4th (♯4, e.g. F# over C)","vamp":"I – II (C – D)","desc":"Brightest of all seven diatonic modes. Lifting the 4th to ♯4 removes the classic semitone clash against the major 3rd — giving Lydian its weightless, dreamy, cinematic hover.","usage":"<strong>Musical Use:</strong> Huge favorite for wonder, sci-fi &amp; film scores (John Williams <em>E.T.</em>, <em>The Simpsons</em> theme, Danny Elfman), expressive shred guitar (Joe Satriani, Steve Vai), and hovering Maj7(♯11) chords in jazz.","notes":"C4,D4,E4,F#4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["D3","F#4","A4"]]},{"id":"ionian","name":"Ionian (Major)","family":"major","familyLabel":"Major Family","brightness":"2 / 7 • Balanced & Clear","badgeClass":"badge-sage","rootLabel":"C","stammton":"1st mode — our everyday Major scale (C Major)","formula":"1 · 2 · 3 · 4 · 5 · 6 · 7","steps":"W – W – H – W – W – W – H","charNote":"Natural 4th (4) + leading tone (major 7th, 7 → 1)","vamp":"I – IV – V – I","desc":"Classic Major. The tritone between degrees 4 and 7 squeezes cleanly into root and 3rd — establishing unmistakable stability, clarity, and resolution.","usage":"<strong>Musical Use:</strong> The pillar of Western functional harmony, classical symphonies, uplifting pop choruses, and folk melodies whenever clarity and joy come first.","notes":"C4,D4,E4,F4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["F3","A4","C5"],["G3","B4","D5"],["C3","E4","G4"]]},{"id":"mixolydian","name":"Mixolydian","family":"major","familyLabel":"Major Family","brightness":"3 / 7 • Earthy & Driving","badgeClass":"badge-peach","rootLabel":"C","stammton":"5th mode of the Major scale (like C Major starting on G)","formula":"1 · 2 · 3 · 4 · 5 · 6 · ♭7","steps":"W – W – H – W – W – H – W","charNote":"Flat 7th (♭7, e.g. Bb over C)","vamp":"I – ♭VII (C – Bb)","desc":"A major mode that trades away the stiff classical leading tone for a relaxed ♭7 — bringing an immediate bluesy, swaggering rock groove.","usage":"<strong>Musical Use:</strong> Ruling mode of classic rock, funk, Celtic folk, and reggae (The Beatles <em>Norwegian Wood</em>, AC/DC, Deep Purple), and the go-to jazz scale over Dominant 7th (V7) chords.","notes":"C4,D4,E4,F4,G4,A4,Bb4,C5","vampChords":[["C3","E4","G4"],["Bb3","D4","F4"]]},{"id":"dorian","name":"Dorian","family":"minor","familyLabel":"Minor Family","brightness":"4 / 7 • Velvet & Groovy","badgeClass":"badge-lilac","rootLabel":"C","stammton":"2nd mode of the Major scale (like C Major starting on D)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · ♭7","steps":"W – H – W – W – W – H – W","charNote":"Raised Major 6th inside minor (♮6, e.g. A over C)","vamp":"i – IV (Cm – F)","desc":"Dead center of the brightness spectrum: a minor 3rd and flat 7th brightened by a soulful natural 6th (♮6). Cool, stylish, never overly tragic — pure forward motion.","usage":"<strong>Musical Use:</strong> Undisputed champion of funk, soul, modal jazz, and prog rock (Miles Davis <em>So What</em>, Santana <em>Oye Como Va</em>, Daft Punk <em>Get Lucky</em>, Pink Floyd) plus Celtic folk tunes.","notes":"C4,D4,Eb4,F4,G4,A4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["F3","A4","C5"]]},{"id":"aeolian","name":"Aeolian (Natural Minor)","family":"minor","familyLabel":"Minor Family","brightness":"5 / 7 • Earnest & Melancholic","badgeClass":"badge-sage","rootLabel":"C","stammton":"6th mode of the Major scale (like C Major starting on A)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"W – H – W – W – H – W – W","charNote":"Minor 6th (♭6, e.g. Ab) + minor 7th (♭7)","vamp":"i – ♭VI – ♭VII (Cm – Ab – Bb)","desc":"Natural minor. Darkening the 6th to ♭6 just a semitone above the 5th creates sweeping pathos, drama, and deeply tender longing.","usage":"<strong>Musical Use:</strong> Everywhere in rock ballads, pop minor anthems (Adele, <em>All Along the Watchtower</em>), R&amp;B, and epic movie trailers. Unlike Dorian’s bright ♮6, ♭6 sighs gently down into the 5th.","notes":"C4,D4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Ab3","C4","Eb4"],["Bb3","D4","F4"]]},{"id":"phrygian","name":"Phrygian","family":"minor","familyLabel":"Minor Family","brightness":"6 / 7 • Dark & Exotic","badgeClass":"badge-lilac","rootLabel":"C","stammton":"3rd mode of the Major scale (like C Major starting on E)","formula":"1 · ♭2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"H – W – W – W – H – W – W","charNote":"Minor 2nd right above the root (♭2, e.g. Db → C)","vamp":"i – ♭II (Cm – Db)","desc":"Placing a sharp semitone crunch right above the tonic produces immediate mystery and Spanish-Middle Eastern flair. That ♭2 leans straight back down onto the root.","usage":"<strong>Musical Use:</strong> Soul of Spanish flamenco (often paired with a major 3rd as <em>Phrygian Dominant</em>), heavy metal &amp; djent (Metallica), dark trap beats, and tense thriller scores.","notes":"C4,Db4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Db3","F4","Ab4"]]},{"id":"locrian","name":"Locrian","family":"minor","familyLabel":"Minor Family","brightness":"7 / 7 • Diminished & Unstable","badgeClass":"badge-lilac","rootLabel":"C","stammton":"7th mode of the Major scale (like C Major starting on B)","formula":"1 · ♭2 · ♭3 · 4 · ♭5 · ♭6 · ♭7","steps":"H – W – W – H – W – W – W","charNote":"Diminished 5th (♭5, e.g. Gb) + ♭2","vamp":"iø7 – ♭II (Cm7♭5 – Db)","desc":"The sole diatonic mode lacking a stable Perfect 5th above its root. Instead, the tonic triad itself is diminished / half-diminished (m7♭5), brimming with restlessness.","usage":"<strong>Musical Use:</strong> Rare as an entire home key (e.g., Björk’s <em>Army of Me</em> feel, prog metal), yet indispensable in jazz over half-diminished chords (iiø7 in minor ii–V–i progressions) and suspense scoring.","notes":"C4,Db4,Eb4,F4,Gb4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","Gb4","Bb4"],["Db3","F4","Ab4"]]},{"id":"harmonic-minor","name":"Harmonic Minor (Bonus Variant)","family":"variant","familyLabel":"Minor Variant","brightness":"Dramatic • Classical, Neoclassical & Middle Eastern","badgeClass":"badge-peach","rootLabel":"C","stammton":"Natural minor with a raised 7th leading tone (♭7 → 7)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · 7","steps":"W – H – W – W – H – 1½ – H","charNote":"Leading tone (major 7th, 7) + Augmented 2nd gap (♭6 → 7, 3 semitones!)","vamp":"i – V7 (Cm – G7)","desc":"Pairs the moody ♭6 of Aeolian with a bright major leading tone (7). Between them opens an expressive 3-semitone leap (♭6 to 7) that instantly evokes Baroque drama, tango, or Middle Eastern ornament.","usage":"<strong>Musical Use:</strong> Supplies minor keys with a true Major V7 dominant (Bach, Mozart, flamenco, neoclassical shred like Yngwie Malmsteen). Its 5th mode yields <em>Phrygian Dominant</em>.","notes":"C4,D4,Eb4,F4,G4,Ab4,B4,C5","vampChords":[["C3","Eb4","G4"],["G3","B4","D5","F5"]]},{"id":"melodic-minor","name":"Melodic Minor (Jazz Minor)","family":"variant","familyLabel":"Minor Variant","brightness":"Sleek • Film Noir, Modern Jazz & Fusion","badgeClass":"badge-sage","rootLabel":"C","stammton":"Just like Major, only with a flat 3rd (♭3)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · 7","steps":"W – H – W – W – W – W – H","charNote":"♭3 paired with lifted ♮6 and leading tone 7","vamp":"imMaj7 – IV7 (CmMaj7 – F7)","desc":"Originally used ascending to smooth out Harmonic Minor’s wide leap (before reverting to natural minor descending). Modern jazz keeps this crisp raised form in both directions as an independent harmonic universe.","usage":"<strong>Musical Use:</strong> That brooding, detective film-noir sound (mMaj7) and parent scale of jazz powerhouses like Lydian Dominant (4th mode) and the Altered Scale (7th mode).","notes":"C4,D4,Eb4,F4,G4,A4,B4,C5","vampChords":[["C3","Eb4","G4","B4"],["F3","A4","C5","Eb5"]]}];
const KEYS_CIRCLE_DATA_EN = [{"id":"key-0","group":"neutral","sigBadge":"0 Accidentals","majorName":"C Major","minorName":"A Minor","rootMidi":60,"minorMidi":57,"accidentalList":"No sharps or flats (white keys only)","chords":"I C · ii Dm · iii Em · IV F · V G · vi Am · vii° B°","instrumentTip":"Classic starting point on piano, recorder & vocal warmups"},{"id":"key-1s","group":"sharp","sigBadge":"1 ♯","majorName":"G Major","minorName":"E Minor","rootMidi":55,"minorMidi":52,"accidentalList":"1♯: F# (leading tone to G)","chords":"I G · ii Am · iii Bm · IV C · V D · vi Em · vii° F#°","instrumentTip":"Adored by bowed strings (open G/D/A/E strings) & acoustic guitar"},{"id":"key-2s","group":"sharp","sigBadge":"2 ♯","majorName":"D Major","minorName":"B Minor","rootMidi":62,"minorMidi":59,"accidentalList":"2♯: F#, C#","chords":"I D · ii Em · iii F#m · IV G · V A · vi Bm · vii° C#°","instrumentTip":"Brilliant festive orchestral key (baroque trumpets, violin, cello)"},{"id":"key-3s","group":"sharp","sigBadge":"3 ♯","majorName":"A Major","minorName":"F# Minor","rootMidi":57,"minorMidi":54,"accidentalList":"3♯: F#, C#, G#","chords":"I A · ii Bm · iii C#m · IV D · V E · vi F#m · vii° G#°","instrumentTip":"Open, glowing and effortless on guitar and strings"},{"id":"key-4s","group":"sharp","sigBadge":"4 ♯","majorName":"E Major","minorName":"C# Minor","rootMidi":64,"minorMidi":61,"accidentalList":"4♯: F#, C#, G#, D#","chords":"I E · ii F#m · iii G#m · IV A · V B · vi C#m · vii° D#°","instrumentTip":"Signature electric guitar, blues & classic rock key (low open E string)"},{"id":"key-5s","group":"sharp","sigBadge":"5 ♯ / 7 ♭","majorName":"B Major (= Cb Major)","minorName":"G# Minor (= Ab Minor)","rootMidi":59,"minorMidi":56,"accidentalList":"5♯: F#, C#, G#, D#, A# (enharmonically Cb Major with 7♭)","chords":"I B · ii C#m · iii D#m · IV E · V F# · vi G#m · vii° A#°","instrumentTip":"Surprisingly ergonomic under piano fingers because all 5 black keys align naturally"},{"id":"key-6","group":"sharp","sigBadge":"6 ♯ / 6 ♭","majorName":"F# Major / Gb Major","minorName":"D# Minor / Eb Minor","rootMidi":54,"minorMidi":51,"accidentalList":"6♯ (F#, C#, G#, D#, A#, E#) or 6♭ (Bb, Eb, Ab, Db, Gb, Cb)","chords":"I F#/Gb · ii G#m/Abm · iii A#m/Bbm · IV B/Cb · V C#/Db · vi D#m/Ebm · vii° E#°/F°","instrumentTip":"Sitting dead opposite C Major on the wheel (tritone pole!). Enharmonic crossroads"},{"id":"key-5f","group":"flat","sigBadge":"5 ♭ / 7 ♯","majorName":"Db Major (= C# Major)","minorName":"Bb Minor (= A# Minor)","rootMidi":61,"minorMidi":58,"accidentalList":"5♭: Bb, Eb, Ab, Db, Gb (enharmonically C# Major with 7♯)","chords":"I Db · ii Ebm · iii Fm · IV Gb · V Ab · vi Bbm · vii° C°","instrumentTip":"Beloved romantic piano, soul & jazz ballad key (velvety under black keys)"},{"id":"key-4f","group":"flat","sigBadge":"4 ♭","majorName":"Ab Major","minorName":"F Minor","rootMidi":56,"minorMidi":53,"accidentalList":"4♭: Bb, Eb, Ab, Db","chords":"I Ab · ii Bbm · iii Cm · IV Db · V Eb · vi Fm · vii° G°","instrumentTip":"Huge favorite for jazz standards, wind bands & R&B/pop ballads"},{"id":"key-3f","group":"flat","sigBadge":"3 ♭","majorName":"Eb Major","minorName":"C Minor","rootMidi":63,"minorMidi":60,"accidentalList":"3♭: Bb, Eb, Ab","chords":"I Eb · ii Fm · iii Gm · IV Ab · V Bb · vi Cm · vii° D°","instrumentTip":"Heroic symphony key (Beethoven Eroica); sweet spot for alto sax & brass"},{"id":"key-2f","group":"flat","sigBadge":"2 ♭","majorName":"Bb Major","minorName":"G Minor","rootMidi":58,"minorMidi":55,"accidentalList":"2♭: Bb, Eb","chords":"I Bb · ii Cm · iii Dm · IV Eb · V F · vi Gm · vii° A°","instrumentTip":"Bread-and-butter key for jazz, big band, brass bands & Bb trumpets/clarinets"},{"id":"key-1f","group":"flat","sigBadge":"1 ♭","majorName":"F Major","minorName":"D Minor","rootMidi":53,"minorMidi":62,"accidentalList":"1♭: Bb (B♮ lowered to Bb)","chords":"I F · ii Gm · iii Am · IV Bb · V C · vi Dm · vii° E°","instrumentTip":"Warm, pastoral resonance; feel-good range for horns, flutes & choirs"}];
registerKnowledgeBundle("en",{"data":{"intervalEncyclopedia":INTERVAL_ENCYCLOPEDIA_EN,"cadenceEncyclopedia":CADENCE_ENCYCLOPEDIA_EN,"cadencesReferenceCopy":CADENCES_REFERENCE_COPY_EN,"chordsEncyclopedia":CHORDS_ENCYCLOPEDIA_EN,"chordsReferenceCopy":CHORDS_REFERENCE_COPY_EN,"productionReferenceCopy":PRODUCTION_REFERENCE_COPY_EN,"melodyReferenceCopy":MELODY_REFERENCE_COPY_EN,"counterpointReferenceCopy":COUNTERPOINT_REFERENCE_COPY_EN,"intonationReferenceCopy":INTONATION_REFERENCE_COPY_EN,"tablatureReferenceCopy":TABLATURE_REFERENCE_COPY_EN,"solfegeSteps":SOLFEGE_STEPS_EN,"solfegeStepsMinor":SOLFEGE_STEPS_MINOR_EN,"knowledgeArticles":KNOWLEDGE_ARTICLES_EN,"physicsWaveExplanations":PHYSICS_WAVE_EXPLANATIONS_EN,"physicsOvertones":PHYSICS_OVERTONES_EN,"categoryHelpGuides":CATEGORY_HELP_GUIDES_EN,"rhythmInstruments":RHYTHM_INSTRUMENTS_DATA_EN,"instrumentModules":INSTRUMENT_MODULES_DATA_EN,"modesEncyclopedia":MODES_ENCYCLOPEDIA_EN,"keysCircleData":KEYS_CIRCLE_DATA_EN},"renderers":{"arranging":renderArrangingReferenceHTML_EN,"circleOfFifthsTheory":renderCircleOfFifthsTheoryHTML_EN,"instrumentModule":renderInstrumentModuleHTML_EN,"intervalNamingGuide":getIntervalNamingGuideHTML_EN,"keys":renderKeysReferenceHTML_EN,"modes":renderModesReferenceHTML_EN,"notation":renderNotationReferenceHTML_EN,"physics":renderPhysicsReferenceHTML_EN,"rhythmInstruments":renderRhythmInstrumentsHTML_EN,"rhythm":renderRhythmReferenceHTML_EN,"singAndPlay":renderSingAndPlayReferenceHTML_EN,"vocals":renderVocalsReferenceHTML_EN}});
