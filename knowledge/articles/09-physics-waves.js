// Lauscher • Wissen – articles/09-physics-waves
"use strict";

registerArticle({
  id: "art-physics-waves",
  icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 12c2.5-6 5.5-6 8 0s5.5 6 8 0 3.5-3 4-2\"/></svg>",
  badgeClass: "badge-sage",
  title: text({
    "de": "Konsonanz & Dissonanz: Wenn Luftwellen tanzen",
    "en": "Consonance & Dissonance: Dancing Sound Waves",
    "fr": "Consonance & Dissonance : la danse des ondes",
    "es": "Consonancia y disonancia: la danza de las ondas",
    "it": "Consonanza e dissonanza: la danza delle onde",
    "nl": "Consonantie & dissonantie: dansende geluidsgolven",
    "da": "Konsonans og dissonans: Når lydbølger danser",
    "no": "Konsonans og dissonans: Når lydbølger danser",
    "pl": "Konsonans i dysonans: taniec fal dźwiękowych",
    "cs": "Konsonance a disonance: když tančí vzduchové vlny",
    "tr": "Konsonans ve disonans: dalgaların dansı",
    "uk": "Консонанс і дисонанс: танець звукових хвиль",
    "ur": "ہم آہنگی اور تنافر: ناچتی آواز کی موجیں",
    "ar": "الائتلاف والتنافر: رقص الموجات الصوتية",
    sv: "Konsonans & dissonans: ljudvågor som dansar",
    el: "Συμφωνία και διαφωνία: ηχητικά κύματα που χορεύουν",
    fi: "Konsonanssi ja dissonanssi: tanssivat ääniaallot",
    pt: "Consonância e dissonância: ondas sonoras que dançam",
    ja: "協和と不協和：踊る音の波",
    ko: "협화와 불협화: 공기의 물결이 춤출 때",
    hu: "Konszonancia és disszonancia: amikor a léghullámok táncolnak"
  }),
  subtitle: text({
    "de": "Vom Spektrum über die kritische Bandbreite bis zur Magie des Kontexts",
    "en": "From ratio simplicity to critical bandwidth and musical context",
    "fr": "Des rapports numériques simples aux bandes critiques de l’oreille interne",
    "es": "De las proporciones numéricas sencillas a las bandas críticas del oído interno",
    "it": "Dai rapporti numerici semplici alle bande critiche dell’orecchio interno",
    "nl": "Van eenvoudige verhoudingen tot kritische bandbreedte en muzikale context",
    "da": "Fra frekvensforhold og kritisk båndbredde til kontekstens magi",
    "no": "Fra frekvensforhold og kritisk båndbredde til kontekstens magi",
    "pl": "Od prostych proporcji liczbowych do pasma krytycznego ucha i kontekstu",
    "cs": "Od spektra přes kritické pásmo až po kouzlo kontextu",
    "tr": "Basit sayı oranlarından iç kulaktaki kritik bantlara",
    "uk": "Від простих числових відношень до критичної смуги слуху та контексту",
    "ur": "نسبتوں کی سادگی سے اندرونی کان اور موسیقی کے سیاق تک",
    "ar": "من بساطة النسب إلى عرض النطاق الحرج والسياق الموسيقي",
    sv: "Från enkla talförhållanden till kritisk bandbredd och musikaliskt sammanhang",
    el: "Από τις απλές αναλογίες ως το κρίσιμο εύρος ζώνης και τα μουσικά συμφραζόμενα",
    fi: "Yksinkertaisista lukusuhteista kriittiseen kaistaan ja musiikilliseen yhteyteen",
    pt: "Das proporções simples à banda crítica e ao contexto musical",
    ja: "比率の単純さから、臨界帯域、音楽の前後関係まで",
    ko: "협화의 스펙트럼부터 임계 대역, 맥락의 마법까지",
    hu: "A spektrumtól a kritikus sávszélességen át az összefüggés varázsáig"
  }),
  tag: text({
    "de": "Physik & Akustik",
    "en": "Physics & Acoustics",
    "fr": "Physique & Acoustique",
    "es": "Física & acústica",
    "it": "Fisica & acustica",
    "nl": "Natuurkunde & akoestiek",
    "da": "Fysik og akustik",
    "no": "Fysikk og akustikk",
    "pl": "Fizyka i akustyka",
    "cs": "Fyzika a akustika",
    "tr": "Fizik & akustik",
    "uk": "Фізика й акустика",
    "ur": "فزکس اور صوتیات",
    "ar": "الفيزياء والصوتيات",
    sv: "Fysik & akustik",
    el: "Φυσική και ακουστική",
    fi: "Fysiikka ja akustiikka",
    pt: "Física e acústica",
    ja: "物理と音響",
    ko: "물리와 음향",
    hu: "Fizika és akusztika"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Physik &amp; Psychoakustik</span>
        <h2>Dissonanz heißt nicht „falsch“ – sondern Spannung!</h2>
        <p class="article-lead">
          Oft denkt man bei <strong>Konsonanz</strong> an „hübsch“ und bei <strong>Dissonanz</strong> an „falsch“. In Wahrheit sind beide die zwei Pole, die Musik überhaupt erst erzählerisch machen: Konsonanz ist das <em>Ankommen und Ausruhen</em>, Dissonanz ist der <em>Aufbruch, Reiz und Motor</em> hin zum nächsten Klang.
        </p>

        <div class="article-highlight-box">
          <h4>Kurztest: Spannung braucht Erlösung</h4>
          <p>Höre einmal eine Akkordfolge, die nur in reiner Ruhe verharrt – und direkt daneben eine Vorhalt-Reibung, die sich erlösend entlädt:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Nur Konsonanz (statisch)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Mit Reibung → Auflösung</button>
          </div>
        </div>

        <h3>1. Kein Schwarz-Weiß: Das 4-Stufen-Spektrum</h3>
        <p>
          Schon Pythagoras entdeckte an der geteilten Saite: Je kleiner die ganzen Zahlen eines Frequenzverhältnisses sind, desto stärker verschmelzen zwei Töne zu einer Einheit. Die Musiktheorie unterscheidet dabei vier feine Abstufungen:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Perfekte Konsonanz (Maximale Verschmelzung)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Oktave (2:1), Quinte (3:2) &amp; Quarte (4:3): So glatt und stabil, dass man kaum noch zwei getrennte Stimmen heraushört – ideal für Powerchords, offene Bordun-Klänge oder Schlussakkorde.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Oktave (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Quinte (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Quarte (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Unvollkommene Konsonanz (Warm &amp; Farbig)</span>
              <span>5:4 · 6:5 · 5:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Große &amp; kleine Terz sowie Sexten: Genug Eigenständigkeit, um Dur- und Moll-Farben lebendig zu machen. Fun-Fact: Im frühen Mittelalter galten Terzen noch als Dissonanz – erst in der Renaissance wurden sie zur Herzstück-Konsonanz!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ Gr. Terz (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ Kl. Terz (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ Gr. Sexte (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Milde Dissonanz (Weicher Reiz &amp; Fluss)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">Große Sekunde und kleine Septime erzeugen einen angenehmen, beweglichen Reibungsdruck – unverzichtbar für Jazz-Septakkorde, Blues und moderne Balladen.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ Gr. Sekunde (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ Kl. Septime (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Scharfe Dissonanz (Hohe Energie &amp; Rauigkeit)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">Kleine Sekunde, große Septime und Tritonus prallen mit schnellen Schwebungen aufeinander – wie der weiße Hai im Wasser oder der Leitton direkt vor seiner Erlösung.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Tritonus (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ Gr. Septime (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ Kl. Sekunde (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Was passiert dabei biologisch im Innenohr?</h3>
        <ul class="article-steps-list">
          <li><strong>Kritische Bandbreite (Cochlea):</strong> Auf unserer Hörschnecke (Basilarmembran) liegen die Rezeptoren für verschiedene Frequenzen nebeneinander. Liegen zwei Töne zu eng zusammen (unter ca. 15–20 % Frequenzabstand), geraten genau dieselben Haarzellen gleichzeitig in Stress – wir empfinden ein raues Flattern („Rauigkeit“).</li>
          <li><strong>Der Bass-Effekt (Lower Interval Limit):</strong> Im tiefen Bass rücken die Hertz-Abstände extrem nah zusammen! Zwischen <code>C2</code> (65 Hz) und <code>E2</code> (82 Hz) liegen nur 17 Hz – die eigentlich „freundliche“ Große Terz fällt dort ins selbe kritische Band und beginnt zu matschen. In der Mittellage (<code>C4 + E4</code>, über 67 Hz Abstand) klingt dasselbe Intervall strahlend klar.</li>
          <li><strong>Reibende Obertöne (Helmholtz-Effekt):</strong> Jeder natürliche Ton bringt leise Obertöne mit. Bei <code>C4 + H4</code> (Große Septime) ist der 1. Oberton von C4 das <code>C5</code> – und das reibt nur einen einzigen Halbton über dem <code>H4</code>!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Eng &amp; rau (Tiefes Register)</h5>
            <p>Zwei Töne drängen sich ins selbe kritische Band im Innenohr:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ Gr. Terz im Bass (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ Kl. Sekunde im Bass (C2+Des2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Klar &amp; aufgelöst (Mitte / Weit)</h5>
            <p>Dasselbe Intervall in höherer oder weiter Lage trennt sich sauber auf:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ Gr. Terz in Mitte (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Weit gespannt (C3+Des5)</button>
          </div>
        </div>

        <h3>3. Kontext-Magie: Wie ein Akkord Reibung in Glanz verwandelt</h3>
        <p>
          Ob ein Ton scharf oder zauberhaft wirkt, entscheidet nicht nur die Physik, sondern auch dein musikalisches Gedächtnis und die Begleittöne. Spiele zwei Töne isoliert – und höre dann exakt dasselbe Intervall eingebettet in einen vollen Akkord:
        </p>

        <div class="article-highlight-box">
          <h4>Experiment: Die Große Septime C + H (15 : 8)</h4>
          <p>Allein gespielt reibt <strong>C4 + H4</strong> spitz am Ohr. Legt man aber E4 und G4 dazwischen (<strong>Cmaj7</strong>), hört unser Gehirn einen warmen, stimmigen Akkord – die Schärfe verwandelt sich in goldenen Jazz-Glanz!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Isoliert: C4 + H4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ Im Kontext: Cmaj7 (C–E–G–H)</button>
          </div>
        </div>
      </div>
    `,
    en: `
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
              <span>5:4 · 6:5 · 5:3</span>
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
          <li><strong>The Low-End Mud Trap (Lower Interval Limit):</strong> In the deep bass, frequencies sit much closer in raw Hertz! Between <code>C2</code> (65 Hz) and <code>E2</code> (82 Hz) there’s only 17 Hz — so a normally “sweet” Major 3rd blurs into the same critical band and sounds muddy. Move up to the middle register (<code>C4 + E4</code>, 67 Hz apart) and it blooms cleanly.</li>
          <li><strong>Clashing Overtones (Helmholtz Effect):</strong> Every natural tone carries softer overtones. In <code>C4 + B4</code> (Major 7th), the 1st harmonic of C4 is <code>C5</code> — grinding just one semitone above <code>B4</code>!</li>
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
    `,
    fr: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Physique &amp; Psychoacoustique</span>
        <h2>La dissonance n’est pas « fausse » — c’est le mouvement vers l’avant !</h2>
        <p class="article-lead">
          Beaucoup de débutants pensent que <strong>consonance</strong> signifie « joli » et <strong>dissonance</strong> « cassé ». En réalité, ce sont le yin et le yang du récit musical : la consonance incarne le <em>repos et l’arrivée</em>, la dissonance est <em>l’élan, l’épice et le désir</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Test express : la tension a besoin d’une résolution</h4>
          <p>Écoute d’abord une consonance statique, puis une friction suspendue qui se libère vers le foyer :</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Consonance pure uniquement (Statique)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Friction → Résolution</button>
          </div>
        </div>

        <h3>1. Pas tout noir ou blanc : le spectre à 4 degrés</h3>
        <p>
          Pythagore l’avait déjà mesuré sur une corde tendue : plus les entiers d’un rapport de fréquences sont petits, plus les deux sons fusionnent doucement. La théorie classe les intervalles selon quatre nuances :
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Consonance parfaite (Fusion totale)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Octave (2:1), Quinte juste (3:2) &amp; Quarte juste (4:3) : si pures et verrouillées qu’on croit entendre un seul son — taillées pour les power chords, bourdons et cadences finales.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Octave (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Quinte (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Quarte (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Consonance imparfaite (Chaude &amp; colorée)</span>
              <span>5:4 · 6:5 · 5:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Tierces et sixtes majeures ou mineures : assez distinctes pour rayonner d’une émotion majeure ou mineure. Anecdote : au Moyen Âge, on classait encore les tierces parmi les dissonances avant que la Renaissance en fasse le cœur de l’harmonie !</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ 3ce maj (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ 3ce min (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ 6te maj (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Dissonance douce (Souplesse &amp; Soul)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">Seconde majeure et septième mineure apportent un frottement souple et mobile — indispensable au blues, au R&amp;B soul et aux accords de 7e jazz.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ 2de maj (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ 7e min (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Dissonance marquée (Haute tension &amp; rugosité)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">Seconde mineure, septième majeure et triton s’entrechoquent en battements rapides — comme le requin des Dents de la mer ou une sensible tendue vers la tonique.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Triton (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ 7e maj (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ 2de min (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Ce qui se passe biologiquement dans ton oreille</h3>
        <ul class="article-steps-list">
          <li><strong>Bande critique (Cochlée) :</strong> Sur la membrane basilaire de l’oreille interne, les capteurs de fréquences sont alignés. Quand deux sons se rapprochent à moins de 15–20 % d’écart en Hz, ils excitent les mêmes cellules ciliées en même temps, produisant une sensation de « rugosité ».</li>
          <li><strong>Le piège du grave (Lower Interval Limit) :</strong> Dans les basses fréquences, les valeurs en Hertz sont très rapprochées ! Entre <code>Do2</code> (65 Hz) et <code>Mi2</code> (82 Hz), il n’y a que 17 Hz : une tierce majeure habituellement « douce » brouille la même bande critique et sonne boueuse. Monte au médium (<code>Do4 + Mi4</code>, 67 Hz d’écart) et elle s’épanouit aussitôt !</li>
          <li><strong>Harmoniques qui se frottent (effet Helmholtz) :</strong> Chaque note naturelle porte des harmoniques plus aigus. Dans <code>Do4 + Si4</code> (7e majeure), le 2e harmonique de Do4 est <code>Do5</code> — à un demi-ton seulement au-dessus de <code>Si4</code> !</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Serré &amp; trouble (Registre grave)</h5>
            <p>Deux hauteurs se compressent dans la même bande critique de l’oreille :</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ 3ce majeure grave (Do2+Mi2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ 2de mineure grave (Do2+Réb2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Ouvert &amp; limpide (Médium / Écarté)</h5>
            <p>Le même intervalle devient cristallin dès qu’on le monte ou l’aère :</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ 3ce majeure médium (Do4+Mi4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Redoublé espacé (Do3+Réb5)</button>
          </div>
        </div>

        <h3>3. Magie du contexte : transformer la friction en éclat</h3>
        <p>
          Qu’une hauteur paraisse acide ou somptueuse dépend autant de son entourage harmonique que de la physique brute. Écoute deux notes nues, puis ce exactement même intervalle habillé d’un accord :
        </p>

        <div class="article-highlight-box">
          <h4>Expérience : la Septième majeure Do + Si (15 : 8)</h4>
          <p>À nu, <strong>Do4 + Si4</strong> frotte vivement. Glisse Mi4 et Sol4 au milieu (formant <strong>DoMaj7</strong>), et ton oreille entend un soutien d’harmoniques qui change le frottement en douceur jazz dorée !</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Isolé : Do4 + Si4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ En contexte : DoMaj7 (Do–Mi–Sol–Si)</button>
          </div>
        </div>
      </div>
    `,
    es: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Física &amp; psicoacústica</span>
        <h2>La disonancia no es «incorrecta»: ¡es el movimiento hacia delante!</h2>
        <p class="article-lead">
          Muchos principiantes creen que <strong>consonancia</strong> significa «bonito» y <strong>disonancia</strong>, «roto». En realidad son el yin y el yang del relato musical: la consonancia encarna el <em>reposo y la llegada</em>; la disonancia es <em>el impulso, la especia y el deseo</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Prueba exprés: la tensión necesita una resolución</h4>
          <p>Escucha primero una consonancia estática y luego una fricción suspendida que se libera hacia el hogar:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Solo consonancia pura (estática)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Fricción → resolución</button>
          </div>
        </div>

        <h3>1. No todo es blanco o negro: el espectro de 4 grados</h3>
        <p>
          Pitágoras ya lo midió en una cuerda tensada: cuanto más pequeños son los enteros de una proporción de frecuencias, con más suavidad se funden los dos sonidos. La teoría clasifica los intervalos según cuatro matices:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Consonancia perfecta (fusión total)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Octava (2:1), quinta justa (3:2) &amp; cuarta justa (4:3): tan puras y encajadas que parece oírse un solo sonido; hechas a medida para power chords, bordones y cadencias finales.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Octava (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Quinta (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Cuarta (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Consonancia imperfecta (cálida &amp; colorida)</span>
              <span>5:4 · 6:5 · 5:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Terceras y sextas mayores o menores: lo bastante distintas para irradiar una emoción mayor o menor. Anécdota: en la Edad Media las terceras aún se clasificaban como disonancias, ¡hasta que el Renacimiento las convirtió en el corazón de la armonía!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ 3.ª may (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ 3.ª men (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ 6.ª may (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Disonancia suave (flexibilidad &amp; soul)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">La segunda mayor y la séptima menor aportan un roce flexible y móvil: imprescindible en el blues, el R&amp;B soul y los acordes de séptima del jazz.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ 2.ª may (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ 7.ª men (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Disonancia marcada (alta tensión &amp; aspereza)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">La segunda menor, la séptima mayor y el tritono chocan en batimientos rápidos: como el tiburón de «Tiburón» o una sensible tensa hacia la tónica.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Tritono (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ 7.ª may (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ 2.ª men (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Lo que ocurre biológicamente en tu oído</h3>
        <ul class="article-steps-list">
          <li><strong>Banda crítica (cóclea):</strong> En la membrana basilar del oído interno, los sensores de frecuencia están alineados. Cuando dos sonidos se acercan a menos de un 15–20 % de diferencia en Hz, excitan a la vez las mismas células ciliadas y producen una sensación de «aspereza».</li>
          <li><strong>La trampa del grave (Lower Interval Limit):</strong> ¡En las frecuencias bajas los valores en hercios están muy juntos! Entre <code>Do2</code> (65 Hz) y <code>Mi2</code> (82 Hz) solo hay 17 Hz: una tercera mayor normalmente «suave» enturbia la misma banda crítica y suena embarrada. Súbela al registro medio (<code>Do4 + Mi4</code>, 67 Hz de diferencia) ¡y florece al instante!</li>
          <li><strong>Armónicos que rozan (efecto Helmholtz):</strong> Cada nota natural lleva armónicos más agudos. En <code>Do4 + Si4</code> (7.ª mayor), el 2.º armónico de Do4 es <code>Do5</code>: ¡solo un semitono por encima de <code>Si4</code>!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Apretado &amp; turbio (registro grave)</h5>
            <p>Dos alturas se comprimen en la misma banda crítica del oído:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ 3.ª mayor grave (Do2+Mi2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ 2.ª menor grave (Do2+Reb2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Abierto &amp; nítido (registro medio / separado)</h5>
            <p>El mismo intervalo se vuelve cristalino en cuanto se sube o se abre:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ 3.ª mayor media (Do4+Mi4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Compuesto y separado (Do3+Reb5)</button>
          </div>
        </div>

        <h3>3. La magia del contexto: convertir la fricción en brillo</h3>
        <p>
          Que una altura parezca ácida o suntuosa depende tanto de su entorno armónico como de la física pura. Escucha dos notas desnudas y luego exactamente el mismo intervalo vestido con un acorde:
        </p>

        <div class="article-highlight-box">
          <h4>Experimento: la séptima mayor Do + Si (15 : 8)</h4>
          <p>Desnudo, <strong>Do4 + Si4</strong> roza con fuerza. Desliza Mi4 y Sol4 en medio (formando <strong>DoMaj7</strong>) y tu oído oye un apoyo de armónicos que convierte el roce en una dorada suavidad jazzística.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Aislado: Do4 + Si4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ En contexto: DoMaj7 (Do–Mi–Sol–Si)</button>
          </div>
        </div>
      </div>
    `,
    it: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Fisica &amp; psicoacustica</span>
        <h2>La dissonanza non è «sbagliata»: è il movimento in avanti!</h2>
        <p class="article-lead">
          Molti principianti credono che <strong>consonanza</strong> significhi «bello» e <strong>dissonanza</strong> «rotto». In realtà sono lo yin e lo yang del racconto musicale: la consonanza incarna il <em>riposo e l’approdo</em>; la dissonanza è <em>la spinta, la spezia e il desiderio</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Test lampo: la tensione ha bisogno di una risoluzione</h4>
          <p>Ascolta prima una consonanza statica e poi un attrito sospeso che si scioglie verso casa:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Solo consonanza pura (statica)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Attrito → risoluzione</button>
          </div>
        </div>

        <h3>1. Non è tutto bianco o nero: lo spettro a 4 gradi</h3>
        <p>
          Pitagora lo misurò già su una corda tesa: più piccoli sono i numeri interi di un rapporto di frequenze, più morbidamente si fondono i due suoni. La teoria classifica gli intervalli in quattro sfumature:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Consonanza perfetta (fusione totale)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Ottava (2:1), quinta giusta (3:2) &amp; quarta giusta (4:3): così pure e incastrate da sembrare un solo suono; fatte apposta per power chord, bordoni e cadenze finali.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Ottava (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Quinta (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Quarta (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Consonanza imperfetta (calda &amp; colorata)</span>
              <span>5:4 · 6:5 · 5:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Terze e seste maggiori o minori: abbastanza distinte da irradiare un’emozione maggiore o minore. Curiosità: nel Medioevo le terze erano ancora classificate come dissonanze, finché il Rinascimento le trasformò nel cuore dell’armonia!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ 3ª magg. (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ 3ª min. (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ 6ª magg. (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Dissonanza morbida (elasticità &amp; soul)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">La seconda maggiore e la settima minore offrono uno sfregamento elastico e mobile: indispensabile nel blues, nel soul R&amp;B e negli accordi di settima del jazz.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ 2ª magg. (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ 7ª min. (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Dissonanza marcata (alta tensione &amp; asprezza)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">La seconda minore, la settima maggiore e il tritono si scontrano in battimenti rapidi: come lo squalo di «Lo squalo» o una sensibile tesa verso la tonica.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Tritono (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ 7ª magg. (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ 2ª min. (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Che cosa succede biologicamente nel tuo orecchio</h3>
        <ul class="article-steps-list">
          <li><strong>Banda critica (coclea):</strong> Sulla membrana basilare dell’orecchio interno, i sensori di frequenza sono disposti in fila. Quando due suoni si avvicinano a meno di circa il 15–20% di differenza in Hz, stimolano contemporaneamente le stesse cellule ciliate generando una sensazione di «asprezza».</li>
          <li><strong>La trappola del registro grave (Lower Interval Limit):</strong> Nelle frequenze basse i valori in hertz sono vicinissimi! Tra <code>Do2</code> (65 Hz) e <code>Mi2</code> (82 Hz) ci sono solo 17 Hz: una terza maggiore di solito «morbida» affolla la stessa banda critica e suona fangosa. Portala nel registro medio (<code>Do4 + Mi4</code>, 67 Hz di scarto) e sboccia all’istante!</li>
          <li><strong>Armonici che sfregano (effetto Helmholtz):</strong> Ogni nota naturale porta con sé armonici più acuti. In <code>Do4 + Si4</code> (7ª maggiore), il 2° armonico di Do4 è <code>Do5</code>: appena un semitono sopra <code>Si4</code>!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Stretto &amp; torbido (registro grave)</h5>
            <p>Due altezze si comprimono nella stessa banda critica dell’orecchio:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ 3ª maggiore grave (Do2+Mi2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ 2ª minore grave (Do2+Re♭2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Aperto &amp; nitido (registro medio / distanziato)</h5>
            <p>Lo stesso intervallo diventa cristallino appena si sale o lo si apre:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ 3ª maggiore media (Do4+Mi4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Composto e distanziato (Do3+Re♭5)</button>
          </div>
        </div>

        <h3>3. La magia del contesto: trasformare l’attrito in splendore</h3>
        <p>
          Il fatto che un’altezza risulti aspra o sontuosa dipende tanto dal suo ambiente armonico quanto dalla fisica pura. Ascolta due note nude e poi esattamente lo stesso intervallo vestito con un accordo:
        </p>

        <div class="article-highlight-box">
          <h4>Esperimento: la settima maggiore Do + Si (15 : 8)</h4>
          <p>Nudo, <strong>Do4 + Si4</strong> sfrega con forza. Infila Mi4 e Sol4 in mezzo (formando <strong>Cmaj7</strong>) e il tuo orecchio percepisce un sostegno di armonici che trasforma l’attrito in una dorata morbidezza jazzistica.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Isolato: Do4 + Si4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ Nel contesto: Cmaj7 (Do–Mi–Sol–Si)</button>
          </div>
        </div>
      </div>
    `,
    nl: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Natuurkunde &amp; psychoakoestiek</span>
        <h2>Dissonantie betekent niet “fout” — maar voorwaartse spanning!</h2>
        <p class="article-lead">
          Veel beginners zien <strong>consonantie</strong> als “mooi” en <strong>dissonantie</strong> als “vals”. In werkelijkheid zijn ze de yin en yang van muzikale zeggingskracht: consonantie staat voor <em>aankomen en uitrusten</em>, terwijl dissonantie de <em>aandrijving, prikkeling en het verlangen</em> naar het volgende geluid is.
        </p>

        <div class="article-highlight-box">
          <h4>Snelle luistertest: spanning vraagt om ontlading</h4>
          <p>Luister eerst naar pure, statische consonantie — en hoor daarna hoe zwevende wrijving zich zuiver oplost naar rust:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Alleen consonantie (statisch)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Wrijving → oplossing</button>
          </div>
        </div>

        <h3>1. Niet zwart-wit: het spectrum in 4 niveaus</h3>
        <p>
          Pythagoras ontdekte het al op een verdeelde snaar: hoe kleiner de gehele getallen in een frequentieverhouding, hoe naadlozer twee tonen samensmelten. De muziektheorie deelt intervallen in vier levendige gradaties in:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Perfecte consonantie (volledige versmelting)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Rein octaaf (2:1), reine kwint (3:2) &amp; reine kwart (4:3): zo zuiver en stabiel dat je bijna één samengestelde klank hoort — ideaal voor powerchords, bourdons en open slotakkoorden.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Octaaf (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Kwint (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Kwart (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Onvolkomen consonantie (warm &amp; kleurrijk)</span>
              <span>5:4 · 6:5 · 5:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Grote &amp; kleine terts en sexten: genoeg eigenheid om met een warme majeur- of mineurkleur te stralen. Leuk weetje: in de vroege middeleeuwen golden tertsen nog als dissonant — pas in de renaissance werden ze het hart van de harmonie!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ Gr. terts (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ Kl. terts (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ Gr. sext (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Milde dissonantie (soepele beweging &amp; soul)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">Grote secunde en kleine septiem geven een aangename, beweeglijke wrijving — onmisbaar voor blues, soulvolle R&amp;B en rijke jazz-septiemakkoorden.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ Gr. secunde (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ Kl. septiem (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Scherpe dissonantie (hoge energie &amp; ruwheid)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">Kleine secunde, grote septiem en tritonus botsen met snelle akoestische zwevingen — zoals de haai uit Jaws die rondcirkelt, of een leidtoon die dringend naar de tonica wil.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Tritonus (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ Gr. septiem (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ Kl. secunde (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Wat gebeurt er biologisch in je binnenoor?</h3>
        <ul class="article-steps-list">
          <li><strong>Kritische bandbreedte (cochlea):</strong> Op het basilair membraan van je binnenoor liggen de frequentiesensoren naast elkaar. Wanneer twee tonen binnen ongeveer 15–20 % van elkaars frequentie in Hz liggen, prikkelen ze tegelijkertijd dezelfde haarcellen — dat nemen we waar als “ruwheid”.</li>
          <li><strong>De modderval in het laag (Lower Interval Limit):</strong> In de diepe bas liggen frequenties in absolute Hertz-waarden veel dichter bij elkaar! Tussen <code>C2</code> (65 Hz) en <code>E2</code> (82 Hz) zit maar 17 Hz — daardoor vervaagt een normaal zo “vriendelijke” grote terts in dezelfde kritische band en klinkt hij troebel. Schuif je op naar het middenregister (<code>C4 + E4</code>, 67 Hz uit elkaar), dan bloeit hij helder open.</li>
          <li><strong>Schurende boventonen (Helmholtz-effect):</strong> Elke natuurlijke toon draagt zachtere boventonen met zich mee. Bij <code>C4 + B4</code> (grote septiem) is de 1e boventoon van C4 de <code>C5</code> — en die schuurt maar één halve toon boven de <code>B4</code>!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Krap &amp; korrelig (laag register)</h5>
            <p>Twee tonen dringen zich in dezelfde kritische band in het binnenoor:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ Gr. terts in de bas (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ Kl. secunde in de bas (C2+Des2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Open &amp; helder (midden / ruime ligging)</h5>
            <p>Exact hetzelfde interval scheidt zich kraakhelder wanneer je het omhoog verplaatst of wijd spreidt:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ Gr. terts in het midden (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Wijd samengesteld (C3+Des5)</button>
          </div>
        </div>

        <h3>3. Contextmagie: van wrijving naar glans</h3>
        <p>
          Of een toon bijtend of betoverend klinkt, hangt net zo sterk af van de harmonische context als van de pure natuurkunde. Speel twee tonen los van elkaar en hoor daarna exact datzelfde interval ingebed in een vol akkoord:
        </p>

        <div class="article-highlight-box">
          <h4>Experiment: de grote septiem C + B (15 : 8)</h4>
          <p>Op zichzelf gespeeld bijt <strong>C4 + B4</strong> scherp. Voeg je E4 en G4 ertussen (zodat <strong>Cmaj7</strong> ontstaat), dan hoort je oor rijke ondersteuning van boventonen — en verandert de scherpte in gouden jazzwarmte!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Geïsoleerd: C4 + B4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ In context: Cmaj7 (C–E–G–B)</button>
          </div>
        </div>
      </div>
    `,
    da: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Fysik og psykoakustik</span>
        <h2>Dissonans betyder ikke »fejl« – men spænding!</h2>
        <p class="article-lead">
          Ofte tænker man at <strong>konsonans</strong> betyder »pænt« og <strong>dissonans</strong> betyder »fejl«. I virkeligheden er de to poler som i det hele taget gør musik fortællende: Konsonans er <em>at lande og hvile</em>, mens dissonans er <em>opbrud, nerve og drivkraft</em> videre mod næste klang.
        </p>

        <div class="article-highlight-box">
          <h4>Kort lyttetest: Spænding behøver forløsning</h4>
          <p>Hør først en akkordfølge som kun bliver værende i ren ro – og lige ved siden af en forudholdsfriktion som løses op hjem:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Kun konsonans (statisk)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Med friktion → opløsning</button>
          </div>
        </div>

        <h3>1. Fire grader af samklang og spænding</h3>
        <p>
          Allerede Pythagoras opdaget på den delte streng: Jo mindre heltallene i et frekvensforhold er, desto stærkere smelter to toner sammen til én enhed. Musikteorien skiller her mellem fire fine nuancer:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Perfekt konsonans (maksimal sammensmeltning)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Oktav (2:1), ren kvint (3:2) og ren kvart (4:3): Så glat og stabilt at man knapt hører to adskilte stemmer – ideelt for powerakkorder, åbne bordunklange eller slutakkorder.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Oktav (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Kvint (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Kvart (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Ufuldkommen konsonans (varm og farverig)</span>
              <span>5:4 · 6:5 · 5:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Stor og lille terts samt sekster: Præcis nok selvstændighed til at gøre dur- og molfarver levende. Morsomt faktum: Tidlig i middelalderen blev tertser regnet som dissonans – først i renæssancen blev de selve kernen i harmonikken!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ Stor terts (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ Lille terts (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ Stor sekst (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Mild dissonans (blødt driv og flyt)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">Stor sekund og lille septim skaber en behagelig, bevægelig friktion – uundværlig i jazzseptimakkorder, blues og moderne ballader.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ Stor sekund (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ Lille septim (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Skarp dissonans (høj energi og ruhed)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">Lille sekund, stor septim og tritonus støder sammen med hurtige svævninger – som hajen i Dødens gab eller ledetonen lige før forløsningen.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Tritonus (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ Stor septim (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ Lille sekund (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Hvad sker biologisk i det indre øret?</h3>
        <ul class="article-steps-list">
          <li><strong>Kritisk båndbredde (sneglehuset):</strong> Langs basilarmembranen i det indre øret ligger sansecellerne for forskellige frekvenser side om side. Ligger to toner for tæt sammen (under ca. 15–20 % frekvensafstand), bliver præcis de samme hårceller overbelastet samtidig – vi oplever en ru dirren (»ruhed«).</li>
          <li><strong>Intervaller i bassen</strong> Prøv at spille en stor terts dybt på klaveret. Mellem <code>C2</code> (65 Hz) og <code>E2</code> (82 Hz) er der kun ca. 17 Hz. Tonerne kan være svære at skelne. Spil nu samme interval to oktaver højere (<code>C4 + E4</code>). Her er forskellen ca. 68 Hz. Hvilken klang oplever du som den klareste?</li>
          <li><strong>Når overtonerne ligger tæt</strong> Spil en stor septim, f.eks. <code>C4 + H4</code>. Første overtone over C4 er <code>C5</code>. Den ligger kun en halvtone over <code>H4</code>. Det kan være med til at give intervallet en ru klang.</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Trangt og ru (dybt register)</h5>
            <p>To toner presser sig ind i det samme kritiske båndet i det indre øret:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ Stor terts i bassen (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ Lille sekund i bassen (C2+D♭2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Klart og opløst (mellemleje / vidt)</h5>
            <p>Det samme interval skiller sig rent ud i højere eller videre beliggenhed:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ Stor terts i mellemlejet (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Vidt spændt (C3+D♭5)</button>
          </div>
        </div>

        <h3>3. Kontekstens magi: Hvordan en akkord forvandler friktion til glans</h3>
        <p>
          Din musikalske erfaring og de toner, du lige har hørt, præger også din oplevelse. Lyt først til to toner alene og derefter til det samme interval i en akkord. Ændrer klangen sig for dig?
        </p>

        <div class="article-highlight-box">
          <h4>Eksperiment: Den store septim C + H (15 : 8)</h4>
          <p>Spillet alene skærer <strong>C4 + H4</strong> spidst i øret. Lægger man derimod E4 og G4 imellem (<strong>Cmaj7</strong>), hører hjernen en varm, helhedsorienteret akkord – skarpheden forvandles til gylden jazzglans!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Isoleret: C4 + H4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ I kontekst: Cmaj7 (C–E–G–H)</button>
          </div>
        </div>
      </div>
    `,
    no: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Fysikk og psykoakustikk</span>
        <h2>Dissonans betyr ikke «feil» – men spenning!</h2>
        <p class="article-lead">
          Ofte tenker man at <strong>konsonans</strong> betyr «pent» og <strong>dissonans</strong> betyr «feil». I virkeligheten er de to poler som i det hele tatt gjør musikk fortellende: Konsonans er <em>å lande og hvile</em>, mens dissonans er <em>oppbrudd, nerve og drivkraft</em> videre mot neste klang.
        </p>

        <div class="article-highlight-box">
          <h4>Kort lyttetest: Spenning trenger forløsning</h4>
          <p>Hør først en akkordrekke som bare blir værende i ren ro – og rett ved siden av en forholdningsfriksjon som løses opp hjem:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Bare konsonans (statisk)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Med friksjon → oppløsning</button>
          </div>
        </div>

        <h3>1. Ikke svart-hvitt: Spekteret i 4 trinn</h3>
        <p>
          Allerede Pytagoras oppdaget på den delte strengen: Jo mindre heltallene i et frekvensforhold er, desto sterkere smelter to toner sammen til én enhet. Musikkteorien skiller her mellom fire fine nyanser:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Perfekt konsonans (maksimal sammensmelting)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Oktav (2:1), ren kvint (3:2) og ren kvart (4:3): Så glatt og stabilt at man knapt hører to atskilte stemmer – ideelt for powerakkorder, åpne bordunklanger eller sluttakkorder.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Oktav (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Kvint (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Kvart (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Ufullkommen konsonans (varm og fargerik)</span>
              <span>5:4 · 6:5 · 5:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Stor og liten ters samt sekster: Akkurat nok selvstendighet til å gjøre dur- og mollfarger levende. Morsomt faktum: Tidlig i middelalderen ble terser regnet som dissonans – først i renessansen ble de selve kjernen i harmonikken!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ Stor ters (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ Liten ters (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ Stor sekst (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Mild dissonans (mykt driv og flyt)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">Stor sekund og liten septim skaper en behagelig, bevegelig friksjon – uunnværlig i jazzseptimakkorder, blues og moderne ballader.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ Stor sekund (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ Liten septim (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Skarp dissonans (høy energi og ruhet)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">Liten sekund, stor septim og tritonus støter sammen med raske svevninger – som haien i Haisommer eller ledetonen rett før forløsningen.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Tritonus (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ Stor septim (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ Liten sekund (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Hva skjer biologisk i det indre øret?</h3>
        <ul class="article-steps-list">
          <li><strong>Kritisk båndbredde (sneglehuset):</strong> Langs basilarmembranen i det indre øret ligger sansecellene for ulike frekvenser side om side. Ligger to toner for tett sammen (under ca. 15–20 % frekvensavstand), blir akkurat de samme hårcellene overbelastet samtidig – vi opplever en ru dirring («ruhet»).</li>
          <li><strong>Basseffekten (Lower Interval Limit):</strong> I den dype bassen kommer hertz-avstandene ekstremt tett! Mellom <code>C2</code> (65 Hz) og <code>E2</code> (82 Hz) er det bare 17 Hz – den ellers «vennlige» store tersen havner der i det samme kritiske båndet og begynner å grøte seg til. I mellomleiet (<code>C4 + E4</code>, over 67 Hz avstand) klinger det samme intervallet strålende klart.</li>
          <li><strong>Gnissende overtoner (Helmholtz-effekten):</strong> Hver naturlig tone har svake overtoner med seg. Ved <code>C4 + H4</code> (stor septim) er 1. overtone av C4 nemlig <code>C5</code> – og den gnisser bare én eneste halvtone over <code>H4</code>!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Trangt og ru (dypt register)</h5>
            <p>To toner presser seg inn i det samme kritiske båndet i det indre øret:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ Stor ters i bassen (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ Liten sekund i bassen (C2+D♭2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Klart og oppløst (mellomleie / vidt)</h5>
            <p>Det samme intervallet skiller seg rent ut i høyere eller videre leie:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ Stor ters i mellomleiet (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Vidt spent (C3+D♭5)</button>
          </div>
        </div>

        <h3>3. Kontekstens magi: Hvordan en akkord forvandler friksjon til glans</h3>
        <p>
          Om en tone virker skarp eller fortryllende avgjøres ikke bare av fysikk, men også av det musikalske minnet ditt og støttetone­ne rundt. Spill to toner isolert – og hør deretter nøyaktig det samme intervallet lagt inn i en full akkord:
        </p>

        <div class="article-highlight-box">
          <h4>Eksperiment: Den store septimen C + H (15 : 8)</h4>
          <p>Spilt alene skjærer <strong>C4 + H4</strong> spisst i øret. Legger man derimot E4 og G4 imellom (<strong>Cmaj7</strong>), hører hjernen en varm, helhetlig akkord – skarpheten forvandles til gyllen jazzglans!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Isolert: C4 + H4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ I kontekst: Cmaj7 (C–E–G–H)</button>
          </div>
        </div>
      </div>
    `,
    pl: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Fizyka i psychoakustyka</span>
        <h2>Dysonans to nie „błąd”, lecz energia ruchu!</h2>
        <p class="article-lead">
          Początkujący często utożsamiają <strong>konsonans</strong> z „ładnym”, a <strong>dysonans</strong> z „brzydkim”. W rzeczywistości to dwa bieguny opowieści: konsonans oznacza <em>spokój i dotarcie do celu</em>, a dysonans — <em>pęd do przodu, wyrazistość i potrzebę zmiany</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Szybki test słuchowy: napięcie dąży do ukojenia</h4>
          <p>Najpierw posłuchaj samej statyki — a potem poczuj, jak ostre opóźnienie czysto rozwiązuje się w tonice:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Sam konsonans (statyka)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Napięcie → Rozwiązanie</button>
          </div>
        </div>

        <h3>1. Bez czarno-białych podziałów: 4 poziomy spektrum</h3>
        <p>
          Już Pitagoras wykazał na monochordzie: im mniejsze liczby całkowite opisują stosunek częstotliwości dwóch dźwięków, tym gładziej łączą się ich fale. Akustyka wyróżnia cztery odcienie:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Konsonans doskonały (Pełne stopienie)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Oktawa (2:1), kwinta (3:2) i kwarta (4:3): tak przejrzyste i zwarte, że brzmią niemal jak jeden dźwięk — idealne do burdonów, power chordów i monumentalnych finałów.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Oktawa (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Kwinta (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Kwarta (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Konsonans niedoskonały (Ciepły i barwny)</span>
              <span>5:4 · 6:5 · 5:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Tercje i seksty wielkie oraz małe: dość wyraziste, by nieść ciepły odcień dur lub moll. Ciekawostka: we wczesnym średniowieczu tercje uchodziły za dysonanse, aż renesans uczynił z nich fundament harmonii!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ Tercja w. (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ Tercja m. (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ Seksta w. (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Łagodny dysonans (Płynność i soul)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">Sekunda wielka i septyma mała wprowadzają miękki ruch i drżenie — nieodłączne w bluesie, soulu i ciepłych akordach jazzowych.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ Sekunda w. (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ Septyma m. (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Ostry dysonans (Wysoka energia i szorstkość)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">Sekunda mała, septyma wielka i tryton zderzają się z szybkim dudnieniem fal — napięcie jak motyw ze „Szczęk” albo dźwięk prowadzący tuż przed toniką.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Tryton (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ Septyma w. (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ Sekunda m. (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Co dzieje się wewnątrz Twojego ucha?</h3>
        <ul class="article-steps-list">
          <li><strong>Pasmo krytyczne ślimaka:</strong> Wzdłuż błony podstawnej w uchu wewnętrznym receptory różnych herców leżą blisko siebie. Gdy dwa dźwięki zbliżą się na mniej niż 15–20% częstotliwości, pobudzają te same komórki rzęsate — mózg odbiera to jako „chropowatość”.</li>
          <li><strong>Pułapka niskiego basu (Lower Interval Limit):</strong> W głębokim basie herce leżą bardzo ciasno! Między <code>C2</code> (65 Hz) a <code>E2</code> (82 Hz) jest ledwie 17 Hz — więc nawet „słodka” tercja wielka brzmi w basie mętnie. Podnieś ją wyżej (<code>C4 + E4</code>, 67 Hz odstępu) — zabrzmi czysto i przejrzyście.</li>
          <li><strong>Starcie alikwotów (efekt Helmholtza):</strong> Każdy naturalny dźwięk kryje cichsze składowe wyższe. W parze <code>C4 + H4</code> (septyma wielka) pierwszy alikwot C4 to <code>C5</code>, który ociera się o jeden półton nad <code>H4</code>!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Ciasno i mętnie (niski rejestr)</h5>
            <p>Dwa dźwięki tłoczą się w jednym paśmie krytycznym ucha:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ Tercja w. w basie (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ Sekunda m. w basie (C2+Des2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Przejrzyście i szeroko (środek / duży rozstaw)</h5>
            <p>Ten sam interwał otwiera się natychmiast po podniesieniu lub rozłożeniu:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ Tercja w. w środku (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Szeroki rozstaw (C3+Des5)</button>
          </div>
        </div>

        <h3>3. Magia kontekstu: jak tarcie zamienia się w blask</h3>
        <p>
          To, czy współbrzmienie odbieramy jako ostre czy luksusowe, zależy również od otoczenia harmonicznego. Posłuchaj dwóch dźwięków solo, a potem wewnątrz pełnego akordu:
        </p>

        <div class="article-highlight-box">
          <h4>Eksperyment: septyma wielka C + H (15 : 8)</h4>
          <p>Sama para <strong>C4 + H4</strong> brzmi ostro i zaczepnie. Podłóż w środku E4 i G4 (tworząc <strong>Cmaj7</strong>) — ucho otrzymuje wsparcie wspólnych alikwotów i ostrość przemienia się w złoty jazzowy aksamit!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Solo: C4 + H4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ W akordzie: Cmaj7 (C–E–G–H)</button>
          </div>
        </div>
      </div>
    `,
    cs: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Fyzika a psychoakustika</span>
        <h2>Disonance neznamená „špatně“ – ale napětí!</h2>
        <p class="article-lead">
          U <strong>konsonance</strong> si často představíme „hezké“ a u <strong>disonance</strong> „falešné“. Ve skutečnosti jsou to dva póly, díky kterým hudba vůbec dokáže vyprávět: konsonance je <em>příchod a odpočinek</em>, disonance je <em>výprava, podnět a motor</em> směrem k dalšímu zvuku.
        </p>

        <div class="article-highlight-box">
          <h4>Rychlý test: napětí potřebuje uvolnění</h4>
          <p>Poslechni si akordový postup, který setrvává v čistém klidu – a hned vedle něj tření průtahu, které se osvobodivě uvolní:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Jen konsonance (staticky)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ S třením → rozvod</button>
          </div>
        </div>

        <h3>1. Žádné černobílé vidění: spektrum o 4 stupních</h3>
        <p>
          Už Pythagoras objevil na rozdělené struně: čím menší celá čísla tvoří poměr frekvencí, tím silněji dva tóny splývají v jeden celek. Hudební teorie přitom rozlišuje čtyři jemné stupně:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Dokonalá konsonance (maximální splynutí)</span> <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Oktáva (2:1), kvinta (3:2) a kvarta (4:3): tak hladké a stabilní, že dva samostatné hlasy skoro nerozeznáš – ideální pro power chordy, otevřený bordun nebo závěrečné akordy.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Oktáva (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Kvinta (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Kvarta (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Nedokonalá konsonance (teplá a barevná)</span> <span>5:4 · 6:5 · 5:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Velká a malá tercie a také sexty: dost samostatné na to, aby durové a mollové barvy ožily. Zajímavost: v raném středověku se tercie ještě považovaly za disonanci – srdcem souzvuku se staly až v renesanci!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ Velká tercie (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ Malá tercie (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ Velká sexta (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Mírná disonance (jemný podnět a plynutí)</span> <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">Velká sekunda a malá septima vytvářejí příjemné, pohyblivé tření – nepostradatelné pro jazzové septakordy, blues a moderní balady.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ Velká sekunda (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ Malá septima (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Ostrá disonance (vysoká energie a drsnost)</span> <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">Malá sekunda, velká septima a tritón do sebe narážejí s rychlými rázy – jako žralok z Čelistí nebo citlivý tón těsně před uvolněním.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Tritón (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ Velká septima (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ Malá sekunda (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Co se přitom biologicky děje ve vnitřním uchu?</h3>
        <ul class="article-steps-list">
          <li><strong>Kritické pásmo (hlemýžď):</strong> Na bazilární membráně v hlemýždi leží receptory pro různé frekvence vedle sebe. Když jsou dva tóny moc blízko (rozdíl frekvencí pod asi 15–20 %), dostanou se do stresu současně tytéž vláskové buňky – vnímáme drsné třepotání („drsnost“).</li>
          <li><strong>Basový efekt (Lower Interval Limit):</strong> V hlubokých basech jsou rozdíly v hertzech extrémně malé! Mezi <code>C2</code> (65 Hz) a <code>E2</code> (82 Hz) leží jen 17 Hz – jinak „přátelská“ velká tercie tu spadne do stejného kritického pásma a začne se slévat. Ve střední poloze (<code>C4 + E4</code>, rozdíl přes 67 Hz) zní tentýž interval zářivě jasně.</li>
          <li><strong>Tření vyšších harmonických (Helmholtzův efekt):</strong> Každý přirozený tón s sebou nese slabé vyšší harmonické tóny. U <code>C4 + H4</code> (velká septima) je prvním vyšším harmonickým tónem od C4 tón <code>C5</code> – a ten se tře jen jediný půltón nad <code>H4</code>!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Těsné a drsné (hluboký rejstřík)</h5>
            <p>Dva tóny se ve vnitřním uchu tlačí do stejného kritického pásma:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ Velká tercie v base (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ Malá sekunda v base (C2+Des2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Jasné a oddělené (střed / široko)</h5>
            <p>Tentýž interval ve vyšší nebo širší poloze se čistě rozdělí:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ Velká tercie uprostřed (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Široce rozložené (C3+Des5)</button>
          </div>
        </div>

        <h3>3. Kouzlo kontextu: jak akord promění tření v lesk</h3>
        <p>
          Jestli tón působí ostře, nebo kouzelně, nerozhoduje jen fyzika, ale také tvá hudební paměť a tóny kolem. Zahraj dva tóny samostatně – a potom si poslechni přesně tentýž interval zasazený do plného akordu:
        </p>

        <div class="article-highlight-box">
          <h4>Experiment: velká septima C + H (15 : 8)</h4>
          <p>Samostatně se <strong>C4 + H4</strong> v uchu ostře tře. Když ale mezi ně vložíš E4 a G4 (<strong>Cmaj7</strong>), slyší náš mozek teplý, soudržný akord – ostrost se promění ve zlatý jazzový lesk!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Samostatně: C4 + H4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ V kontextu: Cmaj7 (C–E–G–H)</button>
          </div>
        </div>
      </div>
    `,
    tr: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Fizik &amp; psikoakustik</span>
        <h2>Disonans «yanlış» değildir: ileriye doğru harekettir!</h2>
        <p class="article-lead">
          Yeni başlayanların çoğu <strong>konsonansın</strong> «güzel», <strong>disonansın</strong> ise «bozuk» demek olduğunu sanır. Gerçekte bunlar müzikal anlatının yin ve yang'ıdır: konsonans <em>dinginlik ve varış</em>; disonans ise <em>itici güç, baharat ve özlem</em> demektir.
        </p>

        <div class="article-highlight-box">
          <h4>Hızlı test: Gerilim çözüm ister</h4>
          <p>Önce durağan bir konsonansı, ardından eve çözülen askılı bir sürtünmeyi dinle:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Yalnızca saf konsonans (durağan)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Sürtünme → çözülme</button>
          </div>
        </div>

        <h3>1. Her şey siyah-beyaz değil: 4 basamaklı spektrum</h3>
        <p>
          Pisagor bunu gergin bir tel üzerinde çoktan ölçmüştü: frekans oranındaki tam sayılar ne kadar küçükse iki ses o kadar yumuşak kaynaşır. Teori, aralıkları dört basamakta sınıflandırır:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Tam konsonans (tam kaynaşma)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Oktav (2:1), tam beşli (3:2) ve tam dörtlü (4:3): tek bir ses gibi duyulacak kadar saf ve kenetli; power chord'lar, dem sesleri ve final kadansları için biçilmiş kaftan.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Oktav (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Beşli (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Dörtlü (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Eksik (renkli) konsonans (sıcak &amp; duygusal)</span>
              <span>5:4 · 6:5 · 5:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Büyük ve küçük üçlüler ile altılılar: majör veya minör bir duygu yayacak kadar ayrık. İlginç bilgi: Orta Çağ'da üçlüler hâlâ disonans sayılıyordu; Rönesans onları armoninin kalbine yerleştirdi!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ Büyük 3'lü (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ Küçük 3'lü (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ Büyük 6'lı (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Yumuşak disonans (esneklik &amp; soul)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">Büyük ikili ve küçük yedili esnek, hareketli bir sürtünme sunar: blues, soul R&amp;B ve cazın yedili akorlarında vazgeçilmezdir.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ Büyük 2'li (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ Küçük 7'li (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Keskin disonans (yüksek gerilim &amp; sertlik)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">Küçük ikili, büyük yedili ve triton hızlı vurularla çarpışır: «Jaws» filmindeki köpekbalığı ya da toniğe doğru gerilmiş bir yeden ses gibi.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Triton (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ Büyük 7'li (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ Küçük 2'li (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Kulağının içinde biyolojik olarak neler oluyor?</h3>
        <ul class="article-steps-list">
          <li><strong>Kritik bant (koklea):</strong> İç kulaktaki baziler zar üzerinde frekans algılayıcıları sırayla dizilidir. İki ses Hz cinsinden yaklaşık %15–20'den daha fazla yaklaştığında aynı tüy hücrelerini eşzamanlı uyarır ve bir «pürüzlülük / sertlik» hissi doğar.</li>
          <li><strong>Pes bölge tuzağı (Lower Interval Limit):</strong> Düşük frekanslarda hertz değerleri birbirine çok yakındır! <code>Do2</code> (65 Hz) ile <code>Mi2</code> (82 Hz) arasında sadece 17 Hz vardır: normalde «yumuşak» olan büyük üçlü aynı kritik bandı doldurur ve çamurlu duyulur. Onu orta bölgeye taşı (<code>Do4 + Mi4</code>, 67 Hz fark) — anında açılır!</li>
          <li><strong>Sürtünen doğuşkanlar (Helmholtz etkisi):</strong> Her doğal nota kendinden daha tiz doğuşkanlar taşır. <code>Do4 + Si4</code> (büyük 7'li) içinde Do4'ün 2. doğuşkanı <code>Do5</code>'tir: yani <code>Si4</code>'ün yalnızca bir yarım ton üstünde!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Dar &amp; bulanık (pes bölge)</h5>
            <p>İki perde kulağın aynı kritik bandına sıkışır:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ Pes büyük 3'lü (Do2+Mi2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ Pes küçük 2'li (Do2+Re♭2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Açık &amp; berrak (orta bölge / geniş)</h5>
            <p>Aynı aralık yukarı taşındığında ya da açıldığında kristal gibi netleşir:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ Orta büyük 3'lü (Do4+Mi4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Geniş bileşik aralık (Do3+Re♭5)</button>
          </div>
        </div>

        <h3>3. Bağlamın büyüsü: sürtünmeyi ihtişama dönüştürmek</h3>
        <p>
          Bir sesin sert mi yoksa görkemli mi duyulacağı saf fizik kadar armonik çevresine de bağlıdır. Önce çıplak iki notayı, sonra aynı aralığı bir akorun içinde dinle:
        </p>

        <div class="article-highlight-box">
          <h4>Deney: Büyük yedili Do + Si (15 : 8)</h4>
          <p>Çıplak halde <strong>Do4 + Si4</strong> sertçe sürtünür. Araya Mi4 ve Sol4 eklediğinde (<strong>Cmaj7</strong>) kulağın doğuşkan desteğini algılar ve sürtünme altın gibi bir caz yumuşaklığına dönüşür.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Tek başına: Do4 + Si4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ Bağlamda: Cmaj7 (Do–Mi–Sol–Si)</button>
          </div>
        </div>
      </div>
    `,
    uk: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Фізика та психоакустика</span>
        <h2>Дисонанс — це не «помилка», а енергія руху!</h2>
        <p class="article-lead">
          Початківці часто вважають <strong>консонанс</strong> «гарним», а <strong>дисонанс</strong> «неправильним». Насправді ж це два полюси музичної розповіді: консонанс означає <em>спокій і прибуття</em>, а дисонанс — <em>поштовх уперед, пряність і жагу змін</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Швидкий слуховий тест: напруга шукає розрядки</h4>
          <p>Спочатку почуй суцільний статичний консонанс — а потім відчуй, як гостре затримання чисто вливається в дім:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Тільки консонанс (статика)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Тертя → Розв’язання</button>
          </div>
        </div>

        <h3>1. Не чорно-білий поділ: 4 рівні спектра</h3>
        <p>
          Ще Піфагор довів на монохорді: що менші цілі числа утворюють частотне відношення двох звуків, то гладше зливаються їхні хвилі. Акустика виділяє чотири яскраві відтінки:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Досконалий консонанс (Повне злиття)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Октава (2:1), квінта (3:2) та кварта (4:3): настільки чисті й спаяні, що звучать майже як єдиний звук — ідеальні для квінтакордів, бурдонів і монументальних фіналів.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Октава (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Квінта (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Кварта (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Недосконалий консонанс (Теплий і барвистий)</span>
              <span>5:4 · 6:5 · 5:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Великі й малі терції та сексти: достатньо самостійності, щоб випромінювати теплий мажор або мінор. Цікавий факт: у ранньому Середньовіччі терції навіть уважали дисонансами, аж поки Ренесанс не зробив їх основою гармонії!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ Вел. терція (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ Мал. терція (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ Вел. секста (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. М’який дисонанс (Плинність і соул)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">Велика секунда й мала септима вносять лагідне рухливе тертя — невіддільні від блюзу, соулу та теплих джазових септакордів.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ Вел. секунда (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ Мал. септима (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Гострий дисонанс (Висока енергія й шорсткість)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">Мала секунда, велика септима й тритон стикаються зі швидким биттям хвиль — напруга, мов хижак у «Щелепах» або гострий ввідний тон перед тонікою.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Тритон (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ Вел. септима (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ Мал. секунда (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Що відбувається всередині твого вуха?</h3>
        <ul class="article-steps-list">
          <li><strong>Критична смуга слуху (завитка):</strong> Уздовж базилярної мембрани внутрішнього вуха рецептори частот лежать поруч. Якщо два звуки наближаються ближче ніж на 15–20% у герцах, вони збуджують ті самі волоскові клітини — мозок чує «шорсткість».</li>
          <li><strong>Пастка низького баса (Lower Interval Limit):</strong> У глибокому басу частоти стоять значно тісніше в абсолютних герцах! Між <code>C2</code> (65 Гц) і <code>E2</code> (82 Гц) усього 17 Гц — тож навіть «солодка» велика терція в басу каламутиться. Підніми її в середній регістр (<code>C4 + E4</code>, 67 Гц різниці) — і вона зазвучить чисто й прозоро.</li>
          <li><strong>Зіткнення обертонів (ефект Гельмгольца):</strong> Кожен природний звук несе тихі обертони. У <code>C4 + B4</code> (велика септима) перший обертон C4 — це <code>C5</code>, який треться всього за півтон над <code>B4</code>!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Тісно й каламутно (низький регістр)</h5>
            <p>Два звуки тиснуться в одну критичну смугу внутрішнього вуха:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ Вел. терція в басу (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ Мал. секунда в басу (C2+Db2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Прозоро й широко (середина / широке розташування)</h5>
            <p>Той самий інтервал миттєво розкривається, варто його підняти чи розвести:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ Вел. терція в середині (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Широкий інтервал (C3+Db5)</button>
          </div>
        </div>

        <h3>3. Магія контексту: як тертя перетворюється на сяйво</h3>
        <p>
          Чи сприймається співзвуччя різким, чи розкішним, залежить не лише від фізики, а й від гармонійного оточення. Почуй дві ноти голими, а потім — в обрамленні повного акорду:
        </p>

        <div class="article-highlight-box">
          <h4>Експеримент: велика септима C + B (15 : 8)</h4>
          <p>Сама по собі пара <strong>C4 + B4</strong> звучить колюче. Підклади всередину E4 і G4 (утворивши <strong>Cmaj7</strong>) — і слух почує гармонійну підтримку обертонів: гострота миттєво стане золотим джазовим оксамитом!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Ізольовано: C4 + B4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ У контексті: Cmaj7 (C–E–G–B)</button>
          </div>
        </div>
      </div>
    `,
    ur: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">فزکس اور نفسی صوتیات</span>
        <h2>تنافر (Dissonance) «غلط» نہیں — آگے بڑھنے کی توانائی ہے!</h2>
        <p class="article-lead">
          بہت سے مبتدی <strong>ہم آہنگی (Consonance)</strong> کو «خوبصورت» اور <strong>تنافر (Dissonance)</strong> کو «بگڑا ہوا» سمجھتے ہیں۔ حقیقت میں یہ داستان گوئی کے دو رخ ہیں: ہم آہنگی <em>ٹھہراؤ اور آرام</em> ہے، جبکہ تنافر <em>حرکت، مسالہ اور تڑپ</em> ہے۔
        </p>

        <div class="article-highlight-box">
          <h4>مختصر تجربہ: تناؤ کو حل چاہیے</h4>
          <p>پہلے ساکت ہم آہنگی سنیں — پھر رگڑ کو گھر میں ڈھلتے سنیں:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ صرف ساکت ہم آہنگی</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ رگڑ ← حل</button>
          </div>
        </div>

        <h3>1. کالا یا سفید نہیں: 4 سطحوں کا اسپیکٹرم</h3>
        <p>
          فیثاغورث نے تار تقسیم کر کے دریافت کیا: فریکوئنسی نسبت کے صحیح اعداد جتنے چھوٹے ہوں، دو سُر اتنے ہی پیار سے گھل مل جاتے ہیں۔ نظریہ انٹرولز کو چار رنگوں میں بانٹتا ہے:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. کامل ہم آہنگی (مکمل ملاپ)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">آکٹیو (2:1)، پرفیکٹ ففتھ (3:2) اور پرفیکٹ فورتھ (4:3): اتنے صاف کہ گویا ایک آواز بن جائیں — پاور کورڈز، ڈرون اور مضبوط اختتام کے لیے بہترین۔</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ آکٹیو (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ ففتھ (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ فورتھ (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. نرم ہم آہنگی (گرم اور رنگین)</span>
              <span>5:4 · 6:5 · 5:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">میجر اور مائنر تھرڈز اور سکستھس: اتنا فرق کہ میجر یا مائنر جذبات چمک اٹھیں۔ دلچسپ حقیقت: ابتدائی قرونِ وسطیٰ میں تھرڈز کو تنافر سمجھا جاتا تھا!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ میجر 3rd (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ مائنر 3rd (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ میجر 6th (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. ہلکا تنافر (روانی اور سول)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">میجر سیکنڈ اور مائنر سیونتھ ہلکی حرکت دیتے ہیں — بلوز، آر اینڈ بی اور جاز سیونتھ کورڈز کی جان۔</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ میجر 2nd (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ مائنر 7th (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. تیز تنافر (زیادہ توانائی اور رگڑ)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">مائنر سیکنڈ، میجر سیونتھ اور ٹرائی ٹون تیز صوتی دھڑکن پیدا کرتے ہیں — جیسے Jaws کا شارک تھیم یا گھر کھنچنے والا لیڈنگ ٹون۔</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ ٹرائی ٹون (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ میجر 7th (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ مائنر 2nd (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. اندرونی کان میں حیاتیاتی طور پر کیا ہوتا ہے؟</h3>
        <ul class="article-steps-list">
          <li><strong>کریٹیکل بینڈوتھ (کوکلیا):</strong> اندرونی کان کی جھلّی پر فریکوئنسی خلیے ساتھ ساتھ ہوتے ہیں۔ جب دو سُر ہرٹز میں تقریباً 15–20% کے اندر آئیں تو وہ ایک ہی خلیوں کو ہلاتے ہیں — جس سے کھردرا پن محسوس ہوتا ہے۔</li>
          <li><strong>لو اینڈ گدلا پن (Lower Interval Limit):</strong> گہرے باس میں ہرٹز کا فرق بہت کم ہوتا ہے! <code>C2</code> (65 Hz) اور <code>E2</code> (82 Hz) میں صرف 17 Hz کا فرق ہے — اس لیے میجر تھرڈ بھی وہاں گدلا لگتا ہے، جبکہ درمیانی رجسٹر (<code>C4 + E4</code>) میں بالکل صاف کھل اٹھتا ہے۔</li>
          <li><strong>اوورٹونز کا ٹکراؤ:</strong> <code>C4 + B4</code> (میجر سیونتھ) میں C4 کا پہلا اوورٹون <code>C5</code> ہے — جو عین <code>B4</code> سے صرف ایک سیمی ٹون اوپر رگڑ پیدا کرتا ہے!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>تنگ اور کھردرا (نچلا رجسٹر)</h5>
            <p>اندرونی کان کے ایک ہی بینڈ میں دو سُر آپس میں دب جاتے ہیں:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ باس میں میجر 3rd (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ باس میں مائنر 2nd (C2+Db2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>کھلا اور صاف (درمیانی / کشادہ)</h5>
            <p>وہی انٹرول اوپر اٹھانے یا پھیلانے پر شیشے جیسا صاف ہو جاتا ہے:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ درمیانی میجر 3rd (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ وسیع فاصلہ (C3+Db5)</button>
          </div>
        </div>

        <h3>3. سیاق کا جادو: رگڑ سے چمک تک</h3>
        <p>
          کوئی سُر چبھے گا یا دل موہ لے گا، اس کا دارومدار اتنا ہی ہارمونک سیاق پر بھی ہوتا ہے جتنا فزکس پر۔ دو نوٹس اکیلے سنیں، پھر پورے کورڈ کے اندر:
        </p>

        <div class="article-highlight-box">
          <h4>تجربہ: میجر سیونتھ C + B (15 : 8)</h4>
          <p>اکیلے بجانے پر <strong>C4 + B4</strong> تیز چبھتا ہے۔ بیچ میں E4 اور G4 رکھیں (تاکہ <strong>Cmaj7</strong> بنے)، تو اوورٹون سہارا اسے سنہری جاز گرمائش میں بدل دیتا ہے!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ اکیلا: C4 + B4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ سیاق میں: Cmaj7 (C–E–G–B)</button>
          </div>
        </div>
      </div>
    `,
    ar: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">الفيزياء والصوتيات النفسية</span>
        <h2>التنافر ليس «خطأً» — بل هو الحركة إلى الأمام!</h2>
        <p class="article-lead">
          يعامل كثير من المبتدئين <strong>الائتلاف (Consonance)</strong> على أنه «جميل» و<strong>التنافر (Dissonance)</strong> على أنه «معيب». وفي الحقيقة، هما قطبا السرد الصوتي: الائتلاف يعني <em>السكون والوصول</em>، بينما التنافر هو <em>الاندفاع والبهار والرغبة</em>.
        </p>

        <div class="article-highlight-box">
          <h4>اختبار استماع سريع: التوتر يحتاج إلى انفراج</h4>
          <p>استمع أولاً إلى ائتلاف ثابت نقي — ثم استمع إلى احتكاك معلّق ينفرج بصفاء نحو القرار:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ ائتلاف نقي فقط (ثابت)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ احتكاك → انفراج</button>
          </div>
        </div>

        <h3>1. ليس أبيض وأسود: الطيف ذو المستويات الأربعة</h3>
        <p>
          اكتشف فيثاغورس على وتر مقسّم: كلما صغرت الأعداد الصحيحة في نسبة التردد، اندمجت النغمتان بسلاسة أكبر. وتصنّف النظرية المسافات في أربعة تدرجات واضحة:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. ائتلاف تام (اندماج كامل)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">الأوكتاف (2:1)، الخامسة التامة (3:2) والرابعة التامة (4:3): نقية ومتماسكة لدرجة أنك تكاد تسمع صوتاً واحداً مركباً — مثالية لتآلفات الباور والنغمات الممتدة والخاتمات الرنانة.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ أوكتاف (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ خامسة (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ رابعة (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. ائتلاف غير تام (دافئ وملوّن)</span>
              <span>5:4 · 6:5 · 5:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">الثالثات والسادسات الكبيرة والصغيرة: استقلالية كافية لتتألق بعاطفة الكبير أو الصغير الدافئة. معلومة طريفة: اعتبر منظّرو العصور الوسطى المبكرة الثالثات متنافرة قبل أن يجعلها عصر النهضة قلب الهارمونية!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ ثالثة كبيرة (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ ثالثة صغيرة (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ سادسة كبيرة (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. تنافر ناعم (حركة سلسة وروح)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">الثانية الكبيرة والسابعة الصغيرة تضيفان احتكاكاً لطيفاً متحركاً — لا غنى عنه في البلوز و R&amp;B وتآلفات الجاز السباعية الغنية.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ ثانية كبيرة (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ سابعة صغيرة (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. تنافر حاد (طاقة عالية وخشونة)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">الثانية الصغيرة والسابعة الكبيرة والترايتون تتصادم بتذبذب صوتي سريع — مثل قرش فيلم Jaws وهو يدور أو النغمة الحساسة وهي تميل بإلحاح نحو القرار.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ ترايتون (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ سابعة كبيرة (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ ثانية صغيرة (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. ماذا يحدث بيولوجياً داخل أذنك؟</h3>
        <ul class="article-steps-list">
          <li><strong>عرض النطاق الحرج (القوقعة):</strong> على طول الغشاء القاعدي في الأذن الداخلية، تصطف مستقبلات التردد جنباً إلى جنب. وعندما تتقارب نغمتان ضمن نحو 15–20% من بعضهما بالهرتز، تحفّزان الخلايا الشعرية نفسها في آنٍ واحد — مما يولّد إحساس «الخشونة».</li>
          <li><strong>فخ التكدّس في الطبقات المنخفضة (الحد الأدنى للمسافات):</strong> في الباس العميق، تكون الترددات أقرب بكثير بالهرتز الخام! بين <code>C2</code> (65 Hz) و <code>E2</code> (82 Hz) يوجد 17 Hz فقط — فتذوب الثالثة الكبيرة «العذبة» عادةً داخل النطاق الحرج نفسه وتبدو موحلة. اصعد إلى الطبقة الوسطى (<code>C4 + E4</code>، بفارق 67 Hz) وستتفتح بوضوح تام.</li>
          <li><strong>تصادم النغمات التوافقية العلوية (تأثير هيلمهولتز):</strong> كل نغمة طبيعية تحمل توافقيات أخفت. في <code>C4 + B4</code> (سابعة كبيرة)، التوافقية الأولى لـ C4 هي <code>C5</code> — فتحتكّ بنصف نغمة واحد فقط فوق <code>B4</code>!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>ضيق وخشن (طبقة منخفضة)</h5>
            <p>تنضغط النغمتان داخل النطاق الحرج نفسه في الأذن الداخلية:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ ثالثة كبيرة في الباس (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ ثانية صغيرة في الباس (C2+Db2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>منفتح وواضح (طبقة وسطى / توزيع واسع)</h5>
            <p>المسافة نفسها تنفصل بصفاء حين تُرفع أو تُباعد بين أصواتها:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ ثالثة كبيرة في الوسط (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ مسافة مركّبة واسعة (C3+Db5)</button>
          </div>
        </div>

        <h3>3. سحر السياق: تحويل الاحتكاك إلى بريق</h3>
        <p>
          ما إذا كانت النغمة تبدو لاذعة أم فاتنة يعتمد على السياق الهارموني بقدر اعتماده على الفيزياء البحتة. اعزف نغمتين مجردتين، ثم اسمع المسافة نفسها محاطة بتآلف كامل:
        </p>

        <div class="article-highlight-box">
          <h4>تجربة: السابعة الكبيرة C + B (15 : 8)</h4>
          <p>بمفردها، تبدو <strong>C4 + B4</strong> لاذعة بحدة. أدخِل E4 و G4 بينهما (لتكوّن <strong>Cmaj7</strong>)، وستسمع أذنك دعماً توافقياً غنياً — يحوّل الحدة إلى دفء جازي ذهبي!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ منفردة: C4 + B4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ في السياق: Cmaj7 (C–E–G–B)</button>
          </div>
        </div>
      </div>
    `,
    sv: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Fysik &amp; psykoakustik</span>
        <h2>Dissonans betyder inte ”fel” utan spänning!</h2>
        <p class="article-lead">
          Ofta tänker man att <strong>konsonans</strong> är ”vackert” och <strong>dissonans</strong> ”fel”. I själva verket är de två poler som gör att musik över huvud taget kan berätta något: konsonans är att <em>komma fram och vila</em>, dissonans är <em>uppbrott, lockelse och motor</em> på väg till nästa klang.
        </p>

        <div class="article-highlight-box">
          <h4>Snabbtest: spänning behöver förlösning</h4>
          <p>Lyssna på en ackordföljd som bara vilar, och direkt efter på en förhållning som skaver och sedan löses upp:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Bara konsonans (statiskt)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Med friktion → upplösning</button>
          </div>
        </div>

        <h3>1. Inget svart eller vitt: ett spektrum i 4 steg</h3>
        <p>
          Redan Pythagoras upptäckte på den delade strängen: ju mindre heltal i ett frekvensförhållande, desto starkare smälter två toner ihop till en enhet. Musikteorin skiljer på fyra fina steg:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Perfekt konsonans (störst sammansmältning)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Oktav (2:1), kvint (3:2) &amp; kvart (4:3): så jämna och stabila att du knappt hör två skilda stämmor. Perfekta för powerchords, öppna bordunklanger och slutackord.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Oktav (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Kvint (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Kvart (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Imperfekt konsonans (varm &amp; färgrik)</span>
              <span>5:4 · 6:5 · 5:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Stor &amp; liten ters samt sexter: tillräckligt självständiga för att göra dur- och mollfärger levande. Kul att veta: i tidig medeltid räknades terser fortfarande som dissonanser. Först under renässansen blev de konsonansens hjärta!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ St. ters (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ L. ters (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ St. sext (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Mild dissonans (mjuk lockelse &amp; flöde)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">Stor sekund och liten septima ger en behaglig, rörlig friktion. Oumbärliga för septimackord i jazz, för blues och moderna ballader.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ St. sekund (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ L. septima (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Skarp dissonans (hög energi &amp; strävhet)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">Liten sekund, stor septima och tritonus krockar med snabba svävningar, som hajen i vattnet eller ledtonen precis före sin förlösning.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Tritonus (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ St. septima (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ L. sekund (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Vad händer biologiskt i innerörat?</h3>
        <ul class="article-steps-list">
          <li><strong>Kritisk bandbredd (cochlea):</strong> I hörselsnäckan ligger receptorerna för olika frekvenser bredvid varandra på basilarmembranet. Ligger två toner för nära varandra (mindre än ungefär 15–20 % frekvensavstånd) stressas exakt samma hårceller samtidigt, och vi upplever ett strävt fladder (”roughness”).</li>
          <li><strong>Baseffekten (Lower Interval Limit):</strong> Långt ner i basen ligger tonerna extremt nära varandra i hertz! Mellan <code>C2</code> (65 Hz) och <code>E2</code> (82 Hz) är det bara 17 Hz. Den egentligen ”vänliga” stora tersen hamnar där i samma kritiska band och börjar bli grötig. I mellanläget (<code>C4 + E4</code>, över 67 Hz avstånd) låter samma intervall strålande klart.</li>
          <li><strong>Övertoner som skaver (Helmholtzeffekten):</strong> Varje naturlig ton har svaga övertoner med sig. Vid <code>C4 + B4</code> (stor septima) är den första övertonen till C4 just <code>C5</code>, och den skaver bara en enda halvton ovanför <code>B4</code>!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Trångt &amp; strävt (lågt register)</h5>
            <p>Två toner tränger sig in i samma kritiska band i innerörat:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ St. ters i basen (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ L. sekund i basen (C2+Dess2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Klart &amp; upplöst (mellanläge / vitt)</h5>
            <p>Samma intervall i högre eller vidare läge delar upp sig rent:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ St. ters i mitten (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Vitt läge (C3+Dess5)</button>
          </div>
        </div>

        <h3>3. Sammanhangets magi: så gör ett ackord friktion till glans</h3>
        <p>
          Om en ton låter vass eller förtrollande avgörs inte bara av fysiken utan också av ditt musikaliska minne och tonerna runt omkring. Spela två toner för sig, och hör sedan exakt samma intervall inbäddat i ett helt ackord:
        </p>

        <div class="article-highlight-box">
          <h4>Experiment: den stora septiman C + B (15 : 8)</h4>
          <p>Ensamma skaver <strong>C4 + B4</strong> vasst i örat. Lägger du E4 och G4 emellan (<strong>Cmaj7</strong>) hör hjärnan ett varmt, sammanhållet ackord, och skärpan blir till gyllene jazzglans!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ För sig: C4 + B4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ I sammanhang: Cmaj7 (C–E–G–B)</button>
          </div>
        </div>
      </div>
    `,
    el: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Φυσική και ψυχοακουστική</span>
        <h2>Η διαφωνία δεν είναι «λάθος», είναι κίνηση προς τα εμπρός!</h2>
        <p class="article-lead">
          Στην αρχή πολλοί βλέπουν τη <strong>συμφωνία</strong> ως «ωραία» και τη <strong>διαφωνία</strong> ως «χαλασμένη». Στην πραγματικότητα είναι το γιν και το γιανγκ της μουσικής αφήγησης: συμφωνία σημαίνει <em>ηρεμία και άφιξη</em>, διαφωνία σημαίνει <em>ώθηση, αλάτι και πόθος</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Γρήγορη δοκιμή: η ένταση χρειάζεται λύση</h4>
          <p>Άκου πρώτα μια στατική, καθαρή συμφωνία και μετά μια τριβή που λύνεται ομαλά στο σπίτι:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Μόνο καθαρή συμφωνία (στατική)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Τριβή → λύση</button>
          </div>
        </div>

        <h3>1. Όχι άσπρο ή μαύρο: το φάσμα με 4 βαθμίδες</h3>
        <p>
          Ο Πυθαγόρας το ανακάλυψε σε μια χορδή που τη χώριζε σε μέρη: όσο πιο μικροί οι ακέραιοι αριθμοί σε μια αναλογία συχνοτήτων, τόσο πιο ομαλά δένουν δύο νότες. Η θεωρία χωρίζει τα διαστήματα σε τέσσερις ζωντανές αποχρώσεις:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Τέλεια συμφωνία (πλήρες δέσιμο)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Οκτάβα (2:1), καθαρή πέμπτη (3:2) και καθαρή τετάρτη (4:3): τόσο καθαρές και κλειδωμένες, που σχεδόν ακούς έναν ενιαίο ήχο. Ιδανικές για power chords, ισοκράτες και πλούσιες καταλήξεις.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Οκτάβα (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Πέμπτη (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Τετάρτη (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Ατελής συμφωνία (ζεστή και πολύχρωμη)</span>
              <span>5:4 · 6:5 · 5:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Μεγάλες και μικρές τρίτες και έκτες: αρκετά ανεξάρτητες για να λάμπουν με ζεστό συναίσθημα μείζονας ή ελάσσονας. Στον πρώιμο Μεσαίωνα οι θεωρητικοί θεωρούσαν τις τρίτες διαφωνίες! Μόνο στην Αναγέννηση έγιναν η καρδιά της αρμονίας.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ Μεγ. τρίτη (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ Μικρή τρίτη (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ Μεγ. έκτη (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Απαλή διαφωνία (ομαλή κίνηση και ψυχή)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">Η μεγάλη δευτέρα και η μικρή εβδόμη προσθέτουν μια ήπια, ευκίνητη τριβή, απαραίτητη στο μπλουζ, στο R&amp;B με ψυχή και στις πλούσιες συγχορδίες με εβδόμη της τζαζ.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ Μεγ. δευτέρα (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ Μικρή εβδόμη (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Έντονη διαφωνία (πολλή ενέργεια και τραχύτητα)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">Η μικρή δευτέρα, η μεγάλη εβδόμη και το τρίτονο συγκρούονται με γρήγορα διακροτήματα, όπως ο καρχαρίας στο «Jaws» που κάνει κύκλους ή ένας προσαγωγέας που γέρνει επίμονα προς το σπίτι.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Τρίτονο (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ Μεγ. εβδόμη (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ Μικρή δευτέρα (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Τι συμβαίνει βιολογικά μέσα στο αυτί σου;</h3>
        <ul class="article-steps-list">
          <li><strong>Κρίσιμο εύρος ζώνης (κοχλίας):</strong> Στη βασική μεμβράνη του εσωτερικού αυτιού οι αισθητήρες των συχνοτήτων βρίσκονται ο ένας δίπλα στον άλλο. Όταν δύο νότες απέχουν λιγότερο από περίπου 15–20% σε Hz, ερεθίζουν ταυτόχρονα τα ίδια τριχωτά κύτταρα και τις νιώθουμε «τραχιές».</li>
          <li><strong>Η παγίδα της λάσπης στα χαμηλά (κάτω όριο διαστημάτων):</strong> Στα βαθιά μπάσα οι συχνότητες βρίσκονται πολύ πιο κοντά σε Hertz! Ανάμεσα στο <code>Ντο2</code> (65 Hz) και το <code>Μι2</code> (82 Hz) είναι μόλις 17 Hz. Έτσι μια συνήθως «γλυκιά» μεγάλη τρίτη πέφτει μέσα στην ίδια κρίσιμη ζώνη και ακούγεται θολή. Αν την ανεβάσεις στη μεσαία περιοχή (<code>Ντο4 + Μι4</code>, απόσταση 67 Hz), ανθίζει καθαρά.</li>
          <li><strong>Αρμονικοί που συγκρούονται (φαινόμενο Helmholtz):</strong> Κάθε φυσικός ήχος έχει και πιο σιγανούς αρμονικούς. Στο <code>Ντο4 + Σι4</code> (μεγάλη εβδόμη) ο πρώτος αρμονικός πάνω από το Ντο4 είναι το <code>Ντο5</code>, που τρίβεται μόλις ένα ημιτόνιο πάνω από το <code>Σι4</code>!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Στενό και τραχύ (χαμηλή περιοχή)</h5>
            <p>Δύο νότες στριμώχνονται στην ίδια κρίσιμη ζώνη του εσωτερικού αυτιού:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ Μεγ. τρίτη στα μπάσα (Ντο2+Μι2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ Μικρή δευτέρα στα μπάσα (Ντο2+Ρε♭2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Ανοιχτό και καθαρό (μεσαία / πλατιά θέση)</h5>
            <p>Το ίδιο διάστημα ξεχωρίζει καθαρά όταν το ανεβάσεις ή το απλώσεις:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ Μεγ. τρίτη στη μέση (Ντο4+Μι4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Πλατύ σύνθετο (Ντο3+Ρε♭5)</button>
          </div>
        </div>

        <h3>3. Η μαγεία των συμφραζομένων: η τριβή γίνεται λάμψη</h3>
        <p>
          Το αν μια νότα ακούγεται δαγκωτή ή υπέροχη εξαρτάται από το αρμονικό περιβάλλον όσο και από τη φυσική. Άκου δύο νότες γυμνές και μετά το ίδιο διάστημα μέσα σε ολόκληρη συγχορδία:
        </p>

        <div class="article-highlight-box">
          <h4>Πείραμα: η μεγάλη εβδόμη ντο + σι (15 : 8)</h4>
          <p>Μόνο του το <strong>Ντο4 + Σι4</strong> δαγκώνει έντονα. Βάλε μέσα Μι4 και Σολ4 (γίνεται <strong>Cmaj7</strong>) και το αυτί ακούει πλούσια στήριξη από αρμονικούς. Η κόψη γίνεται χρυσή ζεστασιά της τζαζ!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Μόνο του: Ντο4 + Σι4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ Σε πλαίσιο: Cmaj7 (Ντο–Μι–Σολ–Σι)</button>
          </div>
        </div>
      </div>
    `,
    fi: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Fysiikka ja psykoakustiikka</span>
        <h2>Dissonanssi ei ole ”väärin” – se vie eteenpäin!</h2>
        <p class="article-lead">
          Moni aloittelija pitää <strong>konsonanssia</strong> ”kauniina” ja <strong>dissonanssia</strong> ”rikkinäisenä”. Todellisuudessa ne ovat äänellä kerrotun tarinan jin ja jang: konsonanssi on <em>lepoa ja perille pääsyä</em>, dissonanssi <em>liikettä, maustetta ja kaipuuta</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Nopea kuuntelukoe: jännite tarvitsee purkauksen</h4>
          <p>Kuuntele ensin puhdasta, paikallaan pysyvää konsonanssia – ja sitten kitkaa, joka purkautuu puhtaasti kotiin:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Vain puhdas konsonanssi (paikallaan)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Kitka → purkaus</button>
          </div>
        </div>

        <h3>1. Ei mustavalkoista: neljä astetta</h3>
        <p>
          Pythagoras havaitsi jaetulla kielellä: mitä pienempiä kokonaislukuja taajuussuhteessa on, sitä saumattomammin kaksi säveltä sulautuu yhteen. Teoriassa intervallit jaetaan neljään selvästi erottuvaan ryhmään:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Täydellinen konsonanssi (täysi sulautuminen)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Oktaavi (2:1), puhdas kvintti (3:2) ja puhdas kvartti (4:3): niin puhtaat ja yhteen lukittuneet, että kuulet melkein yhden äänen – sopivat voimasointuihin, bordunaan ja kaikuviin lopetuksiin.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Oktaavi (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Kvintti (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Kvartti (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Epätäydellinen konsonanssi (lämmin ja värikäs)</span>
              <span>5:4 · 6:5 · 5:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Suuret ja pienet terssit ja sekstit: tarpeeksi itsenäisiä hehkumaan lämmintä duurin tai mollin tunnetta. Hauska tieto: varhaiskeskiajan teoreetikot pitivät terssejä dissonansseina, ennen kuin renessanssi teki niistä harmonian sydämen!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ S. terssi (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ P. terssi (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ S. seksti (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Pehmeä dissonanssi (sulavaa liikettä ja sielua)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">Suuri sekunti ja pieni septimi tuovat mukaan lempeän, liikkuvan kitkan – välttämätön bluesissa, sielukkaassa R&amp;B:ssä ja jazzin täyteläisissä septimisoinnuissa.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ S. sekunti (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ P. septimi (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Terävä dissonanssi (paljon energiaa ja karheutta)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">Pieni sekunti, suuri septimi ja tritonus törmäävät nopeaksi huojunnaksi – kuin Tappajahain kiertelevä hai tai johtosävel, joka nojaa kiireesti kotiin.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Tritonus (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ S. septimi (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ P. sekunti (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Mitä korvassasi tapahtuu biologisesti?</h3>
        <ul class="article-steps-list">
          <li><strong>Kriittinen kaista (simpukka):</strong> Sisäkorvan basilaarikalvolla taajuuksien aistinsolut ovat vierekkäin. Kun kahden sävelen ero on alle noin 15–20 % hertseinä, ne ärsyttävät yhtä aikaa samoja karvasoluja – ja kuulemme ”karheutta”.</li>
          <li><strong>Basson puuro (lower interval limit):</strong> Syvässä bassossa taajuudet ovat hertseinä paljon lähempänä toisiaan! Sävelten <code>C2</code> (65 Hz) ja <code>E2</code> (82 Hz) väli on vain 17 Hz – siksi muuten ”ystävällinen” suuri terssi osuu samaan kriittiseen kaistaan ja puuroutuu. Keskialueella (<code>C4 + E4</code>, väli yli 67 Hz) sama intervalli kukoistaa selkeänä.</li>
          <li><strong>Hankaavat yläsävelet (Helmholtzin ilmiö):</strong> Jokainen luonnollinen sävel tuo mukanaan hiljaisempia yläsäveliä. Parissa <code>C4 + H4</code> (suuri septimi) C4:n 1. yläsävel on <code>C5</code> – ja se hankaa vain puolisävelaskeleen <code>H4</code>:n yläpuolella!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Ahdas ja karhea (matalalla)</h5>
            <p>Kaksi säveltä puristuu sisäkorvassa samaan kriittiseen kaistaan:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ S. terssi bassossa (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ P. sekunti bassossa (C2+Des2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Avoin ja selkeä (keskialue / hajallinen asettelu)</h5>
            <p>Täsmälleen sama intervalli erottuu selkeänä, kun se nostetaan tai levitetään:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ S. terssi keskialueella (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Laaja väli (C3+Des5)</button>
          </div>
        </div>

        <h3>3. Yhteyden taika: kitkasta tulee hohdetta</h3>
        <p>
          Se, kuulostaako sävel purevalta vai kauniilta, riippuu harmonisesta yhteydestä yhtä paljon kuin pelkästä fysiikasta. Soita kaksi säveltä yksinään ja kuuntele sitten täsmälleen sama intervalli kokonaisessa soinnussa:
        </p>

        <div class="article-highlight-box">
          <h4>Koe: suuri septimi C + H (15 : 8)</h4>
          <p>Yksinään <strong>C4 + H4</strong> puree terävästi. Lisää väliin E4 ja G4 (jolloin syntyy <strong>Cmaj7</strong>), niin korvasi kuulee yläsävelten täyteläisen tuen – terävyys muuttuu kultaiseksi jazzin lämmöksi!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Yksinään: C4 + H4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ Yhteydessä: Cmaj7 (C–E–G–H)</button>
          </div>
        </div>
      </div>
    `,
    pt: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Física &amp; psicoacústica</span>
        <h2>Dissonância não é “errada”: é movimento para a frente!</h2>
        <p class="article-lead">
          No começo, muita gente acha que <strong>consonância</strong> é “bonita” e <strong>dissonância</strong> é “defeituosa”. Na verdade, elas são o yin e o yang da narrativa sonora: consonância é <em>repouso e chegada</em>, e dissonância é <em>impulso, tempero e desejo</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Teste rápido de escuta: a tensão pede alívio</h4>
          <p>Ouça primeiro a pura consonância parada e depois um atrito suspenso que se resolve com clareza em casa:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Só consonância (parada)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Atrito → resolução</button>
          </div>
        </div>

        <h3>1. Nada de preto &amp; branco: um espectro de 4 níveis</h3>
        <p>
          Pitágoras descobriu em uma corda dividida: quanto menores os números inteiros na proporção de frequências, mais perfeitamente duas notas se fundem. A teoria divide os intervalos em quatro cores vivas:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Consonância perfeita (fusão completa)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Oitava (2:1), quinta justa (3:2) &amp; quarta justa (4:3): tão puras e encaixadas que quase se ouve um único som. Feitas para power chords, bordões e finais ressonantes.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Oitava (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ 5ª (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ 4ª (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Consonância imperfeita (quente &amp; colorida)</span>
              <span>5:4 · 6:5 · 5:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Terças e sextas maiores &amp; menores: independência suficiente para brilhar com calor maior ou menor. Curiosidade: teóricos do início da Idade Média tratavam as terças como dissonâncias, antes de o Renascimento fazer delas o coração da harmonia!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ 3ª maior (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ 3ª menor (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ 6ª maior (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Dissonância suave (movimento &amp; soul)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">A 2ª maior e a 7ª menor acrescentam um atrito leve e móvel, essencial no blues, no R&amp;B e nos ricos acordes de sétima do jazz.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ 2ª maior (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ 7ª menor (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Dissonância forte (muita energia &amp; aspereza)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">2ª menor, 7ª maior e trítono se chocam com batimentos rápidos, como o tubarão do filme à espreita ou uma sensível que se inclina com urgência para casa.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Trítono (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ 7ª maior (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ 2ª menor (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. O que acontece biologicamente no seu ouvido?</h3>
        <ul class="article-steps-list">
          <li><strong>Banda crítica (cóclea):</strong> ao longo da membrana basilar do ouvido interno, os sensores de frequência ficam lado a lado. Quando duas notas estão a menos de cerca de 15–20% uma da outra em Hz, excitam ao mesmo tempo as mesmas células ciliadas, e surge a sensação de “aspereza”.</li>
          <li><strong>A armadilha do grave embolado (limite inferior dos intervalos):</strong> no grave profundo, as frequências ficam muito mais próximas em Hertz! Entre <code>C2</code> (65 Hz) e <code>E2</code> (82 Hz) há só 17 Hz. Por isso, uma 3ª maior normalmente “doce” cai na mesma banda crítica e soa embolada. No registro médio (<code>C4 + E4</code>, 67 Hz de distância), ela floresce com clareza.</li>
          <li><strong>Choque de harmônicos (efeito Helmholtz):</strong> toda nota natural traz harmônicos mais fracos. Em <code>C4 + B4</code> (7ª maior), o segundo harmônico de C4 é <code>C5</code>, que fricciona a apenas um semitom acima de <code>B4</code>!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Apertado &amp; áspero (registro grave)</h5>
            <p>Duas notas se espremem na mesma banda crítica do ouvido interno:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ 3ª maior no grave (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ 2ª menor no grave (C2+D♭2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Aberto &amp; claro (médio / voicing amplo)</h5>
            <p>O mesmo intervalo se separa com nitidez quando sobe ou se abre:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ 3ª maior no médio (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Intervalo composto amplo (C3+D♭5)</button>
          </div>
        </div>

        <h3>3. A mágica do contexto: do atrito ao brilho</h3>
        <p>
          Uma nota soar cortante ou linda depende tanto do contexto harmônico quanto da física pura. Toque duas notas sozinhas e depois ouça o mesmo intervalo dentro de um acorde completo:
        </p>

        <div class="article-highlight-box">
          <h4>Experimento: a 7ª maior Dó + Si (15 : 8)</h4>
          <p>Sozinhas, <strong>C4 + B4</strong> cortam com força. Coloque E4 e G4 entre elas (formando <strong>Cmaj7</strong>), e o ouvido percebe um apoio rico de harmônicos, que transforma a aresta em calor dourado de jazz!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Isoladas: C4 + B4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ No contexto: Cmaj7 (C–E–G–B)</button>
          </div>
        </div>
      </div>
    `,
    ja: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">物理と心理音響</span>
        <h2>不協和は「間違い」ではなく、前へ進む力！</h2>
        <p class="article-lead">
          はじめは、<strong>協和</strong>を「きれい」、<strong>不協和</strong>を「壊れている」と思いがちです。でも本当は、音の物語の陰と陽です。協和は<em>休息と到着</em>、不協和は<em>推進力、スパイス、あこがれ</em>を表します。
        </p>

        <div class="article-highlight-box">
          <h4>簡単な聴き比べ：緊張には解放が必要</h4>
          <p>まず動きのない協和だけを、次に、摩擦がきれいに解けて家へ帰るところを聴きましょう：</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ 協和だけ（動きなし）</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ 摩擦 → 解決</button>
          </div>
        </div>

        <h3>1. 白か黒かではない：4つの段階</h3>
        <p>
          ピタゴラスは、分けた弦で発見しました。振動比の数が小さいほど、2つの音はよく溶け合います。音楽理論では、音程を4つの色合いに分けます：
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. 完全協和音程（完全に溶け合う）</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">オクターブ（2:1）、完全5度（3:2）、完全4度（4:3）。とても澄んで溶け合い、ほとんど1つの音に聞こえます。パワーコード、持続音、力強い終わりにぴったりです。</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ オクターブ（2:1）</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ 5度（3:2）</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ 4度（4:3）</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. 不完全協和音程（温かく、色彩豊か）</span>
              <span>5:4 · 6:5 · 5:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">長・短3度と長・短6度。ほどよく独立していて、長調や短調の温かい感情を輝かせます。豆知識：中世のはじめの理論では、3度は不協和とされていました。ルネサンスになって、和声の中心になったのです！</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ 長3度（5:4）</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ 短3度（6:5）</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ 長6度（5:3）</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. おだやかな不協和（なめらかな動きとソウル）</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">長2度と短7度は、やわらかく動きのある摩擦を加えます。ブルース、ソウルフルなR&amp;B、豊かなジャズの七の和音に欠かせません。</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ 長2度（9:8）</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ 短7度（16:9）</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. 鋭い不協和（強い力とざらつき）</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">短2度、長7度、トライトーンは、速いうなりを伴ってぶつかります。「ジョーズ」で忍び寄るサメや、家へ急ぐ導音のようです。</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ トライトーン（45:32）</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ 長7度（15:8）</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ 短2度（16:15）</button>
            </div>
          </div>
        </div>

        <h3>2. 耳の中では、何が起きている？</h3>
        <ul class="article-steps-list">
          <li><strong>臨界帯域（蝸牛）：</strong>内耳の基底膜には、周波数を感じるところが並んでいます。2つの音のHzの差がおよそ15〜20%より近いと、同じ有毛細胞を同時に刺激して、「ざらつき」が生まれます。</li>
          <li><strong>低音の濁りの落とし穴（低音域での音程の限界）：</strong>低い音では、Hzの差がずっと小さくなります！ <code>C2</code>（65 Hz）と<code>E2</code>（82 Hz）の差は、わずか17 Hz。ふだんは「甘い」長3度が、同じ臨界帯域に入ってぼやけ、濁って聞こえます。中音域（<code>C4 + E4</code>、差は67 Hz）に上げると、きれいに花開きます。</li>
          <li><strong>ぶつかる倍音（ヘルムホルツの考え方）：</strong>自然の音には、弱い倍音が重なっています。<code>C4 + B4</code>（長7度）では、C4のすぐ上の倍音が<code>C5</code>。<code>B4</code>のわずか半音上でこすれ合います！</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>狭くざらざら（低い音域）</h5>
            <p>2つの音が、内耳の同じ臨界帯域に押し込まれます：</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ 低音の長3度（C2+E2）</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ 低音の短2度（C2+D♭2）</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>広く澄んだ響き（中音域／広い配置）</h5>
            <p>まったく同じ音程でも、高くしたり広げたりすると、はっきり分かれます：</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ 中音域の長3度（C4+E4）</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ オクターブ広げた形（C3+D♭5）</button>
          </div>
        </div>

        <h3>3. 前後関係の魔法：摩擦を輝きに変える</h3>
        <p>
          音が鋭く聞こえるか、美しく聞こえるかは、物理だけでなく、和音の中での役割にもよります。まず2つの音だけを、次に同じ音程を和音の中で聴きましょう：
        </p>

        <div class="article-highlight-box">
          <h4>実験：長7度 C + B（15 : 8）</h4>
          <p><strong>C4 + B4</strong>だけでは、鋭く刺さります。間にE4とG4を入れる（<strong>Cmaj7</strong>になる）と、豊かな倍音に支えられ、とげとげしさが、金色のジャズの温かさに変わります！</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ 2つの音だけ：C4 + B4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ 和音の中で：Cmaj7（C–E–G–B）</button>
          </div>
        </div>
      </div>
    `,
    ko: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">물리와 심리 음향</span>
        <h2>불협화는 ‘틀린 소리’가 아니라 긴장이에요!</h2>
        <p class="article-lead">
          <strong>협화</strong>라고 하면 ‘예쁘다’, <strong>불협화</strong>라고 하면 ‘틀렸다’를 떠올리기 쉬워요. 사실 둘은 음악이 이야기를 할 수 있게 해 주는 두 극이에요. 협화는 <em>도착과 쉼</em>, 불협화는 다음 소리로 가는 <em>출발, 자극, 힘</em>이에요.
        </p>

        <div class="article-highlight-box">
          <h4>간단한 테스트: 긴장은 풀림을 바라요</h4>
          <p>가만히 쉬기만 하는 코드 진행을 먼저 듣고, 바로 이어서 걸림음의 부딪침이 시원하게 풀리는 진행을 들어 보세요:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ 협화만 (움직임 없음)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ 부딪침 → 해결</button>
          </div>
        </div>

        <h3>1. 흑백이 아니에요: 네 단계 스펙트럼</h3>
        <p>
          피타고라스는 벌써 줄을 나누면서 알아냈어요. 진동수 비를 이루는 정수가 작을수록 두 음은 하나처럼 더 잘 섞여요. 음악 이론에서는 섬세하게 네 단계로 나눠요:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. 완전 협화 (가장 잘 섞임)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">옥타브(2:1), 완전5도(3:2), 완전4도(4:3): 매끄럽고 안정돼서 두 소리로 나뉘어 들리지 않을 정도예요. 파워 코드, 열린 지속음, 마지막 화음에 딱 맞아요.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ 옥타브 (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ 완전5도 (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ 완전4도 (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. 불완전 협화 (따뜻하고 색깔 있음)</span>
              <span>5:4 · 6:5 · 5:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">장·단3도와 장·단6도: 저마다의 개성이 넉넉해서 장화음과 단화음의 색을 살려 줘요. 재미있는 사실: 중세 초기에는 3도도 불협화로 여겼어요. 르네상스에 와서야 협화의 중심이 됐어요!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ 장3도 (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ 단3도 (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ 장6도 (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. 부드러운 불협화 (은근한 자극과 흐름)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">장2도와 단7도는 기분 좋게 움직이는 부딪침을 만들어요. 재즈의 7화음, 블루스, 요즘 발라드에 빠질 수 없어요.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ 장2도 (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ 단7도 (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. 날카로운 불협화 (큰 에너지와 거칠기)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">단2도, 장7도, 트라이톤은 빠른 맥놀이와 함께 부딪쳐요. 물속에서 다가오는 “죠스”처럼, 풀리기 직전의 이끎음처럼요.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ 트라이톤 (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ 장7도 (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ 단2도 (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. 그때 속귀에서는 무슨 일이 일어날까요?</h3>
        <ul class="article-steps-list">
          <li><strong>임계 대역 (달팽이관):</strong> 달팽이관의 바닥막에는 주파수마다 담당하는 자리가 나란히 있어요. 두 음이 너무 가까우면(주파수 차이가 약 15–20%보다 작으면) 같은 털세포가 동시에 자극을 받아서 거칠게 떨리는 소리(‘거칠기’)로 느껴져요.</li>
          <li><strong>저음의 효과 (Lower Interval Limit):</strong> 낮은 베이스 음역에서는 헤르츠 간격이 아주 좁아져요! <code>C2</code>(65 Hz)와 <code>E2</code>(82 Hz)는 겨우 17 Hz 차이예요. 본래 ‘다정한’ 장3도도 거기서는 같은 임계 대역에 들어가서 뭉개지기 시작해요. 가운데 음역(<code>C4 + E4</code>, 67 Hz 넘게 차이)에서는 똑같은 음정이 환하고 또렷하게 들려요.</li>
          <li><strong>부딪치는 배음 (헬름홀츠 효과):</strong> 자연스러운 음에는 언제나 작은 배음이 함께 울려요. <code>C4 + B4</code>(장7도)에서는 C4의 첫 배음이 <code>C5</code>예요. 이 음이 <code>B4</code>와 겨우 반음 차이로 부딪쳐요!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>좁고 거칠게 (낮은 음역)</h5>
            <p>두 음이 속귀의 같은 임계 대역에 몰려요:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ 베이스의 장3도 (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ 베이스의 단2도 (C2+D♭2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>맑고 또렷하게 (가운데 / 넓게)</h5>
            <p>같은 음정도 더 높거나 넓게 벌리면 깨끗하게 나뉘어 들려요:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ 가운데의 장3도 (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ 넓게 벌려서 (C3+D♭5)</button>
          </div>
        </div>

        <h3>3. 맥락의 마법: 화음이 부딪침을 빛으로 바꾸는 방법</h3>
        <p>
          음이 날카로운지 황홀한지는 물리만이 아니라 음악 기억과 함께 울리는 음도 정해요. 두 음을 따로 들은 다음, 똑같은 음정이 풍성한 화음 안에 들어 있을 때를 들어 보세요:
        </p>

        <div class="article-highlight-box">
          <h4>실험: 장7도 C + B (15 : 8)</h4>
          <p><strong>C4 + B4</strong>만 연주하면 귀에 뾰족하게 부딪쳐요. 그 사이에 E4와 G4를 넣으면(<strong>Cmaj7</strong>) 뇌는 따뜻하고 잘 어울리는 코드로 들어요. 날카로움이 금빛 재즈의 윤기로 바뀌어요!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ 따로: C4 + B4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ 코드 안에서: Cmaj7 (C–E–G–B)</button>
          </div>
        </div>
      </div>
    `,
    hu: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Fizika és pszichoakusztika</span>
        <h2>A disszonancia nem „hibás” – hanem feszültség!</h2>
        <p class="article-lead">
          A <strong>konszonanciáról</strong> gyakran a „szép”, a <strong>disszonanciáról</strong> a „hibás” jut eszünkbe. Valójában ez a két pólus teszi egyáltalán elbeszélővé a zenét: a konszonancia a <em>megérkezés és a pihenés</em>, a disszonancia az <em>elindulás, az inger és a hajtóerő</em> a következő hangzás felé.
        </p>

        <div class="article-highlight-box">
          <h4>Gyors próba: a feszültség oldást kíván</h4>
          <p>Hallgass meg egy akkordmenetet, amely csupán nyugalomban időzik – és közvetlenül mellette egy késleltetés súrlódását, amely felszabadítóan oldódik:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Csak konszonancia (mozdulatlan)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Súrlódás → oldás</button>
          </div>
        </div>

        <h3>1. Nem fekete-fehér: a négyfokozatú spektrum</h3>
        <p>
          Már Püthagorasz felfedezte a felosztott húron: minél kisebb egész számokból áll egy frekvenciaarány, annál erősebben olvad egységgé a két hang. A zeneelmélet négy finom fokozatot különböztet meg:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Tökéletes konszonancia (a legteljesebb összeolvadás)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Oktáv (2:1), kvint (3:2) és kvart (4:3): olyan sima és stabil, hogy alig hallani ki belőle két külön szólamot – ideális power chordokhoz, nyitott bordunhangzásokhoz vagy záróakkordokhoz.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Oktáv (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Kvint (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Kvart (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Tökéletlen konszonancia (meleg és színes)</span>
              <span>5:4 · 6:5 · 5:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Nagy és kis terc, valamint a szextek: elég önállóak ahhoz, hogy élővé tegyék a dúr és a moll színeit. Érdekesség: a korai középkorban a terc még disszonanciának számított – csak a reneszánszban lett belőle a konszonancia szíve!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ Nagy terc (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ Kis terc (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ Nagy szext (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Enyhe disszonancia (lágy inger és áramlás)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">A nagy szekund és a kis szeptim kellemes, mozgékony súrlódást kelt – nélkülözhetetlen a jazz szeptimakkordjaihoz, a blueshoz és a modern balladákhoz.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ Nagy szekund (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ Kis szeptim (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Éles disszonancia (nagy energia és érdesség)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">A kis szekund, a nagy szeptim és a tritónusz gyors lebegéssel ütközik össze – mint a cápa a vízben, vagy a vezetőhang közvetlenül a feloldódása előtt.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Tritónusz (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ Nagy szeptim (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ Kis szekund (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Mi történik közben biológiailag a belső fülben?</h3>
        <ul class="article-steps-list">
          <li><strong>Kritikus sávszélesség (csiga):</strong> a fülünk csigájában (az alaphártyán) a különböző frekvenciák receptorai egymás mellett helyezkednek el. Ha két hang túl közel van egymáshoz (kb. 15–20% frekvenciakülönbség alatt), pontosan ugyanazok a szőrsejtek kerülnek egyszerre nyomás alá – ezt érdes vibrálásnak („érdességnek”) érezzük.</li>
          <li><strong>A basszushatás (lower interval limit):</strong> a mély basszusban a hertztávolságok rendkívül közel kerülnek egymáshoz! A <code>C2</code> (65 Hz) és az <code>E2</code> (82 Hz) között csak 17 Hz van – az egyébként „barátságos” nagy terc itt ugyanabba a kritikus sávba esik, és összemosódik. Középfekvésben (<code>C4 + E4</code>, több mint 67 Hz távolság) ugyanez a hangköz ragyogóan tiszta.</li>
          <li><strong>Súrlódó felhangok (Helmholtz-hatás):</strong> minden természetes hang halk felhangokat hoz magával. A <code>C4 + H4</code> esetén (nagy szeptim) a C4 1. felhangja a <code>C5</code> – és ez mindössze egyetlen félhanggal a <code>H4</code> fölött súrlódik!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Szűk és érdes (mély regiszter)</h5>
            <p>Két hang tolong a belső fül ugyanazon kritikus sávjában:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ Nagy terc a basszusban (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ Kis szekund a basszusban (C2+Desz2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Világos és szétváló (közép / tág)</h5>
            <p>Ugyanaz a hangköz magasabb vagy tágabb fekvésben tisztán szétválik:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ Nagy terc középen (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Tágan kifeszítve (C3+Desz5)</button>
          </div>
        </div>

        <h3>3. Az összefüggés varázsa: hogyan lesz a súrlódásból fény</h3>
        <p>
          Hogy egy hang élesnek vagy varázslatosnak hat-e, azt nemcsak a fizika dönti el, hanem a zenei emlékezeted és a kísérő hangok is. Játssz le két hangot önmagában – majd hallgasd meg pontosan ugyanazt a hangközt egy teljes akkordba ágyazva:
        </p>

        <div class="article-highlight-box">
          <h4>Kísérlet: a nagy szeptim, C + H (15:8)</h4>
          <p>Önmagában a <strong>C4 + H4</strong> hegyesen súrlódik a fülben. De ha közéjük tesszük az E4 és a G4 hangot (<strong>Cmaj7</strong>), az agyunk meleg, kerek akkordot hall – az élesség aranyló jazzfénnyé változik!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Önmagában: C4 + H4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ Összefüggésben: Cmaj7 (C–E–G–H)</button>
          </div>
        </div>
      </div>
    `
  }))
});
