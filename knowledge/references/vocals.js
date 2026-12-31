// Lauscher • Wissen – references/vocals
"use strict";

registerRenderers("vocals", {
  de: function() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Menschliche Stimme</span>
        <span class="k-ratio-chip">Das erste Instrument</span>
      </div>
      <h4>Wie funktioniert die menschliche Stimme?</h4>
      <p>Die Stimme vereint drei mechanisch-akustische Systeme in einem einzigen Körper. Anders als bei einer Gitarre oder Flöte ist das „Gehäuse“ flexibel: Wir können innerhalb von Millisekunden Tonhöhe, Lautstärke, Obertongehalt und Sprachlaute (Vokale und Konsonanten) gleichzeitig verändern.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. Der Motor (Atmung &amp; Stütze)</strong>
          Beim Einatmen senkt sich das <em>Zwerchfell</em> kuppelabwärts und schafft Raum in der Lunge. Beim Singen steuern Bauch- und Zwischenrippenmuskulatur dosiert den <em>subglottalen Luftdruck</em> („Atemstütze“), statt den Hals zuzuschnüren.
        </div>
        <div class="physics-fact-item">
          <strong>2. Der Tonerzeuger (Kehlkopf &amp; Glottis)</strong>
          Im Kehlkopf spannen sich die zwei <em>Stimmlippen</em>. Der Luftdruck von unten drückt sie auf, ihre Spannkraft und der <em>Bernoulli-Effekt</em> schließen sie wieder (100–1000× pro Sekunde). Dabei entsteht ein obertonreiches Rohsignal.
        </div>
        <div class="physics-fact-item">
          <strong>3. Der Resonator (Vokaltrakt &amp; Formanten)</strong>
          Rachen, Mund- und Nasenraum filtern dieses Rohsignal. Durch Zunge, Kiefer, Lippen und Gaumensegel verschieben wir <em>Formanten</em> (Resonanzgipfel): So unterscheiden wir ein dunkles „U“ von einem hellen „I“.
        </div>
        <div class="physics-fact-item">
          <strong>4. Der Sängerformant (~3.000 Hz)</strong>
          Durch Weitung des tiefen Rachens bündeln geschulte klassische Stimmen Energie um 2,8–3,2 kHz. Da ein Orchester in diesem Frequenzband leiser wird, durchdringt eine Solo-Opernstimme 80 Instrumente völlig unverstärkt!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Vokalklang als Akkord hören</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Register &amp; Techniken</span>
        <span class="k-ratio-chip">Klangfarben</span>
      </div>
      <h4>Stimmregister &amp; Gesangstechniken</h4>
      <p>Je nachdem, welche Muskeln die Stimmlippen wie stark spannen und ob ihre ganze Muskelmasse oder nur die feinen Schleimhautränder schwingen, verändert sich der Stimmcharakter grundlegend:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Bruststimme (Modalregister, M1)</strong>
          Die gesamte Stimmlippenmasse schwingt voll mit. Resultat: warmer, geerdeter, obertonreicher Klang – unsere normale Sprechstimme und die Kraftbasis in tiefen und mittleren Lagen.
        </div>
        <div class="physics-fact-item">
          <strong>Kopfstimme &amp; Falsett (M2)</strong>
          Die Stimmlippen werden langgezogen und dünner; vor allem die feinen Randkanten schwingen. Klingt leichter, schwebender und flötenähnlicher (bei Männern abgesetzt als <em>Falsett</em>, bei Frauen nahtlos als lyrische Kopfstimme).
        </div>
        <div class="physics-fact-item">
          <strong>Mischstimme (Mix / Voix mixte)</strong>
          Überbrückt das <em>Passaggio</em> (Bruchstelle zwischen Brust- und Kopfregister). Durch balancierte Muskelspannung klingt der Übergang durchgängig stabil ohne plötzliches Kippen.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (Pop, Musical, Gospel)</strong>
          Verlängerte Bruststimm-Dominanz in die höhere Lage hinein mit starker Rumpfstütze und angepassten Vokalen – laut, direkt und voller Präsenz – meist bis etwa d²–f² (Frauen) bzw. a¹–c² (Männer).
        </div>
        <div class="physics-fact-item">
          <strong>Vibrato</strong>
          Natürliche, periodische Frequenz- und Lautstärkeschwankung von etwa 5–7 Hz bei entspannter Kehle. Verleiht langen Tönen Wärme und lässt eine Stimme im Ensemble leichter heraushören.
        </div>
        <div class="physics-fact-item">
          <strong>Scat &amp; Obertongesang</strong>
          <em>Scat</em> (Jazz) imitiert Bläser-Soli über rhythmische Silben („Shoo-be-doo“). Beim <em>Obertongesang</em> formt der Mundraum so spitze Resonanzen über einem tiefen Grundton, dass Obertöne als zweite Pfeif-Melodie hörbar werden!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Chorsatz (SATB)</span>
        <span class="k-ratio-chip">Stimmfächer &amp; Aufbau</span>
      </div>
      <h4>Wie ein Chor aufgeteilt ist: SATB &amp; Stimmlagen</h4>
      <p>Der Standard für gemischte Chöre weltweit heißt <strong>SATB</strong> – benannt nach den vier Hauptstimmen von oben nach unten. In größeren Chören werden jede dieser vier Gruppen oft nochmals in I (höher/heller) und II (tiefer/dunkler) aufgeteilt (achtstimmig: <em>SSAATTBB</em>).</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Sopran (S) • Umfang ca. c¹–c³</strong>
          Die höchste Frauen- oder Knabenstimme. Trägt meist die Hauptmelodie, führt Oberstimmen und sorgt für Strahlkraft und Glanz im Akkord.
        </div>
        <div class="physics-fact-item">
          <strong>Alt (A) • Umfang ca. f–e²</strong>
          Die tiefe Frauenstimme (oder tiefe Knaben-/Countertenor-Lage). Liefert das harmonische Herz (Terzen, Septimen, reibungsvolle Vorhalte) und dichtet den Klang unter dem Sopran ab.
        </div>
        <div class="physics-fact-item">
          <strong>Tenor (T) • Umfang ca. c–a¹</strong>
          Die hohe Männerstimme (klingt eine Oktave tiefer als oft im Violinschlüssel notiert!). Verbindet Männer- und Frauenregister, singt lyrische Gegenmelodien oder strahlende Spitzentöne.
        </div>
        <div class="physics-fact-item">
          <strong>Bass (B) • Umfang ca. E–e¹</strong>
          Die tiefste Männerstimme und das akustische Fundament des Chores. Der Bass gibt den harmonischen Grundton vor – intoniert der Bass sauber, rasten alle anderen Stimmen darüber ein.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzosopran, Bariton &amp; Countertenor</strong>
          Drei wichtige Zwischenfächer: <em>Mezzosopran</em> (a–a², warm zwischen Sopran und Alt), <em>Bariton</em> (G–g¹, häufigste Männerstimme zwischen Tenor und Bass) und <em>Countertenor</em> (männliche Alt-Lage per trainiertem Falsett).
        </div>
        <div class="physics-fact-item">
          <strong>Weitere Chorgattungen</strong>
          <em>Frauenchor (SSAA)</em> und <em>Männerchor (TTBB / Barbershop)</em> nutzen engere Lagen mit besonders dichten Oberton-Verschmelzungen. Im modernen <em>A-cappella-Pop</em> ersetzt eine Vocal-Percussion-Stimme (Beatbox) das Schlagzeug.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Sopran-Lage</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Alt-Lage</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Tenor-Lage</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Bass-Fundament</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Intonation &amp; Hören</span>
        <span class="k-ratio-chip">Reine Stimmung</span>
      </div>
      <h4>Warum ein A-cappella-Chor reiner klingt als ein Klavier</h4>
      <p>Ein Klavier ist <strong>gleichstufig temperiert</strong> gestimmt: Seine großen Terzen klingen etwa 14 Cent (etwa ein Siebtel Halbton) zu hoch, damit man in allen zwölf Tonarten spielen kann. Sängerinnen und Sänger sind jedoch nicht an feste Tasten gebunden.</p>
      <p>Singt ein Chor ohne Instrumente, passen sich die Stimmen automatisch den physikalischen <strong>reinen Frequenzverhältnissen</strong> (Oktave 2:1, Quinte 3:2, große Terz 5:4) an. Sobald eine Terz wirklich schwebungsfrei rein gesungen wird, verstärken sich die gemeinsamen Obertöne – der Chor klingt plötzlich ruhiger, voller und strahlender.</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Stimmaufbau (Bass → Sopran)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Voller SATB-Chorklang</button>
        <button class="btn-tool" data-open-warmup="true">▶ Bereich „Singen“ öffnen</button>
      </div>
    </article>
  `;
},
  en: function renderVocalsReferenceHTML_EN() {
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
},
  nl: function renderVocalsReferenceHTML_NL() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">De menselijke stem</span>
        <span class="k-ratio-chip">Het eerste instrument</span>
      </div>
      <h4>Hoe de menselijke stem geluid maakt</h4>
      <p>Je stem brengt drie mechanisch-akoestische systemen samen in één levend instrument. Anders dan bij een gitaar of fluit verandert haar “klankkast” in milliseconden van vorm — en vormt ze tegelijkertijd toonhoogte, volume, boventoonrijkdom en klinkers en medeklinkers.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. De krachtbron (adem &amp; ademsteun)</strong>
          Bij het inademen daalt het <em>middenrif</em> soepel om longruimte te creëren. Tijdens het zingen regelen buik- en tussenribspieren een constante <em>subglottische luchtdruk</em> (“ademsteun”), in plaats van de keel dicht te knijpen.
        </div>
        <div class="physics-fact-item">
          <strong>2. De trillingsbron (strottenhoofd &amp; stembanden)</strong>
          In het strottenhoofd spannen zich twee elastische <em>stembanden</em>. Langsstromende lucht trekt ze zachtjes dicht en duwt ze pulsgewijs open (100–1.000 keer per seconde door het <em>Bernoulli-effect</em>), wat een ruwe, boventoonrijke grondklank oplevert.
        </div>
        <div class="physics-fact-item">
          <strong>3. De resonator (aanzetstuk &amp; formanten)</strong>
          Je keel-, mond- en neusholte filteren die grondklank. Door tong, kaak, lippen en zachte gehemelte te verplaatsen verschuiven akoestische resonantiepieken die <em>formanten</em> heten — zo verandert een warme “Oe” in een heldere “Ie”.
        </div>
        <div class="physics-fact-item">
          <strong>4. De zangersformant (~3.000 Hz)</strong>
          Door het onderste deel van de keelholte te verwijden concentreren geschoolde klassieke zangers extra akoestische energie rond 2,8–3,2 kHz — precies waar het spectrum van een orkest inzakt — zodat één onversterkte operastem moeiteloos boven 80 instrumenten uitklinkt!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Koorakkoord op klinkers beluisteren</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Registers &amp; technieken</span>
        <span class="k-ratio-chip">Stemkleuren</span>
      </div>
      <h4>Stemregisters &amp; zangtechnieken</h4>
      <p>Afhankelijk van welke spieren in het strottenhoofd actief zijn en of de volledige stembandmassa trilt of alleen de dunne buitenranden, verandert je stem compleet:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Borststem (modaal register, M1)</strong>
          De volledige spiermassa van de stembanden trilt mee. Dit geeft een warme, stevige, boventoonrijke klank — ons natuurlijke spreekregister en de krachtige basis voor het lage en middengebied.
        </div>
        <div class="physics-fact-item">
          <strong>Kopstem &amp; falset (M2)</strong>
          De stembanden rekken zich uit en worden dunner, zodat vooral hun fijne buitenranden trillen. Dit levert een lichtere, fluitachtige, zwevende klank op (een vloeiende lyrische kopstem of een duidelijk luchtig <em>falset</em>).
        </div>
        <div class="physics-fact-item">
          <strong>Gemengde stem (Mix / Voix mixte)</strong>
          Slaat een soepele brug over de vocale <em>passaggio</em> (registerovergang). Een uitgebalanceerde spieractiviteit houdt het timbre verbonden van laag naar hoog zonder plotselinge overslag.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (pop, musical, gospel)</strong>
          Neemt de krachtige volheid van de borststem mee omhoog de hoogte in met energieke ademsteun en heldere klinkervorming — een directe, krachtige klank, meestal tot ongeveer D5–F5 (vrouwen) of A4–C5 (mannen).
        </div>
        <div class="physics-fact-item">
          <strong>Vibrato</strong>
          Een ontspannen, natuurlijke periodieke schommeling in toonhoogte en volume rond 5–7 Hz. Geeft warmte aan aangehouden noten en helpt een solostem helder los te komen in een ensemble.
        </div>
        <div class="physics-fact-item">
          <strong>Scat &amp; boventoonzang</strong>
          Jazz-<em>scat</em> bootst blazerssolo’s na met ritmische lettergrepen (“shoo-be-doo”). Bij <em>boventoonzang (keelzang)</em> versterkt een nauwkeurige tongstand één enkele boventoon boven een grondtoon, zodat er twee tonen tegelijk klinken!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Koorzetting (SATB)</span>
        <span class="k-ratio-chip">Stemgroepen &amp; stembereiken</span>
      </div>
      <h4>In het koor: SATB-stemgroepen &amp; stembereiken</h4>
      <p>Gemengde koren wereldwijd volgen de <strong>SATB</strong>-indeling — van boven naar beneden genoemd naar de vier hoofdstemmen. Grote symfonische koren verdelen elke partij vaak verder in Divisi I (hoger) en II (lager), wat acht partijen oplevert: <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Sopraan (S) • Gebruikelijk bereik C4–C6</strong>
          De hoogste vrouwen- of kinderstem. Draagt meestal de hoofdmelodie, de hoogste harmonieën en geeft akkoorden een kristalheldere glans.
        </div>
        <div class="physics-fact-item">
          <strong>Alt (A) • Gebruikelijk bereik F3–E5</strong>
          De lagere vrouwenstem (of contratenorpartij). Zorgt voor warme middenstemmen (tertsen, septiemen, rijke voorhoudingen) die dicht onder de melodie aansluiten.
        </div>
        <div class="physics-fact-item">
          <strong>Tenor (T) • Gebruikelijk bereik C3–A4</strong>
          De hoge mannenstem (vaak genoteerd in de vioolsleutel, een octaaf lager klinkend!). Verbindt de boven- en onderstemmen met lyrische tegenmelodieën of stralende hoge tonen.
        </div>
        <div class="physics-fact-item">
          <strong>Bas (B) • Gebruikelijk bereik E2–E4</strong>
          De diepste mannenstem en het akoestische fundament van het koor. De bassen leggen de harmonische grondtoon vast — zodra de bassen zuiver staan, valt de rest van het akkoord vanzelf op zijn plek.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzosopraan, bariton &amp; contratenor</strong>
          Drie belangrijke tussenstemmen: <em>mezzo</em> (A3–A5, rijke brug tussen sopraan en alt), <em>bariton</em> (G2–G4, de meest voorkomende mannentessituur) en <em>contratenor</em> (mannenaltbereik via geschoolde falset-/kopresonantie).
        </div>
        <div class="physics-fact-item">
          <strong>Andere ensemblevormen</strong>
          <em>Vrouwen- en kinderkoren (SSAA)</em> en <em>mannenkoren (TTBB / barbershop)</em> stapelen stemmen in nauwe harmonieën vol boventoonklank. Moderne <em>a-capellagroepen</em> voegen vocale percussie (beatboxing) toe in plaats van een drumstel.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Bereik sopraan</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Bereik alt</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Bereik tenor</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Fundament bas</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Intonatie &amp; luisteren</span>
        <span class="k-ratio-chip">Reine stemming</span>
      </div>
      <h4>Waarom een a-capellakoor zuiverder kan klinken dan een piano</h4>
      <p>Piano’s zijn gestemd in de <strong>12-toons gelijkzwevende stemming</strong>: hun grote tertsen staan ongeveer 14 cent te hoog (bijna een zevende van een halve toon) zodat alle twaalf toonsoorten bruikbaar blijven. Zangers zitten niet vast aan vaste frets of hamers.</p>
      <p>Onbegeleid passen goede koorstemmen zich intuïtief aan naar zuivere <strong>reine frequentieverhoudingen</strong> (2:1 rein octaaf, 3:2 reine kwint, 5:4 grote terts). Zodra een grote terts zonder zwevingen in elkaar klikt, versterken gedeelde boventonen elkaar — en bloeit het hele akkoord plotseling voller en helderder open (“barbershop ring”).</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Stem voor stem opbouwen (bas → sop)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Volledig SATB-koorakkoord</button>
        <button class="btn-tool" data-open-warmup="true">▶ 5-min. stemopwarming openen</button>
      </div>
    </article>
  `;
},
  da: function renderVocalsReferenceHTML_DA() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Menneskestemmen</span>
        <span class="k-ratio-chip">Det første instrument</span>
      </div>
      <h4>Sådan opstår lyden i din stemme</h4>
      <p>Syng en lang tone på »o«, og skift så til »i« uden at ændre tonehøjden. Hør, hvordan klangen ændrer sig. Luftstrømmen, stemmelæberne og formen på dit svælg og din mund arbejder sammen, når du synger.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. Åndedræt og støtte</strong>
          Når du trækker vejret ind, sænker <em>mellemgulvet</em> sig, og brystkassen udvider sig. Når du synger, hjælper musklerne i maven og mellem ribbenene dig med at regulere trykket under stemmelæberne. Det kaldes det <em>subglottiske tryk</em>.
        </div>
        <div class="physics-fact-item">
          <strong>2. Svingningskilden (strubehoved &amp; stemmebånd)</strong>
          I strubehovedet sidder to elastiske <em>stemmelæber</em>, også kaldet stemmebånd. Når du synger, svinger de i samspil med luftstrømmen. Bl.a. vævets elasticitet og ændringer i lufttrykket, herunder <em>Bernoulli-effekten</em>, spiller en rolle. Jo hurtigere stemmelæberne svinger, jo højere bliver tonen.
        </div>
        <div class="physics-fact-item">
          <strong>3. Resonatoren (ansatsrør &amp; formanter)</strong>
          Svælget og munden fungerer som et filter, der fremhæver bestemte frekvensområder. De kaldes <em>formanter</em>. Når du skifter fra »o« til »i«, flytter du tungen og ændrer læbernes form. Det ændrer formanterne, selv om du holder den samme tone.
        </div>
        <div class="physics-fact-item">
          <strong>4. Sangerformanten (~3 000 Hz)</strong>
          I mange klassisk skolede sangstemmer er klangen særlig kraftig omkring 3 kHz. Det kan gøre det lettere at høre stemmen gennem orkestret, selv uden mikrofon.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Hør korakkord på vokaler</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Registre &amp; teknikker</span>
        <span class="k-ratio-chip">Stemmefarver</span>
      </div>
      <h4>Stemmeregistre og sangteknikker</h4>
      <p>Når stemmelæberne ændrer den måde, de svinger på, ændrer klangen sig også. Lyt efter forskellen mellem en fyldig talestemme og en let, luftig sangtone.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Bryststemme (modalt register, M1)</strong>
          Bryststemmen har ofte en fyldig klang, som du kan genkende fra din talestemme. Lyt efter den i det dybe og det mellemste register.
        </div>
        <div class="physics-fact-item">
          <strong>Hovedstemme &amp; falset (M2)</strong>
          Her svinger stemmelæberne med mindre masse. Lyt efter en lettere klang. En luftig <em>falset</em> kan lyde anderledes end en mere samlet hovedstemme.
        </div>
        <div class="physics-fact-item">
          <strong>Blandingsstemme (Mix / Voix mixte)</strong>
          Når du synger med blandingsstemme, kan overgangen mellem registrene lyde mere jævn. Lyt efter, om klangen skifter brat eller gradvist omkring registerovergangen, også kaldet <em>passaggio</em>.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (pop, musical, gospel)</strong>
          Belting er en kraftig, talelignende klang på høje toner. Lyt efter den i pop, musicals og gospel. Læg mærke til, hvor tydeligt ordene træder frem.
        </div>
        <div class="physics-fact-item">
          <strong>Vibrato</strong>
          Ved vibrato svinger tonehøjden regelmæssigt omkring en tone, ofte fem til syv gange i sekundet. Lyt efter forskellen mellem en helt lige tone og en tone med vibrato.
        </div>
        <div class="physics-fact-item">
          <strong>Scat &amp; overtonesang</strong>
          Jazz-<em>scat</em> efterligner blæsersoloer med rytmiske stavelser (»shoo-be-doo«). I <em>overtonesang (strupesang)</em> forstærker en præcis tungeposition én enkelt overtone over en grundtone, så to toner klinger samtidig!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Korsats (SATB)</span>
        <span class="k-ratio-chip">Stemmegrupper &amp; stemmeomfang</span>
      </div>
      <h4>I koret: SATB-stemmegrupper &amp; stemmeomfang</h4>
      <p>Blandede kor verden over følger <strong>SATB</strong>-inddelingen – opkaldt ovenfra og ned efter de fire hovedstemmer. Store symfoniske kor deler ofte hver stemme videre i Divisi I (højere) og II (lavere), som giver otte stemmer: <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Sopran (S) • Almindelig omfang C4–C6</strong>
          Den lyseste kvinde- eller barnestemmen. Bærer oftest hovedmelodien, de øverste harmonier og giver akkorderne krystalklar glans.
        </div>
        <div class="physics-fact-item">
          <strong>Alt (A) • Almindelig omfang F3–E5</strong>
          Den dybere kvindestemme (eller kontratenorstemme). Skaber varme mellemstemmer (tertser, septimer, rige forudholder) tæt under melodien.
        </div>
        <div class="physics-fact-item">
          <strong>Tenor (T) • Almindelig omfang C3–A4</strong>
          Den lyse mandsstemme (ofte noteret i G-nøgle, klingende én oktav lavere!). Binder over- og understemmer sammen med lyriske modmelodier eller strålende høje toner.
        </div>
        <div class="physics-fact-item">
          <strong>Bas (B) • Almindelig omfang E2–E4</strong>
          Den dybeste mandsstemme og det akustiske fundament i koret. Basserne lægger den harmoniske grundtone – når basserne sidder rent, falder resten af akkorden på plads af sig selv.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzosopran, baryton &amp; kontratenor</strong>
          Tre vigtige mellemstemmer: <em>mezzo</em> (A3–A5, rik bro mellem sopran og alt), <em>baryton</em> (G2–G4, den almindeligste mandsstemme) og <em>kontratenor</em> (mandlig altleje med skoleret falset-/hovedresonans).
        </div>
        <div class="physics-fact-item">
          <strong>Andre ensembleformer</strong>
          <em>Dame- og børnekor (SSAA)</em> og <em>mandskor (TTBB / barbershop)</em> stabler stemmer i tætte harmonier fulde af overtoneklang. Moderne <em>a cappella-grupper</em> lægger til vokalpercussion (beatboxing) i stedet for trommesæt.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Omfang sopran</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Omfang alt</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Omfang tenor</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Fundament bas</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Intonation &amp; lytning</span>
        <span class="k-ratio-chip">Ren stemning</span>
      </div>
      <h4>Hvorfor et a cappella-kor kan lyde renere end et klaver</h4>
      <p>Klaverer er stemt i <strong>12-toners ligesvævende stemning</strong>: de store tertser ligger omtrent 14 cent for højt (næsten en syvendedels halvtone) for at alle tolv tonearter skal fungere. Sangere er ikke låst til faste bånd eller hammere.</p>
      <p>Uden akkompagnement tilpasser gode korstemmer sig intuitivt til rene <strong>naturstemte frekvensforhold</strong> (2:1 ren oktav, 3:2 ren kvint, 5:4 stor terts). Så snart en stor terts klikker på plads uden svævning, forstærker fælles overtoner hinanden – og hele akkorden blomstrer pludselig fyldigere og klarere op (»barbershop ring«).</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Byg op stemme for stemme (bas → sop)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Fuldt SATB-korakkord</button>
        <button class="btn-tool" data-open-warmup="true">▶ Åbn 5-min. stemmeopvarmning</button>
      </div>
    </article>
  `;
},
  no: function renderVocalsReferenceHTML_NO() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Menneskestemmen</span>
        <span class="k-ratio-chip">Det første instrumentet</span>
      </div>
      <h4>Hvordan menneskestemmen lager lyd</h4>
      <p>Stemmen din samler tre mekanisk-akustiske systemer i ett levende instrument. I motsetning til en gitar eller fløyte endrer «resonanskassen» form på millisekunder – og former samtidig tonehøyde, volum, overtonerikdom samt vokaler og konsonanter.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. Kraftkilden (pust &amp; pustestøtte)</strong>
          Når du puster inn, senker <em>mellomgulvet</em> seg mykt for å gi plass til lungene. Under sang styrer mage- og ribbeinsmusklene et jevnt <em>subglottisk lufttrykk</em> («pustestøtte») i stedet for å klemme igjen halsen.
        </div>
        <div class="physics-fact-item">
          <strong>2. Svingningskilden (strupehode &amp; stemmebånd)</strong>
          Inni strupehodet spennes to elastiske <em>stemmebånd</em>. Luftstrømmen trekker dem mykt sammen og åpner dem i pulser (100–1 000 ganger i sekundet via <em>Bernoulli-effekten</em>), noe som skaper en rå, overtonerik grunnklang.
        </div>
        <div class="physics-fact-item">
          <strong>3. Resonatoren (ansatsrør &amp; formanter)</strong>
          Svelg, munn- og nesehule filtrerer denne grunnklangen. Ved å flytte tunge, kjeve, lepper og bløt gane forskyves akustiske resonanstopper kalt <em>formanter</em> – slik blir en varm «O» til en lys «I».
        </div>
        <div class="physics-fact-item">
          <strong>4. Sangerformanten (~3 000 Hz)</strong>
          Ved å utvide nedre del av svelget samler skolerte klassiske sangere ekstra akustisk energi rundt 2,8–3,2 kHz – akkurat der et orkesters spekter faller – så én uforsterket operastemme bærer uanstrengt over 80 instrumenter!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Hør korakkord på vokaler</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Registre &amp; teknikker</span>
        <span class="k-ratio-chip">Stemmefarger</span>
      </div>
      <h4>Stemmeregistre &amp; sangteknikker</h4>
      <p>Avhengig av hvilke muskler i strupehodet som jobber, og om hele stemmebåndsmassen svinger eller bare de tynne ytterkantene, forvandler stemmen seg fullstendig:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Bryststemme (modalt register, M1)</strong>
          Hele muskelmassen i stemmebåndene svinger med. Det gir en varm, kraftfull, overtonerik klang – vårt naturlige taleregister og den stødige basen i dypt og midtre leie.
        </div>
        <div class="physics-fact-item">
          <strong>Hodestemme &amp; falsett (M2)</strong>
          Stemmebåndene strekkes og blir tynnere, så mest de fine ytterkantene svinger. Det gir en lettere, fløyteaktig, svevende klang (en sammenhengende lyrisk hodestemme eller en tydelig luftig <em>falsett</em>).
        </div>
        <div class="physics-fact-item">
          <strong>Blandingsstemme (Mix / Voix mixte)</strong>
          Bygger en smidig bro over den vokale <em>passaggio</em> (registerovergangen). Balansert muskelbruk holder klangfargen sammenhengende fra bunn til topp uten brått knekk.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (pop, musikal, gospel)</strong>
          Tar med seg bryststemmens kraftfulle fylde opp i høyden med energisk pustestøtte og klar vokalforming – en direkte, sterk klang, vanligvis opp til rundt D5–F5 (kvinner) eller A4–C5 (menn).
        </div>
        <div class="physics-fact-item">
          <strong>Vibrato</strong>
          En avspent, naturlig periodisk svingning i tonehøyde og volum rundt 5–7 Hz. Gir varme til lange toner og hjelper en solostemme å skille seg klart ut i et ensemble.
        </div>
        <div class="physics-fact-item">
          <strong>Scat &amp; overtonesang</strong>
          Jazz-<em>scat</em> etterligner blåsersoloer med rytmiske stavelser («shoo-be-doo»). I <em>overtonesang (strupesang)</em> forsterker en presis tungeposisjon én enkelt overtone over en grunntone, så to toner klinger samtidig!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Korsats (SATB)</span>
        <span class="k-ratio-chip">Stemmegrupper &amp; stemmeomfang</span>
      </div>
      <h4>I koret: SATB-stemmegrupper &amp; stemmeomfang</h4>
      <p>Blandede kor verden over følger <strong>SATB</strong>-inndelingen – oppkalt ovenfra og ned etter de fire hovedstemmene. Store symfoniske kor deler ofte hver stemme videre i Divisi I (høyere) og II (lavere), som gir åtte stemmer: <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Sopran (S) • Vanlig omfang C4–C6</strong>
          Den lyseste kvinne- eller barnestemmen. Bærer oftest hovedmelodien, de øverste harmoniene og gir akkordene krystallklar glans.
        </div>
        <div class="physics-fact-item">
          <strong>Alt (A) • Vanlig omfang F3–E5</strong>
          Den dypere kvinnestemmen (eller kontratenorstemme). Skaper varme mellomstemmer (terser, septimer, rike forholdninger) tett under melodien.
        </div>
        <div class="physics-fact-item">
          <strong>Tenor (T) • Vanlig omfang C3–A4</strong>
          Den lyse mannsstemmen (ofte notert i diskantnøkkel, klingende én oktav lavere!). Binder over- og understemmer sammen med lyriske motmelodier eller strålende høye toner.
        </div>
        <div class="physics-fact-item">
          <strong>Bass (B) • Vanlig omfang E2–E4</strong>
          Den dypeste mannsstemmen og det akustiske fundamentet i koret. Bassene legger den harmoniske grunntonen – når bassene sitter rent, faller resten av akkorden på plass av seg selv.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzosopran, baryton &amp; kontratenor</strong>
          Tre viktige mellomstemmer: <em>mezzo</em> (A3–A5, rik bro mellom sopran og alt), <em>baryton</em> (G2–G4, den vanligste mannsstemmen) og <em>kontratenor</em> (mannlig altleie med skolert falsett-/hoderesonans).
        </div>
        <div class="physics-fact-item">
          <strong>Andre ensembleformer</strong>
          <em>Dame- og barnekor (SSAA)</em> og <em>mannskor (TTBB / barbershop)</em> stabler stemmer i tette harmonier fulle av overtoneklang. Moderne <em>a cappella-grupper</em> legger til vokalperkusjon (beatboxing) i stedet for trommesett.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Omfang sopran</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Omfang alt</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Omfang tenor</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Fundament bass</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Intonasjon &amp; lytting</span>
        <span class="k-ratio-chip">Ren stemming</span>
      </div>
      <h4>Hvorfor et a cappella-kor kan låte renere enn et piano</h4>
      <p>Pianoer er stemt i <strong>12-toners likesvevende stemming</strong>: de store tersene ligger omtrent 14 cent for høyt (nesten en sjuendedels halvtone) for at alle tolv tonearter skal fungere. Sangere er ikke låst til faste bånd eller hammere.</p>
      <p>Uten akkompagnement tilpasser gode korstemmer seg intuitivt til rene <strong>naturstemte frekvensforhold</strong> (2:1 ren oktav, 3:2 ren kvint, 5:4 stor ters). Så snart en stor ters klikker på plass uten svevning, forsterker felles overtoner hverandre – og hele akkorden blomstrer plutselig fyldigere og klarere opp («barbershop ring»).</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Bygg opp stemme for stemme (bass → sop)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Fullt SATB-korakkord</button>
        <button class="btn-tool" data-open-warmup="true">▶ Åpne 5-min. stemmeoppvarming</button>
      </div>
    </article>
  `;
},
  fr: function renderVocalsReferenceHTML_FR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">La voix humaine</span>
        <span class="k-ratio-chip">Le premier instrument</span>
      </div>
      <h4>Comment la voix humaine produit le son</h4>
      <p>Ta voix réunit trois systèmes acoustiques complets au sein d’un seul instrument vivant. Contrairement à une guitare ou à une flûte, sa « caisse de résonance » se métamorphose en quelques millisecondes — sculptant hauteur, puissance, harmoniques, voyelles et consonnes à la fois.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. La source d’énergie (Souffle &amp; Soutien)</strong>
          À l’inspiration, le <em>diaphragme</em> s’abaisse pour ouvrir les poumons. Au chant, abdominaux et intercostaux régulent une <em>pression sous-glottique</em> régulière (« appui du souffle ») sans jamais serrer la gorge.
        </div>
        <div class="physics-fact-item">
          <strong>2. Le vibrateur (Larynx &amp; Cordes vocales)</strong>
          Dans le larynx s’étirent deux <em>plis vocaux</em> élastiques. Le flux d’air les aspire l’un contre l’autre puis les écarte en cadence (100 à 1 000 fois par seconde via l’<em>effet Bernoulli</em>), produisant un timbre brut riche en harmoniques.
        </div>
        <div class="physics-fact-item">
          <strong>3. Le résonateur (Conduit vocal &amp; Formants)</strong>
          Gorge, bouche et fosses nasales filtrent ce son brut. Bouger langue, mâchoire, lèvres et voile du palais déplace des pics de résonance appelés <em>formants</em> — transformant un « Ou » rond en un « I » éclatant.
        </div>
        <div class="physics-fact-item">
          <strong>4. Le formant du chanteur (~3 000 Hz)</strong>
          En élargissant le pharynx inférieur, les chanteurs lyriques concentrent l’énergie autour de 2,8–3,2 kHz — là où le spectre de l’orchestre se creuse — permettant à une voix sans micro de porter au-dessus de 80 instruments !
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Écouter un accord choral</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Registres &amp; Techniques</span>
        <span class="k-ratio-chip">Couleurs vocales</span>
      </div>
      <h4>Registres vocaux &amp; Techniques de chant</h4>
      <p>Selon les muscles laryngés engagés — et selon que les cordes vocales vibrent dans toute leur épaisseur ou uniquement sur leurs bords fins — la voix change radicalement de caractère :</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Voix de poitrine (Registre modal, M1)</strong>
          Toute la masse musculaire des cordes vocales vibre ensemble. Donne un timbre chaud, ancré et charnu — notre registre naturel de parole et la base de puissance dans le grave et le médium.
        </div>
        <div class="physics-fact-item">
          <strong>Voix de tête &amp; Fausset (M2)</strong>
          Les cordes vocales s’étirent et s’affinent pour ne vibrer que sur leur bord externe. Offre une couleur légère, flûtée et aérienne (voix de tête lyrique homogène ou <em>falsetto / fausset</em> voilé).
        </div>
        <div class="physics-fact-item">
          <strong>Voix mixte</strong>
          Jette un pont fluide à travers le <em>passaggio</em> (passage entre registres). Un équilibre musculaire précis garde un timbre unifié du grave à l’aigu sans cassure soudaine.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (Pop, Comédie musicale, Gospel)</strong>
          Projette l’assise de la voix de poitrine jusque dans l’aigu grâce à un soutien franc et des voyelles ouvertes — présence directe et puissante, en général jusqu’à Ré5–Fa5 (voix de femmes) ou La4–Do5 (voix d’hommes).
        </div>
        <div class="physics-fact-item">
          <strong>Vibrato</strong>
          Une oscillation naturelle, souple et périodique de hauteur et d’intensité autour de 5–7 Hz. Apporte chaleur aux notes tenues et aide une voix soliste à se détacher du chœur.
        </div>
        <div class="physics-fact-item">
          <strong>Scat &amp; Chant diphonique (harmonique)</strong>
          Le <em>scat</em> jazz imite les chorus d’instruments à vent sur des syllabes rythmées (« shoo-be-doo »). Dans le <em>chant diphonique</em>, la forme précise de la langue amplifie une harmonique étroite sur un bourdon jusqu’à faire entendre deux notes simultanées !
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Écriture chorale (SATB)</span>
        <span class="k-ratio-chip">Pupitres &amp; Tessitures</span>
      </div>
      <h4>Au cœur du chœur : pupitres SATB &amp; Tessitures</h4>
      <p>Les chœurs mixtes du monde entier suivent l’ordre <strong>SATB</strong> — nommé de l’aigu au grave d’après les quatre grands pupitres. Les grands chœurs symphoniques divisent souvent chaque pupitre en Divisi I et II, formant huit voix : <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Soprano (S) • Tessiture typique Do4–Do6 (C4–C6)</strong>
          La voix féminine ou d’enfant la plus aiguë. Porte le plus souvent la mélodie principale, les harmonies supérieures et l’éclat cristallin.
        </div>
        <div class="physics-fact-item">
          <strong>Alto (A) • Tessiture typique Fa3–Mi5 (F3–E5)</strong>
          La voix féminine grave (ou contre-ténor). Nourrit la chaleur intérieure de l’harmonie (tierces, septièmes, retards expressifs) juste sous la mélodie.
        </div>
        <div class="physics-fact-item">
          <strong>Ténor (T) • Tessiture typique Do3–La4 (C3–A4)</strong>
          La voix masculine aiguë (souvent notée en clé de sol octaviée sonnant une octave plus bas !). Relie les moitiés haute et basse avec des contre-chants lyriques ou des aigus solaires.
        </div>
        <div class="physics-fact-item">
          <strong>Basse (B) • Tessiture typique Mi2–Mi4 (E2–E4)</strong>
          Le pupitre masculin le plus grave et la fondation acoustique du chœur. Les basses fixent la fondamentale — quand elles sont parfaitement justes, tout l’accord s’aligne d’un coup.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzo-soprano, Baryton &amp; Contre-ténor</strong>
          Trois voix intermédiaires essentielles : <em>Mezzo</em> (La3–La5, pont riche entre Soprano et Alto), <em>Baryton</em> (Sol2–Sol4, la tessiture masculine la plus fréquente) et <em>Contre-ténor</em> (tessiture d’alto masculin par voix de tête travaillée).
        </div>
        <div class="physics-fact-item">
          <strong>Autres formations vocales</strong>
          Les <em>chœurs à voix égales (SSAA)</em> et <em>chœurs d’hommes (TTBB / Barbershop)</em> serrent les accords pour exalter les harmoniques. Les groupes <em>a cappella</em> modernes ajoutent du beatbox en guise de batterie.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Registre Soprano</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Registre Alto</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Registre Ténor</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Fondation Basse</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Justesse &amp; Écoute</span>
        <span class="k-ratio-chip">Intonation juste</span>
      </div>
      <h4>Pourquoi un chœur a cappella sonne parfois plus pur qu’un piano</h4>
      <p>Les pianos sont accordés en <strong>tempérament égal à 12 demi-tons</strong> : leurs tierces majeures sont environ 14 cents trop hautes afin que les douze tonalités restent jouables. Les chanteurs, eux, ne sont liés ni à des frettes ni à des marteaux fixes.</p>
      <p>En chantant sans accompagnement, de bons choristes ajustent instinctivement leurs intervalles vers des <strong>rapports purs d’intonation juste</strong> (2:1 octave, 3:2 quinte, 5:4 tierce majeure). À l’instant où la tierce majeure se cale sans aucun battement, les harmoniques communes se renforcent mutuellement — et tout l’accord s’épanouit soudainement avec un éclat saisissant (le fameux « barbershop ring »).</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Empiler voix par voix (Basse → Sop.)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Accord choral SATB complet</button>
        <button class="btn-tool" data-open-warmup="true">▶ Ouvrir l’échauffement vocal 5 min</button>
      </div>
    </article>
  `;
},
  es: function renderVocalsReferenceHTML_ES() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">La voz humana</span>
        <span class="k-ratio-chip">El primer instrumento</span>
      </div>
      <h4>Cómo produce el sonido la voz humana</h4>
      <p>Tu voz reúne tres sistemas acústicos completos en un solo instrumento vivo. A diferencia de una guitarra o una flauta, su «caja de resonancia» se transforma en pocos milisegundos, esculpiendo a la vez altura, potencia, armónicos, vocales y consonantes.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. La fuente de energía (respiración &amp; apoyo)</strong>
          Al inspirar, el <em>diafragma</em> desciende para abrir los pulmones. Al cantar, los abdominales y los intercostales regulan una <em>presión subglótica</em> constante («apoyo de la respiración») sin apretar nunca la garganta.
        </div>
        <div class="physics-fact-item">
          <strong>2. El vibrador (laringe &amp; cuerdas vocales)</strong>
          En la laringe se extienden dos <em>pliegues vocales</em> elásticos. El flujo de aire los atrae uno contra otro y luego los separa a un ritmo constante (de 100 a 1000 veces por segundo mediante el <em>efecto Bernoulli</em>), produciendo un timbre bruto rico en armónicos.
        </div>
        <div class="physics-fact-item">
          <strong>3. El resonador (tracto vocal &amp; formantes)</strong>
          La garganta, la boca y las fosas nasales filtran ese sonido bruto. Mover la lengua, la mandíbula, los labios y el velo del paladar desplaza unos picos de resonancia llamados <em>formantes</em>, que transforman una «U» redonda en una «I» brillante.
        </div>
        <div class="physics-fact-item">
          <strong>4. El formante del cantante (~3000 Hz)</strong>
          Al ensanchar la faringe inferior, los cantantes líricos concentran la energía hacia los 2,8–3,2 kHz, justo donde el espectro de la orquesta se ahueca. ¡Así una voz sin micrófono puede sobresalir por encima de 80 instrumentos!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Escuchar un acorde coral</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Registros &amp; técnicas</span>
        <span class="k-ratio-chip">Colores vocales</span>
      </div>
      <h4>Registros vocales &amp; técnicas de canto</h4>
      <p>Según los músculos laríngeos que intervienen, y según vibren las cuerdas vocales en todo su grosor o solo en sus bordes finos, la voz cambia radicalmente de carácter:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Voz de pecho (registro modal, M1)</strong>
          Toda la masa muscular de las cuerdas vocales vibra junta. Da un timbre cálido, enraizado y carnoso: nuestro registro natural al hablar y la base de potencia en el grave y el medio.
        </div>
        <div class="physics-fact-item">
          <strong>Voz de cabeza &amp; falsete (M2)</strong>
          Las cuerdas vocales se estiran y se afinan para vibrar solo en su borde externo. Ofrece un color ligero, aflautado y aéreo (voz de cabeza lírica homogénea o <em>falsete</em> velado).
        </div>
        <div class="physics-fact-item">
          <strong>Voz mixta</strong>
          Tiende un puente fluido a través del <em>passaggio</em> (paso entre registros). Un equilibrio muscular preciso mantiene un timbre unificado del grave al agudo sin cortes repentinos.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (pop, musical, gospel)</strong>
          Lleva la base de la voz de pecho hasta el agudo gracias a un apoyo firme y vocales abiertas: presencia directa y potente, normalmente hasta Re5–Fa5 (voces femeninas) o La4–Do5 (masculinas).
        </div>
        <div class="physics-fact-item">
          <strong>Vibrato</strong>
          Una oscilación natural, flexible y periódica de altura e intensidad hacia los 5–7 Hz. Aporta calidez a las notas tenidas y ayuda a una voz solista a destacar sobre el coro.
        </div>
        <div class="physics-fact-item">
          <strong>Scat &amp; canto difónico (armónico)</strong>
          El <em>scat</em> del jazz imita los solos de los instrumentos de viento con sílabas rítmicas («shoo-be-doo»). En el <em>canto difónico</em>, la forma precisa de la lengua amplifica un armónico estrecho sobre un bordón, ¡hasta hacer oír dos notas simultáneas!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Escritura coral (SATB)</span>
        <span class="k-ratio-chip">Cuerdas &amp; tesituras</span>
      </div>
      <h4>En el corazón del coro: cuerdas SATB &amp; tesituras</h4>
      <p>Los coros mixtos de todo el mundo siguen el orden <strong>SATB</strong>, nombrado del agudo al grave según las cuatro grandes cuerdas. Los grandes coros sinfónicos suelen dividir cada cuerda en divisi I y II, formando ocho voces: <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Soprano (S) • Tesitura típica Do4–Do6 (C4–C6)</strong>
          La voz femenina o infantil más aguda. Suele llevar la melodía principal, las armonías superiores y el brillo cristalino.
        </div>
        <div class="physics-fact-item">
          <strong>Contralto (A) • Tesitura típica Fa3–Mi5 (F3–E5)</strong>
          La voz femenina grave (o contratenor). Alimenta la calidez interior de la armonía (terceras, séptimas, retardos expresivos) justo bajo la melodía.
        </div>
        <div class="physics-fact-item">
          <strong>Tenor (T) • Tesitura típica Do3–La4 (C3–A4)</strong>
          La voz masculina aguda (¡a menudo escrita en clave de sol octavada, que suena una octava más grave!). Une las mitades alta y baja con contracantos líricos o agudos radiantes.
        </div>
        <div class="physics-fact-item">
          <strong>Bajo (B) • Tesitura típica Mi2–Mi4 (E2–E4)</strong>
          La cuerda masculina más grave y la base acústica del coro. Los bajos fijan la fundamental: cuando están perfectamente afinados, todo el acorde se alinea de golpe.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzosoprano, barítono &amp; contratenor</strong>
          Tres voces intermedias esenciales: <em>mezzo</em> (La3–La5, rico puente entre soprano y contralto), <em>barítono</em> (Sol2–Sol4, la tesitura masculina más frecuente) y <em>contratenor</em> (tesitura de contralto masculina con voz de cabeza trabajada).
        </div>
        <div class="physics-fact-item">
          <strong>Otras formaciones vocales</strong>
          Los <em>coros de voces iguales (SSAA)</em> y los <em>coros de hombres (TTBB / barbershop)</em> cierran los acordes para realzar los armónicos. Los grupos <em>a cappella</em> modernos añaden beatbox a modo de batería.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Registro de soprano</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Registro de contralto</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Registro de tenor</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Base del bajo</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Afinación &amp; escucha</span>
        <span class="k-ratio-chip">Afinación justa</span>
      </div>
      <h4>Por qué un coro a cappella suena a veces más puro que un piano</h4>
      <p>Los pianos están afinados en <strong>temperamento igual de 12 semitonos</strong>: sus terceras mayores quedan unos 14 cents altas para que las doce tonalidades sigan siendo tocables. Los cantantes, en cambio, no están atados a trastes ni a martillos fijos.</p>
      <p>Al cantar sin acompañamiento, los buenos coristas ajustan instintivamente sus intervalos hacia <strong>proporciones puras de afinación justa</strong> (2:1 octava, 3:2 quinta, 5:4 tercera mayor). En el instante en que la tercera mayor encaja sin ningún batimiento, los armónicos comunes se refuerzan mutuamente y todo el acorde florece de repente con un brillo sorprendente (el famoso «barbershop ring»).</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Apilar voz a voz (bajo → sop.)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Acorde coral SATB completo</button>
        <button class="btn-tool" data-open-warmup="true">▶ Abrir el calentamiento vocal de 5 min</button>
      </div>
    </article>
  `;
},
  it: function renderVocalsReferenceHTML_IT() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">La voce umana</span>
        <span class="k-ratio-chip">Il primo strumento</span>
      </div>
      <h4>Come produce il suono la voce umana</h4>
      <p>La tua voce riunisce tre sistemi acustici completi in un solo strumento vivo. A differenza di una chitarra o di un flauto, la sua «cassa di risonanza» cambia forma in pochi millisecondi, scolpendo insieme altezza, potenza, armonici, vocali e consonanti.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. La fonte di energia (respiro &amp; appoggio)</strong>
          Inspirando, il <em>diaframma</em> scende per espandere i polmoni. Nel canto, addominali e intercostali regolano una <em>pressione sottoglottica</em> costante («appoggio del fiato») senza mai stringere la gola.
        </div>
        <div class="physics-fact-item">
          <strong>2. Il vibratore (laringe &amp; corde vocali)</strong>
          Nella laringe sono tese due <em>pliche vocali</em> elastiche. Il flusso d’aria le attira l’una contro l’altra e poi le separa a ritmo regolare (da 100 a 1000 volte al secondo grazie all’<em>effetto Bernoulli</em>), generando un suono grezzo ricco di armonici.
        </div>
        <div class="physics-fact-item">
          <strong>3. Il risonatore (tratto vocale &amp; formanti)</strong>
          Gola, bocca e cavità nasali filtrano quel suono grezzo. Muovere lingua, mandibola, labbra e palato molle sposta dei picchi di risonanza chiamati <em>formanti</em>, che trasformano una «U» rotonda in una «I» brillante.
        </div>
        <div class="physics-fact-item">
          <strong>4. La formante del cantante (~3000 Hz)</strong>
          Ampliando la faringe inferiore, i cantanti lirici concentrano l’energia attorno a 2,8–3,2 kHz, proprio dove lo spettro dell’orchestra lascia spazio. Così una voce senza microfono può svettare sopra 80 strumenti!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Ascolta un accordo corale</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Registri &amp; tecniche</span>
        <span class="k-ratio-chip">Colori vocali</span>
      </div>
      <h4>Registri vocali &amp; tecniche di canto</h4>
      <p>A seconda dei muscoli laringei coinvolti, e a seconda che le corde vocali vibrino in tutto il loro spessore o solo sui bordi sottili, la voce cambia radicalmente carattere:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Voce di petto (registro modale, M1)</strong>
          L’intera massa muscolare delle corde vocali vibra insieme. Offre un timbro caldo, radicato e corposo: è il nostro registro naturale nel parlato e la base di potenza nel registro grave e medio.
        </div>
        <div class="physics-fact-item">
          <strong>Voce di testa &amp; falsetto (M2)</strong>
          Le corde vocali si allungano e si assottigliano per vibrare solo lungo il bordo esterno. Regala un colore leggero, flautato e arioso (voce di testa lirica omogenea o <em>falsetto</em> velato).
        </div>
        <div class="physics-fact-item">
          <strong>Voce mista</strong>
          Costruisce un ponte fluido attraverso il <em>passaggio</em> (la transizione tra i registri). Un equilibrio muscolare preciso mantiene un timbro uniforme dal grave all’acuto senza scalini improvvisi.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (pop, musical, gospel)</strong>
          Porta la solidità della voce di petto fino agli acuti grazie a un appoggio fermo e a vocali aperte: presenza diretta e potente, di solito fino a Re5–Fa5 (voci femminili) o La4–Do5 (maschili).
        </div>
        <div class="physics-fact-item">
          <strong>Vibrato</strong>
          Un’oscillazione naturale, elastica e periodica di altezza e intensità attorno ai 5–7 Hz. Dona calore alle note tenute e aiuta una voce solista a emergere sul coro.
        </div>
        <div class="physics-fact-item">
          <strong>Scat &amp; canto difonico (armonico)</strong>
          Lo <em>scat</em> jazzistico imita gli assoli degli strumenti a fiato con sillabe ritmiche («shoo-be-doo»). Nel <em>canto difonico</em>, la posizione precisa della lingua amplifica uno stretto armonico sopra un bordone, fino a far sentire due note simultanee!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Scrittura corale (SATB)</span>
        <span class="k-ratio-chip">Sezioni &amp; tessiture</span>
      </div>
      <h4>Nel cuore del coro: sezioni SATB &amp; tessiture</h4>
      <p>I cori misti di tutto il mondo seguono l’ordine <strong>SATB</strong>, nominato dall’acuto al grave secondo le quattro grandi sezioni vocali. I grandi cori sinfonici dividono spesso ogni sezione in divisi I e II, formando otto voci: <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Soprano (S) • Estensione tipica Do4–Do6 (C4–C6)</strong>
          La voce femminile o bianca più acuta. Porta di solito la melodia principale, le armonie superiori e la brillantezza cristallina.
        </div>
        <div class="physics-fact-item">
          <strong>Contralto (A) • Estensione tipica Fa3–Mi5 (F3–E5)</strong>
          La voce femminile grave (o controtenore). Alimenta il calore interno dell’armonia (terze, settime, ritardi espressivi) subito sotto la melodia.
        </div>
        <div class="physics-fact-item">
          <strong>Tenore (T) • Estensione tipica Do3–La4 (C3–A4)</strong>
          La voce maschile acuta (spesso scritta in chiave di violino ottavata, che suona un’ottava sotto!). Collega la metà alta e quella bassa con controcanti lirici o acuti luminosi.
        </div>
        <div class="physics-fact-item">
          <strong>Basso (B) • Estensione tipica Mi2–Mi4 (E2–E4)</strong>
          La sezione maschile più grave e la base acustica del coro. I bassi fissano la fondamentale: quando sono perfettamente intonati, l’intero accordo si allinea di colpo.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzosoprano, baritono &amp; controtenore</strong>
          Tre voci intermedie fondamentali: <em>mezzosoprano</em> (La3–La5, ricco ponte tra soprano e contralto), <em>baritono</em> (Sol2–Sol4, la tessitura maschile più diffusa) e <em>controtenore</em> (tessitura maschile di contralto con voce di testa educata).
        </div>
        <div class="physics-fact-item">
          <strong>Altre formazioni vocali</strong>
          I <em>cori a voci pari femminili (SSAA)</em> e i <em>cori maschili (TTBB / barbershop)</em> stringono gli accordi per esaltare gli armonici. I gruppi <em>a cappella</em> moderni aggiungono il beatbox come batteria.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Registro di soprano</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Registro di contralto</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Registro di tenore</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Base del basso</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Intonazione &amp; ascolto</span>
        <span class="k-ratio-chip">Intonazione giusta</span>
      </div>
      <h4>Perché un coro a cappella suona a volte più puro di un pianoforte</h4>
      <p>I pianoforti sono accordati secondo il <strong>temperamento equabile a 12 semitoni</strong>: le loro terze maggiori risultano circa 14 cent più alte affinché tutte le dodici tonalità restino praticabili. I cantanti, invece, non sono vincolati a tasti o martelletti fissi.</p>
      <p>Quando cantano senza accompagnamento, i buoni coristi regolano istintivamente i propri intervalli verso i <strong>rapporti puri dell’intonazione giusta</strong> (2:1 ottava, 3:2 quinta, 5:4 terza maggiore). Nell’istante in cui la terza maggiore si incastra senza alcun battimento, gli armonici comuni si rinforzano a vicenda e l’intero accordo sboccia all’improvviso con una brillantezza sorprendente (il celebre «barbershop ring»).</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Impila voce per voce (basso → sop.)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Accordo corale SATB completo</button>
        <button class="btn-tool" data-open-warmup="true">▶ Apri il riscaldamento vocale di 5 min</button>
      </div>
    </article>
  `;
},
  pl: function renderVocalsReferenceHTML_PL() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Głos ludzki</span>
        <span class="k-ratio-chip">Pierwszy instrument</span>
      </div>
      <h4>Jak ludzki głos wytwarza dźwięk</h4>
      <p>Twój głos łączy trzy układy akustyczne w jednym żywym instrumencie. W przeciwieństwie do gitary czy fletu jego „pudło rezonansowe” zmienia kształt w milisekundach — błyskawicznie kształtując wysokość, głośność, blask i każdą samogłoskę lub spółgłoskę.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. Źródło energii (Oddech i podparcie)</strong>
          Podczas wdechu <em>przepona</em> obniża się miękko, napełniając płuca. Podczas śpiewu mięśnie brzucha i międzyżebrowe utrzymują równe <em>ciśnienie podgłośniowe</em> („podparcie”) bez zaciskania gardła.
        </div>
        <div class="physics-fact-item">
          <strong>2. Wibrator (Krtań i fałdy głosowe)</strong>
          W krtani napięte są dwie elastyczne <em>struny (fałdy) głosowe</em>. Strumień powietrza przywiera i otwiera je 100–1000 razy na sekundę (<em>efekt Bernoulliego</em>), rodząc surowy dźwięk bogaty w alikwoty.
        </div>
        <div class="physics-fact-item">
          <strong>3. Rezonator (Trakt głosowy i formanty)</strong>
          Gardło, jama ustna i nosowa działają jak zmienny filtr. Ruchy języka, żuchwy, warg i podniebienia miękkiego przesuwają szczyty rezonansu — <em>formanty</em>, zmieniając ciemne „U” w świetliste „I”.
        </div>
        <div class="physics-fact-item">
          <strong>4. Formant śpiewaczy (~3000 Hz)</strong>
          Poszerzając dolne gardło, śpiewacy operowi skupiają dodatkową energię w okolicy 2,8–3,2 kHz — dokładnie tam, gdzie orkiestra jest cichsza, więc jeden nienagłośniony głos przebija 80 instrumentów!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Posłuchaj akordu chóralnego</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Rejestry i techniki</span>
        <span class="k-ratio-chip">Barwy głosu</span>
      </div>
      <h4>Rejestry wokalne i style śpiewu</h4>
      <p>Zależnie od tego, które mięśnie krtani pracują oraz czy drga cała masa fałdów głosowych, czy tylko ich cienka krawędź, głos radykalnie zmienia charakter:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Głos piersiowy (Rejestr modalny, M1)</strong>
          Drga cała masa mięśniowa fałdów. Daje soczyste, ciepłe, bogate w alikwoty brzmienie — nasz naturalny głos mówiony i mocną podstawę dołu oraz środka.
        </div>
        <div class="physics-fact-item">
          <strong>Głos głowowy i falset (M2)</strong>
          Fałdy wydłużają się i stają cieńsze, więc drgają głównie ich brzegi. Barwa staje się lekka, lotna i fletowa (spięty klasyczny głos głowowy lub zwiewny <em>falset</em>).
        </div>
        <div class="physics-fact-item">
          <strong>Mix (Mixed Voice / Voix mixte)</strong>
          Płynny pomost przez dźwięki przejściowe (<em>passaggio</em>). Zrównoważona koordynacja mięśni łączy pełnię głosu piersiowego z lekkością góry bez załamania głosu.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (Pop, musical, gospel)</strong>
          Prowadzi gęstą energię modalną wysoko w górę przy mocnym podparciu oddechowym i otwartych samogłoskach — śmiały, bezpośredni dźwięk, zwykle do ok. d²–f² (kobiety) lub a¹–c² (mężczyźni).
        </div>
        <div class="physics-fact-item">
          <strong>Vibrato</strong>
          Naturalna, rozluźniona okresowa pulsacja wysokości i głośności ok. 5–7 Hz. Ociepla długie nuty i pozwala głosowi solowemu wybić się z zespołu.
        </div>
        <div class="physics-fact-item">
          <strong>Scat i śpiew alikwotowy</strong>
          Jazzowy <em>scat</em> imituje solówki dęte rytmicznymi sylabami. W <em>śpiewie alikwotowym</em> precyzyjny kształt języka wzmacnia pojedynczą składową ponad burdonem — jeden śpiewak wydobywa dwa dźwięki naraz!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Obsada chóralna (SATB)</span>
        <span class="k-ratio-chip">Głosy i skale</span>
      </div>
      <h4>Wewnątrz chóru: cztery głosy SATB i skale</h4>
      <p>Chóry mieszane na całym świecie opierają się na układzie <strong>SATB</strong> — od najwyższego do najniższego głosu. Wielkie chóry symfoniczne często dzielą każdy głos na pierwsze i drugie: <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Sopran (S) • Skala c¹–c³</strong>
          Najwyższy głos żeński lub chłopięcy. Zazwyczaj prowadzi główną linię melodyczną, wysokie kontrapunkty i krystaliczny blask akordu.
        </div>
        <div class="physics-fact-item">
          <strong>Alt (A) • Skala f–e²</strong>
          Niższy głos żeński (lub partia kontratenora). Wypełnia ciepłe wnętrze harmonii — tercje, septymy i miękkie linie tuż pod melodią.
        </div>
        <div class="physics-fact-item">
          <strong>Tenor (T) • Skala c–a¹</strong>
          Wysoki głos męski (w nutach zapisywany często w kluczu wiolinowym o oktawę wyżej niż brzmi!). Łączy górę i dół śpiewnymi liniami.
        </div>
        <div class="physics-fact-item">
          <strong>Bas (B) • Skala E–e¹</strong>
          Najniższy głos męski i akustyczna kotwica chóru. Nuta basowa wyznacza fundament harmonii — gdy basy trzymają czysty strój, cały akord staje jak mur.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzosopran, baryton i kontratenor</strong>
          Trzy ważne głosy pośrednie: <em>Mezzosopran</em> (a–a², ciepły łącznik sopranu i altu), <em>Baryton</em> (G–g¹, najczęstszy męski rejestr) oraz <em>Kontratenor</em> (męski alt w wykształconym rejestrze głowowym).
        </div>
        <div class="physics-fact-item">
          <strong>Inne składy wokalne</strong>
          <em>Chóry żeńskie/dziecięce (SSAA)</em> i <em>męskie (TTBB / barbershop)</em> tworzą gęste, lśniące współbrzmienia. Zespoły <em>a cappella</em> dodają perkusję wokalną (beatbox) zamiast bębnów.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Skala sopranu</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Skala altu</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Skala tenoru</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Fundament basu</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Intonacja i słuch</span>
        <span class="k-ratio-chip">Strój czysty</span>
      </div>
      <h4>Dlaczego chór a cappella potrafi zabrzmieć czyściej niż fortepian</h4>
      <p>Fortepian strojony jest w <strong>12-stopniowym stroju równomiernie temperowanym</strong>: jego tercja wielka jest o 14 centów za wysoka wobec ideału, by móc swobodnie grać w każdej tonacji. Wokaliści nie są skrępowani progami ani młoteczkami.</p>
      <p>Śpiewając bez akompaniamentu, dobry chór intuicyjnie stroi się w bezbłędne <strong>naturalne proporcje częstotliwości</strong> (2:1 oktawa, 3:2 kwinta, 5:4 tercja wielka). Gdy tercja wielka siada bez żadnych dudnień, wspólne alikwoty wzmacniają się — i akord nagle rozkwita dzwoniącym blaskiem („ring” w barbershopie).</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Zbuduj kolejno głosami (Bas → Sopran)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Pełny akord chóru SATB</button>
        <button class="btn-tool" data-open-warmup="true">▶ Otwórz 5-min rozgrzewkę</button>
      </div>
    </article>
  `;
},
  cs: function renderVocalsReferenceHTML_CS() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Lidský hlas</span> <span class="k-ratio-chip">První nástroj</span>
      </div>
      <h4>Jak funguje lidský hlas?</h4>
      <p>Hlas spojuje v jediném těle tři mechanicko-akustické systémy. Na rozdíl od kytary nebo flétny je „tělo nástroje“ pružné: během milisekund umíme současně měnit výšku tónu, hlasitost, obsah vyšších harmonických tónů i hlásky (samohlásky a souhlásky).</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. Motor (dech a opora)</strong> Při nádechu klesá kopule <em>bránice</em> a vytváří místo v plicích. Při zpěvu břišní a mezižeberní svaly dávkují <em>subglotický tlak vzduchu</em> („dechová opora“), místo aby se svíralo hrdlo.
        </div>
        <div class="physics-fact-item">
          <strong>2. Zdroj tónu (hrtan a hlasová štěrbina)</strong> V hrtanu se napínají dvě <em>hlasivky</em>. Tlak vzduchu zdola je rozevře, jejich pružnost a <em>Bernoulliho efekt</em> je zase zavřou (100–1000× za sekundu). Vzniká surový signál bohatý na vyšší harmonické tóny.
        </div>
        <div class="physics-fact-item">
          <strong>3. Rezonátor (hlasový trakt a formanty)</strong> Hltan, ústní a nosní dutina tento surový signál filtrují. Jazykem, čelistí, rty a měkkým patrem posouváme <em>formanty</em> (rezonanční vrcholy): tak rozlišujeme temné „U“ od světlého „I“.
        </div>
        <div class="physics-fact-item">
          <strong>4. Pěvecký formant (~3 000 Hz)</strong> Rozšířením dolní části hltanu soustřeďují školené klasické hlasy energii kolem 2,8–3,2 kHz. Protože orchestr je v tomto pásmu tišší, pronikne sólový operní hlas přes 80 nástrojů úplně bez zesílení!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Poslechnout zvuk samohlásky jako akord</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Rejstříky a techniky</span> <span class="k-ratio-chip">Barvy zvuku</span>
      </div>
      <h4>Hlasové rejstříky a pěvecké techniky</h4>
      <p>Podle toho, které svaly hlasivky jak silně napínají a jestli kmitá celá jejich hmota, nebo jen jemné okraje sliznice, se charakter hlasu zásadně mění:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Hrudní hlas (modální rejstřík, M1)</strong> Naplno kmitá celá hmota hlasivek. Výsledek: teplý, uzemněný zvuk bohatý na vyšší harmonické tóny – náš běžný mluvní hlas a základ síly v hlubokých a středních polohách.
        </div>
        <div class="physics-fact-item">
          <strong>Hlavový hlas a falzet (M2)</strong> Hlasivky se prodlouží a ztenčí; kmitají hlavně jejich jemné okraje. Zní to lehčeji, vznášivěji, skoro jako flétna (u mužů oddělený jako <em>falzet</em>, u žen plynulý jako lyrický hlavový hlas).
        </div>
        <div class="physics-fact-item">
          <strong>Smíšený hlas (mix / voix mixte)</strong> Překlenuje <em>passaggio</em> (přechod mezi hrudním a hlavovým rejstříkem). Díky vyváženému svalovému napětí zní přechod celou dobu stabilně, bez náhlého přeskočení.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (pop, muzikál, gospel)</strong> Převaha hrudního hlasu prodloužená do vyšší polohy se silnou oporou trupu a přizpůsobenými samohláskami – hlasitě, přímo a s plnou prezencí – většinou asi po d²–f² (ženy), respektive a¹–c² (muži).
        </div>
        <div class="physics-fact-item">
          <strong>Vibrato</strong> Přirozené pravidelné kolísání frekvence a hlasitosti asi 5–7 Hz při uvolněném hrdle. Dodává dlouhým tónům teplo a pomáhá hlasu vyniknout v souboru.
        </div>
        <div class="physics-fact-item">
          <strong>Scat a alikvotní zpěv</strong> <em>Scat</em> (jazz) napodobuje sóla dechů rytmickými slabikami („shoo-be-doo“). Při <em>alikvotním zpěvu</em> tvaruje ústní dutina nad hlubokým základním tónem tak úzké rezonance, že jsou vyšší harmonické tóny slyšet jako druhá, hvízdavá melodie!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Sborová sazba (SATB)</span> <span class="k-ratio-chip">Hlasové obory a stavba</span>
      </div>
      <h4>Jak se dělí sbor: SATB a hlasové polohy</h4>
      <p>Standard pro smíšené sbory na celém světě se jmenuje <strong>SATB</strong> – podle čtyř hlavních hlasů shora dolů. Ve větších sborech se každá z těchto čtyř skupin často ještě dělí na I (výš/světleji) a II (níž/temněji), osmihlasně: <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Soprán (S) • rozsah asi c¹–c³</strong> Nejvyšší ženský nebo chlapecký hlas. Většinou nese hlavní melodii, vede horní hlasy a dodává akordu záři a lesk.
        </div>
        <div class="physics-fact-item">
          <strong>Alt (A) • rozsah asi f–e²</strong> Hluboký ženský hlas (nebo hluboká chlapecká či kontratenorová poloha). Dodává harmonické srdce (tercie, septimy, průtahy plné tření) a zahušťuje zvuk pod sopránem.
        </div>
        <div class="physics-fact-item">
          <strong>Tenor (T) • rozsah asi c–a¹</strong> Vysoký mužský hlas (zní o oktávu níž, než bývá zapsán v houslovém klíči!). Spojuje mužské a ženské rejstříky, zpívá lyrické protimelodie nebo zářivé nejvyšší tóny.
        </div>
        <div class="physics-fact-item">
          <strong>Bas (B) • rozsah asi E–e¹</strong> Nejhlubší mužský hlas a akustický základ sboru. Bas udává harmonický základní tón – když intonuje čistě, zapadnou nad ním na místo všechny ostatní hlasy.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzosoprán, baryton a kontratenor</strong> Tři důležité obory mezi nimi: <em>mezzosoprán</em> (a–a², teplý mezi sopránem a altem), <em>baryton</em> (G–g¹, nejčastější mužský hlas mezi tenorem a basem) a <em>kontratenor</em> (mužská altová poloha díky školenému falzetu).
        </div>
        <div class="physics-fact-item">
          <strong>Další druhy sborů</strong> <em>Ženský sbor (SSAA)</em> a <em>mužský sbor (TTBB / barbershop)</em> používají užší polohy s obzvlášť hustým splýváním harmonických tónů. V moderním <em>popu a cappella</em> nahrazuje bicí hlas vokálních perkusí (beatbox).
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Poloha sopránu</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Poloha altu</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Poloha tenoru</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Základ basu</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Intonace a poslech</span> <span class="k-ratio-chip">Čisté ladění</span>
      </div>
      <h4>Proč sbor a cappella zní čistěji než klavír</h4>
      <p>Klavír je naladěný <strong>rovnoměrně temperovaně</strong>: jeho velké tercie znějí asi o 14 centů (asi o sedminu půltónu) výš, aby se dalo hrát ve všech dvanácti tóninách. Zpěvačky a zpěváci ale nejsou vázáni na pevné klávesy.</p>
      <p>Když sbor zpívá bez nástrojů, hlasy se automaticky přizpůsobí fyzikálně <strong>čistým poměrům frekvencí</strong> (oktáva 2:1, kvinta 3:2, velká tercie 5:4). Jakmile se tercie zazpívá opravdu čistě a bez rázů, společné harmonické tóny se zesílí – sbor najednou zní klidněji, plněji a zářivěji.</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Stavba hlasů (bas → soprán)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Plný zvuk sboru SATB</button>
        <button class="btn-tool" data-open-warmup="true">▶ Otevřít část „Zpěv“</button>
      </div>
    </article>
  `;
},
  tr: function renderVocalsReferenceHTML_TR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">İnsan sesi</span>
        <span class="k-ratio-chip">İlk çalgı</span>
      </div>
      <h4>İnsan sesi nasıl ses üretir?</h4>
      <p>Sesin, üç eksiksiz akustik sistemi tek bir yaşayan çalgıda birleştirir. Bir gitar ya da flütten farklı olarak «rezonans kutusu» birkaç milisaniye içinde şekil değiştirerek perdeyi, gücü, doğuşkanları, ünlüleri ve ünsüzleri aynı anda yontar.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. Enerji kaynağı (nefes &amp; diyafram desteği)</strong>
          Nefes alırken <em>diyafram</em> aşağı inerek akciğerleri genişletir. Şarkı söylerken karın ve kaburga kasları gırtlağı hiç sıkmadan sabit bir <em>subglottik basınç</em> («nefes desteği») sağlar.
        </div>
        <div class="physics-fact-item">
          <strong>2. Titreştirici (gırtlak &amp; ses telleri)</strong>
          Gırtlakta iki esnek <em>ses kıvrımı (ses teli)</em> gerilidir. Hava akımı onları <em>Bernoulli etkisiyle</em> düzenli biçimde birbirine çekip ayırır (saniyede 100 ile 1000 kez) ve doğuşkanlarca zengin ham bir ses üretir.
        </div>
        <div class="physics-fact-item">
          <strong>3. Rezonatör (ses yolu &amp; formantlar)</strong>
          Boğaz, ağız ve burun boşlukları bu ham sesi süzer. Dil, çene, dudaklar ve yumuşak damağın hareketi <em>formant</em> denen rezonans tepelerini kaydırır ve yuvarlak bir «U»yu parlak bir «İ»ye dönüştürür.
        </div>
        <div class="physics-fact-item">
          <strong>4. Şarkıcı formantı (~3000 Hz)</strong>
          Alt yutağı genişleten opera sanatçıları enerjiyi 2,8–3,2 kHz civarında — tam da orkestra spektrumunun boşluk bıraktığı yerde — yoğunlaştırır. Böylece mikrofonsuz tek bir ses 80 çalgının üstüne çıkabilir!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Koro akorunu dinle</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Register'lar &amp; teknikler</span>
        <span class="k-ratio-chip">Ses renkleri</span>
      </div>
      <h4>Ses bölgeleri (register) &amp; şan teknikleri</h4>
      <p>Hangi gırtlak kaslarının devreye girdiğine ve ses tellerinin tüm kalınlığıyla mı yoksa yalnızca ince kenarlarıyla mı titreştiğine bağlı olarak sesin karakteri kökten değişir:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Göğüs sesi (modal register, M1)</strong>
          Ses tellerinin tüm kas kütlesi birlikte titreşir. Sıcak, sağlam ve dolgun bir tını sunar: doğal konuşma sesimiz ile pes ve orta bölgedeki güç temelidir.
        </div>
        <div class="physics-fact-item">
          <strong>Kafa sesi &amp; falsetto (M2)</strong>
          Ses telleri uzayıp incelir ve yalnızca dış kenarından titreşir. Hafif, flütümsü ve ferah bir renk verir (homojen lirik kafa sesi veya buğulu <em>falsetto</em>).
        </div>
        <div class="physics-fact-item">
          <strong>Karışık ses (Mix voice)</strong>
          Register geçişi (<em>passaggio</em>) boyunca akıcı bir köprü kurar. Hassas kas dengesi, ani kırılmalar olmadan pesten tize kesintisiz bir tını sağlar.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (pop, müzikal, gospel)</strong>
          Sağlam nefes desteği ve açık ünlülerle göğüs sesinin dolgunluğunu tizlere taşır: kadınlarda genellikle Re5–Fa5, erkeklerde La4–Do5 civarına kadar doğrudan ve güçlü bir sahne varlığı.
        </div>
        <div class="physics-fact-item">
          <strong>Vibrato</strong>
          5–7 Hz civarında doğal, esnek ve düzenli bir perde-şiddet salınımı. Uzun notalara sıcaklık katar ve solo sesin koro üzerinde parlamasına yardımcı olur.
        </div>
        <div class="physics-fact-item">
          <strong>Scat &amp; doğuşkan (höömey) şarkıcılığı</strong>
          Cazda <em>scat</em>, ritmik hecelerle («shoo-be-doo») üflemeli sololarını taklit eder. <em>Doğuşkan şarkıcılığında</em> ise dilin hassas konumu bir dem sesi üzerinde dar bir doğuşkanı öne çıkarır — aynı anda iki nota duyulur!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Koro yazımı (SATB)</span>
        <span class="k-ratio-chip">Partiler &amp; ses aralıkları</span>
      </div>
      <h4>Koronun kalbinde: SATB partileri &amp; ses aralıkları</h4>
      <p>Dünyadaki karma korolar, tizden pese dört büyük ses grubuna göre adlandırılan <strong>SATB</strong> düzenini izler. Büyük senfonik korolar çoğu zaman her partiyi I ve II olarak ikiye bölüp sekiz sesli <em>SSAATTBB</em> yapısını kurar.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Soprano (S) • Tipik aralık Do4–Do6 (C4–C6)</strong>
          En tiz kadın veya çocuk sesi. Genellikle ana melodiyi, üst armonileri ve kristal parlaklığı taşır.
        </div>
        <div class="physics-fact-item">
          <strong>Alto / Kontralto (A) • Tipik aralık Fa3–Mi5 (F3–E5)</strong>
          Pes kadın sesi (veya kontrtenor). Melodinin hemen altında armoninin iç sıcaklığını (üçlüler, yedililer, ifadeli gecikmeler) besler.
        </div>
        <div class="physics-fact-item">
          <strong>Tenor (T) • Tipik aralık Do3–La4 (C3–A4)</strong>
          Tiz erkek sesi (çoğunlukla bir oktav pes duyulan oktavlı Sol anahtarında yazılır!). Lirik karşı ezgiler veya parlak tizlerle üst ve alt yarıyı bağlar.
        </div>
        <div class="physics-fact-item">
          <strong>Bas (B) • Tipik aralık Mi2–Mi4 (E2–E4)</strong>
          En pes erkek partisi ve koronun akustik temeli. Baslar kök sesi sabitler: onlar kusursuz entonasyonda olduğunda tüm akor bir anda yerine oturur.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzosoprano, bariton &amp; kontrtenor</strong>
          Üç temel ara ses: <em>mezzosoprano</em> (La3–La5, soprano ile alto arasında zengin köprü), <em>bariton</em> (Sol2–Sol4, en yaygın erkek ses aralığı) ve <em>kontrtenor</em> (eğitimli kafa sesiyle alto aralığında söyleyen erkek sesi).
        </div>
        <div class="physics-fact-item">
          <strong>Diğer vokal toplulukları</strong>
          <em>Kadın koroları (SSAA)</em> ve <em>erkek koroları (TTBB / barbershop)</em> doğuşkanları parlatmak için akorları sıkı tutar. Modern <em>a cappella</em> grupları ise bateri yerine beatbox ekler.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Soprano aralığı</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Alto aralığı</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Tenor aralığı</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Bas temeli</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Entonasyon &amp; dinleme</span>
        <span class="k-ratio-chip">Saf entonasyon</span>
      </div>
      <h4>Bir a cappella koro neden bazen piyanodan daha saf tınlar?</h4>
      <p>Piyanolar <strong>12 eşit tampere</strong> sistemle akortlanır: 12 tonun hepsi çalınabilsin diye büyük üçlüleri yaklaşık 14 sent daha tizdir. Şarkıcılar ise sabit tuşlara ya da çekiçlere bağlı değildir.</p>
      <p>Eşliksiz söylediklerinde iyi koristler aralıklarını içgüdüsel olarak <strong>saf entonasyonun temiz oranlarına</strong> (2:1 oktav, 3:2 beşli, 5:4 büyük üçlü) göre ayarlar. Büyük üçlü hiç vuru olmadan yerine oturduğu anda ortak doğuşkanlar birbirini güçlendirir ve tüm akor şaşırtıcı bir ışıltıyla açılır (ünlü «barbershop ring» etkisi).</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Ses ses üst üste ekle (bas → sop.)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Tam SATB koro akoru</button>
        <button class="btn-tool" data-open-warmup="true">▶ 5 dakikalık ses ısıtmayı aç</button>
      </div>
    </article>
  `;
},
  uk: function renderVocalsReferenceHTML_UK() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Людський голос</span>
        <span class="k-ratio-chip">Перший інструмент</span>
      </div>
      <h4>Як людський голос утворює звук</h4>
      <p>Твій голос поєднує три акустичні системи в одному живому інструменті. На відміну від гітари чи флейти, його «корпус» змінює форму за мілісекунди — миттєво керуючи висотою, гучністю, блиском і кожною голосною чи приголосною.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. Джерело енергії (Дихання та опора)</strong>
          На вдиху <em>діафрагма</em> плавно опускається, наповнюючи легені. Під час співу м’язи преса й міжребер’я тримають рівний <em>підскладковий тиск</em> («опора»), не затискаючи горло.
        </div>
        <div class="physics-fact-item">
          <strong>2. Вібратор (Гортань і голосові складки)</strong>
          У гортані натягнуті дві еластичні <em>голосові зв’язки</em>. Потік повітря присмоктує і пульсує їх 100–1000 разів на секунду (<em>ефект Бернуллі</em>), народжуючи первинний тон, багатий на обертони.
        </div>
        <div class="physics-fact-item">
          <strong>3. Резонатор (Надставна трубка і форманти)</strong>
          Глотка, ротова порожнина й носоглотка працюють живим фільтром. Рухи язика, щелепи, губ і м’якого піднебіння переміщують піки резонансу — <em>форманти</em>, перетворюючи тепле «У» на яскраве «І».
        </div>
        <div class="physics-fact-item">
          <strong>4. Співоча форманта (~3000 Гц)</strong>
          Розширюючи нижню частину глотки, академічні вокалісти фокусують додаткову енергію близько 2,8–3,2 кГц — саме там, де оркестр звучить тихіше, тому один непідсилений голос перекриває 80 інструментів!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Послухати хоровий акорд</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Регістри та техніки</span>
        <span class="k-ratio-chip">Вокальні барви</span>
      </div>
      <h4>Вокальні регістри та манери співу</h4>
      <p>Залежно від того, які м’язи гортані працюють і чи вібрує вся товща зв’язок, чи лише їхній тонкий край, голос докорінно змінює забарвлення:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Грудний голос (Модальний регістр, M1)</strong>
          Коливається вся м’язова маса зв’язок. Дає соковитий, теплий, насичений обертонами звук — наш природний розмовний тембр і міцна база низу й середини.
        </div>
        <div class="physics-fact-item">
          <strong>Головний голос і фальцет (M2)</strong>
          Зв’язки видовжуються й тоншають, тож вібрують переважно їхні ніжні краї. Звучання стає легким, польотним і флейтовим (зв’язний академічний головний регістр або повітряний <em>фальцет</em>).
        </div>
        <div class="physics-fact-item">
          <strong>Мікст (Mixed Voice / Voix mixte)</strong>
          Плавний місток через перехідні ноти (<em>пассаджо</em>). Збалансована координація м’язів поєднує силу грудного голосу з легкістю верхів без різкого зламу.
        </div>
        <div class="physics-fact-item">
          <strong>Белтинг (Поп, мюзикл, госпел)</strong>
          Піднімає щільну грудну опору високо вгору завдяки потужному диханню та яскравим голосним — сміливий, прямий звук, зазвичай приблизно до D5–F5 (жінки) або A4–C5 (чоловіки).
        </div>
        <div class="physics-fact-item">
          <strong>Вібрато</strong>
          Природна розслаблена періодична пульсація висоти й гучності близько 5–7 Гц. Додає тепла тягнучим нотам і виділяє сольний голос над ансамблем.
        </div>
        <div class="physics-fact-item">
          <strong>Скет і обертоновий спів</strong>
          Джазовий <em>скет</em> імітує духові соло ритмічними складами. А в <em>горловому / обертоновому співі</em> точне положення язика підсилює окремий обертон над бурдоном, і один співак видобуває два звуки водночас!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Хоровий склад (SATB)</span>
        <span class="k-ratio-chip">Партії й діапазони</span>
      </div>
      <h4>Всередині хору: чотири партії SATB і діапазони</h4>
      <p>Мішані хори всього світу будуються за схемою <strong>SATB</strong> — зверху донизу за назвами чотирьох партій. Великі симфонічні хори часто ділять кожну партію на перші (вищі) й другі (нижчі) голоси: <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Сопрано (S) • Діапазон C4–C6</strong>
          Найвищий жіночий або дискантовий голос. Зазвичай веде головну мелодію, верхні підголоски та кришталеве сяйво акорду.
        </div>
        <div class="physics-fact-item">
          <strong>Альт (A) • Діапазон F3–E5</strong>
          Низький жіночий голос (або партія контратенора). Наповнює внутрішнє тепло гармонії — терції, септими й м’які підголоски одразу під мелодією.
        </div>
        <div class="physics-fact-item">
          <strong>Тенор (T) • Діапазон C3–A4</strong>
          Високий чоловічий голос (у нотах зазвичай записується в скрипковому ключі на октаву вище реального звучання!). Поєднує верх і низ ліричними лініями.
        </div>
        <div class="physics-fact-item">
          <strong>Бас (B) • Діапазон E2–E4</strong>
          Найглибший чоловічий голос і акустичний якір хору. Нота баса задає фундамент гармонії — коли баси тримають чистий стрій, увесь акорд стає як влитий.
        </div>
        <div class="physics-fact-item">
          <strong>Мецо-сопрано, баритон і контратенор</strong>
          Три важливі проміжні голоси: <em>Мецо</em> (A3–A5, теплий міст між сопрано й альтом), <em>Баритон</em> (G2–G4, найпоширеніший чоловічий тембр) та <em>Контратенор</em> (чоловічий альт у розвиненому головному резонансі).
        </div>
        <div class="physics-fact-item">
          <strong>Інші хорові склади</strong>
          <em>Однорідні жіночі/дитячі хори (SSAA)</em> та <em>чоловічі ансамблі (TTBB / барбершоп)</em> творять тісні переливчасті співзвуччя. Сучасні <em>акапельні</em> гурти додають вокальну перкусію (бітбокс) замість ударних.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Діапазон сопрано</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Діапазон альта</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Діапазон тенора</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Фундамент баса</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Інтонація й слух</span>
        <span class="k-ratio-chip">Чистий стрій</span>
      </div>
      <h4>Чому хор a cappella може звучати чистіше за рояль</h4>
      <p>Фортепіано настроєне у <strong>12-ступеневій рівномірній темперації</strong>: його велика терція звучить на 14 центів вище за ідеал, щоб можна було вільно грати в усіх 12 тональностях. Вокалісти не скуті фіксованими ладами чи молоточками.</p>
      <p>Співаючи без супроводу, добрий хор інстинктивно підлаштовується в абсолютно чисті <strong>натуральні пропорції частот</strong> (2:1 октава, 3:2 квінта, 5:4 велика терція). Щойно велика терція сходиться без жодного биття, спільні обертони підсилюються — і акорд раптом розквітає дзвінкіше й об’ємніше (ефект «барбершоп-обертону»).</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Побудувати по голосах (Бас → Сопрано)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Повний акорд хору SATB</button>
        <button class="btn-tool" data-open-warmup="true">▶ Відкрити 5-хв розспівку</button>
      </div>
    </article>
  `;
},
  ur: function renderVocalsReferenceHTML_UR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">انسانی آواز</span>
        <span class="k-ratio-chip">پہلا قدرتی ساز</span>
      </div>
      <h4>انسانی آواز کیسے پیدا ہوتی ہے</h4>
      <p>آپ کی آواز ایک زندہ ساز کے اندر تین میکانکی صوتی نظام سموئے رکھتی ہے۔ گٹار یا بانسری کے برعکس اس کا «جسم» ملی سیکنڈز میں شکل بدل لیتا ہے — اور بیک وقت پِچ، والیوم، رنگت اور الفاظ گھڑتا ہے۔</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. توانائی کا ماخذ (سانس اور سہارا)</strong>
          سانس اندر لیتے وقت <em>ڈایافرام</em> نرمی سے نیچے پھیلتا ہے۔ گاتے وقت گلا دبانے کے بجائے پیٹ اور پسلیوں کے پٹھے مستحکم ہوا کا دباؤ («Breath Support») برقرار رکھتے ہیں۔
        </div>
        <div class="physics-fact-item">
          <strong>2. مرتعش حصہ (حنجرہ اور ووکل فولڈز)</strong>
          گلے کے اندر دو لچکدار <em>ووکل فولڈز</em> کھنچے ہوتے ہیں۔ گزرتی ہوا انہیں فی سیکنڈ 100–1,000 بار کھولتی بند کرتی ہے (<em>برنولی اثر</em>)، جس سے اوورٹونز سے بھرپور خام گونج بنتی ہے۔
        </div>
        <div class="physics-fact-item">
          <strong>3. گونج خانہ (حلق، منہ اور فارمنٹس)</strong>
          حلق، منہ اور ناک کی جوف اس گونج کو فلٹر کرتے ہیں۔ زبان، جبڑے اور ہونٹوں کی معمولی حرکت صوتی چوٹیوں (<em>Formants</em>) کو بدل دیتی ہے — یوں گول «او» چمکتے «اِی» میں بدل جاتا ہے۔
        </div>
        <div class="physics-fact-item">
          <strong>4. گلوکار کا فارمنٹ (~3,000 Hz)</strong>
          تربیت یافتہ کلاسیکی گلوکار حلق کا نچلا حصہ کشادہ کر کے 2.8–3.2 kHz پر توانائی مرکوز کر لیتے ہیں — جہاں آرکسٹرا کمزور ہوتا ہے — یوں ایک آواز بغیر مائیک کے 80 سازوں پر چھا جاتی ہے!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ کورس کورڈ سنیں</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">رجسٹرز اور تکنیکیں</span>
        <span class="k-ratio-chip">آواز کے رنگ</span>
      </div>
      <h4>ووکل رجسٹرز اور گلوکاری کی تکنیکیں</h4>
      <p>حنجرے کے کون سے پٹھے سرگرم ہیں اور آیا ووکل فولڈز کا پورا جسم لرز رہا ہے یا صرف باریک کنارے، اس سے آواز کا رنگ بالکل بدل جاتا ہے:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>چیسٹ وائس (Modal Register, M1)</strong>
          ووکل فولڈز کا پورا پٹھا ساتھ تھرتھراتا ہے۔ گرم، بھاری اور مضبوط آواز دیتا ہے — ہماری عام بول چال اور نچلے/درمیانی سُروں کی طاقت۔
        </div>
        <div class="physics-fact-item">
          <strong>ہیڈ وائس اور فالسٹو (M2)</strong>
          ووکل فولڈز لمبے اور پتلے ہو کر صرف کناروں سے لرزتے ہیں، جس سے بانسری جیسی ہلکی، ہوا میں تیرتی آواز نکلتی ہے۔
        </div>
        <div class="physics-fact-item">
          <strong>مکسڈ وائس (Mix Voice)</strong>
          رجسٹر کی درمیانی تبدیلی (<em>Passaggio</em>) پر ہموار پل بناتی ہے تاکہ نیچے سے اوپر تک آواز اچانک ٹوٹے بغیر جڑی رہے۔
        </div>
        <div class="physics-fact-item">
          <strong>بیلٹنگ (پاپ، تھیٹر، گاسپل)</strong>
          مضبوط سانس کے سہارے اور روشن حروفِ علت کے ساتھ چیسٹ جیسی بھرپور طاقت کو اونچے سُروں تک لے جاتی ہے — نڈر اور براہِ راست آواز۔
        </div>
        <div class="physics-fact-item">
          <strong>وائبراٹو (Vibrato)</strong>
          تقریباً 5–7 Hz پر سُر اور والیوم میں قدرتی، پرسکون تھرتھراہٹ جو طویل سُروں میں گرمائش اور نرمی گھولتی ہے۔
        </div>
        <div class="physics-fact-item">
          <strong>اسکیٹ اور اوورٹون گلوکاری</strong>
          جاز <em>اسکیٹ</em> ردھمک ہجّوں سے سازوں کی نقل کرتا ہے، جبکہ <em>اوورٹون گلوکاری</em> میں زبان کی خاص شکل ایک ڈرون پر اوپر دو سُر ایک ساتھ سناتی ہے!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">کورس ترتیب (SATB)</span>
        <span class="k-ratio-chip">حصے اور رینجز</span>
      </div>
      <h4>کورس کے اندر: SATB آوازیں اور رینجز</h4>
      <p>دنیا بھر کے مخلوط کورس <strong>SATB</strong> ترتیب اپناتے ہیں — چار مرکزی حصے اوپر سے نیچے ترتیب دیے جاتے ہیں۔ بڑے کورس اکثر ہر حصے کو دو میں بانٹ کر آٹھ حصے (<em>SSAATTBB</em>) بنا لیتے ہیں۔</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>سوپرانو (S) • رینج C4–C6</strong>
          سب سے اونچی نسوانی یا تیز آواز۔ عموماً مرکزی دھن، بالائی ہارمونی اور کرسٹل جیسی چمک سنبھالتی ہے۔
        </div>
        <div class="physics-fact-item">
          <strong>آلٹو (A) • رینج F3–E5</strong>
          نچلی نسوانی آواز (یا کاؤنٹر ٹینر)۔ مرکزی دھن کے عین نیچے اندرونی گرمائش (تھرڈز، سیونتھس) فراہم کرتی ہے۔
        </div>
        <div class="physics-fact-item">
          <strong>ٹینر (T) • رینج C3–A4</strong>
          اونچی مردانہ آواز (اکثر ٹریبل کلیف میں لکھی جاتی ہے مگر ایک آکٹیو نیچے بجتی ہے!)۔ بالائی و زیریں حصوں کو جوڑتی ہے۔
        </div>
        <div class="physics-fact-item">
          <strong>باس (B) • رینج E2–E4</strong>
          سب سے گہری مردانہ آواز اور کورس کا صوتی لنگر۔ باس کورڈ کی جڑ قائم کرتا ہے — باس سُر میں جمتے ہی پورا کورڈ کھل اٹھتا ہے۔
        </div>
        <div class="physics-fact-item">
          <strong>میزو سوپرانو، بیریٹون اور کاؤنٹر ٹینر</strong>
          تین اہم درمیانی آوازیں: <em>میزو</em> (A3–A5)، <em>بیریٹون</em> (G2–G4، سب سے عام مردانہ رینج) اور <em>کاؤنٹر ٹینر</em>۔
        </div>
        <div class="physics-fact-item">
          <strong>دیگر گروپ فارمیٹس</strong>
          <em>SSAA</em> اور <em>TTBB</em> آوازوں کو قریبی گونج میں سمیٹتے ہیں، جبکہ جدید <em>a cappella</em> گروپس ڈرم کِٹ کی جگہ منہ سے بیٹ باکسنگ کرتے ہیں۔
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ سوپرانو رینج</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ آلٹو رینج</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ ٹینر رینج</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ باس بنیاد</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">سُر کا ملاپ اور سماعت</span>
        <span class="k-ratio-chip">خالص نسبت (Just Intonation)</span>
      </div>
      <h4>بغیر ساز کے کورس پیانو سے زیادہ خالص کیوں سنائی دے سکتا ہے</h4>
      <p>پیانو <strong>12-ٹون مساوی تقسیم</strong> پر ٹیون ہوتے ہیں: ان کے میجر تھرڈز تقریباً 14 سینٹ تیز ہوتے ہیں تاکہ بارہوں کلیدیں بج سکیں۔ گلوکار مقررہ فریٹس یا ہتھوڑیوں کے پابند نہیں ہوتے۔</p>
      <p>اکیلے گاتے وقت اچھا کورس فطری طور پر خالص <strong>فریکوئنسی نسبتوں</strong> (2:1 آکٹیو، 3:2 ففتھ، 5:4 میجر تھرڈ) پر آ کر ٹکتا ہے — صفر دھڑکن کے ساتھ تمام اوورٹونز جڑتے ہیں اور کورڈ یکدم روشن ہو اٹھتا ہے!</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ ایک ایک آواز جوڑیں (باس ← سوپ)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ مکمل SATB کورس کورڈ</button>
        <button class="btn-tool" data-open-warmup="true">▶ 5 منٹ ووکل وارم اپ کھولیں</button>
      </div>
    </article>
  `;
},
  ar: function renderVocalsReferenceHTML_AR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">الصوت البشري</span>
        <span class="k-ratio-chip">الآلة الأولى</span>
      </div>
      <h4>كيف يُنتج الصوت البشري النغمات؟</h4>
      <p>يجمع صوتك ثلاثة أنظمة صوتية وميكانيكية متكاملة داخل آلة حية واحدة. وعلى عكس الجيتار أو الفلوت، يتغيّر «صندوق الرنين» خلال أجزاء من الألف من الثانية ليشكّل الطبقة، والشدة، والتوافقيات، والحروف المتحركة والساكنة في آنٍ واحد.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. مصدر الطاقة (التنفس ودعم الحجاب الحاجز)</strong>
          عند الشهيق يهبط <em>الحجاب الحاجز</em> بسلاسة ليوسّع سعة الرئتين. وأثناء الغناء، تنظّم عضلات البطن والأضلاع <em>ضغط هواء ثابتاً تحت المزمار</em> («دعم التنفس») دون أي شدٍّ في الحلق.
        </div>
        <div class="physics-fact-item">
          <strong>2. مصدر الاهتزاز (الحنجرة والأحبال الصوتية)</strong>
          تمتد داخل الحنجرة <em>طيتان صوتيتان (حبلان صوتيان)</em> مرنتان. يدفعهما تيار الهواء للانغلاق والانفتاح بانتظام عبر <em>تأثير برنولي</em> (من 100 إلى 1000 مرة في الثانية)، منتجاً صوتاً خاماً غنياً بالتوافقيات.
        </div>
        <div class="physics-fact-item">
          <strong>3. الرنّان (المجرى الصوتي والفورمانت)</strong>
          ترشّح تجاويف الحلق والفم والأنف هذا الصوت الخام. وتؤدي حركة اللسان والفك والشفتين والحنك الرخو إلى إزاحة قمم الرنين المسماة <em>الفورمانت (Formants)</em>، محوّلةً حرف «أو» الدافئ إلى «إي» اللامع.
        </div>
        <div class="physics-fact-item">
          <strong>4. فورمانت المغني (~3000 Hz)</strong>
          بتوسيع البلعوم السفلي، يركّز مغنو الأوبرا الطاقة الصوتية حول 2.8–3.2 kHz — تحديداً في الفجوة التي يتركها طيف الأوركسترا — مما يتيح لصوت واحد دون ميكروفون أن يعلو بوضوح فوق 80 آلة موسيقية!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ استمع لتآلف الكورال</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">المناطق الصوتية والتقنيات</span>
        <span class="k-ratio-chip">ألوان الصوت</span>
      </div>
      <h4>المناطق الصوتية (Registers) وتقنيات الغناء</h4>
      <p>تبعاً لعضلات الحنجرة النشطة وما إذا كانت الأحبال الصوتية تهتز بكامل سماكتها أم بحوافها الرقيقة فقط، يتبدل طابع الصوت جذرياً:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>صوت الصدر (المنطقة الأساسية، M1)</strong>
          تهتز الكتلة العضلية الكاملة للأحبال الصوتية معاً. يُنتج طابعاً دافئاً وراسخاً وغنياً بالتوافقيات: وهو طبقة كلامنا الطبيعية وأساس القوة في المنطقتين الجهيرة والمتوسطة.
        </div>
        <div class="physics-fact-item">
          <strong>صوت الرأس والفالسيتو (M2)</strong>
          تستطيل الأحبال الصوتية وترقّ فتهتز حوافها الخارجية الدقيقة فحسب. يمنح لوناً خفيفاً شبيهاً بالفلوت ومحلّقاً (صوت رأس غنائي متجانس أو <em>فالسيتو</em> هوائي مميز).
        </div>
        <div class="physics-fact-item">
          <strong>الصوت المختلط (Mix Voice)</strong>
          يبني جسراً سلساً عبر منطقة الانتقال (<em>Passaggio</em>). ويحافظ التوازن العضلي الدقيق على اتصال اللون الصوتي من الجهير إلى الحاد دون انكسار مفاجئ.
        </div>
        <div class="physics-fact-item">
          <strong>البيلتينغ (البوب، المسرح الغنائي، الغوسبل)</strong>
          يحمل امتلاء صوت الصدر صعوداً إلى الطبقات الحادة عبر دعم تنفس قوي وتشكيل حروف علة مفتوحة: حضور جريء ومباشر، عادةً حتى نحو D5–F5 للأصوات النسائية أو A4–C5 للرجالية.
        </div>
        <div class="physics-fact-item">
          <strong>الفيبراتو (Vibrato)</strong>
          تموّج طبيعي مرن ومنتظم في الطبقة والشدة حول 5–7 Hz. يضفي دفئاً على النغمات الممتدة ويساعد الصوت المنفرد على البروز بوضوح فوق المجموعة.
        </div>
        <div class="physics-fact-item">
          <strong>السكات والغناء التوافقي (Overtone Singing)</strong>
          في الجاز، يحاكي <em>السكات (Scat)</em> عزف آلات النفخ المنفرد بمقاطع إيقاعية («شو-بي-دو»). أما في <em>الغناء التوافقي</em>، فيُبرز تشكيل اللسان الدقيق توافقيةً ضيقة فوق نغمة قرار ثابتة — فيُسمع صوتان في وقت واحد!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">الكتابة الكورالية (SATB)</span>
        <span class="k-ratio-chip">الأصوات والمدى الصوتي</span>
      </div>
      <h4>في قلب الكورال: أقسام SATB والمدى الصوتي</h4>
      <p>تتبع الكورالات المختلطة حول العالم توزيع <strong>SATB</strong> — المسمى من الأعلى إلى الأسفل تبعاً للأقسام الأربعة الرئيسية. وغالباً ما تقسّم الكورالات السيمفونية الكبرى كل قسم إلى أول (I) وثانٍ (II) لتشكيل ثمانية أصوات: <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>السوبرانو (S) • المدى النموذجي C4–C6</strong>
          أعلى صوت نسائي أو طفولي. يحمل عادةً اللحن الرئيسي، والهارمونيات العليا، والإشراقة البلورية في التآلفات.
        </div>
        <div class="physics-fact-item">
          <strong>الألتو / الكونترالتو (A) • المدى النموذجي F3–E5</strong>
          الصوت النسائي الأعمق (أو صوت الكونترتينور). يمنح الدفء الداخلي للتآلف (الثالثات، السابعات، والتعليقات التعبيرية) أسفل اللحن مباشرة.
        </div>
        <div class="physics-fact-item">
          <strong>التينور (T) • المدى النموذجي C3–A4</strong>
          الصوت الرجالي الحاد (يُكتب غالباً في مفتاح صول ويُسمع أخفض بأوكتاف!). يربط النصفين العلوي والسفلي بألحان مضادة غنائية أو نغمات عالية مشرقة.
        </div>
        <div class="physics-fact-item">
          <strong>الباص (B) • المدى النموذجي E2–E4</strong>
          أعمق صوت رجالي والركيزة الصوتية للكورال. يثبّت الباص النغمة الأساسية للتآلف: وعندما يضبط الباص طبقته بدقة، يستقر التآلف بأكمله فوراً في مكانه.
        </div>
        <div class="physics-fact-item">
          <strong>الميتزو سوبرانو والباريتون والكونترتينور</strong>
          ثلاثة أصوات وسطية أساسية: <em>الميتزو سوبرانو</em> (A3–A5، جسر ثري بين السوبرانو والألتو)، و<em>الباريتون</em> (G2–G4، أكثر المدى الرجالي شيوعاً)، و<em>الكونترتينور</em> (رجل يغني في مدى الألتو بصوت رأس مدرَّب).
        </div>
        <div class="physics-fact-item">
          <strong>تشكيلات صوتية أخرى</strong>
          تحرص <em>كورالات النساء (SSAA)</em> و<em>كورالات الرجال (TTBB / الباربرشوب)</em> على تقارب التآلفات لإبراز الرنين التوافقي. أما فرق <em>الأكابيلا</em> الحديثة فتضيف الإيقاع الفموي (البيت بوكس) بديلاً لطقم الدرامز.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ مدى السوبرانو</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ مدى الألتو</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ مدى التينور</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ أساس الباص</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">الضبط الصوتي والاستماع</span>
        <span class="k-ratio-chip">الضبط الطبيعي الصافي</span>
      </div>
      <h4>لماذا قد يبدو كورال الأكابيلا أصفى من البيانو؟</h4>
      <p>تُضبط آلات البيانو وفق نظام <strong>التعديل المتساوي ذي 12 نصف بُعد</strong>: فتكون الثالثات الكبيرة فيه أحدّ بنحو 14 سنتاً حتى تظل السلالم الاثنا عشر كلها صالحة للعزف. أما المغنون فليسوا مقيّدين بمفاتيح أو مطارق ثابتة.</p>
      <p>عند الغناء دون مرافقة آلية، يضبط المنشدون الماهرون مسافاتهم غريزياً وفق <strong>النسب الصافية للضبط الطبيعي</strong> (2:1 للأوكتاف، 3:2 للخامسة، 5:4 للثالثة الكبيرة). ولحظة تستقر الثالثة الكبيرة بلا أي تذبذب، تتعزز التوافقيات المشتركة ويتفتح التآلف بأكمله بإشراقة مدهشة (تأثير «رنين الباربرشوب» الشهير).</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ بناء صوتاً تلو الآخر (باص → سوبرانو)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ تآلف كورال SATB كامل</button>
        <button class="btn-tool" data-open-warmup="true">▶ افتح إحماء الصوت لـ 5 دقائق</button>
      </div>
    </article>
  `;
},
  sv: function renderVocalsReferenceHTML_SV() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Människans röst</span>
        <span class="k-ratio-chip">Det första instrumentet</span>
      </div>
      <h4>Hur fungerar människans röst?</h4>
      <p>Rösten förenar tre mekaniskt-akustiska system i en enda kropp. Till skillnad från en gitarr eller flöjt är ”lådan” böjlig: på några millisekunder kan vi ändra tonhöjd, ljudstyrka, övertonshalt och språkljud (vokaler och konsonanter) samtidigt.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. Motorn (andning &amp; stöd)</strong> När du andas in sänks <em>mellangärdet</em> och skapar plats i lungorna. När du sjunger doserar magmusklerna och musklerna mellan revbenen det <em>subglottiska lufttrycket</em> (”stödet”) i stället för att snöra ihop halsen.
        </div>
        <div class="physics-fact-item">
          <strong>2. Tongeneratorn (struphuvudet &amp; glottis)</strong> I struphuvudet spänns de två <em>stämläpparna</em>. Lufttrycket underifrån pressar isär dem, och deras spänning och <em>Bernoullieffekten</em> sluter dem igen (100–1000 gånger per sekund). Då uppstår en övertonsrik råsignal.
        </div>
        <div class="physics-fact-item">
          <strong>3. Resonatorn (ansatsröret &amp; formanter)</strong> Svalg, mun- och näshåla filtrerar råsignalen. Med tunga, käke, läppar och mjuka gommen flyttar vi <em>formanter</em> (resonanstoppar). Så skiljer vi ett mörkt ”O” från ett ljust ”I”.
        </div>
        <div class="physics-fact-item">
          <strong>4. Sångarformanten (~3 000 Hz)</strong> Genom att vidga nedre svalget samlar skolade klassiska röster energi kring 2,8–3,2 kHz. Eftersom en orkester är svagare i det området tränger en operasolist igenom 80 instrument helt utan förstärkning!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Hör vokalklang som ackord</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Register &amp; tekniker</span>
        <span class="k-ratio-chip">Klangfärger</span>
      </div>
      <h4>Röstregister &amp; sångtekniker</h4>
      <p>Röstens karaktär förändras i grunden beroende på vilka muskler som spänner stämläpparna och hur mycket, och på om hela muskelmassan svänger eller bara de fina slemhinnekanterna:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Bröströst (modalregister, M1)</strong> Hela stämläpparnas massa svänger med. Resultatet är en varm, jordad och övertonsrik klang. Det är vår vanliga talröst och kraftbasen i låga och mellersta lägen.
        </div>
        <div class="physics-fact-item">
          <strong>Huvudröst &amp; falsett (M2)</strong> Stämläpparna sträcks ut och blir tunnare, och det är främst de fina kanterna som svänger. Låter lättare, svävande och flöjtlikt (hos män avgränsat som <em>falsett</em>, hos kvinnor sömlöst som lyrisk huvudröst).
        </div>
        <div class="physics-fact-item">
          <strong>Mixröst (mix / voix mixte)</strong> Överbryggar <em>passaggiot</em> (skarven mellan bröst- och huvudregister). Med balanserad muskelspänning låter övergången stabil rakt igenom, utan att rösten plötsligt slår över.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (pop, musikal, gospel)</strong> Bröströstens dominans förlängd upp i högre lägen, med kraftigt bålstöd och anpassade vokaler. Starkt, direkt och fullt av närvaro, oftast upp till ungefär d²–f² (kvinnor) respektive a¹–c² (män).
        </div>
        <div class="physics-fact-item">
          <strong>Vibrato</strong> En naturlig, regelbunden variation i frekvens och ljudstyrka på ungefär 5–7 Hz när strupen är avspänd. Ger långa toner värme och gör det lättare att höra en röst i ensemblen.
        </div>
        <div class="physics-fact-item">
          <strong>Scat &amp; övertonssång</strong> <em>Scat</em> (jazz) härmar blåssolon med rytmiska stavelser (”shoo-be-doo”). I <em>övertonssång</em> formar munhålan så skarpa resonanser över en låg grundton att övertoner hörs som en andra, visslande melodi!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Körsats (SATB)</span>
        <span class="k-ratio-chip">Stämmor &amp; uppbyggnad</span>
      </div>
      <h4>Så delas en kör upp: SATB &amp; röstlägen</h4>
      <p>Standarden för blandade körer världen över heter <strong>SATB</strong>, efter de fyra huvudstämmorna uppifrån och ner. I större körer delas var och en av grupperna ofta upp i I (högre/ljusare) och II (lägre/mörkare) (åttastämmigt: <em>SSAATTBB</em>).</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Sopran (S) • omfång cirka c¹–c³</strong> Den högsta kvinno- eller gossrösten. Bär oftast huvudmelodin, leder överstämmorna och ger ackordet strålglans.
        </div>
        <div class="physics-fact-item">
          <strong>Alt (A) • omfång cirka f–e²</strong> Den låga kvinnorösten (eller låg gossröst/kontratenor). Ger det harmoniska hjärtat (terser, septimor, skavande förhållningar) och tätar klangen under sopranen.
        </div>
        <div class="physics-fact-item">
          <strong>Tenor (T) • omfång cirka c–a¹</strong> Den höga mansrösten (klingar en oktav lägre än den ofta noteras i G-klav!). Binder ihop mans- och kvinnoregistren och sjunger lyriska motmelodier eller strålande topptoner.
        </div>
        <div class="physics-fact-item">
          <strong>Bas (B) • omfång cirka E–e¹</strong> Den lägsta mansrösten och körens akustiska fundament. Basen anger den harmoniska grundtonen. Intonerar basen rent faller alla andra stämmor på plats ovanför.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzosopran, baryton &amp; kontratenor</strong> Tre viktiga mellanlägen: <em>mezzosopran</em> (a–a², varm, mellan sopran och alt), <em>baryton</em> (G–g¹, den vanligaste mansrösten, mellan tenor och bas) och <em>kontratenor</em> (manlig altröst med tränad falsett).
        </div>
        <div class="physics-fact-item">
          <strong>Andra körtyper</strong> <em>Damkör (SSAA)</em> och <em>manskör (TTBB / barbershop)</em> använder tätare lägen där övertonerna smälter ihop extra mycket. I modern <em>a cappella-pop</em> ersätter en röst med vocal percussion (beatbox) trummorna.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Sopranläge</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Altläge</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Tenorläge</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Basfundament</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Intonation &amp; lyssnande</span>
        <span class="k-ratio-chip">Ren stämning</span>
      </div>
      <h4>Varför en a cappella-kör låter renare än ett piano</h4>
      <p>Ett piano är stämt i <strong>liksvävande temperatur</strong>: de stora terserna klingar ungefär 14 cent (omkring en sjundedels halvton) för högt, så att man kan spela i alla tolv tonarter. Men sångare är inte bundna till fasta tangenter.</p>
      <p>När en kör sjunger utan instrument anpassar sig rösterna av sig själva till de fysikaliskt <strong>rena frekvensförhållandena</strong> (oktav 2:1, kvint 3:2, stor ters 5:4). Så fort en ters sjungs verkligt ren och utan svävningar förstärker de gemensamma övertonerna varandra, och kören låter plötsligt lugnare, fylligare och mer strålande.</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Bygg stämmorna (bas → sopran)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Full SATB-körklang</button>
        <button class="btn-tool" data-open-warmup="true">▶ Öppna avsnittet ”Sång”</button>
      </div>
    </article>
  `;
},
  el: function renderVocalsReferenceHTML_EL() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Η ανθρώπινη φωνή</span>
        <span class="k-ratio-chip">Το πρώτο όργανο</span>
      </div>
      <h4>Πώς βγάζει ήχο η ανθρώπινη φωνή</h4>
      <p>Η φωνή σου έχει τρία μηχανικά και ακουστικά συστήματα μέσα σε ένα ζωντανό όργανο. Σε αντίθεση με την κιθάρα ή το φλάουτο, το «σώμα» της αλλάζει σχήμα σε χιλιοστά του δευτερολέπτου και πλάθει μαζί ύψος, ένταση, αρμονικούς, φωνήεντα και σύμφωνα.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. Η πηγή ενέργειας (αναπνοή και στήριξη)</strong> Στην εισπνοή το <em>διάφραγμα</em> κατεβαίνει ομαλά και ανοίγει χώρο στους πνεύμονες. Όταν τραγουδάς, οι μύες της κοιλιάς και των πλευρών ρυθμίζουν σταθερά την <em>υπογλωττιδική πίεση</em> («στήριξη»), χωρίς να σφίγγει ο λαιμός.
        </div>
        <div class="physics-fact-item">
          <strong>2. Η πηγή του ήχου (λάρυγγας και φωνητικές χορδές)</strong> Μέσα στον λάρυγγα βρίσκονται δύο ελαστικές <em>φωνητικές χορδές</em>. Ο αέρας που περνά τις κλείνει απαλά και τις ανοίγει (100–1.000 φορές το δευτερόλεπτο, με το <em>φαινόμενο Bernoulli</em>). Έτσι γεννιέται ένα ακατέργαστο βούισμα γεμάτο αρμονικούς.
        </div>
        <div class="physics-fact-item">
          <strong>3. Το αντηχείο (φωνητικός σωλήνας και formants)</strong> Λαιμός, στόμα και ρινική κοιλότητα φιλτράρουν αυτό το βούισμα. Με τη γλώσσα, το σαγόνι, τα χείλη και τη μαλακή υπερώα μετακινείς τις κορυφές της αντήχησης, τα <em>formants</em>. Έτσι ένα ζεστό «ου» γίνεται φωτεινό «ι».
        </div>
        <div class="physics-fact-item">
          <strong>4. Το formant του τραγουδιστή (~3.000 Hz)</strong> Όταν ανοίγει ο κάτω φάρυγγας, οι εκπαιδευμένες κλασικές φωνές συγκεντρώνουν επιπλέον ενέργεια γύρω στα 2,8–3,2 kHz. Εκεί ακριβώς το φάσμα της ορχήστρας έχει κενό. Έτσι μία φωνή όπερας ακούγεται χωρίς μικρόφωνο πάνω από 80 όργανα!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Άκου συγχορδία χορωδίας σε φωνήεν</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Φωνητικές περιοχές και τεχνικές</span>
        <span class="k-ratio-chip">Χρώματα της φωνής</span>
      </div>
      <h4>Φωνητικές περιοχές και τεχνικές τραγουδιού</h4>
      <p>Ανάλογα με το ποιοι μύες του λάρυγγα δουλεύουν και αν πάλλονται ολόκληρες οι φωνητικές χορδές ή μόνο οι λεπτές άκρες τους, η φωνή σου αλλάζει εντελώς:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Φωνή στήθους (modal, M1)</strong> Οι φωνητικές χορδές πάλλονται με όλη τους τη μάζα. Ο ήχος είναι ζεστός, γειωμένος και γεμάτος αρμονικούς, η φυσική περιοχή της ομιλίας και η βάση για τα χαμηλά και τα μεσαία.
        </div>
        <div class="physics-fact-item">
          <strong>Φωνή κεφαλιού και φαλτσέτο (M2)</strong> Οι φωνητικές χορδές μακραίνουν και λεπταίνουν, ώστε πάλλονται κυρίως οι λεπτές άκρες τους. Ο ήχος γίνεται πιο ελαφρύς, αιωρούμενος, σαν φλάουτο (λυρική φωνή κεφαλιού ή αέρινο <em>φαλτσέτο</em>).
        </div>
        <div class="physics-fact-item">
          <strong>Μεικτή φωνή (mix / voix mixte)</strong> Γεφυρώνει ομαλά το <em>passaggio</em> (το σημείο αλλαγής περιοχής). Οι μύες ισορροπούν και το ηχόχρωμα μένει ενωμένο από χαμηλά ως ψηλά, χωρίς απότομο σπάσιμο.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (ποπ, μιούζικαλ, γκόσπελ)</strong> Μεταφέρει τη δύναμη της φωνής στήθους στα ψηλά, με γερή στήριξη και φωτεινά φωνήεντα. Τολμηρός, άμεσος ήχος, συνήθως περίπου ως Ρε5–Φα5 (γυναίκες) ή Λα4–Ντο5 (άνδρες).
        </div>
        <div class="physics-fact-item">
          <strong>Βιμπράτο</strong> Μια χαλαρή, φυσική ταλάντωση στο ύψος και στην ένταση, γύρω στα 5–7 Hz. Δίνει ζεστασιά στις κρατημένες νότες και βοηθά τη σόλο φωνή να ξεχωρίζει μέσα στο σύνολο.
        </div>
        <div class="physics-fact-item">
          <strong>Scat και αρμονικό τραγούδι</strong> Το <em>scat</em> της τζαζ μιμείται σόλο πνευστών με ρυθμικές συλλαβές («σου-μπι-ντου»). Στο <em>αρμονικό (λαρυγγικό) τραγούδι</em> η γλώσσα δυναμώνει έναν μόνο αρμονικό πάνω από έναν ισοκράτη, ώσπου ακούγονται δύο νότες μαζί!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Χορωδιακή γραφή (SATB)</span>
        <span class="k-ratio-chip">Φωνές και εκτάσεις</span>
      </div>
      <h4>Μέσα στη χορωδία: SATB και φωνητικές εκτάσεις</h4>
      <p>Οι μεικτές χορωδίες σε όλο τον κόσμο ακολουθούν το σχήμα <strong>SATB</strong>, από πάνω προς τα κάτω, με τις τέσσερις βασικές φωνές. Οι μεγάλες συμφωνικές χορωδίες χωρίζουν συχνά κάθε φωνή σε divisi I (πιο ψηλά) και II (πιο χαμηλά), δηλαδή σε οκτώ φωνές: <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Σοπράνο (S) • Τυπική έκταση Ντο4–Ντο6</strong> Η πιο ψηλή γυναικεία ή παιδική φωνή. Κρατά συνήθως την κύρια μελωδία, τις πάνω νότες της αρμονίας και την κρυστάλλινη λάμψη πάνω από τις συγχορδίες.
        </div>
        <div class="physics-fact-item">
          <strong>Άλτο (A) • Τυπική έκταση Φα3–Μι5</strong> Η χαμηλότερη γυναικεία ή παιδική φωνή (ή κόντρα τενόρος). Δίνει ζεστασιά στο εσωτερικό της συγχορδίας (τρίτες, εβδόμες, πλούσιες καθυστερήσεις), λίγο κάτω από τη μελωδία.
        </div>
        <div class="physics-fact-item">
          <strong>Τενόρος (T) • Τυπική έκταση Ντο3–Λα4</strong> Η ψηλή ανδρική φωνή (συχνά γράφεται στο κλειδί του σολ και ηχεί μία οκτάβα πιο χαμηλά!). Ενώνει το πάνω με το κάτω μισό με λυρικές δεύτερες γραμμές ή λαμπερές ψηλές νότες.
        </div>
        <div class="physics-fact-item">
          <strong>Μπάσος (B) • Τυπική έκταση Μι2–Μι4</strong> Η πιο βαθιά ανδρική φωνή και ακουστική άγκυρα της χορωδίας. Ορίζει τη θεμέλιο. Όταν οι μπάσοι κλειδώνουν στον τόνο, όλη η συγχορδία μπαίνει στη θέση της.
        </div>
        <div class="physics-fact-item">
          <strong>Μέτζο σοπράνο, βαρύτονος και κόντρα τενόρος</strong> Τρεις σημαντικές ενδιάμεσες φωνές: η <em>μέτζο</em> (Λα3–Λα5, πλούσια γέφυρα ανάμεσα σε σοπράνο και άλτο), ο <em>βαρύτονος</em> (Σολ2–Σολ4, η πιο συχνή ανδρική φωνή) και ο <em>κόντρα τενόρος</em> (ανδρική φωνή στην έκταση του άλτο, με καλλιεργημένο φαλτσέτο ή φωνή κεφαλιού).
        </div>
        <div class="physics-fact-item">
          <strong>Άλλα σύνολα</strong> Οι <em>γυναικείες και παιδικές χορωδίες (SSAA)</em> και οι <em>ανδρικές χορωδίες (TTBB / barbershop)</em> φέρνουν τις φωνές σε κλειστές αρμονίες που λάμπουν. Τα σύγχρονα <em>a cappella</em> σύνολα βάζουν φωνητικά κρουστά (beatbox) στη θέση των ντραμς.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Έκταση σοπράνο</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Έκταση άλτο</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Έκταση τενόρου</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Θεμέλιο του μπάσου</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Τονική ακρίβεια και ακρόαση</span>
        <span class="k-ratio-chip">Φυσικό κούρδισμα</span>
      </div>
      <h4>Γιατί μια χορωδία a cappella μπορεί να ακούγεται πιο καθαρή από πιάνο</h4>
      <p>Τα πιάνα κουρδίζονται <strong>ισοσυγκερασμένα σε 12 ημιτόνια</strong>: οι μεγάλες τρίτες τους είναι περίπου 14 σεντς πιο ψηλές (σχεδόν το ένα έβδομο του ημιτονίου), ώστε να παίζονται όλες οι τονικότητες. Οι φωνές δεν δένονται με σταθερά τάστα ή πλήκτρα.</p>
      <p>Χωρίς συνοδεία, οι καλές χορωδιακές φωνές προσαρμόζονται ενστικτωδώς στις <strong>αναλογίες του φυσικού κουρδίσματος</strong> (οκτάβα 2:1, πέμπτη 3:2, μεγάλη τρίτη 5:4). Μόλις μια μεγάλη τρίτη κλειδώσει χωρίς διακρότημα, οι κοινοί αρμονικοί δυναμώνουν ο ένας τον άλλο και όλη η συγχορδία ανθίζει ξαφνικά πιο γεμάτη και πιο φωτεινή («barbershop ring»).</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Χτίσιμο φωνή φωνή (μπάσος → σοπράνο)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Πλήρης συγχορδία χορωδίας SATB</button>
        <button class="btn-tool" data-open-warmup="true">▶ Άνοιγμα ζεστάματος φωνής 5 λεπτών</button>
      </div>
    </article>
  `;
},
  fi: function renderVocalsReferenceHTML_FI() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Ihmisääni</span>
        <span class="k-ratio-chip">Ensimmäinen soitin</span>
      </div>
      <h4>Miten ihmisen ääni synnyttää soinnin</h4>
      <p>Äänessäsi on kolme mekaanis-akustista järjestelmää yhdessä elävässä soittimessa. Toisin kuin kitaralla tai huilulla, sen ”runko” muuttaa muotoaan millisekunneissa – ja muovaa yhtä aikaa sävelkorkeutta, voimakkuutta, yläsäveliä sekä vokaaleja ja konsonantteja.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. Voimanlähde (hengitys ja tuki)</strong> Sisäänhengityksessä <em>pallea</em> laskeutuu ja antaa keuhkoille tilaa. Laulaessa vatsa- ja kylkivälilihakset säätelevät tasaista <em>äänihuulten alapuolista ilmanpainetta</em> (”hengitystuki”) – kurkkua ei puristeta.
        </div>
        <div class="physics-fact-item">
          <strong>2. Värähtelijä (kurkunpää ja äänihuulet)</strong> Kurkunpäässä on kaksi joustavaa <em>äänihuulta</em>. Ilmavirta tuo ne lempeästi yhteen ja avaa ne taas (100–1 000 kertaa sekunnissa, apuna <em>Bernoullin ilmiö</em>), ja syntyy raaka, yläsävelistä rikas surina.
        </div>
        <div class="physics-fact-item">
          <strong>3. Resonaattori (ääniväylä ja formantit)</strong> Nielu, suu ja nenäontelo suodattavat surinan. Kieli, leuka, huulet ja pehmeä kitalaki siirtävät akustisia resonanssihuippuja, <em>formantteja</em> – ja lämmin ”U” muuttuu kirkkaaksi ”I”:ksi.
        </div>
        <div class="physics-fact-item">
          <strong>4. Laulajan formantti (~3 000 Hz)</strong> Koulutetut klassiset laulajat keskittävät alanielua avartamalla energiaa noin 2,8–3,2 kilohertsin alueelle – juuri siihen, missä orkesterin spektrissä on aukko – ja yksi vahvistamaton oopperaääni kuuluu 80 soittimen yli!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Kuuntele kuoron vokaalisointu</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Rekisterit ja tekniikat</span>
        <span class="k-ratio-chip">Äänen värit</span>
      </div>
      <h4>Äänen rekisterit ja laulutekniikat</h4>
      <p>Äänesi muuttuu täysin sen mukaan, mitkä kurkunpään lihakset ovat mukana ja värähteleekö äänihuuli koko paksuudeltaan vai vain ohuesta reunastaan:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Rintaääni (modaalirekisteri, M1)</strong> Äänihuulten koko lihasmassa värähtelee. Syntyy lämmin, tukeva, yläsävelistä rikas ääni – luonnollinen puherekisterimme ja matalan ja keskialueen voima.
        </div>
        <div class="physics-fact-item">
          <strong>Pää-ääni ja falsetti (M2)</strong> Äänihuulet pitenevät ja ohenevat, ja lähinnä niiden herkät reunat värähtelevät. Ääni on kevyempi, huilumainen ja leijuva (sulava lyyrinen pää-ääni tai selvästi ilmava <em>falsetti</em>).
        </div>
        <div class="physics-fact-item">
          <strong>Miksattu ääni (mix / voix mixte)</strong> Yhdistää rekisterit sulavasti <em>passaggion</em> (rekisterinvaihdoksen) yli. Tasapainoinen lihastyö pitää sointivärin yhtenäisenä matalalta korkealle ilman äkillistä murtumista.
        </div>
        <div class="physics-fact-item">
          <strong>Belttaus (pop, musikaali, gospel)</strong> Vie rintaäänen täyteläisyyden korkealle vahvan hengitystuen ja kirkkaiden vokaalien avulla – rohkea, suora preesens, tyypillisesti noin D5–F5:een (naiset) tai A4–C5:een (miehet) asti.
        </div>
        <div class="physics-fact-item">
          <strong>Vibrato</strong> Rento, luonnollinen sävelkorkeuden ja voimakkuuden säännöllinen värinä, noin 5–7 Hz. Tuo lämpöä pitkiin säveliin ja auttaa sooloääntä erottumaan yhtyeestä.
        </div>
        <div class="physics-fact-item">
          <strong>Scat ja ylä-äänilaulu</strong> Jazzin <em>scat</em> jäljittelee puhallinsooloja rytmisillä tavuilla (”shuu-bi-duu”). <em>Ylä-äänilaulussa (kurkkulaulussa)</em> kielen tarkka asento vahvistaa kapean yläsävelen bordunan päällä, kunnes kaksi säveltä kuuluu yhtä aikaa!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Kuorosatsi (SATB)</span>
        <span class="k-ratio-chip">Stemmat ja äänialat</span>
      </div>
      <h4>Kuoron sisällä: SATB-stemmat ja äänialat</h4>
      <p>Sekakuorot kaikkialla maailmassa noudattavat <strong>SATB</strong>-jakoa – nimi tulee neljästä pää-äänestä ylhäältä alas. Suuret sinfoniakuorot jakavat jokaisen stemman usein vielä kahtia, I (korkeampi) ja II (matalampi), jolloin ääniä on kahdeksan: <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Sopraano (S) • tavallinen ääniala C4–C6</strong> Korkein nais- tai lapsiääni. Kantaa yleensä päämelodiaa, sointujen ylimpiä säveliä ja kirkasta hohtoa.
        </div>
        <div class="physics-fact-item">
          <strong>Altto (A) • tavallinen ääniala F3–E5</strong> Matalampi nais- tai lapsiääni (tai kontratenori). Tuo soinnun sisään lämpöä (terssejä, septimejä, täyteläisiä pidätyksiä) aivan melodian alapuolella.
        </div>
        <div class="physics-fact-item">
          <strong>Tenori (T) • tavallinen ääniala C3–A4</strong> Korkea miesääni (kirjoitetaan usein G-avaimelle, soi oktaavia matalammalta!). Yhdistää ylä- ja alaosan laulavilla vastalinjoilla tai säteilevillä korkeilla sävelillä.
        </div>
        <div class="physics-fact-item">
          <strong>Basso (B) • tavallinen ääniala E2–E4</strong> Matalin miesääni ja kuoron akustinen ankkuri. Basson sävelet määräävät harmonian pohjan – kun bassot virittyvät yhteen, muu sointu asettuu heti paikalleen.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzosopraano, baritoni ja kontratenori</strong> Kolme tärkeää välialaa: <em>mezzo</em> (A3–A5, täyteläinen silta sopraanon ja alton välillä), <em>baritoni</em> (G2–G4, miesäänistä yleisin) ja <em>kontratenori</em> (miehen alttoala, joka syntyy harjoitetulla falsetilla ja pää-äänellä).
        </div>
        <div class="physics-fact-item">
          <strong>Muita kokoonpanoja</strong> <em>Naiskuorot (SSAA)</em> ja <em>mieskuorot (TTBB / barbershop)</em> pakkaavat äänet tiiviisiin, yläsävelistä rikkaisiin harmonioihin. Nykyisissä <em>a cappella</em> -yhtyeissä äänellä tehdyt lyömäsoittimet (beatbox) korvaavat rummut.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Sopraanon ääniala</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Alton ääniala</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Tenorin ääniala</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Basson perusta</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Intonaatio ja kuuntelu</span>
        <span class="k-ratio-chip">Puhdas viritys</span>
      </div>
      <h4>Miksi a cappella -kuoro voi soida puhtaammin kuin piano</h4>
      <p>Pianot ovat <strong>tasavireisiä</strong>: niiden suuret terssit ovat noin 14 senttiä liian suuria (lähes seitsemäsosa puolisävelaskelesta), jotta kaikki kaksitoista sävellajia pysyvät käyttökelpoisina. Laulajia eivät sido nauhat eivätkä koskettimet.</p>
      <p>Hyvä kuoro mukautuu säestyksettä laulaessaan vaistomaisesti <strong>puhtaan virityksen suhteisiin</strong> (oktaavi 2:1, kvintti 3:2, suuri terssi 5:4). Kun suuri terssi asettuu paikalleen ilman huojuntaa, yhteiset yläsävelet vahvistavat toisiaan – ja koko sointu puhkeaa yhtäkkiä täydemmäksi ja kirkkaammaksi (”barbershop ring”).</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Rakenna ääni kerrallaan (basso → sopraano)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Täysi SATB-kuorosointu</button>
        <button class="btn-tool" data-open-warmup="true">▶ Avaa 5 minuutin äänenavaus</button>
      </div>
    </article>
  `;
},
  pt: function renderVocalsReferenceHTML_PT() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">A voz humana</span>
        <span class="k-ratio-chip">O primeiro instrumento</span>
      </div>
      <h4>Como a voz humana produz som</h4>
      <p>A voz reúne três sistemas mecânicos e acústicos em um só instrumento vivo. Ao contrário do violão ou da flauta, o seu “corpo” muda de forma em milissegundos e molda ao mesmo tempo altura, volume, harmônicos, vogais e consoantes.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. A fonte de energia (respiração &amp; apoio)</strong> Na inspiração, o <em>diafragma</em> desce e abre espaço para os pulmões. No canto, os músculos do abdômen e entre as costelas regulam uma <em>pressão de ar</em> constante abaixo das pregas vocais (“apoio”), em vez de apertar a garganta.
        </div>
        <div class="physics-fact-item">
          <strong>2. O vibrador (laringe &amp; pregas vocais)</strong> Na laringe há duas <em>pregas vocais</em> elásticas. O ar que passa as aproxima suavemente e as abre em pulsos (100 a 1.000 vezes por segundo, com ajuda do <em>efeito Bernoulli</em>), e surge um zumbido cru, rico em harmônicos.
        </div>
        <div class="physics-fact-item">
          <strong>3. O ressonador (trato vocal &amp; formantes)</strong> A garganta, a boca e a cavidade nasal filtram esse zumbido. A posição da língua, da mandíbula, dos lábios e do palato mole desloca picos de ressonância chamados <em>formantes</em> e transforma um “U” quente em um “I” brilhante.
        </div>
        <div class="physics-fact-item">
          <strong>4. O formante do cantor (~3.000 Hz)</strong> Ao alargar a parte baixa da faringe, vozes líricas treinadas concentram energia em torno de 2,8–3,2 kHz, bem onde o espectro da orquestra enfraquece. Assim, uma única voz de ópera, sem microfone, atravessa com clareza 80 instrumentos!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Ouvir um acorde de coro em vogal</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Registros &amp; técnicas</span>
        <span class="k-ratio-chip">Cores da voz</span>
      </div>
      <h4>Registros vocais &amp; técnicas de canto</h4>
      <p>A voz muda por completo conforme os músculos da laringe que trabalham e conforme vibra a massa inteira das pregas vocais ou só a borda fina:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Voz de peito (registro modal, M1)</strong> A massa inteira das pregas vocais vibra. O som é quente, firme e rico em harmônicos: é o registro natural da fala e a base de força do grave e do médio.
        </div>
        <div class="physics-fact-item">
          <strong>Voz de cabeça &amp; falsete (M2)</strong> As pregas vocais se alongam e afinam, e vibram sobretudo as bordas delicadas. O som é mais leve e flutuante, como uma flauta (voz de cabeça lírica e ligada, ou <em>falsete</em>, mais soproso).
        </div>
        <div class="physics-fact-item">
          <strong>Voz mista (mix / voix mixte)</strong> Faz a ponte sobre a <em>passagem</em> (a quebra de registro). O trabalho equilibrado dos músculos mantém o timbre ligado do grave ao agudo, sem salto repentino.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (pop, teatro musical, gospel)</strong> Leva para o agudo o som cheio da voz de peito, com apoio forte e vogais claras: presença ousada e direta, em geral até cerca de D5–F5 (mulheres) ou A4–C5 (homens).
        </div>
        <div class="physics-fact-item">
          <strong>Vibrato</strong> Uma oscilação natural e relaxada da altura e da intensidade, em torno de 5–7 Hz. Aquece notas longas e ajuda a voz solista a se destacar no conjunto.
        </div>
        <div class="physics-fact-item">
          <strong>Scat &amp; canto harmônico</strong> No jazz, o <em>scat</em> imita solos de sopro com sílabas rítmicas (“shoo-be-doo”). No <em>canto harmônico (difônico)</em>, a língua amplifica com precisão um harmônico sobre um bordão, até soarem duas notas ao mesmo tempo!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Escrita coral (SATB)</span>
        <span class="k-ratio-chip">Vozes &amp; extensões</span>
      </div>
      <h4>Dentro do coro: naipes SATB &amp; extensões vocais</h4>
      <p>Coros mistos do mundo inteiro seguem a formação <strong>SATB</strong>, com o nome dos quatro naipes de cima para baixo. No Brasil, também se escreve SCTB. Grandes coros sinfônicos costumam dividir cada naipe em primeiros (mais agudos) e segundos (mais graves), o que dá oito vozes: <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Soprano (S) • extensão típica C4–C6</strong> A voz mais aguda, de mulheres ou crianças. Em geral leva a melodia, as notas de cima e o brilho cristalino dos acordes.
        </div>
        <div class="physics-fact-item">
          <strong>Contralto (A) • extensão típica F3–E5</strong> A voz feminina grave (ou a de um contratenor). Dá calor ao interior do acorde (3ªs, 7ªs, retardos ricos), bem perto da melodia.
        </div>
        <div class="physics-fact-item">
          <strong>Tenor (T) • extensão típica C3–A4</strong> A voz masculina aguda (muitas vezes escrita em clave de sol, soando uma oitava abaixo!). Liga as metades de cima e de baixo com contracantos líricos ou agudos brilhantes.
        </div>
        <div class="physics-fact-item">
          <strong>Baixo (B) • extensão típica E2–E4</strong> O naipe masculino mais grave e a âncora acústica do coro. Muitas vezes canta a fundamental do acorde. Quando os baixos afinam bem, o resto do acorde se encaixa.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzosoprano, barítono &amp; contratenor</strong> Três vozes intermediárias importantes: <em>mezzo</em> (A3–A5, ponte rica entre soprano e contralto), <em>barítono</em> (G2–G4, a voz masculina mais comum) e <em>contratenor</em> (homem na região do contralto, com falsete ou voz de cabeça bem trabalhados).
        </div>
        <div class="physics-fact-item">
          <strong>Outras formações</strong> <em>Coros femininos ou infantis (SSAA)</em> e <em>coros masculinos (TTBB / barbershop)</em> cantam em harmonias fechadas e cheias de brilho. Grupos modernos <em>a cappella</em> somam percussão vocal (beatbox) no lugar da bateria.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Extensão do soprano</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Extensão do contralto</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Extensão do tenor</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Fundação do baixo</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Afinação &amp; escuta</span>
        <span class="k-ratio-chip">Afinação pura</span>
      </div>
      <h4>Por que um coro a cappella pode soar mais puro que um piano</h4>
      <p>O piano é afinado no <strong>temperamento igual de 12 notas</strong>: suas terças maiores ficam cerca de 14 cents altas (quase um sétimo de semitom), para que as doze tonalidades funcionem. Quem canta não está preso a trastes ou martelos fixos.</p>
      <p>Sem acompanhamento, bons coros se ajustam por instinto às <strong>proporções da afinação pura</strong> (oitava 2:1, quinta 3:2, terça maior 5:4). Assim que a terça maior se encaixa sem batimentos, os harmônicos em comum se reforçam, e o acorde inteiro de repente soa mais cheio e brilhante (o “ring” do barbershop).</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Montar voz por voz (baixo → soprano)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Acorde completo de coro SATB</button>
        <button class="btn-tool" data-open-warmup="true">▶ Abrir o aquecimento vocal de 5 minutos</button>
      </div>
    </article>
  `;
},
  ja: function renderVocalsReferenceHTML_JA() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">人の声</span>
        <span class="k-ratio-chip">最初の楽器</span>
      </div>
      <h4>声はどう生まれる？</h4>
      <p>声は、3つの仕組みを1つにした、生きた楽器です。ギターやフルートと違い、「胴」の形を一瞬で変えられます。高さ、大きさ、倍音の輝き、母音と子音を、同時に作り出しています。</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. 力の源（息と支え）</strong> 息を吸うと<em>横隔膜</em>が下がり、肺が広がります。歌うときは、のどを締める代わりに、おなかと肋間の筋肉が、一定の<em>声門下圧</em>を保ちます（「息の支え」）。
        </div>
        <div class="physics-fact-item">
          <strong>2. 振動するところ（喉頭と声帯）</strong> 喉頭には、弾力のある2枚の<em>声帯</em>があります。流れる息がやさしく閉じたり開いたりさせ（<em>ベルヌーイ効果</em>の働きもあり、1秒に100〜1,000回）、倍音の豊かな元の音を作ります。
        </div>
        <div class="physics-fact-item">
          <strong>3. 共鳴するところ（声道とフォルマント）</strong> のど、口、鼻の空間が、その音を選り分けます。舌、あご、唇、軟口蓋を動かすと、<em>フォルマント</em>と呼ばれる共鳴の山が移り、温かい「ウ」が明るい「イ」に変わります。
        </div>
        <div class="physics-fact-item">
          <strong>4. 歌手のフォルマント（約3,000 Hz）</strong> 訓練を積んだクラシックの歌手は、のどの下のほうを広げて、2.8〜3.2 kHzあたりに力を集めます。オーケストラの音がちょうど弱くなるところなので、マイクのない1人の声が、80人の楽器を越えて届きます！
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ 合唱の母音の和音を聴く</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">声区とテクニック</span>
        <span class="k-ratio-chip">声の色</span>
      </div>
      <h4>声区と歌い方のテクニック</h4>
      <p>のどのどの筋肉が働くか、声帯の全体が振動するか、薄い縁だけが振動するかで、声はまったく変わります。</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>胸声（地声、モーダル、M1）</strong> 声帯の筋肉全体がいっしょに振動します。温かく、しっかりした、倍音の豊かな音で、ふだん話す声であり、低音から中音の力の土台です。
        </div>
        <div class="physics-fact-item">
          <strong>頭声とファルセット（裏声、M2）</strong> 声帯が長く薄くなり、主に薄い縁だけが振動します。軽く、フルートのような、浮かぶ音です（なめらかな頭声、または息の多い<em>ファルセット</em>）。
        </div>
        <div class="physics-fact-item">
          <strong>ミックスボイス</strong> 声区の変わり目（<em>パッサッジョ</em>）をなめらかにつなぎます。筋肉のバランスを保つので、急にひっくり返ることなく、低い音から高い音まで音色がつながります。
        </div>
        <div class="physics-fact-item">
          <strong>ベルティング（ポップス、ミュージカル、ゴスペル）</strong> しっかりした息の支えと明るい母音で、胸声の力強さを高い音域まで運びます。迫力のある、まっすぐな声です。ふつう、女声でD5〜F5、男声でA4〜C5あたりまでです。
        </div>
        <div class="physics-fact-item">
          <strong>ヴィブラート</strong> 力の抜けた、自然な周期的な揺れです（高さと大きさが1秒に約5〜7回）。長い音に温かさを加え、アンサンブルの中でもソロの声がはっきり聞こえます。
        </div>
        <div class="physics-fact-item">
          <strong>スキャットと倍音唱法</strong> ジャズの<em>スキャット</em>は、リズミカルな言葉（「シュビドゥ」）で管楽器のソロをまねます。<em>倍音唱法（ホーミーなど）</em>では、舌の形を細かく整えて、持続音の上の倍音を1つ強め、2つの音が同時に聞こえるようにします！
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">合唱の書き方（混声四部）</span>
        <span class="k-ratio-chip">パートと音域</span>
      </div>
      <h4>合唱の中：混声四部のパートと音域</h4>
      <p>混声合唱は、世界中で<strong>SATB</strong>（混声四部）の並びです。4つの主なパートを上から順に並べた名前です。大きな合唱団では、それぞれのパートをさらに上（I）と下（II）に分けて、8声にすることもあります：<em>SSAATTBB</em>。</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>ソプラノ（S）• 音域の目安 C4〜C6</strong> いちばん高い女声・児童の声。多くは主旋律と、和音のいちばん上の輝きを受け持ちます。
        </div>
        <div class="physics-fact-item">
          <strong>アルト（A）• 音域の目安 F3〜E5</strong> 低めの女声（またはカウンターテナー）。旋律のすぐ下で、和音の内側の温かさ（3度、7度、豊かな掛留）を加えます。
        </div>
        <div class="physics-fact-item">
          <strong>テノール（T）• 音域の目安 C3〜A4</strong> 高い男声（ト音記号で書いて、1オクターブ低く歌うことが多いです！）。歌うような対旋律や輝く高音で、上と下をつなぎます。
        </div>
        <div class="physics-fact-item">
          <strong>バス（B）• 音域の目安 E2〜E4</strong> いちばん低い男声で、合唱を支える土台です。バスの音が和音の根音を決めます。バスの高さが安定すると、残りの和音もぴたりと決まります。
        </div>
        <div class="physics-fact-item">
          <strong>メゾソプラノ、バリトン、カウンターテナー</strong> 大切な中間の声が3つあります。<em>メゾソプラノ</em>（A3〜A5、ソプラノとアルトをつなぐ豊かな声）、<em>バリトン</em>（G2〜G4、男声でいちばん多い声）、<em>カウンターテナー</em>（鍛えたファルセットや頭声で、アルトの音域を歌う男声）です。
        </div>
        <div class="physics-fact-item">
          <strong>そのほかの編成</strong>
          <em>女声合唱（SSAA）</em>や<em>男声合唱（TTBB／バーバーショップ）</em>は、声を近くに集めて、よく響くハーモニーを作ります。今の<em>アカペラ</em>グループは、ドラムの代わりにボイスパーカッションを加えます。
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ ソプラノの音域</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ アルトの音域</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ テノールの音域</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ バスの土台</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">音程を合わせる、聴き合う</span>
        <span class="k-ratio-chip">純正律</span>
      </div>
      <h4>アカペラの合唱が、ピアノより澄んで響くことがあるわけ</h4>
      <p>ピアノは<strong>12平均律</strong>で調律されています。12の調すべてを使えるように、長3度は約14セント（半音のおよそ7分の1）高めです。でも歌う人は、フレットや鍵盤に縛られません。</p>
      <p>伴奏なしで歌うとき、耳のよい合唱団は、自然に<strong>純正な振動比</strong>（オクターブ2:1、5度3:2、長3度5:4）に合わせます。長3度がうなりなく決まった瞬間、共通の倍音が強め合い、和音全体が急に豊かに、明るく花開きます（合唱で「ハモる」と言うのは、まさにこの瞬間です）。</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ 1声ずつ重ねる（バス → ソプラノ）</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ 混声四部の和音</button>
        <button class="btn-tool" data-open-warmup="true">▶ 5分間の発声ウォーミングアップを開く</button>
      </div>
    </article>
  `;
},
  ko: function renderVocalsReferenceHTML_KO() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">사람의 목소리</span>
        <span class="k-ratio-chip">최초의 악기</span>
      </div>
      <h4>목소리는 어떻게 생길까요?</h4>
      <p>목소리는 세 가지 장치가 하나로 된 살아 있는 악기예요. 기타나 플루트와 달리 ‘몸통’의 모양을 순식간에 바꿀 수 있어요. 높이, 크기, 배음의 반짝임, 모음과 자음을 동시에 만들어요.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. 힘의 근원 (호흡과 지지)</strong> 숨을 들이마시면 <em>횡격막</em>이 내려가고 폐가 넓어져요. 노래할 때는 목을 조이는 대신 배와 갈비뼈 사이의 근육이 고른 <em>성문하압</em>을 지켜요(‘호흡 지지’).
        </div>
        <div class="physics-fact-item">
          <strong>2. 떨리는 곳 (후두와 성대)</strong> 후두에는 탄력 있는 <em>성대</em> 두 개가 있어요. 흐르는 숨이 성대를 부드럽게 닫았다 열어서(<em>베르누이 효과</em>도 도와줘요, 1초에 100–1,000번) 배음이 풍부한 바탕 소리를 만들어요.
        </div>
        <div class="physics-fact-item">
          <strong>3. 울리는 곳 (성도와 포먼트)</strong> 목, 입, 코의 공간이 그 소리를 걸러요. 혀, 턱, 입술, 물렁입천장을 움직이면 <em>포먼트</em>라는 공명의 봉우리가 옮겨 가서 따뜻한 ‘우’가 밝은 ‘이’로 바뀌어요.
        </div>
        <div class="physics-fact-item">
          <strong>4. 가수 포먼트 (약 3,000 Hz)</strong> 훈련받은 성악가는 목 아래쪽을 넓혀 2.8–3.2 kHz 부근에 힘을 모아요. 오케스트라 소리가 마침 약해지는 곳이라서, 마이크 없는 한 사람의 목소리가 악기 80대를 넘어 들려요!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ 합창의 모음 화음 듣기</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">성구와 창법</span>
        <span class="k-ratio-chip">목소리의 색</span>
      </div>
      <h4>성구와 노래하는 기법</h4>
      <p>목의 어느 근육이 일하는지, 성대 전체가 떨리는지 얇은 가장자리만 떨리는지에 따라 목소리가 완전히 달라져요.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>흉성 (모달, M1)</strong> 성대 근육 전체가 함께 떨려요. 따뜻하고 단단하고 배음이 풍부해요. 평소 말하는 목소리이고 저음과 중음의 힘이 되는 바탕이에요.
        </div>
        <div class="physics-fact-item">
          <strong>두성과 가성 (팔세토, M2)</strong> 성대가 길고 얇아지고 주로 얇은 가장자리만 떨려요. 가볍고 플루트처럼 떠 있는 소리예요(매끄러운 두성, 또는 숨이 많은 <em>팔세토</em>).
        </div>
        <div class="physics-fact-item">
          <strong>믹스 보이스</strong> 성구가 바뀌는 곳(<em>파사지오</em>)을 매끄럽게 이어 줘요. 근육의 균형을 지켜서 갑자기 뒤집히지 않고 낮은 음부터 높은 음까지 음색이 이어져요.
        </div>
        <div class="physics-fact-item">
          <strong>벨팅 (팝, 뮤지컬, 가스펠)</strong> 든든한 호흡 지지와 밝은 모음으로 흉성의 힘을 높은 음역까지 가져가요. 힘 있고 곧은 소리예요. 대개 여성은 D5–F5, 남성은 A4–C5 부근까지예요.
        </div>
        <div class="physics-fact-item">
          <strong>비브라토</strong> 힘을 뺀, 자연스럽고 규칙적인 흔들림이에요(높이와 크기가 1초에 약 5–7번). 긴 음에 따뜻함을 더하고 앙상블 속에서도 독창이 또렷이 들리게 해요.
        </div>
        <div class="physics-fact-item">
          <strong>스캣과 배음 창법</strong> 재즈의 <em>스캣</em>은 리듬 있는 음절(‘슈비두’)로 관악기 솔로를 흉내 내요. <em>배음 창법 (흐미 등)</em>은 혀의 모양을 섬세하게 맞춰 지속음 위의 배음 하나를 키워서 두 음이 동시에 들리게 해요!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">합창 편성 (혼성 4부)</span>
        <span class="k-ratio-chip">성부와 음역</span>
      </div>
      <h4>합창 속으로: 혼성 4부의 성부와 음역</h4>
      <p>혼성 합창은 세계 어디서나 <strong>SATB</strong>(혼성 4부)로 나뉘어요. 중요한 네 성부를 위에서부터 차례로 늘어놓은 이름이에요. 큰 합창단에서는 성부마다 다시 위(I)와 아래(II)로 나눠 8성부가 되기도 해요: <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>소프라노 (S) • 음역 약 C4–C6</strong> 가장 높은 여성·어린이 목소리예요. 주로 주선율과 화음의 맨 위 반짝임을 맡아요.
        </div>
        <div class="physics-fact-item">
          <strong>알토 (A) • 음역 약 F3–E5</strong> 낮은 여성 목소리(또는 카운터테너)예요. 주선율 바로 아래에서 화음 안쪽의 따뜻함(3음, 7음, 풍성한 걸림음)을 더해요.
        </div>
        <div class="physics-fact-item">
          <strong>테너 (T) • 음역 약 C3–A4</strong> 높은 남성 목소리예요(높은음자리표로 적고 한 옥타브 낮게 부를 때가 많아요!). 노래하는 대선율과 빛나는 고음으로 위아래를 이어 줘요.
        </div>
        <div class="physics-fact-item">
          <strong>베이스 (B) • 음역 약 E2–E4</strong> 가장 낮은 남성 목소리이고 합창을 받치는 바탕이에요. 베이스가 화음의 밑바탕을 정해요. 베이스의 음높이가 안정되면 나머지 화음도 딱 맞아떨어져요.
        </div>
        <div class="physics-fact-item">
          <strong>메조소프라노, 바리톤, 카운터테너</strong> 중요한 중간 목소리가 세 가지 있어요. <em>메조소프라노</em>(A3–A5, 소프라노와 알토를 잇는 풍성한 목소리), <em>바리톤</em>(G2–G4, 남성에게 가장 흔한 목소리), <em>카운터테너</em>(훈련한 팔세토나 두성으로 알토 음역을 부르는 남성)예요.
        </div>
        <div class="physics-fact-item">
          <strong>그 밖의 편성</strong>
          <em>여성 합창 (SSAA)</em>과 <em>남성 합창 (TTBB / 바버숍)</em>은 목소리를 가까이 모아 잘 울리는 화음을 만들어요. 오늘날의 <em>아카펠라</em> 그룹은 드럼 대신 보컬 퍼커션을 더해요.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ 소프라노 음역</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ 알토 음역</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ 테너 음역</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ 베이스의 바탕</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">인토네이션과 서로 듣기</span>
        <span class="k-ratio-chip">순정률</span>
      </div>
      <h4>아카펠라 합창이 피아노보다 맑게 울리기도 하는 까닭</h4>
      <p>피아노는 <strong>12평균율</strong>로 조율해요. 12개 조를 모두 쓸 수 있도록 장3도가 약 14센트(반음의 7분의 1쯤) 높아요. 하지만 노래하는 사람은 프렛이나 건반에 매이지 않아요.</p>
      <p>반주 없이 부를 때 귀가 좋은 합창단은 저절로 <strong>순정한 진동 비율</strong>(옥타브 2:1, 5도 3:2, 장3도 5:4)에 맞춰요. 장3도가 맥놀이 없이 딱 맞는 순간, 함께 지닌 배음이 서로를 키워서 화음 전체가 갑자기 풍성하고 밝게 피어나요.</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ 한 성부씩 쌓기 (베이스 → 소프라노)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ 혼성 4부 화음</button>
        <button class="btn-tool" data-open-warmup="true">▶ 5분 목 풀기 열기</button>
      </div>
    </article>
  `;
},
  hu: function renderVocalsReferenceHTML_HU() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Az emberi hang</span>
        <span class="k-ratio-chip">Az első hangszer</span>
      </div>
      <h4>Hogyan működik az emberi hang?</h4>
      <p>Az énekhang három mechanikai-akusztikai rendszert egyesít egyetlen testben. A gitárral vagy a fuvolával ellentétben a „háza” rugalmas: ezredmásodpercek alatt egyszerre változtathatjuk a hangmagasságot, a hangerőt, a felhangtartalmat és a beszédhangokat (magán- és mássalhangzókat).</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. A motor (légzés és támasz)</strong>
          Belégzéskor a <em>rekeszizom</em> kupolája lesüllyed, és helyet teremt a tüdőnek. Énekléskor a has- és a bordaközi izmok adagolva szabályozzák a <em>hangrés alatti légnyomást</em> („légtámasz”), a torok összeszorítása nélkül.
        </div>
        <div class="physics-fact-item">
          <strong>2. A hangkeltő (gége és hangrés)</strong>
          A gégében két <em>hangszalag</em> feszül. Az alulról érkező légnyomás szétnyitja, a feszülésük és a <em>Bernoulli-hatás</em> pedig újra zárja őket (másodpercenként 100–1000-szer). Így felhangokban gazdag nyers jel keletkezik.
        </div>
        <div class="physics-fact-item">
          <strong>3. A rezonátor (toldalékcső és formánsok)</strong>
          A garat, a száj- és az orrüreg megszűri ezt a nyers jelet. A nyelvvel, az állkapoccsal, az ajkakkal és a lágy szájpaddal <em>formánsokat</em> (rezonanciacsúcsokat) tolunk el: így különböztetjük meg a sötét „u”-t a világos „i”-től.
        </div>
        <div class="physics-fact-item">
          <strong>4. Az énekesformáns (~3000 Hz)</strong>
          A mély garat tágításával a képzett klasszikus hangok 2,8–3,2 kHz köré gyűjtik az energiát. Mivel a zenekar ebben a sávban halkul, egy operaénekes szólóhangja teljesen erősítés nélkül is áthatol 80 hangszeren!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Magánhangzós hangzás akkordként</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Regiszterek és technikák</span>
        <span class="k-ratio-chip">Hangszínek</span>
      </div>
      <h4>Hangregiszterek és énektechnikák</h4>
      <p>Attól függően, hogy mely izmok mennyire feszítik a hangszalagokat, és hogy teljes izomtömegük vagy csak a finom nyálkahártyaszéleik rezegnek, alapvetően megváltozik a hang karaktere:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Mellhang (modális regiszter, M1)</strong>
          A hangszalagok teljes tömege együtt rezeg. Az eredmény meleg, földelt, felhanggazdag hang – ez a szokásos beszédhangunk és az erő alapja a mély és középső fekvésben.
        </div>
        <div class="physics-fact-item">
          <strong>Fejhang és falzett (M2)</strong>
          A hangszalagok megnyúlnak és elvékonyodnak; főleg a finom széleik rezegnek. Könnyebb, lebegőbb, fuvolaszerűbb (férfiaknál elkülönülő <em>falzettként</em>, nőknél zökkenőmentesen lírai fejhangként).
        </div>
        <div class="physics-fact-item">
          <strong>Kevert hang (mix / voix mixte)</strong>
          Áthidalja a <em>passaggiót</em> (a mell- és a fejregiszter közötti váltási pontot). Kiegyensúlyozott izomfeszüléssel az átmenet végig szilárd, hirtelen átbillenés nélkül.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (pop, musical, gospel)</strong>
          A mellhang uralmának meghosszabbítása a magasabb fekvésbe, erős törzstámasszal és igazított magánhangzókkal – hangos, közvetlen, erős jelenlétű – többnyire kb. d²–f²-ig (nők), illetve a¹–c²-ig (férfiak).
        </div>
        <div class="physics-fact-item">
          <strong>Vibrató</strong>
          A frekvencia és a hangerő természetes, szabályos ingadozása, nagyjából 5–7 Hz-cel, ellazult torokkal. Melegséget ad a hosszú hangoknak, és könnyebben kihallhatóvá teszi az énekest az együttesből.
        </div>
        <div class="physics-fact-item">
          <strong>Scat és felhangéneklés</strong>
          A <em>scat</em> (jazz) ritmikus szótagokkal („shoo-be-doo”) fúvósszólókat utánoz. <em>Felhangénekléskor</em> a szájüreg egy mély alaphang fölött olyan hegyes rezonanciákat formál, hogy a felhangok második, fütyülő dallamként hallhatóvá válnak!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Kórusletét (SATB)</span>
        <span class="k-ratio-chip">Hangfajok és felépítés</span>
      </div>
      <h4>Hogyan oszlik fel egy kórus: SATB és hangfajok</h4>
      <p>A vegyes karok világszerte szokásos összeállítása az <strong>SATB</strong> – a négy fő szólam nevéből, felülről lefelé. Nagyobb kórusokban mind a négy csoportot gyakran tovább osztják I-re (magasabb, világosabb) és II-re (mélyebb, sötétebb), így nyolcszólamú lesz: <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Szoprán (S) • terjedelem kb. c¹–c³</strong>
          A legmagasabb női vagy fiúhang. Többnyire a fődallamot viszi, a felső szólamokat vezeti, és ragyogást, fényt ad az akkordnak.
        </div>
        <div class="physics-fact-item">
          <strong>Alt (A) • terjedelem kb. f–e²</strong>
          A mély női hang (vagy mély fiú-, illetve kontratenorfekvés). A harmónia szívét adja (terceket, szeptimeket, súrlódó késleltetéseket), és tömöríti a hangzást a szoprán alatt.
        </div>
        <div class="physics-fact-item">
          <strong>Tenor (T) • terjedelem kb. c–a¹</strong>
          A magas férfihang (egy oktávval mélyebben szól, mint ahogy gyakran violinkulcsban írják!). Összeköti a férfi- és a női regisztert, lírai ellendallamokat vagy ragyogó csúcshangokat énekel.
        </div>
        <div class="physics-fact-item">
          <strong>Basszus (B) • terjedelem kb. E–e¹</strong>
          A legmélyebb férfihang, a kórus akusztikai alapja. A basszus adja meg a harmónia alaphangját – ha a basszus tisztán intonál, minden más szólam a helyére kattan fölötte.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzoszoprán, bariton és kontratenor</strong>
          Három fontos köztes hangfaj: <em>mezzoszoprán</em> (a–a², meleg, a szoprán és az alt között), <em>bariton</em> (G–g¹, a leggyakoribb férfihang a tenor és a basszus között) és <em>kontratenor</em> (férfi altfekvés képzett falzettel).
        </div>
        <div class="physics-fact-item">
          <strong>További kórusfajták</strong>
          A <em>női kar (SSAA)</em> és a <em>férfikar (TTBB / barbershop)</em> szűkebb fekvésben énekel, különösen sűrű felhang-összeolvadással. Az egynemű kar a magyar kóruskultúra egyik legfontosabb hagyománya. A modern <em>a cappella popban</em> a dobot egy ütőhangszert utánzó énekes (beatbox) helyettesíti.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Szoprán fekvés</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Alt fekvés</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Tenor fekvés</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Basszusalap</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Intonáció és hallás</span>
        <span class="k-ratio-chip">Tiszta hangolás</span>
      </div>
      <h4>Miért tisztább az a cappella kórus, mint a zongora</h4>
      <p>A zongorát <strong>egyenletesen temperált</strong> módon hangolják: nagy tercei nagyjából 14 centtel (körülbelül egy hetednyi félhanggal) magasabbak a tisztánál, hogy mind a tizenkét hangnemben játszani lehessen. Az énekeseket azonban nem kötik rögzített billentyűk.</p>
      <p>Ha a kórus hangszer nélkül énekel, a szólamok maguktól a természetes, <strong>tiszta frekvenciaarányokhoz</strong> (oktáv 2:1, kvint 3:2, nagy terc 5:4) igazodnak. Amint egy terc valóban lebegés nélkül, tisztán szól, a közös felhangok erősítik egymást – a kórus hirtelen nyugodtabban, teltebben és ragyogóbban szól. Erre épül Kodály kétszólamú énekgyakorlatainak tiszta intonációja is.</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ A szólamok felépülése (basszus → szoprán)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Teljes SATB-kórushangzás</button>
        <button class="btn-tool" data-open-warmup="true">▶ Az „Éneklés” terület megnyitása</button>
      </div>
    </article>
  `;
}
});
