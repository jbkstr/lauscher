// Lauscher • Wissen – articles/12-world-music-cultures
"use strict";

registerArticle({
  id: "art-world-music-cultures",
  icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"/><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"/></svg>",
  badgeClass: "badge-lilac",
  title: text({
    "de": "Musiksysteme der Welt: 12 Töne, Mikrotonalität & Kultur",
    "en": "Musical Systems of the World: 12 Tones, Microtonality & Culture",
    "fr": "Systèmes musicaux du monde : 12 tons, microtonalité et culture",
    "es": "Sistemas musicales del mundo: 12 notas, microtonalidad y cultura",
    "it": "Sistemi musicali del mondo: 12 note, microtonalità e cultura",
    "nl": "Muzieksystemen van de wereld: 12 tonen, microtonaliteit & cultuur",
    "da": "Verdens musiksystemer: 12 toner, mikrotonalitet og kultur",
    "no": "Verdens musikksystemer: 12 toner, mikrotonalitet og kultur",
    "pl": "Systemy muzyczne świata: 12 dźwięków, mikrotonalność i kultura",
    "cs": "Hudební systémy světa: 12 tónů, mikrotonalita a kultura",
    "tr": "Dünyanın müzik sistemleri: 12 nota, mikrotonalite ve kültür",
    "uk": "Музичні системи світу: 12 тонів, мікротональність і культура",
    "ur": "دنیا کے موسیقی نظام: 12 سُر، مائیکروٹونلٹی اور ثقافت",
    "ar": "الأنظمة الموسيقية في العالم: 12 نغمة، الميكروتونالية والثقافة",
    sv: "Världens musiksystem: 12 toner, mikrotonalitet & kultur",
    el: "Μουσικά συστήματα του κόσμου: 12 νότες, μικροτονικότητα και πολιτισμός",
    fi: "Maailman säveljärjestelmät: 12 säveltä, mikrotonaalisuus ja kulttuuri",
    pt: "Sistemas musicais do mundo: 12 notas, microtons e cultura",
    ja: "世界の音階と音律：12の音、微分音、文化",
    ko: "세계의 음악 체계: 12음, 미분음, 문화",
    hu: "A világ zenei rendszerei: 12 hang, mikrotonalitás és kultúra"
  }),
  subtitle: text({
    "de": "Warum das westliche Klavier nur eine von vielen Klangwelten ist",
    "en": "Why the Western piano is only one of humanity’s sonic universes",
    "fr": "Pourquoi le piano occidental n’est qu’un univers sonore parmi d’autres",
    "es": "Por qué el piano occidental es solo un universo sonoro entre muchos",
    "it": "Perché il pianoforte occidentale è solo un universo sonoro tra tanti",
    "nl": "Waarom de westerse piano slechts één van de klankwerelden van de mensheid is",
    "da": "Hvorfor det vestlige klaver kun er én af mange klangverdener",
    "no": "Hvorfor det vestlige pianoet bare er én av mange klangverdener",
    "pl": "Dlaczego zachodni fortepian to tylko jeden z wielu światów brzmienia",
    "cs": "Proč je západní klavír jen jedním z mnoha zvukových světů",
    "tr": "Batı piyanosu neden sayısız ses evreninden yalnızca biridir?",
    "uk": "Чому західне фортепіано — лише один із багатьох звукових всесвітів",
    "ur": "مغربی پیانو انسانیت کی بے شمار صوتی کائناتوں میں سے صرف ایک ہے",
    "ar": "لماذا يُعدّ البيانو الغربي مجرد واحد من عوالم الإنسان الصوتية",
    sv: "Varför det västerländska pianot bara är ett av mänsklighetens klanguniversum",
    el: "Γιατί το δυτικό πιάνο είναι μόνο ένας από τους ηχητικούς κόσμους της ανθρωπότητας",
    fi: "Miksi länsimainen piano on vain yksi ihmiskunnan monista sävelmaailmoista",
    pt: "Por que o piano ocidental é só um dos universos sonoros da humanidade",
    ja: "西洋のピアノは、たくさんある音の宇宙の1つにすぎない",
    ko: "서양 피아노가 수많은 소리 세계 가운데 하나일 뿐인 까닭",
    hu: "Miért csak egy a sok hangzásvilág közül a nyugati zongora"
  }),
  tag: text({
    "de": "Weltmusik & Akustik",
    "en": "World Music & Acoustics",
    "fr": "Musiques du monde & Acoustique",
    "es": "Músicas del mundo & acústica",
    "it": "Musiche del mondo & acustica",
    "nl": "Wereldmuziek & akoestiek",
    "da": "Verdensmusik og akustik",
    "no": "Verdensmusikk og akustikk",
    "pl": "Muzyka świata i akustyka",
    "cs": "Hudba světa a akustika",
    "tr": "Dünya müzikleri & akustik",
    "uk": "Музика світу й акустика",
    "ur": "عالمی موسیقی اور صوتیات",
    "ar": "موسيقى العالم والصوتيات",
    sv: "Världsmusik & akustik",
    el: "Μουσικές του κόσμου και ακουστική",
    fi: "Maailmanmusiikki ja akustiikka",
    pt: "Música do mundo e acústica",
    ja: "世界の音楽と音響",
    ko: "세계 음악과 음향",
    hu: "Világzene és akusztika"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Kulturen, Stimmung &amp; Mikrotonalität</span>
        <h2>Das 12-Ton-Raster ist eine Erfindung – kein Naturgesetz</h2>
        <p class="article-lead">
          Wer mit Klavier, Gitarre oder westlicher Popmusik aufwächst, hält 12 feste Halbtöne pro Oktave oft für die natürliche Grundordnung jeder Musik. Doch ein Blick rund um den Globus zeigt das Gegenteil: Andere Kulturen verfeinern Tonleitern auf über 22 oder 53 Stufen, biegen Töne bewusst zwischen den Klavier­tasten hindurch, stimmen ganze Orchester mit gewollter Schwebung – oder erzählen stundenlange Dramen ganz ohne westliche Akkordfolgen.
        </p>

        <h3>1. Das westliche Dilemma: Warum wir das Klavier „leicht verstimmt“ haben</h3>
        <p>
          In der Naturphysik schwingen Intervalle in glatten Zahlenverhältnissen (<em>Reine Stimmung</em>): Eine reine Quinte schwingt exakt <code>3:2</code> (ca. 701,96 Cent), eine reine große Terz <code>5:4</code> (386,31 Cent). Baut man jedoch zwölf reine Quinten übereinander, landet man nicht genau sieben Oktaven höher – es bleibt ein kleiner Überschuss von etwa <strong>23,5 Cent</strong> (das <em>Pythagoreische Komma</em>). Auf einem starren Tasteninstrument bedeutet das: Stimmst du eine Tonart kristallklar rein, klingen entfernte Tonarten grausam verstimmt.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Westliche Lösung (Ab dem 19. Jh. → Heute)</h5>
            <p>Nach Jahrhunderten der <em>Wohltemperierten Stimmungen</em> (wie bei Bach, in denen jede Tonart noch eine eigene Färbung behielt) setzte sich die <strong>gleichstufige 12-Ton-Stimmung (12-TET)</strong> durch: Alle 12 Halbtöne sind mathematisch exakt <code>100 Cent</code> groß. Dafür zahlt das Ohr einen leisen Preis: Jede große Terz ist rund <strong>+14 Cent</strong> zu hoch und jede Quinte <strong>−2 Cent</strong> zu eng – doch als Belohnung lassen sich alle 12 Tonarten frei modulieren und ganze Orchester mehrstimmig (<em>vertikal</em>) schichten.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Der Weg vieler Weltkulturen</h5>
            <p>Traditionen, die sich auf eine meisterhafte Melodielinie (<em>horizontal</em>) oder einen liegenden Grundton (<em>Bordun / Drone</em>) konzentrieren, brauchen keine starren Akkord-Modulationen quer durch den Quintenzirkel. Sie verzichten bewusst auf gleichgroße Halbtöne – und gewinnen dafür akustisch glockenreine Obertöne, feinste emotionale Schattierungen zwischen den Tasten und unzählige Skalenfarben (<em>Maqamat</em>, <em>Ragas</em>, <em>Dastgāh</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Hörvergleich: Reiner Natur-Dreiklang vs. westliches 12-TET-Klavier</h4>
          <p>Höre zuerst den physikalisch reinen Dur-Dreiklang (<code>4:5:6</code> – Quinte <code>3:2</code>, Terz <code>5:4</code>) – und direkt danach denselben C-Dur-Akkord in gleichstufiger 12-TET-Stimmung. Achte auf das leise Flimmern in der 12-TET-Terz!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Reiner Dur-Dreiklang (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Gleichstufig 12-TET (Klavier)</button>
          </div>
        </div>

        <h3>2. Was bedeutet eigentlich „Mikrotonalität“? (Cents &amp; Kommas)</h3>
        <p>
          Um Tonhöhen jenseits unseres Klavierrasters präzise zu messen, teilen Akustiker jede Oktave in exakt <strong>1.200 Cent</strong>. Jeder einzelne westliche Halbton entspricht genau <code>100 Cent</code> – dazwischen liegt jedoch ein riesiges Universum:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Was das Ohr noch auflöst</strong>
            In guter Hörlage erkennen trainierte Ohren schon Unterschiede ab <strong>3 bis 6 Cent</strong> – besonders bei stehenden Tönen durch feine Schwebungen oder Farbumschläge.
          </div>
          <div class="physics-fact-item">
            <strong>Viertelton &amp; Dreiviertelton</strong>
            Ein echter <strong>Viertelton</strong> misst <code>50 Cent</code>, ein neutraler <strong>Dreiviertelton</strong> <code>150 Cent</code> – Letzterer klingt weder nach Dur noch nach Moll, sondern wie eine völlig eigene Welt.
          </div>
          <div class="physics-fact-item">
            <strong>Das Komma (ca. 22–24 Cent)</strong>
            In der türkischen Makam-Theorie wird der Ganzton in <strong>9 Holdrian-Kommas</strong> (je ~22,6 Cent) geteilt – das ergibt ein Feinraster von <strong>53 Stufen pro Oktave</strong>!
          </div>
          <div class="physics-fact-item">
            <strong>Ton als Bewegung, nicht Punkt</strong>
            In vielen Kulturen ist ein Ton kein statischer Punkt auf einer Klaviertaste, sondern eine lebendige Kurve aus Anschleifen, Vibrato und Ausschwingen rund um ein Zielzentrum.
          </div>
        </div>

        <h3>3. Arabische, persische &amp; türkische Welt: Maqam, Makam &amp; Dastgāh</h3>
        <p>
          Vom Atlantik über Kairo, Bagdad und Teheran bis Istanbul schlägt das Herz der Kunstmusik nicht in Akkordfolgen, sondern in feinst abgestimmten melodischen Wegen: den <strong>Maqamat</strong> (arabisch), <strong>Makamlar</strong> (türkisch) oder <strong>Dastgāh-ha</strong> (persisch, mit den Vierteltonzeichen <em>Koron</em> und <em>Sori</em>). Anstelle der kompletten Sieben-Ton-Leiter als bloßes Rohmaterial denkt man hier in kleinen 3- bis 5-tönigen Zellen namens <strong>Jins</strong> (Pl. <em>Ajnas</em>). Ein Maqam ist gleichzeitig Skala, bevorzugte Phrasierungsrichtung (<em>Sayr</em> – wo startet die Melodie, wo ruht sie, wohin löst sie sich?) und emotionaler Seelenzustand.
        </p>
        <p>
          Das berühmteste Markenzeichen dieser Welt sind die <strong>neutralen Intervalle</strong> – etwa die <em>neutrale Terz</em> bei rund <strong>350 Cent</strong> (genau in der Mitte zwischen westlicher kleiner Terz mit 300 Cent und großer Terz mit 400 Cent!). Auf einem westlichen Klavier existiert dieser Ton schlicht nicht; auf bundlosen Saiteninstrumenten wie der <em>Oud</em> oder der Längsflöte <em>Ney</em> bildet er dagegen das strahlende, zugleich weiche Zentrum ganzer Epochen.
        </p>

        <div class="article-highlight-box">
          <h4>Mikroton-Experiment: Drei Terzen im direkten Vergleich (Maqam Rast &amp; Bayati)</h4>
          <p>Höre denselben Grundton mit westlicher großer Terz (<code>400 ct</code>), arabischer neutraler Terz (<code>350 ct</code>) und westlicher kleiner Terz (<code>300 ct</code>) – danach eine echte Wendung in <strong>Maqam Rast</strong> (mit neutraler 3. und 7. Stufe) sowie das charakteristische Viertelton-Pendel von <strong>Maqam Bayati</strong>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ Gr. vs. Neutrale vs. Kl. Terz</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqam Rast (350 &amp; 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqam Bayati (150-ct-Stufe)</button>
          </div>
        </div>

        <h3>4. Südasien (Pakistan &amp; Indien): Raga, 22 Shrutis, Tanpura &amp; Tala</h3>
        <p>
          In der klassischen hindustanischen Musik – tief verwurzelt in ganz Nordindien und Pakistan (etwa im Gesang des <em>Khyal</em>, des spirituellen <em>Qawwali</em> oder auf Sitar, Sarangi und Bansuri) – ruht alles über einem einzigen, ununterbrochen schwingenden Klangteppich: dem obertonreichen Bordun der <strong>Tanpura</strong> (meist Grundton <code>Sa</code> und Quinte <code>Pa</code>). Weil die Harmonie nicht ständig den Grundton wechselt, braucht niemand temperierte Kompromiss-Töne.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 Shrutis (Mikro-Abstufungen):</strong> Obwohl ein <em>Raga</em> meist 5, 6 oder 7 Hauptstufen (<em>Svara</em>) nutzt, wählt das System aus <strong>22 feinen Mikroton-Positionen (Shrutis)</strong> je Oktave. Ein tief alteriertes <code>Ati-Komal Re</code> in Raga Bhairav liegt mit rund 90 Cent noch etwas näher am Grundton als eine westliche kleine Sekunde (100 Cent) – und erzeugt genau dadurch diese feierliche Morgendämmerungs-Schwere.</li>
          <li><strong>Der Raum zwischen den Noten (Meend, Andolan &amp; Gamak):</strong> Auf einer Sitar oder in der Gesangsstimme gilt ein gerader, unbewegter Ton fast als nackt. Die wahre Schönheit liegt in <em>Meend</em> (glattes Ziehen von einem Ton zum anderen), <em>Andolan</em> (langsam-sanftes Umkreisen eines Mikrotons) und <em>Gamak</em> (kraftvolle Verzierungsbögen). Nicht der einzelne Punkt ist der Ton – die geschwungene Brücke dazwischen erzählt die Geschichte.</li>
          <li><strong>Raga &amp; Tageszeit:</strong> Ein Raga ist eine musikalische Persönlichkeit mit Aufstiegs- (<em>Aroha</em>) und Abstiegspfad (<em>Avaroha</em>), Hauptruheton (<em>Vadi</em>) und eigener Uhrzeit (Morgen-Ragas wie <em>Bhairav</em> vs. Nacht-Ragas wie <em>Darbari Kanada</em>).</li>
          <li><strong>Tala (Zyklische Zeit):</strong> Statt in geraden Balkentakten voranzumarschieren, kreist der Rhythmus auf der <em>Tabla</em> in geschlossenen Zyklen von z. B. 16 Schlägen (<em>Teental</em>), 10 Schlägen (<em>Jhaptal</em>) oder 7 Schlägen (<em>Rupak</em>) immer wieder zur goldenen „Eins“ zurück – dem <strong>Sam</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Hörbeispiel: Raga Bhairav über schwingendem Tanpura-Bordun (Sa–Pa)</h4>
          <p>Achte bewusst auf die sehr tief angesetzte zweite Stufe (<code>Ati-Komal Re</code>) und die Spannung der ebenfalls erniedrigten sechsten Stufe (<code>Komal Dha</code>), die sich langsam wieder zum ruhenden <code>Sa</code> senkt:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Raga Bhairav (Tanpura + 22-Shruti-Intonation)</button>
          </div>
        </div>

        <h3>5. Indonesien (Java &amp; Bali): Gamelan, Sléndro, Pélog &amp; Meereswellen</h3>
        <p>
          Kaum eine Tradition bricht radikalere Tabus unserer westlichen Schulmusik als das <strong>Gamelan</strong>-Orchester aus Java und Bali. Hier geht es nicht um ein allgemeingültiges Kammerton-<code>A = 440 Hz</code>: <strong>Jedes bedeutende Gamelan-Ensemble besitzt seine ganz eigene, unverwechselbare Gesamtstimmung!</strong> Zwei Ensembles lassen sich deshalb nicht einfach zusammenspielen – ähnlich wie jedes Orchester seinen eigenen Charakterklang hütet.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Sléndro: 5 fast gleichgroße Schritte</h5>
            <p>Teilt die Oktave nicht in 12 Hälften, sondern grob in <strong>5 ähnlich große Abstände</strong> von rund <code>240 Cent</code>. Das Faszinierende: In einer idealen Sléndro-Stimmung gibt es weder eine exakte westliche große Terz noch eine klassische reine Quinte oder Quarte – das Ohr lässt westliche Akkord-Erwartungen einfach los!</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pélog &amp; Ombak (Die „Meereswelle“)</h5>
            <p><strong>Pélog</strong> spannt 7 asymmetrische Töne auf (teils enge Halbtöne, teils riesige Sprünge), aus denen 5er-Modi gewählt werden. Auf Bali werden Metallophone zudem paarweise gespielt: ein Instrument heißt <em>Pengumbang</em> (leicht tiefer), das Partner-Instrument <em>Pengisep</em> (etwa <strong>5–8 Hz höher</strong>). Zusammengeschlagen entsteht kein Fehler, sondern das schimmernde, atmende Pulsieren namens <strong>Ombak</strong> („Welle“).</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Sléndro-Reihe (~240 ct gleichstufig)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Balinesisches Ombak-Schimmern (~7 Hz)</button>
        </div>

        <h3>6. Subsahara-Afrika &amp; Ostasien: Polyrhythmik, Blue Notes &amp; die Kunst der Stille</h3>
        <ul class="article-steps-list">
          <li><strong>Subsahara-Afrika – Verzahnte Zyklen &amp; Asymmetrie:</strong> Wo westliche Musik oft über komplexe Akkordwechsel spannt, baut traditionelle west- und zentralafrikanische Ensemble-Musik atemberaubende architektonische Rhythmusnetze. Mehrere Musiker spielen gleichzeitig in entgegengesetzten Grundpulsen (<strong>3 gegen 4</strong> oder <strong>3 gegen 2</strong>, also echte <em>Polyrhythmik</em>), zusammengehalten durch eine asymmetrische metallene Leitfigur namens <strong>Bell Timeline</strong> (z. B. das 12/8-Standardmuster <code>x . x . x x . x . x . x</code>). Höre genau hin – kein Part dominiert allein; erst das Zusammenspiel (<em>Interlocking</em>) und der Ruf-Antwort-Wechsel (<em>Call &amp; Response</em>) ergeben die Gesamtmelodie.</li>
          <li><strong>Von Westafrika in Blues, Jazz &amp; Pop (Blue Notes!):</strong> Als versklavte afrikanische Musiker in Nordamerika mit der westlichen Gitarre, dem Klavier und Blechblasinstrumenten zusammenstießen, passten ihre vokalen, leicht tiefer gebogenen Terzen, Quinten und Septimen nicht auf feste Klaviertasten. Dieses Aufeinandertreffen schuf die berühmten mikrotonalen <strong>Blue Notes</strong> – den emotionalsten „Zwischenraum“ von Blues, Gospel, Jazz, Soul und Rock bis heute!</li>
          <li><strong>Ostasien – Klangfarbe, Fingerdruck &amp; das Prinzip „Ma“:</strong> Traditionelle chinesische (<em>Guqin</em>, Pentatonik mit über 100 Anschlag- und Ziehtechniken) oder japanische Musik (<em>Shakuhachi</em>-Bambusflöte) verwendet oft fünf Grundtöne (Pentatonik), verlagert die Kunst aber tief in Mikroton-Biegungen, Atemgeräusche und das bewusste Zeitempfinden <strong>Ma (間)</strong> – die spannungsvolle Stille <em>zwischen</em> zwei Klängen, die genauso viel Gewicht trägt wie der gespielte Ton selbst.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ 12/8 Bell-Timeline + 4-vs-3 Polyrhythmik</button>
        </div>

        <h3>7. Vier Achsen im Weltvergleich – &amp; was das für dein Gehör bedeutet</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Tonvorrat &amp; Stimmung</strong>
              <span>Westen: 12 feste 100-Cent-Stufen (12-TET). Weltweit: 5-Ton Sléndro (~240 ct), 22 Shrutis, 53-Komma-Makam oder gleitende Tonzentren.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Vertikal vs. Horizontal</strong>
              <span>Westliche Klassik &amp; Pop erzählen über mehrstimmige Akkordfolgen. Maqam &amp; Raga erzählen über mikrotonale Linienführung und Verzierung über einem Grundton.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Klangideal</strong>
              <span>Westliches Streben nach „sauber-ruhiger“ Verschmelzung vs. balinesisches <em>Ombak</em>-Schimmern, Sitar-Schnarrsteg (<em>Jawari</em>) oder luftige Flöten-Obertöne.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Zeitgefühl</strong>
              <span>Lineare 3/4- und 4/4-Takte vs. geschlossene Zyklen (<em>Tala</em>), verzahnte Polyrhythmik (12/8 Timelines) oder atmende Pausenästhetik (<em>Ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>Was nimmt dein Gehör daraus mit?</strong> Jede Musiktradition schärft eine bestimmte Wahrnehmungs-Superkraft: Das westliche System trainiert Akkordfunktionen und Modulation; Maqam und Raga schulen deinen <strong>Mikroton-Radar</strong> und feinste Tonhöhen-Intonation beim Singen oder auf Streichinstrumenten; Gamelan und afrikanische Polyrhythmik lösen starres Zählen auf und verankern dein Rhythmusgefühl tief im Körper. Wenn du in Lauscher Intervalle hörst, bist du immer auf der Suche nach <em>Beziehungen statt bloßen Etiketten</em> – und genau diese Neugier öffnet dir jede Klangkultur dieser Welt.
        </div>
      </div>
    `,
    en: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Cultures, Tuning &amp; Microtonality</span>
        <h2>The 12-Tone Grid Is an Invention — Not a Law of Nature</h2>
        <p class="article-lead">
          If you grow up around pianos, guitars, or Western pop, 12 fixed semitones per octave can feel like the natural architecture of all music. Look across the globe, however, and you discover a radically richer picture: traditions that divide the octave into 22 or 53 subtle steps, bend pitches right through the cracks between piano keys, tune paired orchestra instruments with deliberate acoustic beating, or unfold hour-long dramas without a single Western chord progression.
        </p>

        <h3>1. The Western Compromise: Why We Slightly “Detuned” the Piano</h3>
        <p>
          In raw physics, the purest intervals vibrate in simple whole-number ratios (<em>Just Intonation</em>): a pure fifth beats at <code>3:2</code> (~701.96 cents) and a pure major third at <code>5:4</code> (386.31 cents). Stack twelve pure fifths on top of each other, though, and you do not land neatly seven octaves higher — you overshoot by about <strong>23.5 cents</strong> (the <em>Pythagorean comma</em>). On a fixed-key instrument, tuning one key in crystal-clear pure ratios makes distant keys sound painfully out of tune.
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
          <h4>Listening Lab: Pure Natural Triad vs. Western 12-TET Piano</h4>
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
            A true <strong>quarter-tone</strong> measures <code>50 cents</code>, while a neutral <strong>three-quarter-tone</strong> sits at <code>150 cents</code> — creating melodies that sound neither major-bright nor minor-sad, but deeply poised.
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
          Its most iconic sonic signature is the <strong>neutral interval</strong> — especially the <em>neutral third</em> around <strong>350 cents</strong> (midway between a 300-cent minor third and a 400-cent major third!). On a Western piano, that pitch simply does not exist; on fretless instruments like the <em>Oud</em> or end-blown <em>Ney</em> flute, it radiates a luminous, bittersweet warmth that sits at the heart of centuries of repertoire.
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
          <li><strong>Raga &amp; Time of Day:</strong> A Raga is an entire melodic personality defined by ascending (<em>Aroha</em>) and descending (<em>Avaroha</em>) rules, a primary resting note (<em>Vadi</em>), and even its ideal hour (morning Ragas like <em>Bhairav</em> vs. midnight Ragas like <em>Darbari Kanada</em>).</li>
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
    `,
    fr: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Cultures, Accordage &amp; Microtonalité</span>
        <h2>La grille à 12 demi-tons est une invention — pas une loi naturelle</h2>
        <p class="article-lead">
          Lorsqu’on grandit avec un piano, une guitare ou la pop occidentale, nos 12 demi-tons fixes par octave semblent aller de soi. Pourtant, un tour du monde sonore révèle tout autre chose : certaines cultures subdivisent l’octave en 22 ou 53 nuances, infléchissent la hauteur entre les touches du clavier, accordent des orchestres entiers avec un battement délibéré, ou déploient des drames entiers sans la moindre progression d’accords occidentale.
        </p>

        <h3>1. Le compromis occidental : pourquoi le piano est « légèrement faux »</h3>
        <p>
          En physique acoustique, les intervalles les plus purs vibrent selon des rapports de nombres entiers simples (<em>intonation juste</em>) : une quinte pure vaut <code>3:2</code> (~701,96 cents) et une tierce majeure pure <code>5:4</code> (386,31 cents). Mais si l’on empile douze quintes pures, on ne retombe pas exactement sept octaves plus haut : il reste un léger surplus d’environ <strong>23,5 cents</strong> (le <em>comma pythagoricien</em>). Sur un clavier fixe, accorder parfaitement une tonalité rend les tonalités éloignées péniblement fausses.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>La solution occidentale (XIXᵉ s. → aujourd’hui)</h5>
            <p>Après les <em>tempéraments bien tempérés</em> (comme chez Bach, où chaque tonalité gardait sa couleur propre), l’Occident a généralisé le <strong>tempérament égal à 12 tons (12-TET)</strong> : chaque demi-ton mesure exactement <code>100 cents</code>. L’oreille paie un tribut discret — chaque tierce majeure est trop haute d’environ <strong>+14 cents</strong> et chaque quinte légèrement rétrécie (<strong>−2 cents</strong>) — mais en échange, on peut moduler librement dans les 12 tonalités et superposer une polyphonie orchestrale complexe (architecture <em>verticale</em>).</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>La voie de nombreuses cultures</h5>
            <p>Les traditions centrées sur une ligne mélodique magistrale (architecture <em>horizontale</em>) soutenue par une note fixe (<em>bourdon / drone</em>) n’ont pas besoin de changer d’accords à travers tout le cycle des quintes. Elles conservent donc des harmoniques purs et cristallins, déploient des nuances subtiles entre nos touches de piano et bâtissent d’immenses univers modaux (<em>Maqâmât</em>, <em>Râgas</em>, <em>Dastgâh</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Comparaison audio : Accord parfait pur vs. piano tempéré (12-TET)</h4>
          <p>Écoute d’abord l’accord majeur acoustiquement pur (<code>4:5:6</code> — quinte <code>3:2</code>, tierce <code>5:4</code>), puis immédiatement le même accord de Do majeur au tempérament égal (12-TET). Perçois le léger frémissement dans la tierce tempérée !</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Accord pur (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Tempérament égal 12-TET</button>
          </div>
        </div>

        <h3>2. Que veut vraiment dire « microtonalité » ? (Cents &amp; commas)</h3>
        <p>
          Pour mesurer les hauteurs au-delà du clavier occidental, l’acoustique découpe chaque octave en exactement <strong>1 200 cents</strong>. Chaque demi-ton pianistique équivaut à <code>100 cents</code> — mais l’espace intermédiaire regorge de finesse :
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Ce que l’oreille distingue encore</strong>
            Dans le médium, une oreille entraînée détecte des écarts de seulement <strong>3 à 6 cents</strong> — surtout sur des tenues grâce aux battements ou changements de couleur.
          </div>
          <div class="physics-fact-item">
            <strong>Quart de ton &amp; trois-quarts de ton</strong>
            Un véritable <strong>quart de ton</strong> vaut <code>50 cents</code>, tandis qu’un intervalle neutre de <strong>trois-quarts de ton</strong> mesure <code>150 cents</code> — ni majeur gai, ni mineur triste, mais suspendu dans sa propre lumière.
          </div>
          <div class="physics-fact-item">
            <strong>Le comma (~22–24 cents)</strong>
            La théorie turque du Makam divise le ton entier en <strong>9 commas holdériens</strong> (~22,6 cents chacun) — formant une échelle ultra-fine de <strong>53 degrés par octave</strong> !
          </div>
          <div class="physics-fact-item">
            <strong>La note comme mouvement, pas comme point</strong>
            Dans bien des cultures, un son n’est pas un impact figé sur une touche mais une courbe vivante faite d’appogiatures, de glissés et d’oscillations autour d’un pôle tonal.
          </div>
        </div>

        <h3>3. Mondes arabe, persan et turc : Maqâm, Makam &amp; Dastgâh</h3>
        <p>
          Du Maghreb au Caire, de Bagdad et Téhéran jusqu’à Istanbul, la musique savante ne progresse pas par enchaînements d’accords mais par parcours mélodiques raffinés : les <strong>Maqâmât</strong> (arabes), <strong>Makamlar</strong> (turcs) ou <strong>Dastgâh-hâ</strong> (persans, avec leurs altérations <em>Koron</em> et <em>Sori</em>). Au lieu d’une simple gamme à 7 sons figés, le musicien assemble de petites cellules de 3 à 5 notes appelées <strong>Jins</strong> (pl. <em>Ajnâs</em>). Chaque Maqâm dicte à la fois la justesse fine, l’itinéraire mélodique (<em>Sayr</em> — d’où part la phrase, où elle respire, où elle se résout) et un climat intérieur.
        </p>
        <p>
          Son emblème sonore le plus célèbre est l’<strong>intervalle neutre</strong> — notamment la <em>tierce neutre</em> vers <strong>350 cents</strong> (à mi-chemin exact entre notre tierce mineure à 300 cents et notre tierce majeure à 400 cents !). Absente du piano occidental, cette couleur chaude et lumineuse forme le cœur de tout le répertoire de l’<em>Oud</em> et de la flûte <em>Ney</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Atelier microtonal : Trois tierces comparées (Maqâm Rast &amp; Bayâtî)</h4>
          <p>Compare sur la même fondamentale une tierce majeure occidentale (<code>400 ct</code>), une tierce neutre arabe (<code>350 ct</code>) et une tierce mineure (<code>300 ct</code>) — puis écoute une tournure en <strong>Maqâm Rast</strong> et l’inflexion typique du <strong>Maqâm Bayâtî</strong> :</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ Majeure vs Neutre vs Mineure</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqâm Rast (350 &amp; 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqâm Bayâtî (degré à 150 ct)</button>
          </div>
        </div>

        <h3>4. Asie du Sud (Pakistan &amp; Inde) : Râga, 22 Shrutis, Tanpura &amp; Tâla</h3>
        <p>
          Dans la musique classique hindoustanie — partagée entre l’Inde du Nord et le Pakistan (du chant <em>Khyal</em> et du <em>Qawwali</em> mystique au Sitar, au Sarangi et à la Bansuri) — tout l’édifice repose sur un tapis sonore continu et riche en harmoniques : le bourdon de la <strong>Tanpura</strong> (souvent tonique <code>Sa</code> et quinte <code>Pa</code>). L’harmonie ne changeant jamais de centre, aucun tempérament compromis n’est nécessaire.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 Shrutis (reères microtonaux) :</strong> Bien qu’un <em>Râga</em> retienne 5, 6 ou 7 degrés principaux (<em>Svara</em>), leur intonation puise parmi <strong>22 positions microtonales (Shrutis)</strong>. Le très bas <code>Ati-Komal Re</code> du Râga Bhairav se tient à environ 90 cents de la tonique, un peu plus près qu’une seconde mineure tempérée (100 cents) — créant cette gravité solennelle de l’aube.</li>
          <li><strong>L’art entre les notes (Meend, Andolan &amp; Gamak) :</strong> Au Sitar comme au chant, une note droite sans ornement semble nue. La beauté naît du <em>Meend</em> (glissando souple liant deux hauteurs), de l’<em>Andolan</em> (ondulation lente autour d’un microton) et du <em>Gamak</em> (élans ornementaux vigoureux). L’arc entre les notes compte autant que les notes elles-mêmes.</li>
          <li><strong>Râga et heure du jour :</strong> Un Râga possède une personnalité complète : profil ascendant (<em>Aroha</em>) et descendant (<em>Avaroha</em>), note pivot (<em>Vadi</em>) et moment privilégié (aube pour <em>Bhairav</em> vs nuit profonde pour <em>Darbari Kanada</em>).</li>
          <li><strong>Tâla (temps cyclique) :</strong> Au lieu de mesures linéaires, les <em>Tablas</em> tournent en cycles fermés — 16 temps (<em>Teental</em>), 10 temps (<em>Jhaptal</em>) ou 7 temps (<em>Rupak</em>) — convergeant sans cesse vers le premier temps aimanté, le <strong>Sam</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Exemple d’écoute : Râga Bhairav sur bourdon de Tanpura (Sa–Pa)</h4>
          <p>Porte attention à la seconde très basse (<code>Ati-Komal Re</code>) et à la détente progressive vers le repos final sur <code>Sa</code> :</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Râga Bhairav (Tanpura + intonation 22-Shruti)</button>
          </div>
        </div>

        <h3>5. Indonésie (Java &amp; Bali) : Gamelan, Sléndro, Pélog &amp; houle Ombak</h3>
        <p>
          Peu de traditions bousculent autant nos repères occidentaux que les grands orchestres de bronze du <strong>Gamelan</strong> javanais et balinais. Ici, pas de diapason universel <code>La = 440 Hz</code> : <strong>chaque ensemble de Gamelan possède son propre accordage unique</strong>, jalousement préservé — deux ensembles différents ne peuvent donc généralement pas fusionner.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Sléndro : 5 pas presque équidistants</h5>
            <p>Découpe l’octave non pas en 12 demi-tons, mais en <strong>5 intervalles larges voisins</strong> d’environ <code>240 cents</code>. Dans un Sléndro pur, il n’existe ni tierce majeure occidentale ni quinte ou quarte exacte — obligeant l’oreille à lâcher ses automatismes triadiques.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pélog &amp; Ombak (la « vague marine »)</h5>
            <p><strong>Pélog</strong> propose 7 degrés asymétriques d’où l’on extrait des modes pentatoniques contrastés. À Bali, les métallophones vont par paires : l’un légèrement plus grave (<em>Pengumbang</em>) et son jumeau environ <strong>5 à 8 Hz plus aigu</strong> (<em>Pengisep</em>). Frappés ensemble, ils génèrent l’<strong>Ombak</strong> (« vague ») : un battement chatoyant et respirant recherché comme âme acoustique de l’orchestre.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Échelle Sléndro (~240 ct équidistants)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Scintillement Ombak balinais (~7 Hz)</button>
        </div>

        <h3>6. Afrique subsaharienne &amp; Asie de l’Est : polyrythmie, Blue Notes et silence</h3>
        <ul class="article-steps-list">
          <li><strong>Afrique subsaharienne — Cycles imbriqués &amp; asymétrie :</strong> Tandis que l’Europe explore l’harmonie verticale, l’Afrique de l’Ouest et centrale déploie des architectures rythmiques vertigineuses. Plusieurs voix superposent des pulsations contraires (<strong>3 contre 4</strong> ou <strong>3 contre 2</strong> — vraie <em>polyrythmie</em>), unifiées par une cloche conductrice asymétrique appelée <strong>Bell Timeline</strong> (comme le motif 12/8 standard <code>x . x . x x . x . x . x</code>). Nul ne brille isolément : tout naît de l’imbrication collective et du dialogue <em>Appel-Réponse</em>.</li>
          <li><strong>De l’Afrique de l’Ouest au Blues, Jazz &amp; Soul (Blue Notes !) :</strong> Lorsque les musiciens africains déportés en Amérique du Nord croisèrent guitares, pianos et cuivres occidentaux, leurs tierces, quintes et septièmes vocales infléchies vers le bas ne rentraient pas dans les cases figées du 12-TET. Ce choc créatif engendra les célèbres <strong>Blue Notes</strong> microtonales — cœur expressif du Blues, du Gospel, du Jazz et du Rock modernes.</li>
          <li><strong>Asie de l’Est — Timbre, pression du doigt &amp; art du « Ma » :</strong> Les musiques savantes chinoise (cithare <em>Guqin</em> aux cent techniques d’attaque et de glissando) ou japonaise (flûte <em>Shakuhachi</em>) s’appuient souvent sur des ossatures pentatoniques tout en investissant l’infini dans les inflexions microtonales, le grain du souffle et le concept temporel de <strong>Ma (間)</strong> : le silence vibrant entre deux sons, aussi parlant que la note elle-même.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ Timeline cloche 12/8 + polyrythmie 4-vs-3</button>
        </div>

        <h3>7. Quatre axes de comparaison mondiale — et ce que gagne ton oreille</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Échelle &amp; accordage</strong>
              <span>Occident : 12 pas fixes de 100 cents (12-TET). Monde : Sléndro à 5 tons (~240 ct), 22 Shrutis, Makam à 53 commas ou pôles chantés fluides.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Vertical vs. Horizontal</strong>
              <span>L’Occident raconte par progressions d’accords. Maqâm et Râga sculptent des lignes microtonales subtiles sur un centre stable.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Idéal sonore</strong>
              <span>Fusion lisse vs battements océaniques (<em>Ombak</em>), richesse bourdonnante du chevalet du sitar (<em>Jawari</em>) ou timbre soufflé du bambou.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Perception du temps</strong>
              <span>Mesures linéaires 3/4 ou 4/4 vs cycles fermés (<em>Tâla</em>), timelines asymétriques en 12/8 ou respiration du silence (<em>Ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>Ce que ton écoute y gagne :</strong> Chaque culture cultive un super-pouvoir auditif distinct. L’harmonie occidentale aiguise l’écoute des fonctions d’accords ; Maqâm et Râga affinent ton <strong>radar microtonal</strong> et ta justesse au chant ou sur instrument non fretté ; Gamelan et polyrythmie africaine libèrent du comptage rigide et ancrent le rythme dans tout le corps. Dans Lauscher, entraîner les intervalles signifie écouter des <em>relations vivantes plutôt que de simples étiquettes</em> — la clé universelle de toutes les musiques du monde.
        </div>
      </div>
    `,
    es: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Culturas, afinación &amp; microtonalidad</span>
        <h2>La cuadrícula de 12 semitonos es un invento, no una ley natural</h2>
        <p class="article-lead">
          Si creces con un piano, una guitarra o el pop occidental, nuestros 12 semitonos fijos por octava parecen algo obvio. Sin embargo, una vuelta al mundo sonora revela algo muy distinto: algunas culturas dividen la octava en 22 o 53 matices, doblan la altura entre las teclas del piano, afinan orquestas enteras con un batimiento deliberado o despliegan dramas completos sin la menor progresión de acordes occidental.
        </p>

        <h3>1. El compromiso occidental: por qué el piano está «ligeramente desafinado»</h3>
        <p>
          En acústica, los intervalos más puros vibran según proporciones de números enteros sencillos (<em>afinación justa</em>): una quinta pura vale <code>3:2</code> (~701,96 cents) y una tercera mayor pura <code>5:4</code> (386,31 cents). Pero si se apilan doce quintas puras no se llega exactamente siete octavas más arriba: sobra un ligero excedente de unos <strong>23,5 cents</strong> (la <em>coma pitagórica</em>). En un teclado fijo, afinar perfectamente una tonalidad hace que las tonalidades lejanas suenen dolorosamente desafinadas.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>La solución occidental (s. XIX → hoy)</h5>
            <p>Tras los <em>temperamentos buenos</em> (como en Bach, donde cada tonalidad conservaba su propio color), Occidente generalizó el <strong>temperamento igual de 12 notas (12-TET)</strong>: cada semitono mide exactamente <code>100 cents</code>. El oído paga un peaje discreto (cada tercera mayor queda unos <strong>+14 cents</strong> alta y cada quinta un poco estrechada, <strong>−2 cents</strong>), pero a cambio se puede modular libremente por las 12 tonalidades y superponer una polifonía orquestal compleja (arquitectura <em>vertical</em>).</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>El camino de muchas culturas</h5>
            <p>Las tradiciones centradas en una línea melódica magistral (arquitectura <em>horizontal</em>) sostenida por una nota fija (<em>bordón / drone</em>) no necesitan cambiar de acordes por todo el círculo de quintas. Por eso conservan armónicos puros y cristalinos, despliegan matices sutiles entre nuestras teclas de piano y construyen inmensos universos modales (<em>Maqâmât</em>, <em>Râgas</em>, <em>Dastgâh</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Comparación sonora: acorde perfecto puro vs. piano temperado (12-TET)</h4>
          <p>Escucha primero el acorde mayor acústicamente puro (<code>4:5:6</code>: quinta <code>3:2</code>, tercera <code>5:4</code>) e inmediatamente después el mismo acorde de Do mayor en temperamento igual (12-TET). ¡Percibe el ligero temblor de la tercera temperada!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Acorde puro (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Temperamento igual 12-TET</button>
          </div>
        </div>

        <h3>2. ¿Qué significa de verdad «microtonalidad»? (cents &amp; comas)</h3>
        <p>
          Para medir alturas más allá del teclado occidental, la acústica divide cada octava en exactamente <strong>1200 cents</strong>. Cada semitono del piano equivale a <code>100 cents</code>, pero el espacio intermedio rebosa de sutileza:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Lo que el oído aún distingue</strong>
            En el registro medio, un oído entrenado detecta diferencias de solo <strong>3 a 6 cents</strong>, sobre todo en notas tenidas, gracias a los batimientos o a los cambios de color.
          </div>
          <div class="physics-fact-item">
            <strong>Cuarto de tono &amp; tres cuartos de tono</strong>
            Un verdadero <strong>cuarto de tono</strong> vale <code>50 cents</code>, mientras que un intervalo neutro de <strong>tres cuartos de tono</strong> mide <code>150 cents</code>: ni mayor alegre ni menor triste, sino suspendido en su propia luz.
          </div>
          <div class="physics-fact-item">
            <strong>La coma (~22–24 cents)</strong>
            La teoría turca del makam divide el tono entero en <strong>9 comas de Holder</strong> (~22,6 cents cada una), ¡formando una escala ultrafina de <strong>53 grados por octava</strong>!
          </div>
          <div class="physics-fact-item">
            <strong>La nota como movimiento, no como punto</strong>
            En muchas culturas, un sonido no es un golpe fijo sobre una tecla, sino una curva viva hecha de apoyaturas, glisandos y oscilaciones alrededor de un polo tonal.
          </div>
        </div>

        <h3>3. Mundos árabe, persa y turco: maqâm, makam &amp; dastgâh</h3>
        <p>
          Del Magreb a El Cairo, de Bagdad y Teherán hasta Estambul, la música culta no avanza por encadenamientos de acordes, sino por recorridos melódicos refinados: los <strong>Maqâmât</strong> (árabes), <strong>Makamlar</strong> (turcos) o <strong>Dastgâh-hâ</strong> (persas, con sus alteraciones <em>Koron</em> y <em>Sori</em>). En lugar de una simple escala de 7 notas fijas, el músico ensambla pequeñas células de 3 a 5 notas llamadas <strong>Jins</strong> (pl. <em>Ajnâs</em>). Cada maqâm dicta a la vez la afinación fina, el itinerario melódico (<em>Sayr</em>: de dónde parte la frase, dónde respira, dónde se resuelve) y un clima interior.
        </p>
        <p>
          Su emblema sonoro más famoso es el <strong>intervalo neutro</strong>, sobre todo la <em>tercera neutra</em> hacia los <strong>350 cents</strong> (¡justo a medio camino entre nuestra tercera menor de 300 cents y nuestra tercera mayor de 400 cents!). Ausente del piano occidental, este color cálido y luminoso es el corazón de todo el repertorio del <em>oud</em> y de la flauta <em>ney</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Taller microtonal: tres terceras comparadas (maqâm Rast &amp; Bayâtî)</h4>
          <p>Compara sobre la misma fundamental una tercera mayor occidental (<code>400 ct</code>), una tercera neutra árabe (<code>350 ct</code>) y una tercera menor (<code>300 ct</code>); luego escucha un giro en <strong>maqâm Rast</strong> y la inflexión típica del <strong>maqâm Bayâtî</strong>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ Mayor vs. neutra vs. menor</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqâm Rast (350 &amp; 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqâm Bayâtî (grado a 150 ct)</button>
          </div>
        </div>

        <h3>4. Asia del Sur (Pakistán &amp; India): râga, 22 shrutis, tanpura &amp; tâla</h3>
        <p>
          En la música clásica indostaní, compartida entre el norte de la India y Pakistán (del canto <em>khyal</em> y el <em>qawwali</em> místico al sitar, el sarangi y la bansuri), todo el edificio descansa sobre una alfombra sonora continua y rica en armónicos: el bordón de la <strong>tanpura</strong> (a menudo tónica <code>Sa</code> y quinta <code>Pa</code>). Como la armonía nunca cambia de centro, no hace falta ningún temperamento de compromiso.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 shrutis (referencias microtonales):</strong> Aunque un <em>râga</em> retiene 5, 6 o 7 grados principales (<em>svara</em>), su afinación se elige entre <strong>22 posiciones microtonales (shrutis)</strong>. El bajísimo <code>Ati-Komal Re</code> del râga Bhairav queda a unos 90 cents de la tónica, algo más cerca que una segunda menor temperada (100 cents), creando esa gravedad solemne del amanecer.</li>
          <li><strong>El arte entre las notas (meend, andolan &amp; gamak):</strong> En el sitar como en el canto, una nota recta y sin adorno parece desnuda. La belleza nace del <em>meend</em> (glisando flexible que une dos alturas), del <em>andolan</em> (ondulación lenta alrededor de un microtono) y del <em>gamak</em> (impulsos ornamentales vigorosos). El arco entre las notas cuenta tanto como las notas mismas.</li>
          <li><strong>Râga y hora del día:</strong> Un râga tiene una personalidad completa: perfil ascendente (<em>aroha</em>) y descendente (<em>avaroha</em>), nota pivote (<em>vadi</em>) y momento preferido (el amanecer para <em>Bhairav</em> frente a la noche profunda para <em>Darbari Kanada</em>).</li>
          <li><strong>Tâla (tiempo cíclico):</strong> En lugar de compases lineales, las <em>tablas</em> giran en ciclos cerrados de 16 tiempos (<em>teental</em>), 10 tiempos (<em>jhaptal</em>) o 7 tiempos (<em>rupak</em>), que convergen una y otra vez hacia el primer tiempo imantado, el <strong>sam</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Ejemplo de escucha: râga Bhairav sobre bordón de tanpura (Sa–Pa)</h4>
          <p>Presta atención a la segunda muy baja (<code>Ati-Komal Re</code>) y a la distensión progresiva hacia el reposo final en <code>Sa</code>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Râga Bhairav (tanpura + afinación de 22 shrutis)</button>
          </div>
        </div>

        <h3>5. Indonesia (Java &amp; Bali): gamelán, sléndro, pélog &amp; el oleaje ombak</h3>
        <p>
          Pocas tradiciones sacuden tanto nuestras referencias occidentales como las grandes orquestas de bronce del <strong>gamelán</strong> javanés y balinés. Aquí no existe un diapasón universal <code>La = 440 Hz</code>: <strong>cada conjunto de gamelán tiene su propia afinación única</strong>, celosamente conservada, por lo que dos conjuntos distintos normalmente no pueden tocar juntos.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Sléndro: 5 pasos casi equidistantes</h5>
            <p>Divide la octava no en 12 semitonos, sino en <strong>5 intervalos anchos parecidos</strong> de unos <code>240 cents</code>. En un sléndro puro no existe ni tercera mayor occidental ni quinta o cuarta exacta, lo que obliga al oído a soltar sus automatismos de tríadas.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pélog &amp; ombak (la «ola marina»)</h5>
            <p>El <strong>pélog</strong> ofrece 7 grados asimétricos de los que se extraen modos pentatónicos contrastados. En Bali, los metalófonos van por parejas: uno algo más grave (<em>pengumbang</em>) y su gemelo unos <strong>5 a 8 Hz más agudo</strong> (<em>pengisep</em>). Golpeados juntos, generan el <strong>ombak</strong> («ola»): un batimiento tornasolado y que respira, buscado como alma acústica de la orquesta.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Escala sléndro (~240 ct equidistantes)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Brillo ombak balinés (~7 Hz)</button>
        </div>

        <h3>6. África subsahariana &amp; Asia oriental: polirritmia, blue notes y silencio</h3>
        <ul class="article-steps-list">
          <li><strong>África subsahariana: ciclos entrelazados &amp; asimetría:</strong> Mientras Europa explora la armonía vertical, África occidental y central despliega arquitecturas rítmicas vertiginosas. Varias voces superponen pulsaciones contrarias (<strong>3 contra 4</strong> o <strong>3 contra 2</strong>: verdadera <em>polirritmia</em>), unificadas por una campana guía asimétrica llamada <strong>bell timeline</strong> (como el patrón estándar de 12/8 <code>x . x . x x . x . x . x</code>). Nadie brilla por separado: todo nace del entrelazado colectivo y del diálogo de <em>llamada y respuesta</em>.</li>
          <li><strong>De África occidental al blues, el jazz &amp; el soul (¡blue notes!):</strong> Cuando los músicos africanos deportados a Norteamérica se cruzaron con guitarras, pianos y metales occidentales, sus terceras, quintas y séptimas vocales inclinadas hacia abajo no cabían en las casillas fijas del 12-TET. Ese choque creativo dio lugar a las célebres <strong>blue notes</strong> microtonales: el corazón expresivo del blues, el gospel, el jazz y el rock modernos.</li>
          <li><strong>Asia oriental: timbre, presión del dedo &amp; el arte del «Ma»:</strong> Las músicas cultas china (la cítara <em>guqin</em>, con sus cien técnicas de ataque y glisando) o japonesa (la flauta <em>shakuhachi</em>) se apoyan a menudo en esqueletos pentatónicos, mientras invierten lo infinito en las inflexiones microtonales, el grano del soplo y el concepto temporal de <strong>Ma (間)</strong>: el silencio vibrante entre dos sonidos, tan elocuente como la propia nota.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ Timeline de campana 12/8 + polirritmia 4 contra 3</button>
        </div>

        <h3>7. Cuatro ejes de comparación mundial, y lo que gana tu oído</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Escala &amp; afinación</strong>
              <span>Occidente: 12 pasos fijos de 100 cents (12-TET). Mundo: sléndro de 5 notas (~240 ct), 22 shrutis, makam de 53 comas o polos cantados fluidos.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Vertical vs. horizontal</strong>
              <span>Occidente narra mediante progresiones de acordes. El maqâm y el râga esculpen líneas microtonales sutiles sobre un centro estable.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Ideal sonoro</strong>
              <span>Fusión lisa frente a batimientos oceánicos (<em>ombak</em>), riqueza zumbante del puente del sitar (<em>jawari</em>) o timbre soplado del bambú.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Percepción del tiempo</strong>
              <span>Compases lineales de 3/4 o 4/4 frente a ciclos cerrados (<em>tâla</em>), timelines asimétricos en 12/8 o la respiración del silencio (<em>Ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>Lo que gana tu escucha:</strong> Cada cultura cultiva un superpoder auditivo distinto. La armonía occidental afina la escucha de las funciones de los acordes; el maqâm y el râga afinan tu <strong>radar microtonal</strong> y tu afinación al cantar o en instrumentos sin trastes; el gamelán y la polirritmia africana liberan del conteo rígido y anclan el ritmo en todo el cuerpo. En Lauscher, entrenar intervalos significa escuchar <em>relaciones vivas en lugar de simples etiquetas</em>: la clave universal de todas las músicas del mundo.
        </div>
      </div>
    `,
    it: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Culture, accordatura &amp; microtonalità</span>
        <h2>La griglia di 12 semitoni è un’invenzione, non una legge di natura</h2>
        <p class="article-lead">
          Se cresci con un pianoforte, una chitarra o il pop occidentale, i nostri 12 semitoni fissi per ottava sembrano ovvi. Eppure un giro del mondo sonoro rivela tutt’altro: alcune culture dividono l’ottava in 22 o 53 sfumature, piegano l’intonazione tra un tasto e l’altro del pianoforte, accordano intere orchestre con un battimento cercato apposta o costruiscono drammi interi senza la minima progressione d’accordi occidentale.
        </p>

        <h3>1. Il compromesso occidentale: perché il pianoforte è «leggermente scordato»</h3>
        <p>
          In acustica, gli intervalli più puri vibrano secondo rapporti di numeri interi semplici (<em>intonazione giusta</em>): una quinta pura vale <code>3:2</code> (~701,96 cent) e una terza maggiore pura <code>5:4</code> (386,31 cent). Ma se impili dodici quinte pure non arrivi esattamente sette ottave più in alto: resta una piccola eccedenza di circa <strong>23,5 cent</strong> (il <em>comma pitagorico</em>). Su una tastiera fissa, accordare alla perfezione una tonalità fa suonare dolorosamente stonate le tonalità lontane.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>La soluzione occidentale (XIX sec. → oggi)</h5>
            <p>Dopo i <em>buoni temperamenti</em> (come in Bach, dove ogni tonalità conservava il proprio colore), l’Occidente ha adottato il <strong>temperamento equabile a 12 note (12-TET)</strong>: ogni semitono misura esattamente <code>100 cent</code>. L’orecchio paga un piccolo pegno (ogni terza maggiore è circa <strong>+14 cent</strong> più alta e ogni quinta leggermente stretta di <strong>−2 cent</strong>), ma in cambio si può modulare liberamente in tutte e 12 le tonalità e sovrapporre una polifonia orchestrale complessa (architettura <em>verticale</em>).</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>La via di molte altre culture</h5>
            <p>Le tradizioni incentrate su una linea melodica magistrale (architettura <em>orizzontale</em>) sostenuta da una nota fissa (<em>bordone / drone</em>) non hanno bisogno di spostare accordi lungo tutto il circolo delle quinte. Per questo conservano armonici puri e cristallini, esplorano sfumature sottili tra i tasti del nostro pianoforte e costruiscono immensi universi modali (<em>Maqâmât</em>, <em>Râga</em>, <em>Dastgâh</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Confronto sonoro: accordo puro vs. pianoforte temperato (12-TET)</h4>
          <p>Ascolta prima la triade maggiore acusticamente pura (<code>4:5:6</code>: quinta <code>3:2</code>, terza <code>5:4</code>) e subito dopo lo stesso accordo di Do maggiore nel temperamento equabile (12-TET). Nota il leggero tremolio della terza temperata!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Accordo puro (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Temperamento equabile 12-TET</button>
          </div>
        </div>

        <h3>2. Che cosa significa davvero «microtonalità»? (cent &amp; comma)</h3>
        <p>
          Per misurare le altezze oltre la tastiera occidentale, l’acustica divide ogni ottava in esattamente <strong>1200 cent</strong>. Ogni semitono del pianoforte equivale a <code>100 cent</code>, ma lo spazio intermedio è ricchissimo di sfumature:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Ciò che l’orecchio riesce ancora a distinguere</strong>
            Nel registro medio, un orecchio allenato percepisce differenze di appena <strong>3–6 cent</strong>, soprattutto su note tenute, grazie ai battimenti o ai cambi di colore.
          </div>
          <div class="physics-fact-item">
            <strong>Quarto di tono &amp; tre quarti di tono</strong>
            Un vero <strong>quarto di tono</strong> vale <code>50 cent</code>, mentre un intervallo neutro di <strong>tre quarti di tono</strong> misura <code>150 cent</code>: né maggiore gioioso né minore malinconico, ma sospeso nella propria luce.
          </div>
          <div class="physics-fact-item">
            <strong>Il comma (~22–24 cent)</strong>
            La teoria turca del makam divide il tono intero in <strong>9 comma di Holder</strong> (~22,6 cent ciascuno), formando una scala finissima di <strong>53 gradi per ottava</strong>!
          </div>
          <div class="physics-fact-item">
            <strong>La nota come movimento, non come punto</strong>
            In molte culture, un suono non è un tocco fisso su un tasto, ma una curva viva fatta di appoggiature, glissandi e oscillazioni attorno a un polo tonale.
          </div>
        </div>

        <h3>3. Mondi arabo, persiano e turco: maqâm, makam &amp; dastgâh</h3>
        <p>
          Dal Maghreb al Cairo, da Baghdad e Teheran fino a Istanbul, la musica colta non avanza per concatenazioni d’accordi, ma per percorsi melodici raffinati: i <strong>Maqâmât</strong> (arabi), i <strong>Makamlar</strong> (turchi) o i <strong>Dastgâh-hâ</strong> (persiani, con le loro alterazioni <em>Koron</em> e <em>Sori</em>). Invece di una semplice scala fissa di 7 note, il musicista combina piccole cellule di 3–5 note chiamate <strong>Jins</strong> (pl. <em>Ajnâs</em>). Ogni maqâm stabilisce al tempo stesso l’intonazione fine, l’itinerario melodico (<em>Sayr</em>: da dove parte la frase, dove respira, dove risolve) e un clima interiore.
        </p>
        <p>
          Il suo emblema sonoro più celebre è l’<strong>intervallo neutro</strong>, soprattutto la <em>terza neutra</em> intorno ai <strong>350 cent</strong> (proprio a metà strada tra la nostra terza minore di 300 cent e la nostra terza maggiore di 400 cent!). Assente dal pianoforte occidentale, questo colore caldo e luminoso è il cuore dell’intero repertorio dell’<em>oud</em> e del flauto <em>ney</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Laboratorio microtonale: tre terze a confronto (maqâm Rast &amp; Bayâtî)</h4>
          <p>Confronta sulla stessa fondamentale una terza maggiore occidentale (<code>400 ct</code>), una terza neutra araba (<code>350 ct</code>) e una terza minore (<code>300 ct</code>); poi ascolta un giro in <strong>maqâm Rast</strong> e l’inflessione tipica del <strong>maqâm Bayâtî</strong>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ Maggiore vs. neutra vs. minore</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqâm Rast (350 &amp; 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqâm Bayâtî (grado a 150 ct)</button>
          </div>
        </div>

        <h3>4. Asia meridionale (Pakistan &amp; India): râga, 22 shruti, tanpura &amp; tâla</h3>
        <p>
          Nella musica classica indostana, condivisa tra l’India settentrionale e il Pakistan (dal canto <em>khyal</em> e il <em>qawwali</em> mistico al sitar, al sarangi e al bansuri), l’intero edificio poggia su un tappeto sonoro continuo e ricco di armonici: il bordone della <strong>tanpura</strong> (spesso tonica <code>Sa</code> e quinta <code>Pa</code>). Poiché l’armonia non cambia mai centro tonale, non serve alcun temperamento di compromesso.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 shruti (riferimenti microtonali):</strong> Anche se un <em>râga</em> seleziona 5, 6 o 7 gradi principali (<em>svara</em>), la loro intonazione viene scelta tra <strong>22 posizioni microtonali (shruti)</strong>. Il bassissimo <code>Ati-Komal Re</code> del râga Bhairav sta a circa 90 cent dalla tonica, un po’ più vicino di una seconda minore temperata (100 cent), creando quella gravità solenne dell’alba.</li>
          <li><strong>L’arte tra le note (meend, andolan &amp; gamak):</strong> Nel sitar come nel canto, una nota dritta e priva di ornamento sembra nuda. La bellezza nasce dal <em>meend</em> (glissando elastico che collega due altezze), dall’<em>andolan</em> (ondulazione lenta attorno a un microtono) e dal <em>gamak</em> (impulsi ornamentali vigorosi). L’arco tra le note conta quanto le note stesse.</li>
          <li><strong>Râga e momento della giornata:</strong> Un râga possiede una personalità completa: profilo ascendente (<em>aroha</em>) e discendente (<em>avaroha</em>), nota perno (<em>vadi</em>) e ora preferita (l’alba per <em>Bhairav</em> contro la notte fonda per <em>Darbari Kanada</em>).</li>
          <li><strong>Tâla (tempo ciclico):</strong> Invece di battute lineari, le <em>tabla</em> ruotano in cicli chiusi di 16 battiti (<em>teental</em>), 10 battiti (<em>jhaptal</em>) o 7 battiti (<em>rupak</em>), che convergono ogni volta verso il primo battito magnetico, il <strong>sam</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Esempio d’ascolto: râga Bhairav su bordone di tanpura (Sa–Pa)</h4>
          <p>Fai attenzione alla seconda molto bassa (<code>Ati-Komal Re</code>) e alla distensione progressiva verso il riposo finale su <code>Sa</code>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Râga Bhairav (tanpura + intonazione a 22 shruti)</button>
          </div>
        </div>

        <h3>5. Indonesia (Giava &amp; Bali): gamelan, sléndro, pélog &amp; l’onda ombak</h3>
        <p>
          Poche tradizioni scardinano i nostri riferimenti occidentali quanto le grandi orchestre di bronzo del <strong>gamelan</strong> giavanese e balinese. Qui non esiste un diapason universale <code>La = 440 Hz</code>: <strong>ogni ensemble gamelan ha la propria accordatura unica</strong>, custodita gelosamente, tanto che due ensemble diversi di solito non possono suonare insieme.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Sléndro: 5 passi quasi equidistanti</h5>
            <p>Divide l’ottava non in 12 semitoni, ma in <strong>5 intervalli ampi e simili</strong> di circa <code>240 cent</code>. In uno sléndro puro non esiste né la terza maggiore occidentale né la quinta o la quarta esatta, costringendo l’orecchio a lasciare andare i propri automatismi legati alle triadi.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pélog &amp; ombak (l’«onda marina»)</h5>
            <p>Il <strong>pélog</strong> offre 7 gradi asimmetrici da cui si ricavano modi pentatonici ricchi di contrasto. A Bali, i metallofoni lavorano in coppia: uno leggermente più grave (<em>pengumbang</em>) e il suo gemello più acuto di circa <strong>5–8 Hz</strong> (<em>pengisep</em>). Percossi insieme, generano l’<strong>ombak</strong> («onda»): un battimento cangiante che respira, cercato come l’anima acustica dell’orchestra.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Scala sléndro (~240 ct equidistanti)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Scintillio ombak balinese (~7 Hz)</button>
        </div>

        <h3>6. Africa subsahariana &amp; Asia orientale: poliritmia, blue notes e silenzio</h3>
        <ul class="article-steps-list">
          <li><strong>Africa subsahariana: cicli intrecciati &amp; asimmetria:</strong> Mentre l’Europa esplora l’armonia verticale, l’Africa occidentale e centrale dispiega architetture ritmiche vertiginose. Più voci sovrappongono pulsazioni contrapposte (<strong>3 contro 4</strong> o <strong>3 contro 2</strong>: vera <em>poliritmia</em>), tenute insieme da una campana guida asimmetrica chiamata <strong>bell timeline</strong> (come il pattern standard in 12/8 <code>x . x . x x . x . x . x</code>). Nessuno brilla da solo: tutto nasce dall’incastro collettivo e dal dialogo di <em>botta e risposta (call and response)</em>.</li>
          <li><strong>Dall’Africa occidentale al blues, al jazz &amp; al soul (blue notes!):</strong> Quando i musicisti africani deportati in Nordamerica incontrarono chitarre, pianoforti e fiati occidentali, le loro terze, quinte e settime vocali piegate verso il basso non entravano nelle caselle fisse del 12-TET. Quell’incontro creativo ha dato vita alle celebri <strong>blue notes</strong> microtonali: il cuore espressivo del blues, del gospel, del jazz e del rock moderni.</li>
          <li><strong>Asia orientale: timbro, pressione delle dita &amp; l’arte del «Ma»:</strong> Le musiche colte cinese (la cetra <em>guqin</em>, con le sue cento tecniche di attacco e glissando) o giapponese (il flauto <em>shakuhachi</em>) si appoggiano spesso a strutture pentatoniche, investendo però un universo infinito nelle inflessioni microtonali, nella grana del soffio e nel concetto temporale di <strong>Ma (間)</strong>: il silenzio vibrante tra due suoni, eloquente quanto la nota stessa.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ Timeline di campana 12/8 + poliritmia 4 contro 3</button>
        </div>

        <h3>7. Quattro assi di confronto mondiale — e che cosa guadagna il tuo orecchio</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Scala &amp; accordatura</strong>
              <span>Occidente: 12 passi fissi da 100 cent (12-TET). Mondo: sléndro a 5 note (~240 ct), 22 shruti, makam a 53 comma o poli cantati fluidi.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Verticale vs. orizzontale</strong>
              <span>L’Occidente racconta tramite progressioni d’accordi. Il maqâm e il râga scolpiscono linee microtonali sottili sopra un centro stabile.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Ideale sonoro</strong>
              <span>Fusione liscia contro battimenti oceanici (<em>ombak</em>), ricchezza ronzante del ponticello del sitar (<em>jawari</em>) o timbro soffiato del bambù.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Percezione del tempo</strong>
              <span>Battute lineari in 3/4 o 4/4 contro cicli chiusi (<em>tâla</em>), timeline asimmetriche in 12/8 o il respiro del silenzio (<em>Ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>Che cosa guadagna il tuo ascolto:</strong> Ogni cultura coltiva un superpotere uditivo diverso. L’armonia occidentale affina l’ascolto delle funzioni degli accordi; il maqâm e il râga affinano il tuo <strong>radar microtonale</strong> e la tua intonazione nel canto o sugli strumenti senza tasti; il gamelan e la poliritmia africana ti liberano dal conteggio rigido e radicano il ritmo in tutto il corpo. In Lauscher, allenare gli intervalli significa ascoltare <em>relazioni vive invece di semplici etichette</em>: la chiave universale di tutte le musiche del mondo.
        </div>
      </div>
    `,
    nl: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Culturen, stemming &amp; microtonaliteit</span>
        <h2>Het 12-toonsraster is een uitvinding — geen natuurwet</h2>
        <p class="article-lead">
          Als je opgroeit met piano's, gitaren of westerse popmuziek, lijken 12 vaste halve tonen per octaaf al snel de natuurlijke basis van alle muziek. Kijk je echter de wereld rond, dan ontdek je een veel rijker beeld: tradities die het octaaf verdelen in 22 of 53 subtiele stapjes, toonhoogtes bewust tussen de pianotoetsen door buigen, orkestinstrumenten in paren stemmen met een opzettelijke akoestische zweving, of urenlange drama's vertellen zonder ook maar één westerse akkoordprogressie.
        </p>

        <h3>1. Het westerse compromis: waarom we de piano licht hebben “ontstemd”</h3>
        <p>
          In de natuurkunde trillen de zuiverste intervallen in eenvoudige verhoudingen van hele getallen (<em>reine stemming</em>): een reine kwint trilt op <code>3:2</code> (ca. 701,96 cent) en een reine grote terts op <code>5:4</code> (386,31 cent). Stapel je echter twaalf reine kwinten op elkaar, dan kom je niet precies zeven octaven hoger uit — je schiet er ongeveer <strong>23,5 cent</strong> overheen (het <em>pythagoreïsch komma</em>). Op een instrument met vaste toetsen betekent dit: stem je één toonsoort kristalhelder zuiver, dan klinken verder weg gelegen toonsoorten pijnlijk vals.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>De westerse oplossing (19e eeuw → nu)</h5>
            <p>Na eeuwen van ongelijke <em>welgetempereerde</em> stemmingen (zoals bij Bach, waarin elke toonsoort nog een eigen kleur behield), koos het Westen voor de <strong>12-toons gelijkzwevende stemming (12-TET)</strong>: elke halve toon is wiskundig vastgelegd op <code>100 cents</code>. Het oor betaalt daarvoor een subtiele prijs — elke grote terts is ongeveer <strong>+14 cent</strong> te hoog en elke kwint <strong>−2 cent</strong> te nauw — maar in ruil daarvoor kun je onbeperkt moduleren door alle 12 toonsoorten en meerstemmige harmonie (<em>verticale</em> opbouw) stapelen.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>De weg van veel wereldtradities</h5>
            <p>Muziektradities die draaien om meesterlijke melodische lijnen (<em>horizontale</em> opbouw) boven een aangehouden grondtoon (<em>drone / bourdon</em>) hoeven geen akkoorden door alle 12 toonsoorten te moduleren. Door gelijke halve tonen te vermijden, behouden ze glasheldere boventonen, ontsluiten ze expressieve nuances tussen de westerse noten en scheppen ze rijke toonwerelden (<em>Maqamat</em>, <em>Raga's</em>, <em>Dastgāh</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Luistervergelijking: reine natuurdrieklank vs. westerse 12-TET-piano</h4>
          <p>Luister eerst naar de akoestisch reine grote drieklank (<code>4:5:6</code> — kwint <code>3:2</code>, grote terts <code>5:4</code>) en hoor direct daarna hetzelfde C-majeurakkoord in gelijkzwevende stemming (12-TET). Let op de lichte zweving in de grote terts van 12-TET!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Reine natuurdrieklank (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Gelijkzwevend 12-TET</button>
          </div>
        </div>

        <h3>2. Wat betekent “microtonaliteit” eigenlijk? (Cents &amp; komma's)</h3>
        <p>
          Om toonhoogtes buiten het westerse klavierraster nauwkeurig te meten, verdelen akoestici elk octaaf in precies <strong>1.200 cent</strong>. Elke standaard halve toon op de piano is gelijk aan <code>100 cents</code> — maar daartussen ligt een enorm universum aan expressie:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Wat het menselijk oor nog hoort</strong>
            In het middenregister horen getrainde luisteraars al verschillen van slechts <strong>3 tot 6 cent</strong> — vooral tegen aangehouden tonen door subtiele zweving of kleurverandering.
          </div>
          <div class="physics-fact-item">
            <strong>Kwarttonen &amp; neutrale stappen</strong>
            Een echte <strong>kwarttoon</strong> meet <code>50 cents</code>, terwijl een neutrale <strong>driekwarttoon</strong> op <code>150 cents</code> ligt — wat melodieën oplevert die noch helder majeur, noch droevig mineur klinken, maar een heel eigen evenwicht hebben.
          </div>
          <div class="physics-fact-item">
            <strong>Het komma (~22–24 cent)</strong>
            De Turkse makamtheorie verdeelt een hele toon in <strong>9 Holdriaanse komma's</strong> (~22,6 cent per stuk) — wat een ultrafijn <strong>53-toonsraster per octaaf</strong> oplevert!
          </div>
          <div class="physics-fact-item">
            <strong>Toonhoogte als beweging, niet als punt</strong>
            In een groot deel van de wereld is een noot geen statische toetsaanslag, maar een levende beweging van glissando's, vibrato's en aantrekkingskracht rond een tooncentrum.
          </div>
        </div>

        <h3>3. Arabische, Perzische &amp; Turkse tradities: Maqam, Makam &amp; Dastgāh</h3>
        <p>
          Van Marokko via Caïro, Bagdad en Teheran tot Istanbul leeft de klassieke kunstmuziek niet in akkoordprogressies, maar in fijnzinnig afgestemde melodische wegen: <strong>Maqamat</strong> (Arabisch), <strong>Makamlar</strong> (Turks) en <strong>Dastgāh-hā</strong> (Perzisch, met microtonale tekens als <em>Koron</em> en <em>Sori</em>). In plaats van een zevennotige toonladder als statisch basismateriaal te behandelen, denken musici in compacte bouwstenen van 3 tot 5 tonen, genaamd <strong>Jins</strong> (mv. <em>Ajnas</em>). Een maqam bepaalt zowel de stemmingsnuances, het voorkeurspad van de melodie (<em>Sayr</em> — waar de frase begint, draait en oplost) als de emotionele sfeer.
        </p>
        <p>
          Het bekendste klankkenmerk is het <strong>neutrale interval</strong> — met name de <em>neutrale terts</em> rond de <strong>350 cent</strong> (precies midden tussen een kleine terts van 300 cent en een grote terts van 400 cent!). Op een westerse piano bestaat die toon eenvoudigweg niet; op fretloze instrumenten zoals de <em>Oud</em> of de bamboefluit <em>Ney</em> straalt hij een heldere, bitterzoete warmte uit die de kern vormt van eeuwenlang repertoire.
        </p>

        <div class="article-highlight-box">
          <h4>Microtonaal experiment: drie tertsen naast elkaar (Maqam Rast &amp; Bayati)</h4>
          <p>Vergelijk dezelfde grondtoon met een westerse grote terts (<code>400 ct</code>), een Arabische neutrale terts (<code>350 ct</code>) en een westerse kleine terts (<code>300 ct</code>) — en ontdek daarna <strong>Maqam Rast</strong> (met een neutrale 3e en 7e trap) en de kenmerkende kwarttoonbuiging van <strong>Maqam Bayati</strong>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ Grote vs. neutrale vs. kleine terts</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqam Rast (350 &amp; 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqam Bayati (150-ct-wending)</button>
          </div>
        </div>

        <h3>4. Zuid-Azië (Pakistan &amp; India): Raga, 22 Shrutis, Tanpura &amp; Tala</h3>
        <p>
          In de klassieke tradities van Noord-India en Pakistan — van de zangkunst <em>Khyal</em> en spirituele <em>Qawwali</em> tot sitar, sarangi en bansuri — rust de hele muziek op één ononderbroken, boventoonrijk klanktapijt: de glinsterende bourdon van de <strong>Tanpura</strong> (meestal tonica <code>Sa</code> en kwint <code>Pa</code>). Omdat de harmonie nooit van grondtoon wisselt, zijn gelijkzwevende compromissen helemaal niet nodig.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 Shrutis (microtonale ankers):</strong> Hoewel een <em>raga</em> meestal 5, 6 of 7 hoofdtrappen (<em>Svara</em>) gebruikt, put de intonatie uit <strong>22 subtiele microtonale posities (Shrutis)</strong> per octaaf. Zo ligt de diep verlaagde <code>Ati-Komal Re</code> in Raga Bhairav ongeveer 90 cent boven de tonica <code>Sa</code> — net iets dichterbij dan een kleine secunde op de piano (100 cent) — wat zorgt voor die plechtige, schemerige zwaarte van de vroege ochtend.</li>
          <li><strong>De levende ruimte tussen de noten (Meend, Andolan &amp; Gamak):</strong> Op een sitar of in de zangstem voelt een strakke, onversierde toon bijna kaal. De echte kunst schuilt in <em>Meend</em> (vloeiend glijden tussen noten), <em>Andolan</em> (langzaam, meditatief wiegen rond een microtoon) en <em>Gamak</em> (krachtige versieringsbogen). De muziek leeft minstens zozeer in de gebogen bruggen tussen de tonen als in de eindpunten zelf.</li>
          <li><strong>Raga &amp; moment van de dag:</strong> Een raga is een complete muzikale persoonlijkheid, gevormd door stijgende (<em>Aroha</em>) en dalende (<em>Avaroha</em>) lijnen, een centrale rusttoon (<em>Vadi</em>) en zelfs een eigen tijdstip van de dag (ochtendraga's zoals <em>Bhairav</em> vs. nachtraga's zoals <em>Darbari Kanada</em>).</li>
          <li><strong>Tala (cyclische tijd):</strong> In plaats van rechtlijnig langs maatstrepen te marcheren, draait het ritme op de <em>tabla</em> in gesloten cycli — bijvoorbeeld van 16 tellen (<em>Teental</em>), 10 tellen (<em>Jhaptal</em>) of 7 tellen (<em>Rupak</em>) — die steeds weer thuiskomen op de eerste tel, de magnetische <strong>Sam</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Luistervoorbeeld: Raga Bhairav boven een resonerende Tanpura-bourdon (Sa–Pa)</h4>
          <p>Let goed op de extra laag geïntoneerde tweede trap (<code>Ati-Komal Re</code>) en de verlaagde zesde trap (<code>Komal Dha</code>) terwijl de melodie langzaam terugzakt naar <code>Sa</code>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Raga Bhairav (Tanpura + 22-shruti-intonatie)</button>
          </div>
        </div>

        <h3>5. Indonesië (Java &amp; Bali): Gamelan, Sléndro, Pélog &amp; oceaangolven</h3>
        <p>
          Er zijn maar weinig tradities die westerse vanzelfsprekendheden zo radicaal doorbreken als de bronzen <strong>gamelan</strong>-ensembles van Java en Bali. Er bestaat hier geen universele stemtoon zoals <code>A = 440 Hz</code>: <strong>elk belangrijk gamelanorkest heeft zijn eigen unieke, zorgvuldig bewaarde stemming!</strong> Twee verschillende ensembles kunnen dan ook meestal niet zomaar samenspelen — elk orkest koestert zijn eigen levende klankidentiteit.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Sléndro: vijf vrijwel gelijke stappen</h5>
            <p>Verdeelt het octaaf niet in 12 stukjes, maar grofweg in <strong>5 brede stappen</strong> van gemiddeld zo'n <code>240 cents</code> elk. Het fascinerende is dat een ideale sléndro-toonladder noch een westerse grote terts, noch een reine kwint of kwart bevat — waardoor je oor leert om westerse drieklankgewoontes volledig los te laten.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pélog &amp; Ombak (de glinsterende “golf”)</h5>
            <p><strong>Pélog</strong> omvat 7 asymmetrische toonhoogtes (een mix van kleine stappen en grote sprongen), waaruit vijfnotige modi worden gekozen. In de Balinese gamelan worden bronzen metallofonen in paren gestemd: één <em>Pengumbang</em> (iets lager) en zijn tegenhanger <em>Pengisep</em> (~<strong>5–8 Hz hoger</strong>). Samen aangeslagen ontstaat er <strong>Ombak</strong> (“oceaangolf”) — een opzettelijke akoestische zweving waarbij lichte ontstemming wordt gekoesterd als de ziel van de samenzang.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Sléndro-reeks (~240 ct gelijkmatig)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Balinese Ombak-zweving (~7 Hz)</button>
        </div>

        <h3>6. Sub-Saharaans Afrika &amp; Oost-Azië: polyritmiek, blue notes &amp; de kunst van de stilte</h3>
        <ul class="article-steps-list">
          <li><strong>Sub-Saharaans Afrika — in elkaar grijpende cycli &amp; tijdlijnpatronen:</strong> Waar Europese symfonieën verticale akkoordharmonieën weven, bouwen traditionele West- en Centraal-Afrikaanse ensembles adembenemende ritmische bouwwerken. Musici leggen contrasterende pulsen tegelijkertijd over elkaar heen (<strong>3 tegen 4</strong> of <strong>3 tegen 2</strong> — echte <em>polyritmiek</em>), verankerd door een asymmetrisch metalen belpatroon, de <strong>Bell Timeline</strong> (zoals het klassieke 12/8-patroon <code>x . x . x x . x . x . x</code>). Geen enkele partij overheerst; het in elkaar haken (interlocking) en vraag-en-antwoord (<em>Call &amp; Response</em>) vormen samen de levende groove.</li>
          <li><strong>Hoe West-Afrika blues, jazz &amp; pop veranderde (blue notes!):</strong> Toen tot slaaf gemaakte Afrikaanse musici in Noord-Amerika in aanraking kwamen met westerse gitaren, piano's en koperblazers, pasten hun vocale, vloeiend verlaagde tertsen, kwinten en septiemen niet op vaste gelijkzwevende fretten en toetsen. Uit die botsing ontstonden de microtonale <strong>blue notes</strong> — tot op de dag van vandaag het expressieve hart van blues, gospel, jazz, soul en rock.</li>
          <li><strong>Oost-Azië — klankkleur, vingerbuiging &amp; “Ma”:</strong> Traditionele Chinese muziek (<em>Guqin</em>-citer met meer dan 100 aanslag- en glijtechnieken) en Japanse muziek (<em>Shakuhachi</em>-bamboefluit) gebruiken vaak een pentatonische basis, maar leggen enorme nuance in toonbuigingen, ademruis en de esthetiek van <strong>Ma (間)</strong> — de geladen stilte <em>tussen</em> twee tonen, die net zoveel zeggingskracht draagt als de klank zelf.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ 12/8 Bell Timeline + 4-tegen-3-polyritmiek</button>
        </div>

        <h3>7. Vier assen wereldwijd — &amp; wat dat jouw gehoor oplevert</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Toonmateriaal &amp; stemming</strong>
              <span>Westen: 12 vaste stappen van 100 cent (12-TET). Wereldwijd: 5-toons Sléndro (~240 ct), 22 Shrutis, 53-komma-Makam of glijdende vocale tooncentra.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Verticale vs. horizontale opbouw</strong>
              <span>Westerse harmonie beweegt via gestapelde akkoorden. Maqam en Raga weven verfijnde microtonale lijnen boven een ononderbroken grondtoon.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Klankideaal</strong>
              <span>Zuivere harmonische versmelting vs. Balinese <em>Ombak</em>-zwevingen, boventonen van de zoemende sitarkam (<em>Jawari</em>) of ademrijke bamboeresonantie.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Muzikaal tijdsgevoel</strong>
              <span>Lineaire 3/4- en 4/4-maten vs. cyclische <em>Tala</em>-patronen, asymmetrische 12/8-tijdlijnen of de ademende stilte van <em>Ma</em>.</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>Wat levert dit jouw gehoor op?</strong> Elke muziektraditie traint een eigen muzikale superkracht: westerse harmonie scherpt je gevoel voor akkoordfuncties en modulatie; Maqam en Raga verfijnen je <strong>microtonale radar</strong> en intonatie bij zang of strijkinstrumenten; gamelan en Afrikaanse polyritmiek doorbreken het starre tellen van maatstrepen en verankeren de groove in je hele lichaam. Telkens wanneer je in Lauscher intervallen oefent, luister je naar <em>verhoudingen in plaats van starre etiketten</em> — en precies die nieuwsgierigheid opent elke klankcultuur op aarde.
        </div>
      </div>
    `,
    da: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Kulturer, stemning og mikrotonalitet</span>
        <h2>Tolv lige store halvtoner er én måde at dele oktaven på</h2>
        <p class="article-lead">
          Hvis du er vokset op med klaver, guitar eller vestlig popmusik, kan det virke indlysende at dele oktaven i tolv lige store halvtoner. Andre musiktraditioner giver dig helt andre lytteoplevelser. Læg f.eks. mærke til små forskelle i tonehøjde, glidende overgange mellem toner og svævninger mellem instrumenter.
        </p>

        <h3>1. Det vestlige kompromis: Hvorfor vi »stemte klaveret lille skævt«</h3>
        <p>
          I fysikken svinger de reneste intervaller i enkle heltalsforhold (<em>ren stemning</em>): En ren kvint svinger i præcis <code>3:2</code> (ca. 701,96 cent), og en ren stor terts i <code>5:4</code> (386,31 cent). Stabler man derimod tolv rene kvinter oven på hinanden, lander man ikke præcis syv oktaver højere – det bliver et lille overskud på omtrent <strong>23,5 cent</strong> (det <em>pythagoræiske komma</em>). På et fast tangentinstrument betyder det at dersom du stemmer én toneart krystalklart rent, vil fjerne tonearter klinge smertefuldt surt.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Det vestlige valg (1800-tallet → i dag)</h5>
            <p>I forskellige <em>veltempererede</em> stemninger kan samme interval klinge lidt forskelligt fra toneart til toneart. I <strong>ligesvævende stemning (12-TET)</strong> er alle tolv halvtoner præcis <code>100 cent</code>. Sammenlignet med rene intervaller er den store terts ca. <strong>14 cent højere</strong> og kvinten ca. <strong>2 cent lavere</strong>. Til gengæld kan du flytte en melodi op eller ned uden at ændre afstandene mellem tonerne. Prøv at spille den i to tonearter, og lyt til den <em>samme</em> vending begge gange.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Vejen mange andre musiktraditioner valgte</h5>
            <p>Traditioner som bygger på mesterlig melodisk fortællekunst (<em>horisontal</em> arkitektur) over en liggende grundtone (<em>bordun / drone</em>), behøver aldrig at modulere akkorder gennem kvintcirklen. Ved at give slip på lige store halvtoner beholder de klokkerene overtoner, udtryksfulde mikro-nuancer mellem tangenterne og rige klangverdener (<em>Maqamat</em>, <em>Ragaer</em>, <em>Dastgāh</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Lyttelaboratorium: Ren naturtreklang mod vestlig 12-TET-klaver</h4>
          <p>Hør først den fysisk rene durtreklangen (<code>4:5:6</code> – kvint <code>3:2</code>, stor terts <code>5:4</code>) – og lige efterpå den samme C-durakkord i ligesvævende stemning (12-TET). Læg mærke til den svage flimring i 12-TET-tertsen!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Ren naturtreklang (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Ligesvævende 12-TET (klaver)</button>
          </div>
        </div>

        <h3>2. Hvad betyder egentlig »mikrotonalitet«? (Cent og komma)</h3>
        <p>
          For at måle tonehøjder udenfor det vestlige klaviatur deler akustikere hver oktav i præcis <strong>1 200 cent</strong>. Hver almindelig halvtone på klaveret svarer til præcis <code>100 cent</code> – men mellem disse mærker skjuler det sig et helt univers:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Hvad menneskeøret klarer at skille</strong>
            I mellemlejet opdager trænede ører toneforskeler helt ned mod <strong>3 til 6 cent</strong> – særlig mod en liggende tone gennem svag svævning eller farveskift.
          </div>
          <div class="physics-fact-item">
            <strong>Kvarttone og neutrale trin</strong>
            En ægte <strong>kvarttone</strong> måler <code>50 cent</code>, mens en neutral <strong>trekvarttone</strong> ligger på <code>150 cent</code> – sidstnævnte klinger hverken dur-lyst eller mol-tungt, men helt særegent.
          </div>
          <div class="physics-fact-item">
            <strong>Kommaet (ca. 22–24 cent)</strong>
            I tyrkisk Makam-teori deles en heltone ind i <strong>9 holdrianske kommaer</strong> (ca. 22,6 cent hver) – det giver et finmasket gitter på <strong>53 trin per oktav</strong>!
          </div>
          <div class="physics-fact-item">
            <strong>Tone som bevægelse, ikke punkt</strong>
            I mange kulturer er ikke en tone et statisk punkt på en tangent, men en levende bevægelse af glidninger, vibrato og dragning rundt et tonecentrum.
          </div>
        </div>

        <h3>3. Arabiske, persiske og tyrkiske traditioner: Maqam, Makam og Dastgāh</h3>
        <p>
          Fra Marokko via Kairo, Bagdad og Teheran til Istanbul ligger hjertet af den klassiske kunstmusik ikke i akkordfølger, men i fint afstemte melodiske veje: <strong>Maqamat</strong> (arabisk), <strong>Makamlar</strong> (tyrkisk) og <strong>Dastgāh-hā</strong> (persisk, med kvarttonetegnene <em>Koron</em> og <em>Sori</em>). I stedet for at se en syvtoners skala som rent råmateriale tænker man i små 3- til 5-toners byggesten kaldt <strong>Jins</strong> (flertal <em>Ajnas</em>). En Maqam bestemmer både intonationsnuancer, foretrukket melodisk forløb (<em>Sayr</em> – hvor frasen starter, hviler og løser sig op) og emotionel stemning.
        </p>
        <p>
          Lyt efter de <strong>neutrale intervaller</strong>. En <em>neutral terts</em> på ca. <strong>350 cent</strong> ligger midt mellem en lille og en stor terts i ligesvævende stemning. Den præcise tonehøjde afhænger af den musikalske sammenhæng. På et almindeligt klaver har du ingen tangent til denne tone. På en båndløs lut som <em>oud</em> eller en fløjte som <em>ney</em> kan musikeren forme intervallet undervejs.
        </p>

        <div class="article-highlight-box">
          <h4>Mikrotonelaboratorium: Tre tertser side om side (Maqam Rast og Bayati)</h4>
          <p>Sammenlign samme grundtone med vestlig stor terts (<code>400 ct</code>), arabisk neutral terts (<code>350 ct</code>) og vestlig lille terts (<code>300 ct</code>) – og hør derefter <strong>Maqam Rast</strong> (med neutralt 3. og 7. trin) samt den karakteristiske kvarttonevending i <strong>Maqam Bayati</strong>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ Stor vs. neutral vs. lille terts</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqam Rast (350 og 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqam Bayati (150-ct-vending)</button>
          </div>
        </div>

        <h3>4. Syd-Asia (Pakistan og India): Raga, 22 shrutier, tanpura og tala</h3>
        <p>
          I nordindisk og pakistansk klassisk tradition – fra <em>Khyal</em>-sang og åndelig <em>Qawwali</em> til sitar, sarangi og bansuri – hviler hele det musikalske lærred over én sammenhængende, overtonerig klangflade: den glitrende bordun fra <strong>tanpuraen</strong> (almindeligvis grundtone <code>Sa</code> og kvint <code>Pa</code>). Fordi harmonikken ikke stadig skifter grundtone, er nødvendigt ingen tempererede kompromisser.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 shrutier (mikrotonale ankerpunkt):</strong> Selv om en <em>Raga</em> som regel bruger 5, 6 eller 7 hovedtrin (<em>Svara</em>), hentes intonationen fra <strong>22 fine mikrotonale positioner (shrutier)</strong> i oktaven. Den dybt sænkede <code>Ati-Komal Re</code> i Raga Bhairav ligger rundt 90 cent over grundtonen <code>Sa</code> – lidt nærmere end klaverets lille sekund (100 cent) – og skaber lige den højtidelige stemning ved solopgang.</li>
          <li><strong>Rummet mellem tonerne (Meend, Andolan og Gamak):</strong> På sitar eller i sang opleves en lige, ubevægelig tone ofte som nøgen. Den virkelige kunst ligger i <em>Meend</em> (sømløse glidninger mellem toner), <em>Andolan</em> (langsom, meditativ svingning rundt en mikrotone) og <em>Gamak</em> (kraftfulde forsiringsbuer). Musikken lever lige meget i de buede broer mellem tonerne som i selve måltonerne.</li>
          <li><strong>Raga og tid på døgnet:</strong> En Raga er en hel musikalsk personlighed med regler for opgang (<em>Aroha</em>) og nedgang (<em>Avaroha</em>), en hovedhviletone (<em>Vadi</em>) og til og med sin egen tid på døgnet (morgen-ragaer som <em>Bhairav</em> mod midnats-ragaer som <em>Darbari Kanada</em>).</li>
          <li><strong>Tala (cyklisk tid):</strong> I stedet for at marchere lige fremover gennem taktstreger kredser rytmen på <em>tabla</em> i lukkede cyklusser – for eksempel 16 slag (<em>Teental</em>), 10 slag (<em>Jhaptal</em>) eller 7 slag (<em>Rupak</em>) – som altid vender hjem til eneren, den magnetiske <strong>Sam</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Lytteeksempel: Raga Bhairav over klingende tanpura-bordun (Sa–Pa)</h4>
          <p>Lyt bevidst efter det ekstra dybt ansatte andretrinet (<code>Ati-Komal Re</code>) og spændingen i det sænkede sjette trin (<code>Komal Dha</code>) når linjen falder tilbage til <code>Sa</code>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Raga Bhairav (Tanpura + 22-shruti-intonation)</button>
          </div>
        </div>

        <h3>5. Indonesia (Java og Bali): Gamelan, Sléndro, Pélog og havbølger</h3>
        <p>
          Få traditioner udfordrer vestlige vaneforestillinger mere end bronzeorkestrene i <strong>Gamelan</strong> fra Java og Bali. Her findes ingen fælles kammertone som <code>A = 440 Hz</code>: <strong>Hvert betydelige gamelanensemble har sin helt egne, nøje bevogtede grundtone og stemning!</strong> To forskellige ensembler kan derfor som regel ikke spille sammen – omtrent sådan hvert orkester verner om sin egen klangidentitet.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Sléndro: Fem næsten lige store trin</h5>
            <p>Deler ikke oktaven i 12 skiver, men groft i <strong>5 brede trin</strong> på rundt <code>240 cent</code> hver. Det fascinerende er at en ideel Sléndro-skala hverken indeholder en almindelig vestlig stor terts, ren kvint eller kvart – øret lærer ganske enkelt at give slip på vestlige akkordforventninger.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pélog og Ombak (Den glitrende »bølgen«)</h5>
            <p><strong>Pélog</strong> spænder over 7 asymmetriske toner (både trange halvtonetrin og brede spring), som man vælger femtonersmodi fra. På Bali stemmes metallofonerne i par: én <em>Pengumbang</em> (lidt dybere) og tvillingen <em>Pengisep</em> (ca. <strong>5–8 Hz højere</strong>). Når de slås an samtidig, opstår <strong>Ombak</strong> (»havbølge«) – en villet akustisk pulsering der den lette svævning er selve sjælen i ensembleklangen.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Sléndro-skala (~240 ct jævnt)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Balinesisk Ombak-svævning (~7 Hz)</button>
        </div>

        <h3>6. Afrika syd for Sahara og Øst-Asia: Polyrytmik, blue notes og stilhedens kunst</h3>
        <ul class="article-steps-list">
          <li><strong>Afrika syd for Sahara – sammenvævede cyklusser og tidslinjemønstre:</strong> Der europæiske symfonier bygger vertikale akkordharmonier, væver traditionelle vest- og centralafrikanske ensembler imponerende arkitektoniske rytmenet. Flere musikere spiller forskellige grundpulser samtidig (<strong>3 mod 4</strong> eller <strong>3 mod 2</strong> – ægte <em>polyrytmik</em>), holdt sammen af et asymmetrisk jernklokkemønster kaldt en <strong>Bell Timeline</strong> (for eksempel den klassiske 12/8-figuren <code>x . x . x x . x . x . x</code>). Ingen enkeltstemme dominerer; fælles sammenspil (interlocking) og kald-og-svar (<em>Call &amp; Response</em>) skaber helheden.</li>
          <li><strong>Hvordan Vest-Afrika formet blues, jazz og pop (blue notes!):</strong> Da slavebundne afrikanske musikere mødte vestlige guitarer, klaverer og messingblæsere i Nord-Amerika, passet ikke deres fleksible, let sænkede tertser, kvinter og septimer ind på faste bånd og klavertangenter. Dette mødet fødte de mikrotonale <strong>blue notes</strong> – selve det følelsesmæssige hjerteslag i blues, gospel, jazz, soul og rock frem til i dag.</li>
          <li><strong>Øst-Asia – klangfarve, fingertryk og »Ma«:</strong> Klassisk kinesisk musik (<em>Guqin</em>-citer med over 100 anslags- og glidetekniker) og japansk musik (bambusfløjten <em>Shakuhachi</em>) tager ofte udgangspunkt i fem toner (pentatonik), men lægger enorme nuancer i tonebøjning, åndedrætslyde og estetikken rundt <strong>Ma (間)</strong> – den spændingsfyldte stilhed <em>mellem</em> tonerne som bærer lige stor vægt som selve klangen.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ 12/8 Bell Timeline + 4-mod-3 polyrytmik</button>
        </div>

        <h3>7. Fire akser på tværs af kulturer – og hvad det giver dine ører</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Tonemateriale og stemning</strong>
              <span>Vestlig: 12 faste 100-cent-trin (12-TET). Globalt: 5-toners Sléndro (~240 ct), 22 shrutier, 53-komma-Makam eller glidende tonesentre.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Vertikal mod horisontal arkitektur</strong>
              <span>Vestlig harmonik fortæller gennem lagdelte akkordfølger. Maqam og Raga væver intrikate mikrotonale linjer over en fast grundtone.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Klangideal</strong>
              <span>Ren harmonisk sammensmeltning mod balinesisk <em>Ombak</em>-svævning, sitarens surrende stol (<em>Jawari</em>) eller luftig bambusklang.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Oplevelse af musikalsk tid</strong>
              <span>Lineære 3/4- og 4/4-takter mod cirkulære <em>Tala</em>-cyklusser, asymmetriske 12/8-tidslinjer eller rumlig, eftertænksom stilhed (<em>Ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>Hvad tager dit øre med sig fra dette?</strong> Hver musiktradition skærper sin egen superkraft: Vestlig harmonik træner akkordfunktioner og modulation; Maqam og Raga skærper din <strong>mikrotonale radar</strong> og intonation i sang og strygeinstrumenter; gamelan og afrikansk polyrytmik løser op stiv takttælling og forankrer pulsen i hele kroppen. Når du træner intervaller i Lauscher, lytter du altid efter <em>sammenhænge i stedet for rene mærkelapper</em> – og den nysgerrighed åbner døren til alle verdens klangkulturer.
        </div>
      </div>
    `,
    no: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Kulturer, stemming og mikrotonalitet</span>
        <h2>12-tonerutenettet er en oppfinnelse – ikke en naturlov</h2>
        <p class="article-lead">
          Vokser man opp med piano, gitar eller vestlig popmusikk, føles 12 faste halvtoner per oktav lett som den naturlige grunnordningen for all musikk. Et blikk utover i verden viser derimot det motsatte: Andre kulturer finfordeler oktaven i 22 eller 53 trinn, bøyer toner rett gjennom sprekkene mellom pianotangentene, stemmer hele orkestre med bevisst svevning – eller forteller timeslange dramaer helt uten vestlige akkordrekker.
        </p>

        <h3>1. Det vestlige kompromisset: Hvorfor vi «stemte pianoet litt skjevt»</h3>
        <p>
          I fysikken svinger de reneste intervallene i enkle heltallsforhold (<em>ren stemming</em>): En ren kvint svinger i nøyaktig <code>3:2</code> (ca. 701,96 cent), og en ren stor ters i <code>5:4</code> (386,31 cent). Stabler man derimot tolv rene kvinter oppå hverandre, lander man ikke nøyaktig sju oktaver høyere – det blir et lite overskudd på omtrent <strong>23,5 cent</strong> (det <em>pytagoreiske komma</em>). På et fast tangentinstrument betyr det at dersom du stemmer én toneart krystallklart rent, vil fjerne tonearter klinge smertefullt surt.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Det vestlige valget (1800-tallet → i dag)</h5>
            <p>Etter århundrer med ulike <em>veltempererte</em> stemminger (som hos Bach, der hver toneart beholdt sitt eget særpreg) vant <strong>12-toners likesvevende stemming (12-TET)</strong> frem: Alle 12 halvtoner er matematisk låst til nøyaktig <code>100 cent</code>. Øret betaler en subtil akustisk pris for dette – hver stor ters er rundt <strong>+14 cent</strong> for høy og hver kvint <strong>−2 cent</strong> for trang – men belønningen er fri modulasjon mellom alle 12 tonearter og mektig flerstemmig harmonikk (<em>vertikal</em> arkitektur).</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Veien mange andre musikktradisjoner valgte</h5>
            <p>Tradisjoner som bygger på mesterlig melodisk fortellerkunst (<em>horisontal</em> arkitektur) over en liggende grunntone (<em>bordun / drone</em>), trenger aldri å modulere akkorder gjennom kvintsirkelen. Ved å gi slipp på like store halvtoner beholder de klokkerene overtoner, uttrykksfulle mikro-nyanser mellom tangentene og rike klangverdener (<em>Maqamat</em>, <em>Ragaer</em>, <em>Dastgāh</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Lyttelaboratorium: Ren naturtreklang mot vestlig 12-TET-piano</h4>
          <p>Hør først den fysisk rene durtreklangen (<code>4:5:6</code> – kvint <code>3:2</code>, stor ters <code>5:4</code>) – og rett etterpå den samme C-durakkorden i likesvevende stemming (12-TET). Legg merke til den svake flimringen i 12-TET-tersen!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Ren naturtreklang (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Likesvevende 12-TET (piano)</button>
          </div>
        </div>

        <h3>2. Hva betyr egentlig «mikrotonalitet»? (Cent og komma)</h3>
        <p>
          For å måle tonehøyder utenfor det vestlige klaviaturet deler akustikere hver oktav i nøyaktig <strong>1 200 cent</strong>. Hver vanlig halvtone på pianoet tilsvarer nøyaktig <code>100 cent</code> – men mellom disse merkene skjuler det seg et helt univers:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Hva menneskeøret klarer å skille</strong>
            I mellomleiet oppdager trente ører toneforskjeller helt ned mot <strong>3 til 6 cent</strong> – særlig mot en liggende tone gjennom svak svevning eller fargeskift.
          </div>
          <div class="physics-fact-item">
            <strong>Kvarttone og nøytrale trinn</strong>
            En ekte <strong>kvarttone</strong> måler <code>50 cent</code>, mens en nøytral <strong>trekvarttone</strong> ligger på <code>150 cent</code> – sistnevnte klinger verken dur-lyst eller moll-tungt, men helt særegent.
          </div>
          <div class="physics-fact-item">
            <strong>Kommaet (ca. 22–24 cent)</strong>
            I tyrkisk Makam-teori deles en heltone inn i <strong>9 holdrianske kommaer</strong> (ca. 22,6 cent hver) – det gir et finmasket rutenett på <strong>53 trinn per oktav</strong>!
          </div>
          <div class="physics-fact-item">
            <strong>Tone som bevegelse, ikke punkt</strong>
            I mange kulturer er ikke en tone et statisk punkt på en tangent, men en levende bevegelse av glidninger, vibrato og dragning rundt et tonesentrum.
          </div>
        </div>

        <h3>3. Arabiske, persiske og tyrkiske tradisjoner: Maqam, Makam og Dastgāh</h3>
        <p>
          Fra Marokko via Kairo, Bagdad og Teheran til Istanbul ligger hjertet av den klassiske kunstmusikken ikke i akkordrekker, men i fint avstemte melodiske veier: <strong>Maqamat</strong> (arabisk), <strong>Makamlar</strong> (tyrkisk) og <strong>Dastgāh-hā</strong> (persisk, med kvarttonetegnene <em>Koron</em> og <em>Sori</em>). I stedet for å se en sjutoners skala som rent råmateriale tenker man i små 3- til 5-toners byggesteiner kalt <strong>Jins</strong> (flertall <em>Ajnas</em>). En Maqam bestemmer både intonasjonsnyanser, foretrukket melodisk forløp (<em>Sayr</em> – hvor frasen starter, hviler og løser seg opp) og emosjonell stemning.
        </p>
        <p>
          Det mest kjente kjennetegnet er de <strong>nøytrale intervallene</strong> – særlig den <em>nøytrale tersen</em> rundt <strong>350 cent</strong> (midt mellom en liten ters på 300 cent og en stor ters på 400 cent!). På et vestlig piano finnes rett og slett ikke denne tonen; på båndløse strengeinstrumenter som <em>Oud</em> eller langfløyten <em>Ney</em> stråler den derimot med en varm, lysende dybde som bærer århundrer av repertoar.
        </p>

        <div class="article-highlight-box">
          <h4>Mikrotonelabb: Tre terser side om side (Maqam Rast og Bayati)</h4>
          <p>Sammenlign samme grunntone med vestlig stor ters (<code>400 ct</code>), arabisk nøytral ters (<code>350 ct</code>) og vestlig liten ters (<code>300 ct</code>) – og hør deretter <strong>Maqam Rast</strong> (med nøytralt 3. og 7. trinn) samt den karakteristiske kvarttonevendingen i <strong>Maqam Bayati</strong>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ Stor vs. nøytral vs. liten ters</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqam Rast (350 og 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqam Bayati (150-ct-vending)</button>
          </div>
        </div>

        <h3>4. Sør-Asia (Pakistan og India): Raga, 22 shrutier, tanpura og tala</h3>
        <p>
          I nordindisk og pakistansk klassisk tradisjon – fra <em>Khyal</em>-sang og åndelig <em>Qawwali</em> til sitar, sarangi og bansuri – hviler hele det musikalske lerretet over én sammenhengende, overtonerik klangflate: den glitrende bordunen fra <strong>tanpuraen</strong> (vanligvis grunntone <code>Sa</code> og kvint <code>Pa</code>). Fordi harmonikken ikke stadig skifter grunntone, trengs ingen tempererte kompromisser.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 shrutier (mikrotonale ankerpunkt):</strong> Selv om en <em>Raga</em> som regel bruker 5, 6 eller 7 hovedtrinn (<em>Svara</em>), hentes intonasjonen fra <strong>22 fine mikrotonale posisjoner (shrutier)</strong> i oktaven. Den dypt senkede <code>Ati-Komal Re</code> i Raga Bhairav ligger rundt 90 cent over grunntonen <code>Sa</code> – litt nærmere enn pianoets lille sekund (100 cent) – og skaper nettopp den høytidelige morgengry-tyngden.</li>
          <li><strong>Rommet mellom tonene (Meend, Andolan og Gamak):</strong> På sitar eller i sang oppleves en rett, ubevegelig tone ofte som naken. Den virkelige kunsten ligger i <em>Meend</em> (sømløse glidninger mellom toner), <em>Andolan</em> (langsom, meditativ svingning rundt en mikrotone) og <em>Gamak</em> (kraftfulle forsiringsbuer). Musikken lever like mye i de buede broene mellom tonene som i selve måltonene.</li>
          <li><strong>Raga og tid på døgnet:</strong> En Raga er en hel musikalsk personlighet med regler for oppgang (<em>Aroha</em>) og nedgang (<em>Avaroha</em>), en hovedhviletone (<em>Vadi</em>) og til og med sin egen tid på døgnet (morgen-ragaer som <em>Bhairav</em> mot midnatts-ragaer som <em>Darbari Kanada</em>).</li>
          <li><strong>Tala (syklisk tid):</strong> I stedet for å marsjere rett fremover gjennom taktstreker kretser rytmen på <em>tabla</em> i lukkede sykluser – for eksempel 16 slag (<em>Teental</em>), 10 slag (<em>Jhaptal</em>) eller 7 slag (<em>Rupak</em>) – som alltid vender hjem til eneren, den magnetiske <strong>Sam</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Lytteeksempel: Raga Bhairav over klingende tanpura-bordun (Sa–Pa)</h4>
          <p>Lytt bevisst etter det ekstra dypt ansatte andretrinnet (<code>Ati-Komal Re</code>) og spenningen i det senkede sjettetrinnet (<code>Komal Dha</code>) når linjen faller tilbake til <code>Sa</code>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Raga Bhairav (Tanpura + 22-shruti-intonasjon)</button>
          </div>
        </div>

        <h3>5. Indonesia (Java og Bali): Gamelan, Sléndro, Pélog og havbølger</h3>
        <p>
          Få tradisjoner utfordrer vestlige vaneforestillinger mer enn bronseorkestrene i <strong>Gamelan</strong> fra Java og Bali. Her finnes ingen felles kammertone som <code>A = 440 Hz</code>: <strong>Hvert betydelige gamelanensemble har sin helt egne, nøye voktede grunntone og stemming!</strong> To ulike ensembler kan derfor som regel ikke spille sammen – omtrent slik hvert orkester verner om sin egen klangidentitet.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Sléndro: Fem nesten like store trinn</h5>
            <p>Deler ikke oktaven i 12 skiver, men grovt i <strong>5 brede trinn</strong> på rundt <code>240 cent</code> hver. Det fascinerende er at en ideell Sléndro-skala verken inneholder en vanlig vestlig stor ters, ren kvint eller kvart – øret lærer ganske enkelt å gi slipp på vestlige akkordforventninger.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pélog og Ombak (Den glitrende «bølgen»)</h5>
            <p><strong>Pélog</strong> spenner over 7 asymmetriske toner (både trange halvtonetrinn og brede sprang), som man velger femtonersmodi fra. På Bali stemmes metallofonene i par: én <em>Pengumbang</em> (litt dypere) og tvillingen <em>Pengisep</em> (ca. <strong>5–8 Hz høyere</strong>). Når de slås an samtidig, oppstår <strong>Ombak</strong> («havbølge») – en villet akustisk pulsering der den lette svevningen er selve sjelen i ensembleklangen.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Sléndro-skala (~240 ct jevnt)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Balinesisk Ombak-svevning (~7 Hz)</button>
        </div>

        <h3>6. Afrika sør for Sahara og Øst-Asia: Polyrytmikk, Blue Notes og stillhetens kunst</h3>
        <ul class="article-steps-list">
          <li><strong>Afrika sør for Sahara – sammenvevde sykluser og tidslinjemønstre:</strong> Der europeiske symfonier bygger vertikale akkordharmonier, vever tradisjonelle vest- og sentralafrikanske ensembler imponerende arkitektoniske rytmenett. Flere musikere spiller ulike grunnpulser samtidig (<strong>3 mot 4</strong> eller <strong>3 mot 2</strong> – ekte <em>polyrytmikk</em>), holdt sammen av et asymmetrisk jernklokkemønster kalt en <strong>Bell Timeline</strong> (for eksempel den klassiske 12/8-figuren <code>x . x . x x . x . x . x</code>). Ingen enkeltstemme dominerer; felles samspill (interlocking) og kall-og-svar (<em>Call &amp; Response</em>) skaper helheten.</li>
          <li><strong>Hvordan Vest-Afrika formet blues, jazz og pop (Blue Notes!):</strong> Da slavebundne afrikanske musikere møtte vestlige gitarer, pianoer og messingblåsere i Nord-Amerika, passet ikke deres fleksible, lett senkede terser, kvinter og septimer inn på faste bånd og pianotangenter. Dette møtet fødte de mikrotonale <strong>Blue Notes</strong> – selve det emosjonelle hjerteslaget i blues, gospel, jazz, soul og rock frem til i dag.</li>
          <li><strong>Øst-Asia – klangfarge, fingertrykk og «Ma»:</strong> Klassisk kinesisk musikk (<em>Guqin</em>-siter med over 100 anslags- og glideteknikker) og japansk musikk (bambusfløyten <em>Shakuhachi</em>) tar ofte utgangspunkt i fem toner (pentatonikk), men legger enorme nyanser i tonebøying, pustelyder og estetikken rundt <strong>Ma (間)</strong> – den spenningsfylte stillheten <em>mellom</em> tonene som bærer like stor vekt som selve klangen.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ 12/8 Bell Timeline + 4-mot-3 polyrytmikk</button>
        </div>

        <h3>7. Fire akser på tvers av kulturer – og hva det gir ørene dine</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Tonemateriale og stemming</strong>
              <span>Vestlig: 12 faste 100-cent-trinn (12-TET). Globalt: 5-toners Sléndro (~240 ct), 22 shrutier, 53-komma-Makam eller glidende tonesentre.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Vertikal mot horisontal arkitektur</strong>
              <span>Vestlig harmonikk forteller gjennom lagdelte akkordrekker. Maqam og Raga vever intrikate mikrotonale linjer over en fast grunntone.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Klangideal</strong>
              <span>Ren harmonisk sammensmelting mot balinesisk <em>Ombak</em>-svevning, sitarens surrende stol (<em>Jawari</em>) eller luftig bambusklang.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Opplevelse av musikalsk tid</strong>
              <span>Lineære 3/4- og 4/4-takter mot sirkulære <em>Tala</em>-sykluser, asymmetriske 12/8-tidslinjer eller romslig, ettertenksom stillhet (<em>Ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>Hva tar øret ditt med seg fra dette?</strong> Hver musikktradisjon skjerper sin egen superkraft: Vestlig harmonikk trener akkordfunksjoner og modulasjon; Maqam og Raga skjerper din <strong>mikrotonale radar</strong> og intonasjon i sang og strykeinstrumenter; gamelan og afrikansk polyrytmikk løser opp stiv takttelling og forankrer pulsen i hele kroppen. Når du trener intervaller i Lauscher, lytter du alltid etter <em>sammenhenger i stedet for rene merkelapper</em> – og den nysgjerrigheten åpner døren til alle verdens klangkulturer.
        </div>
      </div>
    `,
    pl: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Kultury, strój &amp; mikrotonalność</span>
        <h2>12-stopniowa siatka półtonów to wynalazek — nie prawo natury</h2>
        <p class="article-lead">
          Dorastając przy fortepianie, gitarze czy zachodnim popie, łatwo uznać 12 równych półtonów w oktawie za naturalny fundament wszelkiej muzyki. Tymczasem spojrzenie w głąb kultur świata pokazuje coś zupełnie innego: inne tradycje dzielą oktawę na 22 lub 53 subtelne kroki, naginają wysokość między klawiszami, celowo stroją pary instrumentów z akustycznym dudnieniem albo budują wielogodzinne opowieści bez ani jednej zachodniej progresji akordów.
        </p>

        <h3>1. Zachodni kompromis: dlaczego lekko „rozstroiliśmy” fortepian</h3>
        <p>
          W czystej fizyce fale najbardziej konsonansowych interwałów tworzą proste stosunki liczbowe (<em>strój naturalny / czysty</em>): czysta kwinta drga w proporcji <code>3:2</code> (~701,96 centa), a czysta tercja wielka <code>5:4</code> (386,31 centa). Gdy jednak ułożymy kolejno dwanaście czystych kwint, nie trafimy idealnie siedem oktaw wyżej — pozostanie drobna nadwyżka około <strong>23,5 centa</strong> (tzw. <em>komat pitagorejski</em>). Na instrumencie o sztywnych klawiszach idealne nastrojenie jednej tonacji sprawia, że odległe tonacje brzmią rażąco fałszywie.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Zachodnie rozwiązanie (XIX w. → dziś)</h5>
            <p>Po epoce <em>strojów dobrze temperowanych</em> (jak u Bacha, gdzie każda tonacja zachowywała własny charakter) upowszechnił się <strong>strój równomiernie temperowany (12-TET)</strong>: każdy półton ma dokładnie <code>100 centów</code>. Ucho płaci za to cichą cenę — każda tercja wielka jest za wysoka o ok. <strong>+14 centów</strong>, a kwinta o <strong>−2 centy</strong> węższa — w zamian jednak zyskujemy swobodną modulację we wszystkich 12 tonacjach i potężną harmonię wielogłosową (architektura <em>wertykalna</em>).</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Droga wielu tradycji poza Europą</h5>
            <p>Kultury skupione na mistrzowskiej linii melodycznej (architektura <em>horyzontalna</em>) nad stałym dźwiękiem bazowym (<em>burdonem / dronem</em>) nie muszą przenosić akordów przez całe koło kwintowe. Rezygnują więc z równych półtonów, zachowując krystalicznie czyste alikwoty oraz niezliczone mikroodcienie między klawiszami (<em>Makam</em>, <em>Raga</em>, <em>Dastgah</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Porównanie na ucho: Czysty trójdźwięk naturalny vs. fortepian 12-TET</h4>
          <p>Posłuchaj najpierw fizycznie czystego trójdźwięku durowego (<code>4:5:6</code> — kwinta <code>3:2</code>, tercja <code>5:4</code>), a zaraz po nim tego samego akordu C-dur w stroju równomiernie temperowanym (12-TET). Zwróć uwagę na lekkie migotanie tercji 12-TET!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Czysty trójdźwięk (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Strój 12-TET (fortepian)</button>
          </div>
        </div>

        <h3>2. Czym właściwie jest „mikrotonalność”? (Centy i komaty)</h3>
        <p>
          Aby precyzyjnie mierzyć wysokości poza klawiaturą fortepianu, akustycy dzielą oktawę na równo <strong>1200 centów</strong>. Standardowy zachodni półton to <code>100 centów</code> — ale przestrzeń pomiędzy nimi kryje fascynujące niuanse:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Próg ludzkiego słuchu</strong>
            W średnim rejestrze wyćwiczone ucho odróżnia już różnice rzędu <strong>3–6 centów</strong> — zwłaszcza wobec stałego dronu przez delikatne dudnienie lub zmianę barwy.
          </div>
          <div class="physics-fact-item">
            <strong>Ćwierćtony i stopnie neutralne</strong>
            Prawdziwy <strong>ćwierćton</strong> to <code>50 centów</code>, a neutralny <strong>trzyczwarte-ton</strong> liczy <code>150 centów</code> — brzmiąc ani „wesoło-durowo”, ani „smutno-molowo”, lecz zupełnie swoiście.
          </div>
          <div class="physics-fact-item">
            <strong>Komat (ok. 22–24 centów)</strong>
            Turecka teoria Makam dzieli cały ton na <strong>9 komatów Holdera</strong> (po ~22,6 centa) — co daje aż <strong>53 stopnie podziału w oktawie</strong>!
          </div>
          <div class="physics-fact-item">
            <strong>Dźwięk jako ruch, nie punkt</strong>
            W wielu kulturach dźwięk nie jest sztywnym uderzeniem klawisza, lecz żywą krzywą złożoną z podciągnięć, wibrat i zawieszeń wokół centrum wysokości.
          </div>
        </div>

        <h3>3. Świat arabski, perski i turecki: Maqam, Makam &amp; Dastgāh</h3>
        <p>
          Od Maroka przez Kair, Bagdad i Teheran po Stambuł serce muzyki klasycznej bije nie w zmianach akordów, lecz w precyzyjnych drogach melodycznych: arabskich <strong>Maqamat</strong>, tureckich <strong>Makamlar</strong> czy perskich <strong>Dastgāh</strong> (z mikrotonowymi znakami <em>Koron</em> i <em>Sori</em>). Zamiast traktować 7-dźwiękową gamę jako statyczny zbiór, buduje się tu frazy z małych 3–5-dźwiękowych komórek zwanych <strong>Jins</strong> (l. mn. <em>Ajnas</em>). Każdy Maqam opisuje jednocześnie mikrotonowy strój, kierunek podróży melodycznej (<em>Sayr</em>) oraz nastrój emocjonalny.
        </p>
        <p>
          Najsłynniejszym znakiem rozpoznawczym tej tradycji są <strong>interwały neutralne</strong> — zwłaszcza <em>tercja neutralna</em> około <strong>350 centów</strong> (dokładnie w połowie między zachodnią tercją małą 300 ct a wielką 400 ct!). Na zwykłym fortepianie ten dźwięk nie istnieje, natomiast na bezprogowej lutni <em>Oud</em> lub flecie trzcinowym <em>Ney</em> stanowi świetliste centrum całych epok muzyki.
        </p>

        <div class="article-highlight-box">
          <h4>Laboratorium mikrotonowe: Trzy tercje obok siebie (Maqam Rast &amp; Bayati)</h4>
          <p>Porównaj nad tym samym dźwiękiem podstawowym zachodnią tercję wielką (<code>400 ct</code>), arabską tercję neutralną (<code>350 ct</code>) i tercję małą (<code>300 ct</code>), a następnie posłuchaj zwrotów w <strong>Maqam Rast</strong> i ćwierćtonowego wahadła w <strong>Maqam Bayati</strong>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ Wielka vs Neutralna vs Mała tercja</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqam Rast (350 &amp; 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqam Bayati (stopień 150 ct)</button>
          </div>
        </div>

        <h3>4. Azja Południowa (Pakistan i Indie): Raga, 22 Shruti, Tanpura i Tala</h3>
        <p>
          W klasycznej muzyce hindustańskiej — żywej zarówno w północnych Indiach, jak i w Pakistanie (od śpiewu <em>Khyal</em> i mistycznego <em>Qawwali</em> po sitar, sarangi i flet bansuri) — cała muzyka unosi się nad jednym, nieprzerwanie drgającym fundamentem: pełnym alikwotów burdonem <strong>Tanpury</strong> (zazwyczaj prymą <code>Sa</code> i kwintą <code>Pa</code>). Skoro centrum tonalne nie zmienia się co takt, nie ma potrzeby temperowania skali.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 Shruti (mikrotonalne punkty odniesienia):</strong> Choć <em>Raga</em> używa zazwyczaj 5, 6 lub 7 stopni (<em>Svara</em>), ich dokładną wysokość wybiera spośród <strong>22 subtelnych pozycji (Shruti)</strong> w oktawie. Bardzo nisko opuszczone <code>Ati-Komal Re</code> w Radze Bhairav leży około 90 centów nad <code>Sa</code>, nieco bliżej niż fortepianowa sekunda mała (100 centów) — nadając jej podniosłą powagę poranka.</li>
          <li><strong>Życie między dźwiękami (Meend, Andolan &amp; Gamak):</strong> Na sitarze lub w głosie prosty, nieruchomy dźwięk wydaje się wręcz nagi. Prawdziwe piękno kryje się w <em>Meend</em> (płynnym ślizgu między tonami), <em>Andolan</em> (łagodnym kołysaniu wokół mikrotonu) i <em>Gamak</em> (energicznych ornamentach). To łuk między nutami opowiada historię.</li>
          <li><strong>Raga i pora dnia:</strong> Raga ma własną ścieżkę wznoszącą (<em>Aroha</em>) i opadającą (<em>Avaroha</em>), główny dźwięk spoczynku (<em>Vadi</em>) i przypisaną porę doby (poranny <em>Bhairav</em> kontra nocna <em>Darbari Kanada</em>).</li>
          <li><strong>Tala (czas cykliczny):</strong> Zamiast marszowych taktów, bębny <em>Tabla</em> krążą w zamkniętych cyklach — np. 16 uderzeń (<em>Teental</em>), 10 (<em>Jhaptal</em>) lub 7 (<em>Rupak</em>) — stale powracając do namagnetyzowanego pierwszego uderzenia: <strong>Sam</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Przykład odsłuchowy: Raga Bhairav nad burdonem Tanpury (Sa–Pa)</h4>
          <p>Wsłuchaj się w bardzo niski drugi stopień (<code>Ati-Komal Re</code>) oraz obniżony szósty stopień (<code>Komal Dha</code>), z którego melodia wraca do kojącego <code>Sa</code>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Raga Bhairav (Tanpura + intonacja 22-Shruti)</button>
          </div>
        </div>

        <h3>5. Indonezja (Jawa i Bali): Gamelan, Sléndro, Pélog i morska fala Ombak</h3>
        <p>
          Niewiele tradycji muzycznych tak śmiało przełamuje zachodnie nawyki jak brązowe orkiestry <strong>Gamelan</strong> z Jawy i Bali. Nie obowiązuje tu żaden wspólny kamerton typu <code>A = 440 Hz</code>: <strong>każdy większy zespół Gamelan posiada własny, unikatowy strój!</strong> Z tego powodu dwa odrębne zespoły na ogół nie mogą grać razem — każdy strzeże bowiem własnej tożsamości brzmieniowej.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Sléndro: 5 niemal równych kroków</h5>
            <p>Dzieli oktawę nie na 12 części, lecz w przybliżeniu na <strong>5 zbliżonych odstępów</strong> po ok. <code>240 centów</code>. W idealnym stroju Sléndro nie ma ani zachodniej tercji wielkiej, ani czystej kwinty czy kwarty — ucho uwalnia się od przyzwyczajeń do trójdźwięków!</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pélog &amp; Ombak („Morska fala”)</h5>
            <p><strong>Pélog</strong> obejmuje 7 asymetrycznych stopni, z których dobiera się skale pięciodźwiękowe. Na Bali metalofony stroi się dodatkowo parami: jeden instrument (<em>Pengumbang</em>) lekko niżej, a jego bliźniak (<em>Pengisep</em>) o ok. <strong>5–8 Hz wyżej</strong>. Uderzone razem wytwarzają <strong>Ombak</strong> („falę”) — celowe, świetliste falowanie dźwięku będące duszą orkiestry.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Skala Sléndro (~240 ct równomiernie)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Balijskie migotanie Ombak (~7 Hz)</button>
        </div>

        <h3>6. Afryka Subsaharyjska i Azja Wschodnia: polirytmia, Blue Notes i sztuka ciszy</h3>
        <ul class="article-steps-list">
          <li><strong>Afryka Subsaharyjska — Splecione cykle i asymetria:</strong> Tam, gdzie muzyka europejska buduje złożone następstwa akordów, tradycje Afryki Zachodniej i Środkowej wznoszą zapierającą dech architekturę rytmu. Różne głosy łączą przeciwstawne pulsy naraz (<strong>3 przeciw 4</strong> albo <strong>3 przeciw 2</strong> — pełna <em>polirytmia</em>), spinane asymetrycznym wzorem dzwonka zwanym <strong>Bell Timeline</strong> (np. klasyczny schemat 12/8: <code>x . x . x x . x . x . x</code>). Żaden głos nie dominuje w pojedynkę — groove rodzi się ze splatania (<em>Interlocking</em>) i dialogu zawołania z odpowiedzią (<em>Call &amp; Response</em>).</li>
          <li><strong>Od Afryki Zachodniej do Bluesa, Jazzu i Soulu (Blue Notes!):</strong> Gdy zniewoleni muzycy z Afryki zetknęli się w Ameryce Północnej z gitarą, fortepianem i instrumentami dętymi, ich wokalnie obniżane tercje, kwinty i septymy nie mieściły się w sztywnych progach 12-TET. Z tego zderzenia narodziły się mikrotonalne <strong>Blue Notes</strong> — najbardziej poruszająca przestrzeń „pomiędzy” klawiszami w bluesie, gospel, jazzie i rocku.</li>
          <li><strong>Azja Wschodnia — Barwa, nacisk palca i estetyka „Ma”:</strong> Klasyczna muzyka chińska (cytra <em>Guqin</em> z ponad setką technik szarpania i podciągania) czy japońska (bambusowy flet <em>Shakuhachi</em>) często opiera się na pentatonice, ale przenosi kunszt w mikrotonalne przegięcia, szmer oddechu oraz poczucie czasu zwane <strong>Ma (間)</strong> — pełną napięcia ciszę między dźwiękami, ważącą tyle samo co sam ton.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ Dzwonek 12/8 Timeline + polirytmia 4-na-3</button>
        </div>

        <h3>7. Cztery osie porównania światowego — i zysk dla Twojego słuchu</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Zasób dźwięków i strój</strong>
              <span>Zachód: 12 stałych kroków po 100 centów (12-TET). Świat: 5-dźwiękowe Sléndro (~240 ct), 22 Shruti, 53-komatowy Makam lub płynne centra wysokości.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Wertykalnie vs. Horyzontalnie</strong>
              <span>Zachodnia muzyka opowiada zmianami akordów. Maqam i Raga budują głębię przez mikrotonową linię i ornamentykę nad jednym fundamentem.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Ideał brzmienia</strong>
              <span>Czyste stapianie brzmień vs balijskie drżenie <em>Ombak</em>, brzęczący mostek sitaru (<em>Jawari</em>) czy powietrzne alikwoty bambusowych fletów.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Poczucie czasu</strong>
              <span>Liniowe takty 3/4 i 4/4 vs koliste cykle (<em>Tala</em>), asymetryczne wzorce 12/8 albo oddychająca estetyka pauzy (<em>Ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>Co zyskuje na tym Twoje ucho?</strong> Każda tradycja muzyczna kształci inną supermoc: zachodni system rozwija słuchanie funkcji akordowych i modulacji; Maqam oraz Raga wyostrzają Twój <strong>mikrotonalny radar</strong> i czystość intonacji w śpiewie lub grze na smyczkach; Gamelan i afrykańska polirytmia uwalniają od sztywnego liczenia taktów i osadzają rytm w całym ciele. Ćwicząc interwały w Lauscher, uczysz się słyszeć <em>relacje zamiast sztywnych etykiet</em> — a to otwiera drzwi do muzyki z każdego zakątka Ziemi.
        </div>
      </div>
    `,
    cs: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Kultury, ladění a mikrotonalita</span>
        <h2>Rastr 12 tónů je vynález – ne přírodní zákon</h2>
        <p class="article-lead">
          Kdo vyrůstá s klavírem, kytarou nebo západním popem, často považuje 12 pevných půltónů v oktávě za přirozený řád veškeré hudby. Pohled po celém světě ale ukazuje opak: jiné kultury zjemňují stupnice na 22 nebo dokonce 53 stupňů, vědomě ohýbají tóny mezi klávesami klavíru, ladí celé orchestry se záměrnými rázy – nebo vyprávějí hodinová dramata úplně bez západních akordových postupů.
        </p>

        <h3>1. Západní dilema: proč jsme klavír „lehce rozladili“</h3>
        <p>
          Ve fyzice kmitají intervaly v jednoduchých číselných poměrech (<em>čisté ladění</em>): čistá kvinta přesně <code>3:2</code> (asi 701,96 centu), čistá velká tercie <code>5:4</code> (386,31 centu). Když ale na sebe postavíš dvanáct čistých kvint, nedojdeš přesně o sedm oktáv výš – zbude malý přebytek asi <strong>23,5 centu</strong> (<em>pythagorejské koma</em>). Na nástroji s pevnými klávesami to znamená: když jednu tóninu naladíš křišťálově čistě, vzdálené tóniny zní krutě rozladěně.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Západní řešení (od 19. století → dodnes)</h5>
            <p>Po staletích <em>dobře temperovaných ladění</em> (jako u Bacha, kde si každá tónina ještě nechávala vlastní zabarvení) se prosadilo <strong>rovnoměrně temperované dvanáctitónové ladění (12-TET)</strong>: všech 12 půltónů má matematicky přesně <code>100 centů</code>. Ucho za to platí malou cenu: každá velká tercie je asi o <strong>+14 centů</strong> moc vysoko a každá kvinta o <strong>−2 centy</strong> moc úzká – odměnou se ale dá volně modulovat mezi všemi 12 tóninami a vrstvit celé orchestry vícehlasně (<em>vertikálně</em>).</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Cesta mnoha světových kultur</h5>
            <p>Tradice, které se soustředí na mistrovskou melodickou linku (<em>horizontálně</em>) nebo na ležící základní tón (<em>bordun</em>), nepotřebují pevné akordové modulace napříč kvintovým kruhem. Stejně velkých půltónů se vědomě vzdávají – a získávají za to zvonivě čisté vyšší harmonické tóny, nejjemnější citové odstíny mezi klávesami a nespočet barev stupnic (<em>maqamat</em>, <em>rágy</em>, <em>dastgáh</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Poslechové srovnání: čistý přirozený kvintakord vs. západní klavír v 12-TET</h4>
          <p>Poslechni si nejdřív fyzikálně čistý durový kvintakord (<code>4:5:6</code> – kvinta <code>3:2</code>, tercie <code>5:4</code>) – a hned potom tentýž akord C dur v rovnoměrně temperovaném ladění 12-TET. Všímej si jemného chvění v tercii 12-TET!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Čistý durový kvintakord (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Rovnoměrně temperovaný 12-TET (klavír)</button>
          </div>
        </div>

        <h3>2. Co vlastně znamená „mikrotonalita“? (centy a komata)</h3>
        <p>
          Aby se daly výšky mimo náš klavírní rastr přesně měřit, dělí akustika každou oktávu na přesně <strong>1 200 centů</strong>. Každý západní půltón odpovídá přesně <code>100 centům</code> – mezi nimi ale leží obrovský vesmír:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Co ucho ještě rozliší</strong> V dobré poslechové poloze poznají trénované uši už rozdíly od <strong>3 do 6 centů</strong> – hlavně u držených tónů díky jemným rázům nebo proměnám barvy.
          </div>
          <div class="physics-fact-item">
            <strong>Čtvrttón a tříčtvrtětón</strong> Skutečný <strong>čtvrttón</strong> má <code>50 centů</code>, neutrální <strong>tříčtvrtětón</strong> <code>150 centů</code> – ten nezní ani jako dur, ani jako moll, ale jako úplně svébytný svět.
          </div>
          <div class="physics-fact-item">
            <strong>Koma (asi 22–24 centů)</strong> V turecké teorii makamu se celý tón dělí na <strong>9 Holderových komat</strong> (po ~22,6 centu) – vzniká tak jemný rastr <strong>53 stupňů v oktávě</strong>!
          </div>
          <div class="physics-fact-item">
            <strong>Tón jako pohyb, ne bod</strong> V mnoha kulturách není tón nehybným bodem na klávese, ale živou křivkou z náběhu, vibrata a doznívání kolem cílového středu.
          </div>
        </div>

        <h3>3. Arabský, perský a turecký svět: maqam, makam a dastgáh</h3>
        <p>
          Od Atlantiku přes Káhiru, Bagdád a Teherán až po Istanbul nebije srdce umělé hudby v akordových postupech, ale v jemně vyladěných melodických cestách: <strong>maqamat</strong> (arabsky), <strong>makamlar</strong> (turecky) nebo <strong>dastgáh-há</strong> (persky, se čtvrttónovými značkami <em>koron</em> a <em>sori</em>). Místo celé sedmitónové stupnice jako pouhé suroviny se tu přemýšlí v malých buňkách o 3 až 5 tónech zvaných <strong>jins</strong> (mn. č. <em>ajnas</em>). Maqam je současně stupnice, upřednostňovaný směr frázování (<em>sayr</em> – kde melodie začíná, kde odpočívá, kam se rozvádí?) i citový stav duše.
        </p>
        <p>
          Nejslavnějším poznávacím znamením tohoto světa jsou <strong>neutrální intervaly</strong> – třeba <em>neutrální tercie</em> kolem <strong>350 centů</strong> (přesně uprostřed mezi západní malou tercií s 300 centy a velkou tercií se 400 centy!). Na západním klavíru tento tón prostě neexistuje; na bezpražcových strunných nástrojích, jako je <em>úd</em>, nebo na podélné flétně <em>ney</em> tvoří naopak zářivý a zároveň měkký střed celých epoch.
        </p>

        <div class="article-highlight-box">
          <h4>Mikrotónový experiment: tři tercie v přímém srovnání (maqam Rast a Bayati)</h4>
          <p>Poslechni si tentýž základní tón se západní velkou tercií (<code>400 ct</code>), arabskou neutrální tercií (<code>350 ct</code>) a západní malou tercií (<code>300 ct</code>) – potom skutečný obrat v <strong>maqamu Rast</strong> (s neutrálním 3. a 7. stupněm) a charakteristické čtvrttónové kývání <strong>maqamu Bayati</strong>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ Velká vs. neutrální vs. malá tercie</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqam Rast (350 a 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqam Bayati (krok 150 ct)</button>
          </div>
        </div>

        <h3>4. Jižní Asie (Pákistán a Indie): rága, 22 šruti, tanpura a tála</h3>
        <p>
          V klasické hindustánské hudbě – hluboce zakořeněné v celé severní Indii a Pákistánu (třeba ve zpěvu <em>khyal</em>, v duchovním <em>qawwali</em> nebo ve hře na sitár, sarangi a bansuri) – spočívá všechno na jediném, nepřetržitě znějícím zvukovém koberci: na bordunu <strong>tanpury</strong> bohatém na vyšší harmonické tóny (většinou základní tón <code>Sa</code> a kvinta <code>Pa</code>). Protože harmonie stále nemění základní tón, nikdo nepotřebuje temperované kompromisní tóny.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 šruti (jemné odstupňování):</strong> I když <em>rága</em> používá většinou 5, 6 nebo 7 hlavních stupňů (<em>svara</em>), vybírá systém z <strong>22 jemných mikrotónových poloh (šruti)</strong> v oktávě. Hluboko snížené <code>Ati-Komal Re</code> v ráze Bhairav leží asi 90 centů nad základním tónem <code>Sa</code>, tedy ještě o něco blíž než západní malá sekunda (100 centů) – a právě tím vzniká jeho slavnostní tíže úsvitu.</li>
          <li><strong>Prostor mezi notami (meend, andolan a gamak):</strong> Na sitáru nebo ve zpěvu působí rovný, nehybný tón skoro nahý. Skutečná krása spočívá v <em>meendu</em> (hladké tažení od jednoho tónu ke druhému), <em>andolanu</em> (pomalé jemné kroužení kolem mikrotónu) a <em>gamaku</em> (silné ozdobné oblouky). Tónem není jednotlivý bod – příběh vypráví klenutý most mezi nimi.</li>
          <li><strong>Rága a denní doba:</strong> Rága je hudební osobnost s cestou vzhůru (<em>aroha</em>) a dolů (<em>avaroha</em>), hlavním tónem (<em>vadi</em>) a vlastní denní dobou (ranní rágy jako <em>Bhairav</em> vs. noční rágy jako <em>Darbari Kanada</em>).</li>
          <li><strong>Tála (cyklický čas):</strong> Místo pochodu v rovných taktech krouží rytmus <em>tably</em> v uzavřených cyklech, např. o 16 dobách (<em>teental</em>), 10 dobách (<em>jhaptal</em>) nebo 7 dobách (<em>rupak</em>), a pokaždé se vrací ke zlaté „jedničce“ – <strong>sam</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Zvuková ukázka: rága Bhairav nad znějícím bordunem tanpury (Sa–Pa)</h4>
          <p>Vědomě si všímej velmi nízko posazeného druhého stupně (<code>Ati-Komal Re</code>) a napětí rovněž sníženého šestého stupně (<code>Komal Dha</code>), který pomalu klesá zpátky ke klidnému <code>Sa</code>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Rága Bhairav (tanpura + intonace 22 šruti)</button>
          </div>
        </div>

        <h3>5. Indonésie (Jáva a Bali): gamelan, sléndro, pélog a mořské vlny</h3>
        <p>
          Málokterá tradice boří tabu naší západní školní hudby tak radikálně jako orchestr <strong>gamelan</strong> z Jávy a Bali. Nejde tu o obecně platné komorní <code>A = 440 Hz</code>: <strong>každý významný gamelan má své vlastní, nezaměnitelné celkové ladění!</strong> Dva soubory proto nemůžou jen tak hrát spolu – podobně jako si každý orchestr střeží svůj charakteristický zvuk.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Sléndro: 5 skoro stejně velkých kroků</h5>
            <p>Nedělí oktávu na 12 půltónů, ale zhruba na <strong>5 podobně velkých vzdáleností</strong> kolem <code>240 centů</code>. Fascinující je, že v ideálním ladění sléndro neexistuje přesná západní velká tercie ani klasická čistá kvinta nebo kvarta – ucho západní akordová očekávání prostě pustí!</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pélog a ombak („mořská vlna“)</h5>
            <p><strong>Pélog</strong> rozprostírá 7 nesouměrných tónů (zčásti těsné půltóny, zčásti obrovské skoky), ze kterých se vybírají pětitónové mody. Na Bali se navíc na metalofony hraje ve dvojicích: jeden nástroj se jmenuje <em>pengumbang</em> (o něco níž), jeho partner <em>pengisep</em> (asi o <strong>5–8 Hz výš</strong>). Když zaznějí společně, není to chyba, ale třpytivé, dýchající pulsování zvané <strong>ombak</strong> („vlna“).</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Řada sléndro (rovnoměrně po ~240 ct)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Balijské třpytivé ombak (~7 Hz)</button>
        </div>

        <h3>6. Subsaharská Afrika a východní Asie: polyrytmika, blue notes a umění ticha</h3>
        <ul class="article-steps-list">
          <li><strong>Subsaharská Afrika – propojené cykly a asymetrie:</strong> Kde západní hudba často klene složité změny akordů, staví tradiční souborová hudba západní a střední Afriky dechberoucí architekturu rytmických sítí. Několik hráčů hraje současně v protikladných základních pulsech (<strong>3 proti 4</strong> nebo <strong>3 proti 2</strong>, tedy skutečná <em>polyrytmika</em>) a drží je pohromadě asymetrická vodicí figura na kovový zvon zvaná <strong>bell timeline</strong> (např. standardní vzorec ve 12/8 <code>x . x . x x . x . x . x</code>). Poslouchej pozorně – žádný part nevládne sám; celkovou melodii vytvoří až vzájemné zapadání do sebe a střídání výzvy a odpovědi (<em>call &amp; response</em>).</li>
          <li><strong>Ze západní Afriky do blues, jazzu a popu (blue notes!):</strong> Když se zotročení afričtí hudebníci v Severní Americe setkali se západní kytarou, klavírem a žesťovými nástroji, jejich zpívané, lehce dolů ohnuté tercie, kvinty a septimy neseděly na pevné klávesy. Z tohoto setkání vznikly slavné mikrotónové <strong>blue notes</strong> – nejemotivnější „meziprostor“ v blues, gospelu, jazzu, soulu a rocku až dodnes!</li>
          <li><strong>Východní Asie – barva zvuku, tlak prstu a princip „ma“:</strong> Tradiční čínská hudba (<em>guqin</em>, pentatonika s více než 100 technikami úhozu a tahu) nebo japonská hudba (bambusová flétna <em>shakuhachi</em>) používá často pět základních tónů (pentatonika), umění ale přesouvá hluboko do mikrotónových ohybů, dechových šumů a vědomého vnímání času <strong>ma (間)</strong> – napínavého ticha <em>mezi</em> dvěma zvuky, které má stejnou váhu jako samotný zahraný tón.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ Bell timeline ve 12/8 + polyrytmus 4 proti 3</button>
        </div>

        <h3>7. Čtyři osy ve světovém srovnání – a co to znamená pro tvůj sluch</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Tónový materiál a ladění</strong> <span>Západ: 12 pevných stupňů po 100 centech (12-TET). Ve světě: pětitónové sléndro (~240 ct), 22 šruti, makam s 53 komaty nebo klouzavá tónová centra.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Vertikálně vs. horizontálně</strong> <span>Západní klasika a pop vyprávějí vícehlasými akordovými postupy. Maqam a rága vyprávějí mikrotónovým vedením linky a ozdobami nad jedním základním tónem.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Zvukový ideál</strong> <span>Západní snaha o „čisté a klidné“ splynutí vs. třpytivé balijské <em>ombak</em>, drnčivá kobylka sitáru (<em>jawari</em>) nebo vzdušné alikvoty flétny.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Vnímání času</strong> <span>Lineární takty 3/4 a 4/4 vs. uzavřené cykly (<em>tála</em>), propojená polyrytmika (timelines ve 12/8) nebo dýchající estetika pauz (<em>ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>Co si z toho odnese tvůj sluch?</strong> Každá hudební tradice brousí určitou superschopnost vnímání: západní systém trénuje akordové funkce a modulaci; maqam a rága školí tvůj <strong>mikrotónový radar</strong> a nejjemnější intonaci při zpěvu nebo hře na smyčcové nástroje; gamelan a africká polyrytmika uvolňují strnulé počítání a ukotví tvůj smysl pro rytmus hluboko v těle. Když v Lauscheru posloucháš intervaly, hledáš vždycky <em>vztahy místo pouhých nálepek</em> – a právě tato zvědavost ti otevře každou zvukovou kulturu světa.
        </div>
      </div>
    `,
    tr: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Kültürler, akort &amp; mikrotonalite</span>
        <h2>12 yarım tonluk ızgara bir doğa yasası değil, bir buluştur</h2>
        <p class="article-lead">
          Piyano, gitar ya da Batı popuyla büyüdüysen oktav başına 12 sabit yarım ton sana çok doğal gelir. Oysa sesli bir dünya turu bambaşka bir tablo gösterir: kimi kültürler oktavı 22 veya 53 ince basamağa böler, piyano tuşlarının arasına basar, koca orkestraları bilinçli bir dalgalanmayla akort eder ya da tek bir Batı akor yürüyüşü olmadan koskoca dramalar kurar.
        </p>

        <h3>1. Batı uzlaşması: Piyano neden «hafifçe akortsuz»dur?</h3>
        <p>
          Akustikte en saf aralıklar basit tam sayı oranlarıyla titreşir (<em>doğal / saf entonasyon</em>): saf beşli <code>3:2</code> (~701,96 sent), saf büyük üçlü ise <code>5:4</code> (386,31 sent) değerindedir. Ancak on iki saf beşliyi üst üste koyduğunda tam yedi oktav yukarıya ulaşmazsın: yaklaşık <strong>23,5 sentlik</strong> küçük bir fazlalık kalır (<em>Pisagor koması</em>). Sabit perdeli bir klavyede tek bir tonu kusursuz akort edersen uzak tonlar acı verici derecede bozuk tınlar.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Batı çözümü (19. yy → günümüz)</h5>
            <p><em>İyi tampere</em> sistemlerden sonra (Bach'ta olduğu gibi her tonun kendi rengini koruduğu dönem) Batı, <strong>12 eşit tampere sistemi (12-TET)</strong> benimsedi: her yarım ton tam <code>100 sent</code>'tir. Kulak küçük bir bedel öder (her büyük üçlü yaklaşık <strong>+14 sent</strong> tiz, her beşli <strong>−2 sent</strong> dardır), ama karşılığında 12 tonun hepsine özgürce geçilebilir ve karmaşık orkestral çokseslilik (<em>dikey</em> mimari) kurulabilir.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pek çok başka kültürün yolu</h5>
            <p>Sabit bir dem sesi (<em>drone</em>) üzerinde ustaca örülmüş ezgi çizgisine (<em>yatay</em> mimari) odaklanan geleneklerin akorları beşliler çemberinde gezdirmeye ihtiyacı yoktur. Bu yüzden kristal gibi saf doğuşkanları korur, piyano tuşlarının arasındaki ince nüansları keşfeder ve devasa modal evrenler (<em>Makam</em>, <em>Raga</em>, <em>Destgâh</em>) kurarlar.</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Ses karşılaştırması: Saf akor vs. tampere piyano (12-TET)</h4>
          <p>Önce akustik olarak saf majör üçlü akoru (<code>4:5:6</code>: beşli <code>3:2</code>, üçlü <code>5:4</code>), hemen ardından eşit tampere sistemdeki (12-TET) aynı Do majör akorunu dinle. Tampere üçlüdeki hafif titreşimi fark et!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Saf akor (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Eşit tampere 12-TET</button>
          </div>
        </div>

        <h3>2. «Mikrotonalite» gerçekte ne demektir? (sent &amp; koma)</h3>
        <p>
          Batı klavyesinin ötesindeki perdeleri ölçmek için akustik her oktavı tam <strong>1200 sent</strong>'e böler. Piyanodaki her yarım ton <code>100 sent</code>'tir, ama aradaki alan nüanslarla doludur:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Kulağın hâlâ ayırt edebildiği fark</strong>
            Orta bölgede eğitilmiş bir kulak, özellikle uzun tutulan seslerde vurular veya tını değişimleri sayesinde <strong>3–6 sent</strong> kadar küçük farkları bile algılayabilir.
          </div>
          <div class="physics-fact-item">
            <strong>Çeyrek ses &amp; üç çeyrek ses</strong>
            Gerçek bir <strong>çeyrek ses</strong> <code>50 sent</code>, nötr bir <strong>üç çeyrek ses</strong> aralığı ise <code>150 sent</code>'tir: ne neşeli majör ne hüzünlü minör, kendine özgü ışığında askıdadır.
          </div>
          <div class="physics-fact-item">
            <strong>Koma (~22–24 sent)</strong>
            Türk makam teorisi bir tam sesi <strong>9 Holder komasına</strong> (her biri ~22,6 sent) böler ve oktav başına <strong>53 komalık</strong> son derece hassas bir perde sistemi kurar!
          </div>
          <div class="physics-fact-item">
            <strong>Bir nokta değil, hareket olarak nota</strong>
            Pek çok kültürde bir ses sabit bir tuşa basmak değil; bir perde merkezi etrafında çarpmalar, kaydırmalar ve salınımlarla yaşayan bir eğridir.
          </div>
        </div>

        <h3>3. Türk, Arap ve İran dünyaları: makam, maqâm &amp; destgâh</h3>
        <p>
          Mağrip'ten Kahire'ye, Bağdat ve Tahran'dan İstanbul'a uzanan klasik gelenek akor zincirleriyle değil, incelikli ezgi yollarıyla ilerler: <strong>Makamlar</strong> (Türk), <strong>Maqâmât</strong> (Arap) veya <strong>Destgâhlar</strong> (İran, <em>Koron</em> ve <em>Sori</em> değiştiricileriyle). Sabit 7 notalı bir dizi yerine müzisyen 3–5 seslik küçük çekirdekleri — <strong>dörtlü/beşli (cins)</strong> — bir araya getirir. Her makam hem ince perde entonasyonunu, hem ezgi akışını (<em>seyir</em>: nereden başlar, nerede soluklanır, nerede karar verir) hem de içsel bir ruh halini belirler.
        </p>
        <p>
          En ünlü ses imzası <strong>nötr aralıktır</strong>; özellikle yaklaşık <strong>350 sentlik</strong> <em>nötr üçlü</em> (300 sentlik küçük üçlü ile 400 sentlik büyük üçlünün tam ortası!). Batı piyanosunda bulunmayan bu sıcak ve ışıltılı renk, <em>ud</em> ve <em>ney</em> repertuvarının kalbidir.
        </p>

        <div class="article-highlight-box">
          <h4>Mikrotonal laboratuvar: üç üçlü karşılaştırması (Rast &amp; Bayatî)</h4>
          <p>Aynı karar sesi üzerinde Batı büyük üçlüsünü (<code>400 ct</code>), nötr üçlüyü (<code>350 ct</code>) ve küçük üçlüyü (<code>300 ct</code>) karşılaştır; ardından <strong>Rast</strong> seyri ve <strong>Bayatî</strong> çeşnisini dinle:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ Majör vs. nötr vs. minör</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Rast (350 &amp; 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Bayatî (150 ct perdesi)</button>
          </div>
        </div>

        <h3>4. Güney Asya (Hindistan &amp; Pakistan): raga, 22 şruti, tanpura &amp; tala</h3>
        <p>
          Kuzey Hindistan ve Pakistan'da paylaşılan Hindustani klasik müziğinde (<em>khyal</em> vokalinden mistik <em>kavvali</em>'ye, sitar, sarangi ve bansuri'ye kadar) tüm yapı doğuşkanlarca zengin kesintisiz bir dem halısına yaslanır: <strong>tanpura</strong> demi (genellikle karar <code>Sa</code> ve beşli <code>Pa</code>). Armoni hiç ton değiştirmediği için tampere uzlaşmasına da gerek kalmaz.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 şruti (mikrotonal referans):</strong> Bir <em>raga</em> 5, 6 veya 7 ana perde (<em>svara</em>) seçse de bunların ince ayarı <strong>22 mikrotonal konumdan (şruti)</strong> alınır. Bhairav ragasındaki çok pes <code>Ati-Komal Re</code>, karara yaklaşık 90 sent uzaklıktadır, yani tampere küçük ikiliden (100 sent) biraz daha yakındır ve şafak vaktinin ağırbaşlı derinliğini yaratır.</li>
          <li><strong>Notalar arasındaki sanat (meend, andolan &amp; gamak):</strong> Sitar ve şanda süslemesiz düz bir nota çıplak kalır. Güzellik <em>meend</em> (iki perdeyi bağlayan esnek kaydırma), <em>andolan</em> (bir mikroton çevresinde yavaş salınım) ve <em>gamak</em> (güçlü süsleme vurguları) ile doğar. Notalar arasındaki yay, notaların kendisi kadar önemlidir.</li>
          <li><strong>Raga ve günün saati:</strong> Her raganın eksiksiz bir kişiliği vardır: çıkıcı (<em>aroha</em>) ve inici (<em>avaroha</em>) yürüyüşü, eksen sesi (<em>vadi</em>) ve tercih edilen vakti (<em>Bhairav</em> için şafak, <em>Darbari Kanada</em> için gece yarısı).</li>
          <li><strong>Tala (döngüsel zaman):</strong> Çizgisel ölçüler yerine <em>tabla</em> 16 vuruşluk (<em>teental</em>), 10 vuruşluk (<em>jhaptal</em>) veya 7 vuruşluk (<em>rupak</em>) kapalı döngülerde döner ve her seferinde mıknatıs gibi çeken ilk vuruşta, <strong>sam</strong>'da buluşur.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Dinleme örneği: Tanpura demi (Sa–Pa) üzerinde Raga Bhairav</h4>
          <p>Çok pes ikinci dereceye (<code>Ati-Komal Re</code>) ve sonunda <code>Sa</code> üzerindeki dinginliğe doğru gevşemeye dikkat et:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Raga Bhairav (tanpura + 22 şruti entonasyonu)</button>
          </div>
        </div>

        <h3>5. Endonezya (Cava &amp; Bali): gamelan, sléndro, pélog &amp; ombak dalgası</h3>
        <p>
          Çok az gelenek Batı alışkanlıklarımızı Cava ve Bali'nin büyük bronz <strong>gamelan</strong> orkestraları kadar sarsar. Burada evrensel bir <code>La = 440 Hz</code> standardı yoktur: <strong>her gamelan topluluğunun kendine özgü, özenle korunan bir akordu vardır</strong>; bu yüzden iki farklı topluluk genellikle birlikte çalamaz.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Sléndro: neredeyse eşit aralıklı 5 basamak</h5>
            <p>Oktavı 12 yarım tona değil, yaklaşık <code>240 sent</code> genişliğinde <strong>5 benzer aralığa</strong> böler. Saf bir sléndro'da ne Batı büyük üçlüsü ne de tam beşli/dörtlü bulunur; kulak üçlü akor reflekslerini bırakmaya zorlanır.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pélog &amp; ombak («deniz dalgası»)</h5>
            <p><strong>Pélog</strong>, zengin zıtlıklı pentatonik modların türetildiği 7 asimetrik basamak sunar. Bali'de metalofonlar çiftler halinde çalışır: biri hafifçe pes (<em>pengumbang</em>), ikizi ise yaklaşık <strong>5–8 Hz</strong> daha tiz (<em>pengisep</em>). Birlikte vurulduğunda <strong>ombak</strong> («dalga») doğar: orkestranın akustik ruhu olarak özellikle aranan, nefes alan parıltılı bir vuru.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Sléndro dizisi (~240 ct eşit aralıklı)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Bali ombak parıltısı (~7 Hz)</button>
        </div>

        <h3>6. Sahra Altı Afrika &amp; Doğu Asya: poliritim, blue notes ve sessizlik</h3>
        <ul class="article-steps-list">
          <li><strong>Sahra Altı Afrika: iç içe döngüler &amp; asimetri:</strong> Avrupa dikey armoniyi keşfederken Batı ve Orta Afrika baş döndürücü ritmik mimariler örer. Birden çok ses karşıt vuruşları üst üste bindirir (<strong>3'e karşı 4</strong> veya <strong>3'e karşı 2</strong>: gerçek <em>poliritim</em>) ve bunları <strong>bell timeline</strong> denen asimetrik bir kılavuz çan bir arada tutar (12/8'lik standart kalıp <code>x . x . x x . x . x . x</code> gibi). Kimse tek başına parlamaz; her şey kolektif kenetlenmeden ve <em>çağrı-yanıt (call and response)</em> diyaloğundan doğar.</li>
          <li><strong>Batı Afrika'dan blues, caz &amp; soul'a (blue notes!):</strong> Kuzey Amerika'ya zorla götürülen Afrikalı müzisyenler Batı gitarları, piyanoları ve üflemelileriyle karşılaştığında, aşağı doğru bükülen üçlü, beşli ve yedili vokal perdeleri 12-TET'in sabit kutularına sığmadı. Bu yaratıcı karşılaşma ünlü mikrotonal <strong>blue notes</strong>'u doğurdu: modern blues, gospel, caz ve rock'ın ifade kalbi.</li>
          <li><strong>Doğu Asya: tını, parmak basıncı &amp; «Ma» sanatı:</strong> Çin (yüzlerce çekiş ve kaydırma tekniğiyle <em>guqin</em> zither'i) ve Japon (<em>shakuhachi</em> flütü) klasik müzikleri çoğu zaman pentatonik yapılara yaslanır; ancak asıl sonsuz evreni mikrotonal bükülmelerde, nefesin dokusunda ve <strong>Ma (間)</strong> zaman kavramında kurar: iki ses arasındaki, notanın kendisi kadar anlamlı, titreşen sessizlik.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ 12/8 çan kalıbı + 4'e karşı 3 poliritim</button>
        </div>

        <h3>7. Dört küresel karşılaştırma ekseni — ve kulağının kazancı</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Dizi &amp; akort</strong>
              <span>Batı: 100 sentlik 12 sabit adım (12-TET). Dünya: 5 sesli sléndro (~240 ct), 22 şruti, 53 komalı makam veya akışkan vokal merkezleri.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Dikey vs. yatay</strong>
              <span>Batı, akor yürüyüşleriyle hikâye anlatır. Makam ve raga ise sabit bir merkez üzerinde ince mikrotonal çizgiler yontar.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Ses ideali</strong>
              <span>Pürüzsüz kaynaşma karşısında okyanus dalgalanması (<em>ombak</em>), sitar köprüsünün vızıltılı zenginliği (<em>jawari</em>) veya bambunun nefesli tınısı.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Zaman algısı</strong>
              <span>3/4 veya 4/4'lük çizgisel ölçüler karşısında kapalı döngüler (<em>tala</em>), asimetrik 12/8 çan kalıpları veya sessizliğin nefesi (<em>Ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>Dinleyişinin kazancı:</strong> Her kültür farklı bir işitsel süper güç geliştirir. Batı armonisi akor işlevlerini keskinleştirir; makam ve raga <strong>mikrotonal radarını</strong> ve şanda ya da perdesiz çalgılarda entonasyonunu inceltir; gamelan ve Afrika poliritmi seni katı saymadan kurtarıp ritmi tüm bedenine yerleştirir. Lauscher'da aralık çalışmak, <em>etiket ezberlemek yerine yaşayan ilişkileri duymak</em> demektir: tüm dünya müziklerinin evrensel anahtarı.
        </div>
      </div>
    `,
    uk: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Культури, стрій &amp; мікротональність</span>
        <h2>12-півтонова сітка — це винахід, а не закон природи</h2>
        <p class="article-lead">
          Коли зростаєш поруч із фортепіано, гітарою чи західною попмузикою, 12 фіксованих півтонів в октаві здаються природною будовою будь-якої музики. Та варто озирнутися на світ — і відкривається геть інша картина: культури, що ділять октаву на 22 або 53 тонкі щаблі, плавно вигинають висоту звуку між клавішами, навмисно налаштовують оркестри з мерехтливим биттям чи творять багатогодинні драми без жодної західної акордової послідовності.
        </p>

        <h3>1. Західний компроміс: чому ми злегка «розладнали» фортепіано</h3>
        <p>
          У природній фізиці найчистіші інтервали коливаються у простих цілих співвідношеннях (<em>чистий стрій</em>): чиста квінта має пропорцію <code>3:2</code> (~701,96 цента), а чиста велика терція — <code>5:4</code> (386,31 цента). Та якщо відкласти дванадцять чистих квінт поспіль, ми не потрапимо точно на сім октав вище — залишиться надлишок близько <strong>23,5 цента</strong> (<em>піфагорова кома</em>). На клавішному інструменті ідеальний стрій однієї тональності робить далекі тональності болісно фальшивими.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Західне рішення (XIX ст. → сьогодення)</h5>
            <p>Після доби <em>добре темперованих строїв</em> (як у Баха, де кожна тональність зберігала власний характер) Захід закріпив <strong>12-ступеневу рівномірну темперацію (12-TET)</strong>: кожен півтон математично дорівнює <code>100 центам</code>. За це слух платить тонку ціну — кожна велика терція завищена приблизно на <strong>+14 центів</strong>, а квінта вужча на <strong>−2 центи</strong> — натомість можна вільно модулювати в усі 12 тональностей і будувати величну багатоголосну гармонію (<em>вертикальна</em> логіка).</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Шлях багатьох музичних культур</h5>
            <p>Традиції, зосереджені на витонченій мелодичній лінії (<em>горизонтальна</em> логіка) над незмінним опорним тоном (<em>бурдоном / дроном</em>), не потребують переходів між 12 тональностями. Відмовившись від рівних півтонів, вони зберігають кришталеву чистоту обертонів і розкривають тонкі барви поміж клавішами (<em>Макам</em>, <em>Рага</em>, <em>Дастгах</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Порівняння на слух: Чистий натуральний тризвук vs. фортепіано 12-TET</h4>
          <p>Спершу послухай акустично чистий мажорний тризвук (<code>4:5:6</code> — квінта <code>3:2</code>, терція <code>5:4</code>), а одразу після нього той самий до-мажор у рівномірній темперації 12-TET. Зверни увагу на легке тремтіння темперованої терції!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Чистий тризвук (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Темперація 12-TET (фортепіано)</button>
          </div>
        </div>

        <h3>2. Що насправді означає «мікротональність»? (Центи й коми)</h3>
        <p>
          Щоб вимірювати висоту поза межами фортепіанної сітки, акустики ділять кожну октаву рівно на <strong>1 200 центів</strong>. Звичний західний півтон дорівнює <code>100 центам</code> — та простір усередині приховує цілий космос:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Межа чутливості людського вуха</strong>
            У середньому регістрі тренований слух упевнено вловлює зсув усього на <strong>3–6 центів</strong> — особливо на тлі тяглої опори через тонке биття або зміну тембру.
          </div>
          <div class="physics-fact-item">
            <strong>Чвертьтон і нейтральні кроки</strong>
            Справжній <strong>чвертьтон</strong> становить <code>50 центів</code>, а нейтральний <strong>тричверті-тон</strong> — <code>150 центів</code>: мелодія не звучить ані «весело-мажорно», ані «сумно-мінорно», відкриваючи зовсім інший вимір.
          </div>
          <div class="physics-fact-item">
            <strong>Кома (~22–24 центи)</strong>
            Турецька теорія Макам ділить цілий тон на <strong>9 голдріанових ком</strong> (~22,6 цента кожна) — утворюючи надточну сітку з <strong>53 щаблів в октаві</strong>!
          </div>
          <div class="physics-fact-item">
            <strong>Тон як рух, а не точка</strong>
            У багатьох культурах звук — не статичне натискання клавіші, а жива траєкторія з під’їздів, вібрато й коливань довкола висотного центру.
          </div>
        </div>

        <h3>3. Арабська, перська й турецька традиції: Maqam, Makam &amp; Dastgāh</h3>
        <p>
          Від Атлантики через Каїр, Багдад і Тегеран до Стамбула серце класичного мистецтва б’ється не в акордових змінах, а в тонко вивірених мелодичних маршрутах: арабських <strong>Maqamat</strong>, турецьких <strong>Makamlar</strong> і перських <strong>Dastgāh</strong> (зі знаками <em>Корон</em> і <em>Сорі</em>). Замість готової семизвучної гами музиканти поєднують малі 3–5-тонові ланки <strong>Jins</strong> (мн. <em>Ajnas</em>). Кожен макам задає і мікротональні відтінки, і траєкторію фрази (<em>Sayr</em>), і емоційний стан.
        </p>
        <p>
          Головна візитівка цієї звукової культури — <strong>нейтральні інтервали</strong>, передусім <em>нейтральна терція</em> близько <strong>350 центів</strong> (рівно посередині між західною малою терцією 300 ct та великою 400 ct!). На західному роялі такого звуку не існує, зате на безладовому <em>Уді</em> або тростинній флейті <em>Ней</em> він становить осяйне осердя багатовікового репертуару.
        </p>

        <div class="article-highlight-box">
          <h4>Мікротональна лабораторія: Три терції поруч (Maqam Rast &amp; Bayati)</h4>
          <p>Порівняй над одним опорним тоном західну велику терцію (<code>400 ct</code>), арабську нейтральну терцію (<code>350 ct</code>) та малу терцію (<code>300 ct</code>) — а потім почуй <strong>Maqam Rast</strong> і характерний чвертьтоновий зворот <strong>Maqam Bayati</strong>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ Велика vs Нейтральна vs Мала терція</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqam Rast (350 &amp; 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqam Bayati (ступінь 150 ct)</button>
          </div>
        </div>

        <h3>4. Південна Азія (Пакистан та Індія): Раґа, 22 Шруті, Танпура й Тала</h3>
        <p>
          У північноіндійській і пакистанській класичній музиці — від вокального мистецтва <em>Х’ял</em> та духовного <em>Каввалі</em> до ситара, саранґі й бансурі — уся звукова картина спирається на безперервний, багатий обертонами килим <strong>Танпури</strong> (переважно тоніка <code>Sa</code> і квінта <code>Pa</code>). Оскільки гармонія не змінює тональний центр, виконавцям не потрібні темперовані компроміси.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 Шруті (мікротональні орієнтири):</strong> Хоча <em>Раґа</em> зазвичай використовує 5, 6 або 7 основних ступенів (<em>Свара</em>), інтонація обирається серед <strong>22 тонких мікропозицій (Шруті)</strong> в октаві. Надзвичайно низький ступінь <code>Ati-Komal Re</code> у Разі Бхайрав лежить приблизно на 90 центів вище <code>Sa</code> – трохи ближче за фортепіанну малу секунду (100 центів) — народжуючи урочистий настрій світанку.</li>
          <li><strong>Простір між нотами (Мінд, Андолан &amp; Гамак):</strong> На ситарі чи в голосі рівний нерухомий звук здається голим. Справжня краса живе в <em>Мінд</em> (плавному ковзанні між нотами), <em>Андолан</em> (ніжному похитуванні навколо мікротону) та <em>Гамак</em> (енергійних орнаментальних дугах).</li>
          <li><strong>Раґа і час доби:</strong> Раґа є цілісним музичним характером зі своїм правилом підйому (<em>Ароха</em>) та спуску (<em>Авароха</em>), головним опорним тоном (<em>Ваді</em>) і навіть часом виконання (світанковий <em>Бхайрав</em> vs нічна <em>Дарбарі Канада</em>).</li>
          <li><strong>Тала (циклічний час):</strong> Замість лінійних тактів барабани <em>Табла</em> обертаються у замкнених циклах по 16 (<em>Тінтал</em>), 10 (<em>Джаптал</em>) або 7 ударів (<em>Рупак</em>), щоразу повертаючись до першої долі-магніту — <strong>Сам</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Приклад для слухання: Раґа Бхайрав над бурдоном Танпури (Sa–Pa)</h4>
          <p>Зверни увагу на наднизький другий ступінь (<code>Ati-Komal Re</code>) та знижений шостий ступінь (<code>Komal Dha</code>), з якого мелодія повертається до заспокійливого <code>Sa</code>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Раґа Бхайрав (Танпура + 22-Шруті інтонація)</button>
          </div>
        </div>

        <h3>5. Індонезія (Ява й Балі): Гамелан, Слендро, Пелоґ і морська хвиля Омбак</h3>
        <p>
          Мало яка традиція кидає сміливіший виклик західним уявленням, ніж бронзові оркестри <strong>Гамелан</strong> із Яви та Балі. Тут не існує єдиного стандарту на кшталт <code>Ля = 440 Гц</code>: <strong>кожен видатний оркестр Гамелан має свій власний, неповторний стрій!</strong> Тому два окремі оркестри зазвичай навіть не можуть грати разом — кожен береже власний живий голос.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Слендро: 5 майже рівних кроків</h5>
            <p>Ділить октаву не на 12 півтонів, а приблизно на <strong>5 близьких за шириною кроків</strong> близько <code>240 центів</code>. У досконалому Слендро немає ні західної великої терції, ні точної квінти чи кварти — слух просто відпускає звичку до тризвуків!</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Пелоґ і Омбак («Морська хвиля»)</h5>
            <p><strong>Пелоґ</strong> пропонує 7 асиметричних щаблів, з яких формують п’ятитонові лади. На Балі металофони налаштовують парами: один інструмент (<em>Пенґумбанґ</em>) трохи нижчий, а його пара (<em>Пенґісеп</em>) приблизно на <strong>5–8 Гц вища</strong>. Коли вони звучать разом, народжується <strong>Омбак</strong> («хвиля») — свідоме мерехтливе пульсування, що вважається душею ансамблю.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Звукоряд Слендро (~240 ct рівномірно)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Балійське мерехтіння Омбак (~7 Гц)</button>
        </div>

        <h3>6. Субсахарська Африка й Східна Азія: поліритмія, Blue Notes і мистецтво тиші</h3>
        <ul class="article-steps-list">
          <li><strong>Субсахарська Африка — Переплетені цикли й асиметрія:</strong> Там, де європейська музика будує багатоярусні акорди, традиції Західної та Центральної Африки плетуть дивовижну ритмічну архітектуру. Кілька партій одночасно тримають різні пульси (<strong>3 проти 4</strong> або <strong>3 проти 2</strong> — справжня <em>поліритмія</em>), об’єднані асиметричним малюнком дзвіночка <strong>Bell Timeline</strong> (наприклад, відомий цикл 12/8: <code>x . x . x x . x . x . x</code>). Жоден голос не панує сам — усе виникає зі сплетіння й діалогу <em>Заспів–Відповідь</em>.</li>
          <li><strong>Від Західної Африки до Блюзу, Джазу й Попу (Blue Notes!):</strong> Коли поневолені африканські музиканти в Північній Америці зустрілися з гітарою, фортепіано й духовими, їхні вокально занижені терції, квінти й септими не вміщувалися в жорсткі лади 12-TET. Із цього зіткнення народилися мікротональні <strong>Blue Notes</strong> — найчуттєвіший «простір поміж клавіш» у блюзі, госпелі, джазі й соулі.</li>
          <li><strong>Східна Азія — Тембр, натиск пальця й естетика «Ма»:</strong> Класична китайська музика (цитра <em>Гуцінь</em> із понад сотнею технік дотику й ковзання) або японська флейта <em>Сякухаті</em> часто спираються на пентатоніку, проте спрямовують майстерність у мікротональні підтяжки, фактуру дихання і філософію часу <strong>Ма (間)</strong> — промовисту тишу між звуками, що важить не менше за саму ноту.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ Дзвіночок 12/8 Timeline + поліритмія 4-на-3</button>
        </div>

        <h3>7. Чотири осі світового порівняння — і користь для твого слуху</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Звукоряд і стрій</strong>
              <span>Захід: 12 фіксованих кроків по 100 центів (12-TET). Світ: 5-тоновий Слендро (~240 ct), 22 Шруті, 53-комова система Макам або текучі вокальні центри.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Вертикаль vs. Горизонталь</strong>
              <span>Західна музика розповідає рухом акордів. Макам і Раґа тчуть витончені мікротональні лінії та орнаментику над сталим устоєм.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Ідеал звучання</strong>
              <span>Гладке злиття голосів vs балійське тремтіння <em>Омбак</em>, дзижчання підставки ситара (<em>Джаварі</em>) чи повітряна фактура флейти.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Відчуття часу</strong>
              <span>Лінійні такти 3/4 і 4/4 vs колові цикли (<em>Тала</em>), асиметричні 12/8-лінії чи дихаюча естетика пауз (<em>Ма</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>Що це дає твоєму слуху?</strong> Кожна традиція гартує власну суперсилу сприйняття: західна система тренує чуття функцій акордів і модуляцій; Макам і Раґа налагоджують твій <strong>мікротональний радар</strong> та точність інтонації у співі чи на струнних; Гамелан і африканська поліритмія звільняють від сухого підрахунку тактів і заземлюють ритм у тілі. Слухаючи інтервали в Lauscher, ти вчишся чути <em>живі зв’язки замість жорстких ярликів</em> — а ця цікавість відчиняє двері до будь-якої музичної культури світу.
        </div>
      </div>
    `,
    ur: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">ثقافتیں، سر بندھی &amp; مائیکروٹونلٹی</span>
        <h2>12 سُروں کا پیمانہ ایک ایجاد ہے — فطرت کا کوئی لازمی قانون نہیں</h2>
        <p class="article-lead">
          جو شخص پیانو، گٹار یا مغربی پاپ سن کر بڑا ہو، اُس کے لیے آکٹیو کے 12 مقررہ نیم سُر ہی شاید ہر موسیقی کی فطری بنیاد محسوس ہوں۔ لیکن دنیا بھر کی موسیقی پر نظر ڈالیں تو بالکل مختلف حقیقت سامنے آتی ہے: کہیں آکٹیو کو 22 شروتیوں یا 53 کوموں میں بانٹا جاتا ہے، کہیں پیانو کی چابیوں کے درمیان سُر کو ملائمت سے موڑا جاتا ہے، کہیں پورے آرکسٹرا جان بوجھ کر ہلکی لہروں والی گونج پر سر کیے جاتے ہیں — اور کہیں مغربی کورڈ تبدیلیوں کے بغیر گھنٹوں محیط جذباتی داستانیں سنائی جاتی ہیں۔
        </p>

        <h3>1. مغربی سمجھوتہ: ہم نے پیانو کو ہلکا سا ’’بے سُرا‘‘ کیوں کیا؟</h3>
        <p>
          خالص صوتیات میں فطری وقفے سادہ عددی تناسب پر گونجتے ہیں (<em>خالص سر بندھی / Just Intonation</em>): خالص پنچم <code>3:2</code> (تقریباً <code>701.96 cents</code>) اور خالص بڑا گندھار <code>5:4</code> (<code>386.31 cents</code>) پر ہوتا ہے۔ مگر اگر بارہ خالص پنچم اوپر تلے رکھیں تو سات آکٹیو اوپر عین اسی مقام پر واپسی نہیں ہوتی — تقریباً <strong>23.5 سینٹس</strong> کا فرق بچ جاتا ہے (<em>پیتھاگورین کوما</em>)۔ مقررہ کلیدوں والے پیانو پر ایک کلید کو بالکل خالص کرنے سے دور کی کلیدیں سخت بے سُری لگنے لگتی ہیں۔
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>مغربی انتخاب (19ویں صدی → آج)</h5>
            <p>صدیوں کے <em>Well-Tempered</em> تجربات (جیسے باخ کے دور میں، جب ہر کلید کا الگ مزاج تھا) کے بعد مغرب نے <strong>12-Tone Equal Temperament (<code>12-TET</code>)</strong> کو اپنا لیا: ہر نیم سُر حسابی طور پر عین <code>100 cents</code> کا ہوتا ہے۔ کان اس کی ہلکی قیمت ادا کرتا ہے — ہر بڑی تیسری تقریباً <strong>+14 سینٹس</strong> اونچی اور ہر پنچم <strong>−2 سینٹس</strong> تنگ ہوتی ہے — مگر بدلے میں تمام 12 کلیدوں میں آزادانہ انتقال اور کثیر السان کورڈز (<em>عمودی</em> ترتیب) ممکن ہو جاتے ہیں۔</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>بہت سی عالمی روایات کا راستہ</h5>
            <p>جو روایات ایک مسلسل بنیادی سُر (<em>ڈرون / تانپورہ</em>) کے اوپر باریک بین دھن کی کہانی (<em>افقی</em> ترتیب) بُنتی ہیں، انہیں بارہ کلیدوں میں کورڈ گھمانے کی ضرورت ہی نہیں پڑتی۔ وہ برابر نیم سُروں کی بجائے خالص اوورٹونز، سُروں کے درمیانی نازک رنگ اور <em>مقام</em>، <em>راگ</em> یا <em>دستگاہ</em> جیسی وسیع دنیائیں محفوظ رکھتی ہیں۔</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>سمعی تجربہ: خالص فطری ٹرائیاڈ بمقابلہ مغربی 12-TET پیانو</h4>
          <p>پہلے صوتیاتی طور پر خالص میجر ٹرائیاڈ (<code>4:5:6</code> — پنچم <code>3:2</code>، بڑی تیسری <code>5:4</code>) سنیں، اور پھر فوراً بعد برابر تقسیم شدہ <code>12-TET</code> میں وہی کورڈ سنیں۔ دوسری آواز میں ہلکی سی لرزش محسوس کیجیے!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ خالص فطری کورڈ (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ پیانو 12-TET سر بندھی</button>
          </div>
        </div>

        <h3>2. ’’مائیکروٹونلٹی‘‘ کا اصل مطلب کیا ہے؟ (سینٹس اور کومے)</h3>
        <p>
          پیانو کے خانوں سے باہر باریک سُروں کو ناپنے کے لیے ماہرینِ صوتیات ہر آکٹیو کو پورے <strong>1,200 سینٹس</strong> میں تقسیم کرتے ہیں۔ مغربی پیانو کا ہر نیم سُر <code>100 cents</code> کے برابر ہے — لیکن ان کے درمیان وسیع کائنات پوشیدہ ہے:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>انسانی کان کی باریک بینی</strong>
            درمیانی رجسٹر میں تربیت یافتہ کان محض <strong>3 سے 6 سینٹس</strong> کا فرق بھی پہچان لیتا ہے — خاص طور پر ٹھہرے ہوئے سُر پر ہلکی تھرتھراہٹ کے ذریعے۔
          </div>
          <div class="physics-fact-item">
            <strong>چوتھائی اور تین چوتھائی سُر</strong>
            اصلی <strong>چوتھائی سُر (Quarter-tone)</strong> <code>50 cents</code> کا ہوتا ہے اور غیر جانبدار <strong>تین چوتھائی سُر</strong> <code>150 cents</code> پر ٹھہرتا ہے — جو نہ میجر کی شوخی رکھتا ہے نہ مائنر کی اداسی، بلکہ اپنی الگ کیفیت رکھتا ہے۔
          </div>
          <div class="physics-fact-item">
            <strong>کوما (~22–24 سینٹس)</strong>
            ترک مقام نظریے میں ایک پورے سُر کو <strong>9 ہولڈرین کوموں</strong> (ہر ایک ~<code>22.6 ct</code>) میں بانٹا جاتا ہے — یوں فی آکٹیو <strong>53 باریک درجات</strong> بنتے ہیں!
          </div>
          <div class="physics-fact-item">
            <strong>سُر بطور حرکت، نہ کہ محض نقطہ</strong>
            بہت سی ثقافتوں میں سُر کوئی جامد کلید نہیں بلکہ مینڈ، اندولن اور گلے کی حرکت کا ایک زندہ سفر ہے۔
          </div>
        </div>

        <h3>3. عربی، فارسی اور ترک روایات: مقام (Maqam) اور دستگاہ (Dastgāh)</h3>
        <p>
          مراکش سے قاہرہ، بغداد اور تہران سے استنبول تک کلاسیکی موسیقی کورڈز کی قطاروں میں نہیں بلکہ سُروں کے لطیف سفر میں بستی ہے: عربی <strong>مقامات (Maqamat)</strong>، ترک <strong>مقام لار (Makamlar)</strong> اور ایرانی <strong>دستگاہ (Dastgāh)</strong> (جن میں <em>کورون</em> اور <em>سوری</em> جیسے باریک نشانات استعمال ہوتے ہیں)۔ یہاں سات سُروں کو محض ایک خام اسکیل ماننے کے بجائے 3 سے 5 سُروں کے چھوٹے خلیوں <strong>جِنس (Jins)</strong> کو جوڑا جاتا ہے۔ ہر مقام اپنی سر بندھی، آگے بڑھنے کی چال (<em>سَیر</em>) اور جذباتی اثر خود طے کرتا ہے۔
        </p>
        <p>
          اس دنیا کی سب سے مشہور علامت <strong>غیر جانبدار وقفے (Neutral Intervals)</strong> ہیں — خصوصاً تقریباً <strong>350 سینٹس</strong> والی <em>نیوٹرل تیسری</em> (جو مغربی مائنر تیسری <code>300 ct</code> اور میجر تیسری <code>400 ct</code> کے عین بیچ میں ہے!)۔ مغربی پیانو پر یہ سُر سرے سے موجود ہی نہیں، مگر بغیر پردوں والے <em>عود</em> اور بانسری نما <em>نے</em> پر صدیوں کی موسیقی کا دل اسی پر دھڑکتا ہے۔
        </p>

        <div class="article-highlight-box">
          <h4>مائیکروٹون تجربہ: تین تیسریوں کا موازنہ (Maqam Rast اور Bayati)</h4>
          <p>ایک ہی بنیادی سُر پر مغربی میجر تیسری (<code>400 ct</code>)، عربی نیوٹرل تیسری (<code>350 ct</code>) اور مغربی مائنر تیسری (<code>300 ct</code>) سنیں — پھر <strong>مقام راست</strong> اور <strong>مقام بیاتی</strong> کا خاص چوتھائی سُری جھکاؤ ملاحظہ کریں:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ میجر بمقابلہ نیوٹرل بمقابلہ مائنر</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ مقام راست (350 &amp; 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ مقام بیاتی (150 ct درجہ)</button>
          </div>
        </div>

        <h3>4. جنوبی ایشیا (پاکستان و بھارت): راگ، 22 شروتی، تانپورہ اور تال</h3>
        <p>
          پاکستان اور شمالی بھارت کی کلاسیکی موسیقی — چاہے <em>خیال گائیکی</em> ہو، روحانی <em>قوالی</em> ہو یا ستار، سارنگی اور بانسری — ایک ایسے مسلسل اور اوورٹونز سے بھرپور سہارے پر کھڑی ہوتی ہے جسے <strong>تانپورہ</strong> کہتے ہیں (عام طور پر <code>Sa</code> اور <code>Pa</code> پر گونجتا ہوا)۔ چونکہ بنیادی سُر بار بار بدلتا نہیں، اس لیے کسی برابر سمجھوتے کی ضرورت نہیں پڑتی۔
        </p>
        <ul class="article-steps-list">
          <li><strong>22 شروتیاں (باریک سُری مقامات):</strong> اگرچہ ایک <em>راگ</em> عموماً 5، 6 یا 7 اہم سُر (<em>سورا</em>) استعمال کرتا ہے، لیکن اُن کی اصل جگہ آکٹیو کی <strong>22 لطیف مائیکروٹون پوزیشنز (شروتیوں)</strong> سے چنی جاتی ہے۔ مثلاً راگ بھیرو میں نہایت نیچا کومل ریشب (<code>Ati-Komal Re</code>) تقریباً 90 سینٹ پر، پیانو کے نیم سُر (100 سینٹ) سے کچھ زیادہ <code>Sa</code> کے قریب رہتا ہے — یہی قربت صبحِ صادق جیسی سنجیدہ گہرائی پیدا کرتی ہے۔</li>
          <li><strong>سُروں کے بیچ کی دنیا (مینڈ، اندولن اور گمک):</strong> ستار یا آواز میں بالکل سیدھا سپاٹ سُر اکثر خالی لگتا ہے۔ اصل حسن <em>مینڈ</em> (ایک سُر سے دوسرے تک ریشمی پھسلن)، <em>اندولن</em> (باریک سُر کے گرد دھیمی لہر) اور <em>گمک</em> (پُرزور پلٹوں) میں بستا ہے۔ سُر محض منزل نہیں، درمیان کا سفر خود شاعری ہے۔</li>
          <li><strong>راگ اور وقت کی گھڑی:</strong> ہر راگ کی اپنی چڑھائی (<em>آروہ</em>)، اترائی (<em>اوَروہ</em>)، مرکزی سُر (<em>وادی</em>) اور مخصوص پہر ہوتا ہے — جیسے صبح کا <em>بھیرو</em> اور آدھی رات کا <em>درباری کانہڑا</em>۔</li>
          <li><strong>تال (دائروی وقت):</strong> سیدھے بارز میں گننے کے بجائے <em>طبلہ</em> بند چکروں میں گھومتا ہے — جیسے 16 ماترے (<em>تین تال</em>)، 10 ماترے (<em>جھپ تال</em>) یا 7 ماترے (<em>روپک</em>) — جو ہر چکر کے بعد مقناطیسی پہلی ضرب <strong>سم (Sam)</strong> پر آ ملتے ہیں۔</li>
        </ul>

        <div class="article-highlight-box">
          <h4>سمعی مثال: تانپورے (Sa–Pa) پر راگ بھیرو کی خالص سر بندھی</h4>
          <p>نہایت نیچے <code>Ati-Komal Re</code> اور دھیرے دھیرے <code>Sa</code> پر آ کر ٹھہرنے والی شش سُری اترائی پر توجہ دیجیے:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ راگ بھیرو (تانپورہ + 22 شروتی سر بندھی)</button>
          </div>
        </div>

        <h3>5. انڈونیشیا (جاوا اور بالی): گیملان، سلیندرو، پیلوگ اور اومباک</h3>
        <p>
          مغربی موسیقی کے تصورات کو جتنی جرات سے انڈونیشیا کے کانسی کے آرکسٹرا <strong>گیملان (Gamelan)</strong> چیلنج کرتے ہیں، شاید ہی کوئی اور روایت کرتی ہو۔ یہاں <code>A = 440 Hz</code> جیسا کوئی عالمی معیار نہیں: <strong>ہر بڑے گیملان آرکسٹرا کی اپنی منفرد، ذاتی سر بندھی ہوتی ہے!</strong> اسی لیے دو الگ گیملان مجموعے عموماً یکجا نہیں بجا سکتے — ہر آرکسٹرا اپنی الگ آواز کی شخصیت سنبھال کر رکھتا ہے۔
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>سلیندرو (Sléndro): 5 تقریباً برابر قدم</h5>
            <p>آکٹیو کو 12 حصوں کے بجائے تقریباً <strong>5 بڑے برابر وقفوں</strong> (ہر ایک ~<code>240 cents</code>) میں تقسیم کیا جاتا ہے۔ خالص سلیندرو میں نہ مغربی میجر تیسری ملتی ہے اور نہ خالص چوتھی یا پنچم — کان مغربی کورڈز کی توقع خود بخود چھوڑ دیتا ہے۔</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>پیلوگ (Pélog) اور اومباک (سمندری لہر)</h5>
            <p><strong>پیلوگ</strong> 7 غیر متناسب سُروں پر مشتمل ہے جن سے 5 سُری راگ نما موڈ نکالے جاتے ہیں۔ بالی میں دھاتی ساز جوڑوں کی صورت سر ہوتے ہیں: ایک ہلکا نیچا (<em>Pengumbang</em>) اور اس کا ساتھی تقریباً <strong>5–8 Hz اونچا</strong> (<em>Pengisep</em>)۔ اکٹھے بجنے پر <strong>اومباک (Ombak)</strong> یعنی ’’سمندری لہر‘‘ کی جھلملاتی گونج پیدا ہوتی ہے — جسے غلطی نہیں بلکہ آرکسٹرا کی روح سمجھا جاتا ہے۔</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ سلیندرو اسکیل (~240 ct متوازن قدم)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ بالی کا اومباک تھرتھراہٹ (~7 Hz)</button>
        </div>

        <h3>6. ذیلی صحارا افریقہ اور مشرقی ایشیا: پولی ردم، بلیو نوٹس اور خاموشی کا فن</h3>
        <ul class="article-steps-list">
          <li><strong>ذیلی صحارا افریقہ — باہم جڑے تال چکر:</strong> جہاں یورپ میں عمودی کورڈز پر زور رہا، مغربی و وسطی افریقہ نے حیرت انگیز تال کی تعمیرات کھڑی کیں۔ مختلف ساز ایک ہی وقت میں متضاد نبضیں بجاتے ہیں (مثلاً <strong>4 کے مقابلے 3</strong> — اصلی <em>پولی ردم</em>)، جنہیں ایک غیر متناسب گھنٹی کا پیٹرن <strong>Bell Timeline</strong> سنبھالتا ہے (مثلاً مشہور 12/8 ڈھانچہ: <code>x . x . x x . x . x . x</code>)۔ کوئی ایک آواز حاوی نہیں ہوتی؛ گروہی تال میل (<em>Interlocking</em>) اور <em>صدا و جواب</em> سے گروو جنم لیتا ہے۔</li>
          <li><strong>مغربی افریقہ سے بلیوز، جاز اور پاپ تک (Blue Notes!):</strong> جب شمالی امریکہ میں افریقی موسیقاروں کے گلے سے نکلنے والی لچکدار تیسری، پنچم اور ساتویں آوازیں مغربی پیانو اور گٹار سے ٹکرائیں تو وہ <code>12-TET</code> کے سخت خانوں میں سما نہ سکیں۔ اسی ملاپ نے مائیکروٹونل <strong>Blue Notes</strong> کو جنم دیا — جو آج بھی بلیوز، جاز، گاسپل اور سول کی روح ہیں۔</li>
          <li><strong>مشرقی ایشیا — تمبر، انگلی کا دباؤ اور ’’ما (Ma)‘‘:</strong> کلاسیکی چینی ساز <em>Guqin</em> (100 سے زائد چھیڑ اور پھسلن کی تکنیکوں کے ساتھ) یا جاپانی بانسری <em>Shakuhachi</em> اکثر پینٹاٹونک بنیاد رکھتی ہیں، مگر اصل کمال باریک سُری موڑ، سانس کی سرسراہٹ اور <strong>Ma (間)</strong> نامی تصورِ وقت میں ہوتا ہے — یعنی دو سُروں کے درمیان کی پُراثر خاموشی جو خود سُر جتنی وزن دار ہوتی ہے۔</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ 12/8 بیل ٹائم لائن + 4 بمقابلہ 3 پولی ردم</button>
        </div>

        <h3>7. عالمی موازنے کے چار ستون — اور آپ کے کان کو فائدہ</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. سُروں کا ذخیرہ اور سر بندھی</strong>
              <span>مغرب: 100 سینٹ کے 12 مقررہ قدم (<code>12-TET</code>)۔ دنیا: 5 سُری سلیندرو (~240 ct)، 22 شروتیاں، 53 کومے والا مقام یا لچکدار گائیکی مراکز۔</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. عمودی بمقابلہ افقی ساخت</strong>
              <span>مغربی موسیقی کورڈز کی تبدیلی سے کہانی کہتی ہے۔ مقام اور راگ ایک مستحکم سہارے پر مائیکروٹونل لکیروں اور آرائش سے رنگ بھرتے ہیں۔</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. صوتی معیار</strong>
              <span>ہموار کورڈ امتزاج بمقابلہ بالی کی لہر دار گونج (<em>Ombak</em>)، ستار کے جَواری برج کی جھنکار یا بانسری کی سانس بھری نرمی۔</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. وقت اور تال کا احساس</strong>
              <span>خطی 3/4 اور 4/4 بارز بمقابلہ دائرہ دار <em>تال</em> چکر، غیر متناسب 12/8 ٹائم لائنز یا بامعنی وقفے (<em>Ma</em>)۔</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>اس سے آپ کی سماعت کو کیا حاصل ہوتا ہے؟</strong> ہر روایت ایک خاص سمعی طاقت نکھارتی ہے: مغربی نظام کورڈز کے کردار اور کلید تبدیلی سکھاتا ہے؛ مقام اور راگ آپ کے <strong>مائیکروٹونل ریڈار</strong> اور گانے یا ساز کی باریک درستگی کو تیز کرتے ہیں؛ گیملان اور افریقی پولی ردم مشینی گنتی سے آزاد کر کے تال کو پورے وجود میں اتار دیتے ہیں۔ Lauscher میں وقفے سننے کی مشق دراصل <em>لیبل رٹنے کے بجائے سُروں کے زندہ رشتے پہچاننے</em> کا فن ہے — اور یہی تجسس دنیا کی ہر موسیقی کے دروازے کھول دیتا ہے۔
        </div>
      </div>
    `,
    ar: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">الثقافات والدوزنة والميكروتونالية</span>
        <h2>شبكة الـ 12 نغمة اختراع بشري — وليست قانوناً للطبيعة</h2>
        <p class="article-lead">
          إذا نشأت محاطاً بالبيانو والجيتار والبوب الغربي، فقد تبدو أنصاف النغمات الـ 12 الثابتة في الأوكتاف وكأنها البنية الطبيعية لكل موسيقى. لكن ما إن تنظر عبر العالم حتى تكتشف مشهداً أغنى بكثير: تقاليد تقسّم الأوكتاف إلى 22 أو 53 درجة دقيقة، وتنحني بالنغمات في الفراغات الواقعة بين مفاتيح البيانو، وتدوزن آلات الأوركسترا في أزواج ذات تذبذب صوتي مقصود، أو تنسج دراما تمتد لساعة كاملة بلا تتابع تآلفات غربي واحد.
        </p>

        <h3>1. التسوية الغربية: لماذا «أخللنا» قليلاً بدوزنة البيانو؟</h3>
        <p>
          في الفيزياء البحتة، تهتز أنقى المسافات بنسب أعداد صحيحة بسيطة (<em>الدوزنة الطبيعية / Just Intonation</em>): فالخامسة النقية نسبتها <code>3:2</code> (نحو 701.96 سنت) والثالثة الكبيرة النقية <code>5:4</code> (386.31 سنت). لكن إذا ركّبت اثنتي عشرة خامسة نقية فوق بعضها، فلن تصل بدقة إلى سبعة أوكتافات أعلى — بل ستتجاوزها بنحو <strong>23.5 سنت</strong> (<em>فاصلة فيثاغورس</em>). وعلى آلة ذات مفاتيح ثابتة، فإن دوزنة سلم واحد بنسب نقية تماماً تجعل السلالم البعيدة تبدو نشازاً مؤلماً.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>الخيار الغربي (القرن 19 ← اليوم)</h5>
            <p>بعد قرون من الدوزنات <em>المعتدلة غير المتساوية</em> (كما في عصر باخ، حيث احتفظ كل سلم بشخصيته الخاصة)، اعتمد الغرب <strong>التعديل المتساوي ذو الـ 12 نغمة (12-TET)</strong>: كل نصف نغمة مضبوط رياضياً على <code>100 سنت</code>. تدفع الأذن ثمناً صوتياً طفيفاً — فكل ثالثة كبيرة أعلى بنحو <strong>+14 سنتاً</strong> وكل خامسة أضيق بـ <strong>−2 سنت</strong> — مقابل حرية غير محدودة للانتقال بين جميع السلالم الـ 12 وبناء هارمونية متعددة الأصوات (بنية <em>عمودية</em>).</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>مسار كثير من التقاليد العالمية</h5>
            <p>الموسيقى التي تركز على السرد اللحني المتقن (بنية <em>أفقية</em>) فوق نغمة مرجعية ممتدة (<em>نغمة القرار الممتدة / البوردون</em>) لا تحتاج أصلاً إلى تنقّل التآلفات عبر 12 سلماً. وبتجنب أنصاف النغمات المتساوية، تحافظ على توافقيات رنانة نقية، وتفتح ظلالاً دقيقة معبّرة بين النغمات الغربية، وتبني عوالم مقامية واسعة (<em>المقامات</em>، <em>الراغا</em>، <em>الدستكاه</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>مختبر الاستماع: تآلف ثلاثي طبيعي نقي مقابل بيانو 12-TET الغربي</h4>
          <p>استمع أولاً إلى التآلف الثلاثي الكبير النقي صوتياً (<code>4:5:6</code> — خامسة <code>3:2</code> وثالثة كبيرة <code>5:4</code>)، ثم استمع فوراً إلى تآلف دو الكبير نفسه بالتعديل المتساوي (12-TET). لاحظ الارتعاش الخفيف داخل الثالثة الكبيرة في 12-TET!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ تآلف طبيعي نقي (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ التعديل المتساوي 12-TET</button>
          </div>
        </div>

        <h3>2. ماذا تعني «الميكروتونالية» فعلياً؟ (السنتات والكوما)</h3>
        <p>
          لقياس الطبقة الصوتية خارج شبكة البيانو الغربية، يقسّم علماء الصوتيات كل أوكتاف إلى <strong>1,200 سنت</strong> بالضبط. كل نصف نغمة قياسي على البيانو يساوي <code>100 سنت</code> — لكن بين تلك العلامات يمتد كون تعبيري واسع:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>ما تستطيع الأذن البشرية تمييزه</strong>
            في الطبقة الوسطى، يميّز المستمعون المدرَّبون بدقة انزياحات طبقة صغيرة تصل إلى <strong>3 إلى 6 سنتات</strong> — خصوصاً أمام نغمة ممتدة عبر التذبذب الطفيف أو تغيّر اللون.
          </div>
          <div class="physics-fact-item">
            <strong>أرباع النغمات والخطوات المحايدة</strong>
            <strong>ربع النغمة</strong> الحقيقي يساوي <code>50 سنتاً</code>، بينما تقع <strong>ثلاثة أرباع النغمة</strong> المحايدة عند <code>150 سنتاً</code> — لتصنع ألحاناً ليست مشرقة كالكبير ولا حزينة كالصغير، بل متزنة وعميقة.
          </div>
          <div class="physics-fact-item">
            <strong>الكوما (نحو 22–24 سنتاً)</strong>
            تقسّم نظرية المقام التركي النغمة الكاملة إلى <strong>9 كوما هولدرية</strong> (نحو 22.6 سنتاً لكل منها) — مشكّلةً شبكة فائقة الدقة من <strong>53 درجة في الأوكتاف</strong>!
          </div>
          <div class="physics-fact-item">
            <strong>الطبقة كحركة لا كنقطة ثابتة</strong>
            في معظم أنحاء العالم، ليست النغمة مجرد ضغطة مفتاح جامدة، بل إيماءة حيّة من الانزلاقات والاهتزازات والجاذبيات حول مركز نغمي محوري.
          </div>
        </div>

        <h3>3. التقاليد العربية والفارسية والتركية: المقام والماكام والدستكاه</h3>
        <p>
          من المغرب مروراً بالقاهرة وبغداد وطهران حتى إسطنبول، لا تعيش الموسيقى الكلاسيكية في تتابعات التآلفات، بل في مسارات لحنية بالغة التعبير: <strong>المقامات</strong> (العربية)، و<strong>الماكاملار</strong> (التركية)، و<strong>الدستكاه</strong> (الفارسية، بعلاماتها الميكروتونالية مثل <em>الكورون</em> و<em>السوري</em>). وبدلاً من التعامل مع سلم سباعي كمادة خام جامدة، يؤلف الموسيقيون من وحدات حميمية من 3 إلى 5 نغمات تُعرف باسم <strong>الجنس</strong> (وجمعها <em>أجناس</em>). ويحدد المقام دقائق الدوزنة ومسار اللحن المفضل (<em>السير</em> — أين تبدأ الجملة، وأين تنعطف، وأين تستقر) والطابع الوجداني في آنٍ واحد.
        </p>
        <p>
          وأبرز بصماته الصوتية هي <strong>المسافة المحايدة</strong> — ولا سيما <em>الثالثة المحايدة (السيكاه)</em> عند نحو <strong>350 سنتاً</strong> (في منتصف المسافة بين الثالثة الصغيرة 300 سنت والثالثة الكبيرة 400 سنت!). على البيانو الغربي لا توجد هذه الطبقة أصلاً؛ أما على الآلات غير المقسّمة بدساتين مثل <em>العود</em> أو <em>الناي</em>، فتشع بدفء مضيء شجي يقع في قلب قرون من التراث الموسيقي.
        </p>

        <div class="article-highlight-box">
          <h4>مختبر الميكروتونالية: ثلاث ثالثات جنباً إلى جنب (مقام الراست والبياتي)</h4>
          <p>قارن النغمة الأساسية نفسها مع ثالثة كبيرة غربية (<code>400 ct</code>)، وثالثة عربية محايدة (<code>350 ct</code>)، وثالثة صغيرة غربية (<code>300 ct</code>) — ثم استكشف <strong>مقام الراست</strong> (بدرجتيه الثالثة والسابعة المحايدتين) والانعطافة المميزة لربع النغمة في <strong>مقام البياتي</strong>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ ثالثة كبيرة ضد محايدة ضد صغيرة</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ مقام الراست (350 و 1050 سنت)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ مقام البياتي (انعطافة 150 سنت)</button>
          </div>
        </div>

        <h3>4. جنوب آسيا (باكستان والهند): الراغا، الـ 22 شروتي، التانبورا والتالا</h3>
        <p>
          في التقاليد الكلاسيكية بشمال الهند وباكستان — الممتدة من غناء <em>الخيال</em> و<em>القوالي</em> الروحي إلى السيتار والسارانغي والبانسوري — تستند اللوحة الموسيقية بأكملها إلى مرجع واحد متصل مشبع بالتوافقيات: النغمة الممتدة المتلألئة لآلة <strong>التانبورا</strong> (عادةً القرار <code>Sa</code> والخامسة <code>Pa</code>). ولأن الهارمونية لا تقفز من أساس إلى آخر، لا يحتاج العازفون أبداً إلى تسويات التعديل المتساوي.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 شروتي (مرتكزات ميكروتونالية):</strong> بينما تستخدم <em>الراغا</em> 5 أو 6 أو 7 درجات رئيسية (<em>سفارا</em>)، تستمد الدوزنة دقتها من <strong>22 موضعاً ميكروتونالياً دقيقاً (شروتي)</strong> عبر الأوكتاف. فعلى سبيل المثال، تميل الدرجة الثانية المخفضة جداً <code>Ati-Komal Re</code> في راغا بهايراف نحو القرار <code>Sa</code> على بعد نحو 90 سنتاً فقط، أي أقرب قليلاً من الثانية الصغيرة على البيانو (100 سنت) — مما يفتح هيبتها الفجرية الوقورة.</li>
          <li><strong>الفضاء الحيّ بين النغمات (Meend و Andolan و Gamak):</strong> على السيتار أو في الغناء، تبدو النغمة الجامدة غير المزخرفة جرداء غالباً. يكمن الفن الحقيقي في <em>Meend</em> (منحنيات الانزلاق السلس بين النغمات)، و<em>Andolan</em> (التأرجح التأملي البطيء حول ميكروتون)، و<em>Gamak</em> (الأقواس الزخرفية القوية). فالموسيقى تعيش في الجسور المنحنية بين الطبقات بقدر ما تعيش في المحطات نفسها.</li>
          <li><strong>الراغا ووقت اليوم:</strong> الراغا شخصية لحنية كاملة تحددها قواعد الصعود (<em>Aroha</em>) والهبوط (<em>Avaroha</em>)، ونغمة استقرار رئيسية (<em>Vadi</em>)، وحتى ساعتها المثالية من اليوم (راغات الصباح مثل <em>Bhairav</em> مقابل راغات منتصف الليل مثل <em>Darbari Kanada</em>).</li>
          <li><strong>التالا (الزمن الدائري):</strong> بدلاً من السير الخطي عبر خطوط الموازير، يدور الإيقاع على <em>الطبلة الهندية</em> في دورات مغلقة — مثل 16 نبضة (<em>Teental</em>) أو 10 نبضات (<em>Jhaptal</em>) أو 7 نبضات (<em>Rupak</em>) — عائداً باستمرار إلى النبضة الأولى المغناطيسية <strong>Sam</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>مختبر الاستماع: راغا بهايراف فوق نغمة التانبورا الرنانة (Sa–Pa)</h4>
          <p>ركّز جيداً على الدرجة الثانية شديدة الانخفاض (<code>Ati-Komal Re</code>) والدرجة السادسة المخفضة (<code>Komal Dha</code>) قبل أن يستقر اللحن مجدداً في <code>Sa</code>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ راغا بهايراف (تانبورا + دوزنة 22 شروتي)</button>
          </div>
        </div>

        <h3>5. إندونيسيا (جاوة وبالي): الغاميلان، سليندرو، بيلوغ وأمواج المحيط</h3>
        <p>
          قليلة هي التقاليد التي تتحدى الافتراضات الغربية بجرأة أكبر من فرق <strong>الغاميلان</strong> البرونزية في جاوة وبالي. لا توجد طبقة مرجعية عالمية مثل <code>A = 440 Hz</code>: <strong>فكل أوركسترا غاميلان بارزة تمتلك دوزنتها الخاصة الفريدة والمصونة بعناية!</strong> ولا تستطيع فرقتان مختلفتان العزف معاً في العادة — تماماً كما تحتفظ كل فرقة بهوية صوتية حيّة خاصة بها.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>سليندرو (Sléndro): خمس خطوات شبه متساوية</h5>
            <p>يقسّم الأوكتاف لا إلى 12 شريحة، بل إلى نحو <strong>5 خطوات واسعة</strong> بمتوسط يقارب <code>240 سنتاً</code> لكل خطوة. والأهم أن سلم سليندرو المثالي لا يحتوي على ثالثة كبيرة غربية ولا على خامسة أو رابعة نقية — مما يدرّب الأذن على التحرر تماماً من عادات التآلفات الثلاثية الغربية.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>بيلوغ (Pélog) و أومباك («الموجة» المتلألئة)</h5>
            <p>يمتد <strong>بيلوغ</strong> على 7 درجات غير متماثلة (تمزج خطوات ضيقة بقفزات واسعة)، تُستخلص منها أنماط خماسية. وفي غاميلان بالي، تُدوزن الآلات المعدنية البرونزية في أزواج: واحدة <em>Pengumbang</em> (أخفض قليلاً) وتوأمها <em>Pengisep</em> (أعلى بنحو <strong>5–8 Hz</strong>). وعند قرعهما معاً تولّدان <strong>Ombak</strong> («موجة المحيط») — نبضاً صوتياً مقصوداً يُعدّ فيه التفاوت الطفيف روح الرنين الجماعي.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ سلم سليندرو (~240 سنت متساوية)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ تذبذب أومباك البالي (~7 Hz)</button>
        </div>

        <h3>6. أفريقيا جنوب الصحراء وشرق آسيا: تعدد الإيقاعات، نغمات البلوز وفن الصمت</h3>
        <ul class="article-steps-list">
          <li><strong>أفريقيا جنوب الصحراء — الدورات المتشابكة وأنماط الخط الزمني:</strong> حيث تنسج السيمفونيات الأوروبية هارمونيات تآلفية عمودية، تبني فرق غرب ووسط أفريقيا التقليدية شبكات إيقاعية معمارية مذهلة. يدمج العازفون نبضات متقابلة في وقت واحد (<strong>3 ضد 4</strong> أو <strong>3 ضد 2</strong> — <em>تعدد إيقاعي</em> حقيقي)، ترتكز على دليل جرس حديدي غير متماثل يُعرف بـ <strong>الخط الزمني للجرس (Bell Timeline)</strong> (مثل نمط 12/8 الكلاسيكي <code>x . x . x x . x . x . x</code>). لا يطغى صوت واحد؛ بل يصنع التشابك الجماعي و<em>النداء والاستجابة</em> نبضاً حياً.</li>
          <li><strong>كيف غيّر غرب أفريقيا البلوز والجاز والبوب (نغمات البلوز!):</strong> حين التقى الموسيقيون الأفارقة المستعبَدون بالجيتار والبيانو وآلات النفخ الغربية في أمريكا الشمالية، رفضت ثالثاتهم وخامساتهم وسابعاتهم الغنائية المرنة المخفضة أن تنحصر في دساتين ومفاتيح التعديل المتساوي الصارمة. فأنجب ذلك اللقاء الثقافي <strong>نغمات البلوز (Blue Notes)</strong> الميكروتونالية — القلب النابض للبلوز والغوسبل والجاز والسول والروك اليوم.</li>
          <li><strong>شرق آسيا — الجرس الصوتي، انحناء الأصابع ومفهوم «ما»:</strong> تبني الموسيقى الصينية الكلاسيكية (آلة <em>الغوتشين / Guqin</em> بأكثر من 100 تقنية لمس وانزلاق) والموسيقى اليابانية (ناي الخيزران <em>شاكوهاتشي / Shakuhachi</em>) حول مرتكزات خماسية، وتصبّ دقة هائلة في انحناءات الطبقة وملمس النفَس وجمالية <strong>Ma (間)</strong> — ذلك الصمت المشحون <em>بين</em> النغمات الذي يحمل من الثقل التعبيري بقدر ما يحمله الصوت نفسه.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ خط جرس 12/8 + تعدد إيقاعي 4 ضد 3</button>
        </div>

        <h3>7. أربعة محاور عبر الثقافات — وماذا تمنح أذنيك</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. المادة النغمية والدوزنة</strong>
              <span>الغرب: 12 خطوة ثابتة بـ 100 سنت (12-TET). العالم: سليندرو خماسي (~240 سنت)، 22 شروتي، مقام بـ 53 كوما، أو مراكز نغمية غنائية مرنة.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. البنية العمودية مقابل الأفقية</strong>
              <span>الهارمونية الغربية تتحرك عبر تآلفات متراكبة. أما المقام والراغا فينسجان خطوطاً ميكروتونالية دقيقة فوق مرتكز نغمي متصل.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. المثل الأعلى للصوت</strong>
              <span>اندماج هارموني صافٍ مقابل تذبذبات <em>Ombak</em> البالية المتلألئة، أو توافقيات جسر السيتار (<em>Jawari</em>)، أو رنين الخيزران المليء بالنفَس.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. الإحساس بالزمن الموسيقي</strong>
              <span>موازير خطية 3/4 و 4/4 مقابل دورات <em>التالا</em> الدائرية، أو خطوط 12/8 غير المتماثلة، أو الصمت التأملي الرحب (<em>Ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>ماذا تجني أذنك من ذلك؟</strong> كل تقليد يدرّب قدرة موسيقية فريدة: الهارمونية الغربية تشحذ سماع وظائف التآلفات والتحويلات المقامية؛ والمقام والراغا يضبطان <strong>رادارك الميكروتونالي</strong> ودقة الغناء والوتريات؛ والغاميلان وتعدد الإيقاعات الأفريقي يحرّران الإحساس الإيقاعي من العدّ الصارم للموازير ويثبّتان الغروف في جسدك كله. وكلما درّبت المسافات في Lauscher، فأنت تستمع <em>للعلاقات لا للتسميات الجامدة</em> — وهذا الفضول يفتح لك كل الثقافات الموسيقية على وجه الأرض.
        </div>
      </div>
    `,
    sv: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Kulturer, stämning &amp; mikrotonalitet</span>
        <h2>Rutnätet med 12 toner är en uppfinning, ingen naturlag</h2>
        <p class="article-lead">
          Den som växer upp med piano, gitarr eller västerländsk pop tror ofta att 12 fasta halvtoner per oktav är all musiks naturliga grundordning. Men en blick runt jorden visar motsatsen: andra kulturer förfinar skalor till över 22 eller 53 steg, böjer medvetet toner mellan pianotangenterna, stämmer hela orkestrar med avsiktliga svävningar eller berättar timslånga dramer helt utan västerländska ackordföljder.
        </p>

        <h3>1. Det västerländska dilemmat: varför vi har ”stämt om pianot lite fel”</h3>
        <p>
          I naturens fysik svänger intervall i enkla talförhållanden (<em>ren stämning</em>): en ren kvint svänger exakt <code>3:2</code> (ca 701,96 cent), en ren stor ters <code>5:4</code> (386,31 cent). Men staplar du tolv rena kvinter på varandra hamnar du inte precis sju oktaver högre. Det blir ett litet överskott på ungefär <strong>23,5 cent</strong> (det <em>pythagoreiska kommat</em>). På ett instrument med fasta tangenter betyder det: stämmer du en tonart kristallklart rent låter avlägsna tonarter hemskt ostämda.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Den västerländska lösningen (från 1800-talet till i dag)</h5>
            <p>Efter århundraden av <em>väl tempererade stämningar</em> (som hos Bach, där varje tonart fortfarande hade sin egen färg) slog den <strong>liksvävande tolvtonsstämningen (12-TET)</strong> igenom: alla 12 halvtoner är matematiskt exakt <code>100 cent</code> stora. För det betalar örat ett litet pris: varje stor ters är ungefär <strong>+14 cent</strong> för hög och varje kvint <strong>−2 cent</strong> för smal. Som belöning går det att modulera fritt mellan alla 12 tonarter och bygga hela orkestrar flerstämmigt (<em>vertikalt</em>).</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Många världskulturers väg</h5>
            <p>Traditioner som koncentrerar sig på en mästerlig melodilinje (<em>horisontellt</em>) eller en liggande grundton (<em>bordun</em>) behöver inga stela ackordmodulationer tvärs genom kvintcirkeln. De avstår medvetet från lika stora halvtoner och vinner i stället klockrena övertoner, de finaste känslomässiga nyanser mellan tangenterna och otaliga skalfärger (<em>maqamat</em>, <em>ragas</em>, <em>dastgāh</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Jämför: ren naturtreklang och västerländskt 12-TET-piano</h4>
          <p>Hör först den fysikaliskt rena durtreklangen (<code>4:5:6</code>, kvint <code>3:2</code>, ters <code>5:4</code>) och direkt därefter samma C-durackord i liksvävande 12-TET. Lyssna efter det svaga flimret i 12-TET-tersen!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Ren durtreklang (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Liksvävande 12-TET (piano)</button>
          </div>
        </div>

        <h3>2. Vad betyder egentligen ”mikrotonalitet”? (Cent &amp; komman)</h3>
        <p>
          För att mäta tonhöjder bortom pianots rutnät exakt delar akustiker varje oktav i precis <strong>1 200 cent</strong>. Varje västerländsk halvton motsvarar exakt <code>100 cent</code>, och däremellan ligger ett helt universum:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Vad örat kan urskilja</strong> I ett bra läge hör tränade öron skillnader redan från <strong>3 till 6 cent</strong>, särskilt på liggande toner genom fina svävningar eller färgskiften.
          </div>
          <div class="physics-fact-item">
            <strong>Kvartston &amp; trekvartston</strong> En äkta <strong>kvartston</strong> är <code>50 cent</code>, en neutral <strong>trekvartston</strong> <code>150 cent</code>. Den senare låter varken dur eller moll utan som en helt egen värld.
          </div>
          <div class="physics-fact-item">
            <strong>Kommat (ca 22–24 cent)</strong> I turkisk makamteori delas heltonen i <strong>9 Holdriankomman</strong> (~22,6 cent var), vilket ger ett fint rutnät med <strong>53 steg per oktav</strong>!
          </div>
          <div class="physics-fact-item">
            <strong>Tonen som rörelse, inte punkt</strong> I många kulturer är en ton ingen orörlig punkt på en pianotangent utan en levande kurva av glidningar, vibrato och utklingning kring ett centrum.
          </div>
        </div>

        <h3>3. Den arabiska, persiska &amp; turkiska världen: maqam, makam &amp; dastgāh</h3>
        <p>
          Från Atlanten via Kairo, Bagdad och Teheran till Istanbul slår konstmusikens hjärta inte i ackordföljder utan i fint avstämda melodiska vägar: <strong>maqamat</strong> (arabiska), <strong>makamlar</strong> (turkiska) eller <strong>dastgāh-ha</strong> (persiska, med kvartstonstecknen <em>koron</em> och <em>sori</em>). I stället för att se hela sjutonsskalan som ren råvara tänker man i små celler på 3 till 5 toner som kallas <strong>jins</strong> (plural <em>ajnas</em>). En maqam är samtidigt skala, frasriktning (<em>sayr</em>: var börjar melodin, var vilar den, vart löses den?) och känslotillstånd.
        </p>
        <p>
          Den här världens mest kända kännetecken är de <strong>neutrala intervallen</strong>, till exempel den <em>neutrala tersen</em> på ungefär <strong>350 cent</strong> (precis mitt emellan västerländsk liten ters på 300 cent och stor ters på 400 cent!). På ett västerländskt piano finns den tonen helt enkelt inte. På stränginstrument utan band som <em>oud</em> eller på längdflöjten <em>ney</em> är den däremot det strålande och samtidigt mjuka centrumet i hela epoker.
        </p>

        <div class="article-highlight-box">
          <h4>Mikrotonsexperiment: tre terser i direkt jämförelse (maqam rast &amp; bayati)</h4>
          <p>Hör samma grundton med västerländsk stor ters (<code>400 ct</code>), arabisk neutral ters (<code>350 ct</code>) och västerländsk liten ters (<code>300 ct</code>), sedan en äkta vändning i <strong>maqam rast</strong> (med neutralt 3:e och 7:e steg) och den typiska kvartstonspendeln i <strong>maqam bayati</strong>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ St., neutral & l. ters</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqam rast (350 &amp; 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqam bayati (150-ct-steg)</button>
          </div>
        </div>

        <h3>4. Sydasien (Pakistan &amp; Indien): raga, 22 shruti, tanpura &amp; tala</h3>
        <p>
          I klassisk hindustansk musik, djupt rotad i hela norra Indien och Pakistan (till exempel i sångformen <em>khyal</em>, i den andliga <em>qawwali</em> eller på sitar, sarangi och bansuri), vilar allt på en enda ljudmatta som aldrig slutar svänga: den övertonsrika bordunen från <strong>tanpuran</strong> (oftast grundton <code>Sa</code> och kvint <code>Pa</code>). Eftersom harmoniken inte ständigt byter grundton behöver ingen tempererade kompromisstoner.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 shruti (mikrosteg):</strong> En <em>raga</em> använder oftast 5, 6 eller 7 huvudsteg (<em>svara</em>), men systemet väljer bland <strong>22 fina mikrotonslägen (shruti)</strong> per oktav. Ett djupt sänkt <code>Ati-Komal Re</code> i raga Bhairav ligger på ungefär 90 cent, ännu lite närmare grundtonen än en västerländsk liten sekund (100 cent), och skapar just därför sin högtidliga gryningstyngd.</li>
          <li><strong>Rummet mellan tonerna (meend, andolan &amp; gamak):</strong> På en sitar eller i sångrösten känns en rak, orörlig ton nästan naken. Den verkliga skönheten ligger i <em>meend</em> (mjuk glidning från en ton till en annan), <em>andolan</em> (långsamt, mjukt kretsande kring en mikroton) och <em>gamak</em> (kraftfulla utsmyckningar). Tonen är inte den enskilda punkten. Det är den svängda bron däremellan som berättar historien.</li>
          <li><strong>Raga &amp; tid på dygnet:</strong> En raga är en musikalisk personlighet med en väg uppåt (<em>aroha</em>) och en väg nedåt (<em>avaroha</em>), en huvudsaklig viloton (<em>vadi</em>) och en egen tid på dygnet (morgonragor som <em>Bhairav</em>, nattragor som <em>Darbari Kanada</em>).</li>
          <li><strong>Tala (cyklisk tid):</strong> I stället för att marschera framåt i raka takter kretsar rytmen på <em>tabla</em> i slutna cykler på till exempel 16 slag (<em>teental</em>), 10 slag (<em>jhaptal</em>) eller 7 slag (<em>rupak</em>), gång på gång tillbaka till den gyllene ”ettan”, <strong>sam</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Lyssningsexempel: raga Bhairav över svängande tanpurabordun (Sa–Pa)</h4>
          <p>Lyssna särskilt efter det mycket lågt ansatta andra steget (<code>Ati-Komal Re</code>) och spänningen i det också sänkta sjätte steget (<code>Komal Dha</code>), som sakta sjunker tillbaka till vilande <code>Sa</code>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Raga Bhairav (tanpura + 22-shruti-intonation)</button>
          </div>
        </div>

        <h3>5. Indonesien (Java &amp; Bali): gamelan, sléndro, pélog &amp; havsvågor</h3>
        <p>
          Få traditioner bryter så radikalt mot vår västerländska skolmusik som <strong>gamelanorkestern</strong> från Java och Bali. Här finns ingen allmängiltig kammarton <code>A = 440 Hz</code>: <strong>varje betydande gamelanensemble har sin helt egen, omisskännliga stämning!</strong> Därför kan två ensembler inte bara spela ihop, ungefär som varje orkester vårdar sin egen klangkaraktär.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Sléndro: 5 nästan lika stora steg</h5>
            <p>Delar inte oktaven i 12 halvtoner utan grovt i <strong>5 ungefär lika stora avstånd</strong> på runt <code>240 cent</code>. Det fascinerande: i en idealisk sléndrostämning finns varken en exakt västerländsk stor ters eller en klassisk ren kvint eller kvart. Örat släpper helt enkelt taget om västerländska ackordförväntningar!</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pélog &amp; ombak (”havsvågen”)</h5>
            <p><strong>Pélog</strong> spänner upp 7 asymmetriska toner (några trånga halvtoner, några jättesprång), och ur dem väljs modus med fem toner. På Bali spelas metallofoner dessutom i par: det ena instrumentet heter <em>pengumbang</em> (lite lägre) och partnern <em>pengisep</em> (ungefär <strong>5–8 Hz högre</strong>). När de slås an tillsammans uppstår inget fel utan den skimrande, andande pulsen <strong>ombak</strong> (”våg”).</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Sléndroserie (~240 ct lika steg)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Balinesiskt ombakskimmer (~7 Hz)</button>
        </div>

        <h3>6. Afrika söder om Sahara &amp; Östasien: polyrytmik, blue notes &amp; tystnadens konst</h3>
        <ul class="article-steps-list">
          <li><strong>Afrika söder om Sahara – sammanflätade cykler &amp; asymmetri:</strong> Där västerländsk musik ofta bygger spänning med komplexa ackordbyten bygger traditionell väst- och centralafrikansk ensemblemusik hisnande rytmiska nätverk. Flera musiker spelar samtidigt i motsatta grundpulser (<strong>3 mot 4</strong> eller <strong>3 mot 2</strong>, alltså äkta <em>polyrytmik</em>), sammanhållna av en asymmetrisk ledfigur på metall som kallas <strong>bell timeline</strong> (t.ex. standardmönstret i 12/8 <code>x . x . x x . x . x . x</code>). Lyssna noga: ingen stämma dominerar ensam. Först samspelet (<em>interlocking</em>) och växlingen mellan rop och svar (<em>call &amp; response</em>) ger hela melodin.</li>
          <li><strong>Från Västafrika till blues, jazz &amp; pop (blue notes!):</strong> När förslavade afrikanska musiker i Nordamerika mötte västerländsk gitarr, piano och bleckblåsinstrument passade deras sjungna, lätt nedåtböjda terser, kvinter och septimor inte på fasta pianotangenter. Mötet skapade de berömda mikrotonala <strong>blue notes</strong>, det mest känslofyllda ”mellanrummet” i blues, gospel, jazz, soul och rock än i dag!</li>
          <li><strong>Östasien – klangfärg, fingertryck &amp; principen ”ma”:</strong> Traditionell kinesisk musik (<em>guqin</em>, pentatonik med över 100 anslags- och dragtekniker) och japansk musik (bambuflöjten <em>shakuhachi</em>) använder ofta fem grundtoner (pentatonik) men flyttar konsten till mikrotonala böjningar, andningsljud och den medvetna tidskänslan <strong>ma (間)</strong>: den spänningsfyllda tystnaden <em>mellan</em> två klanger, som väger lika tungt som själva tonen.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ 12/8 bell timeline + polyrytmik 4 mot 3</button>
        </div>

        <h3>7. Fyra axlar för att jämföra världens musik, &amp; vad det betyder för ditt gehör</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Tonförråd &amp; stämning</strong>
              <span>Väst: 12 fasta steg på 100 cent (12-TET). Världen: sléndro med 5 toner (~240 ct), 22 shruti, makam med 53 komman eller glidande toncentra.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Vertikalt eller horisontellt</strong>
              <span>Västerländsk konstmusik &amp; pop berättar genom flerstämmiga ackordföljder. Maqam &amp; raga berättar genom mikrotonal linjeföring och utsmyckning över en grundton.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Klangideal</strong>
              <span>Västerländsk strävan efter ”ren och lugn” sammansmältning, eller balinesiskt <em>ombakskimmer</em>, sitarens surrande stall (<em>jawari</em>) och luftiga flöjtövertoner.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Tidskänsla</strong>
              <span>Linjära 3/4- och 4/4-takter, eller slutna cykler (<em>tala</em>), sammanflätad polyrytmik (12/8-timelines) och andande pausestetik (<em>ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>Vad tar ditt gehör med sig?</strong> Varje musiktradition skärper en egen superkraft: det västerländska systemet tränar ackordfunktioner och modulation. Maqam och raga tränar din <strong>mikrotonsradar</strong> och den finaste intonationen när du sjunger eller spelar stråkinstrument. Gamelan och afrikansk polyrytmik löser upp stelt räknande och förankrar rytmkänslan djupt i kroppen. När du hör intervall i Lauscher letar du alltid efter <em>samband i stället för bara etiketter</em>, och just den nyfikenheten öppnar dörren till världens alla musikkulturer.
        </div>
      </div>
    `,
    el: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Πολιτισμοί, κούρδισμα και μικροτονικότητα</span>
        <h2>Το πλέγμα των 12 νοτών είναι εφεύρεση, όχι νόμος της φύσης</h2>
        <p class="article-lead">
          Αν μεγαλώσεις με πιάνο, κιθάρα ή δυτική ποπ, τα 12 σταθερά ημιτόνια της οκτάβας μοιάζουν με φυσική αρχιτεκτονική κάθε μουσικής. Αν όμως κοιτάξεις γύρω στον κόσμο, βλέπεις μια πολύ πιο πλούσια εικόνα: παραδόσεις που χωρίζουν την οκτάβα σε 22 ή 53 λεπτά βήματα, που περνούν ανάμεσα από τα πλήκτρα του πιάνου, που κουρδίζουν ζευγάρια οργάνων με σκόπιμα διακροτήματα ή που ξετυλίγουν δράματα ωρών χωρίς ούτε μία δυτική διαδοχή συγχορδιών.
        </p>

        <h3>1. Ο δυτικός συμβιβασμός: γιατί «ξεκουρδίσαμε» λίγο το πιάνο</h3>
        <p>
          Στη φυσική τα πιο καθαρά διαστήματα έχουν απλές αναλογίες ακέραιων αριθμών (<em>φυσικό κούρδισμα</em>): μια φυσική πέμπτη είναι <code>3:2</code> (~701,96 σεντς) και μια φυσική μεγάλη τρίτη <code>5:4</code> (386,31 σεντς). Αν όμως στοιβάξεις δώδεκα φυσικές πέμπτες, δεν φτάνεις ακριβώς επτά οκτάβες πιο πάνω, αλλά περίπου <strong>23,5 σεντς</strong> πιο ψηλά (το <em>πυθαγόρειο κόμμα</em>). Σε ένα όργανο με σταθερά πλήκτρα, αν κουρδίσεις μία τονικότητα απόλυτα καθαρά, οι μακρινές τονικότητες ακούγονται οδυνηρά ξεκούρδιστες.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Η δυτική επιλογή (19ος αι. → σήμερα)</h5>
            <p>Μετά από αιώνες με άνισα, «καλά» συγκερασμένα κουρδίσματα (όπως στον Μπαχ, όπου κάθε τονικότητα κρατούσε τον δικό της χαρακτήρα), η Δύση καθιέρωσε το <strong>ισοσυγκερασμένο σύστημα των 12 ημιτονίων (12-TET)</strong>: κάθε ημιτόνιο είναι ακριβώς <code>100 σεντς</code>. Το αυτί πληρώνει ένα μικρό ακουστικό τίμημα, κάθε μεγάλη τρίτη είναι περίπου <strong>+14 σεντς</strong> πιο ψηλά και κάθε πέμπτη <strong>−2 σεντς</strong> πιο στενή. Σε αντάλλαγμα έχουμε απεριόριστες μετατροπίες και στις 12 τονικότητες και πολυώροφη αρμονία (<em>κάθετη</em> αρχιτεκτονική).</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Ο δρόμος πολλών άλλων παραδόσεων</h5>
            <p>Μουσικές που στηρίζονται στη μελωδική αφήγηση (<em>οριζόντια</em> αρχιτεκτονική) πάνω από μια κρατημένη νότα αναφοράς (<em>ισοκράτης / bourdon</em>) δεν χρειάζεται ποτέ να περάσουν με συγχορδίες και από τις 12 τονικότητες. Επειδή δεν έχουν ίσα ημιτόνια, κρατούν καθαρούς αρμονικούς που λάμπουν, ανοίγουν εκφραστικές μικρές αποχρώσεις ανάμεσα στις δυτικές νότες και χτίζουν τεράστιους τονικούς κόσμους (<em>μακαμάτ</em>, <em>ράγκα</em>, <em>νταστγκάχ</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Εργαστήριο: φυσική τρίφωνη και πιάνο 12-TET</h4>
          <p>Άκου πρώτα την ακουστικά καθαρή μείζονα τρίφωνη (<code>4:5:6</code>, πέμπτη <code>3:2</code>, μεγάλη τρίτη <code>5:4</code>) και αμέσως μετά την ίδια C σε συγκερασμένο κούρδισμα (12-TET). Πρόσεξε το λεπτό τρέμουλο μέσα στη μεγάλη τρίτη του 12-TET!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Φυσική τρίφωνη (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Συγκερασμένη 12-TET</button>
          </div>
        </div>

        <h3>2. Τι σημαίνει πραγματικά «μικροτονικότητα»; (σεντς και κόμματα)</h3>
        <p>
          Για να μετρήσουμε νότες έξω από το δυτικό πλέγμα των πλήκτρων, χωρίζουμε κάθε οκτάβα σε ακριβώς <strong>1.200 σεντς</strong>. Κάθε ημιτόνιο του πιάνου είναι <code>100 σεντς</code>, αλλά ανάμεσα σε αυτά τα σημάδια απλώνεται ένας τεράστιος εκφραστικός κόσμος:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Τι μπορεί να ακούσει το ανθρώπινο αυτί</strong> Στη μεσαία περιοχή ένα εξασκημένο αυτί ακούει με σιγουριά αλλαγές μόλις <strong>3 έως 6 σεντς</strong>, κυρίως πάνω από κρατημένους ισοκράτες, από λεπτά διακροτήματα ή αλλαγές στο χρώμα.
          </div>
          <div class="physics-fact-item">
            <strong>Τέταρτα του τόνου και ουδέτερα βήματα</strong> Ένα πραγματικό <strong>τέταρτο του τόνου</strong> είναι <code>50 σεντς</code>, ενώ ένα ουδέτερο βήμα <strong>τριών τετάρτων του τόνου</strong> είναι <code>150 σεντς</code>. Οι μελωδίες δεν ακούγονται ούτε φωτεινές σαν μείζονα ούτε λυπημένες σαν ελάσσονα, αλλά βαθιά ισορροπημένες.
          </div>
          <div class="physics-fact-item">
            <strong>Το κόμμα (~22–24 σεντς)</strong> Η τουρκική θεωρία των μακάμ χωρίζει τον τόνο σε <strong>9 κόμματα του Χόλντερ</strong> (~22,6 σεντς το καθένα). Έτσι προκύπτει ένα πολύ λεπτό <strong>πλέγμα 53 βημάτων στην οκτάβα</strong>!
          </div>
          <div class="physics-fact-item">
            <strong>Η νότα ως κίνηση, όχι ως κουκκίδα</strong> Σε μεγάλο μέρος του κόσμου μια νότα δεν είναι ακίνητο πάτημα πλήκτρου, αλλά ζωντανή χειρονομία από γλιστρήματα, βιμπράτο και έλξεις γύρω από ένα τονικό κέντρο.
          </div>
        </div>

        <h3>3. Αραβικές, περσικές και τουρκικές παραδόσεις: μακάμ και νταστγκάχ</h3>
        <p>
          Από το Μαρόκο, μέσω Καΐρου, Βαγδάτης και Τεχεράνης, ως την Κωνσταντινούπολη, η έντεχνη μουσική δεν ζει σε διαδοχές συγχορδιών αλλά σε βαθιά εκφραστικούς μελωδικούς δρόμους: τα <strong>μακαμάτ</strong> (αραβικά), τα <strong>makamlar</strong> (τουρκικά) και τα <strong>νταστγκάχ</strong> (περσικά, με μικροτονικά σημεία όπως <em>koron</em> και <em>sori</em>). Αντί να βλέπουν μια κλίμακα επτά νοτών ως ακίνητη πρώτη ύλη, οι μουσικοί συνθέτουν με μικρά κομμάτια 3 έως 5 νοτών, τα <strong>jins</strong> (πληθ. <em>ajnas</em>). Ένα μακάμ ορίζει μαζί τις λεπτές αποχρώσεις του κουρδίσματος, τη συνηθισμένη πορεία της μελωδίας (<em>sayr</em>: πού ξεκινά, πού στρίβει και πού λύνεται η φράση) και το συναισθηματικό ήθος.
        </p>
        <p>
          Το πιο χαρακτηριστικό ηχητικό του σημάδι είναι το <strong>ουδέτερο διάστημα</strong>, κυρίως η <em>ουδέτερη τρίτη</em> γύρω στα <strong>350 σεντς</strong> (ακριβώς ανάμεσα στη μικρή τρίτη των 300 και τη μεγάλη των 400!). Σε ένα δυτικό πιάνο αυτή η νότα απλώς δεν υπάρχει. Σε όργανα χωρίς τάστα όπως το <em>ούτι</em> ή στη φλογέρα <em>νέι</em> βγάζει μια φωτεινή, γλυκόπικρη ζεστασιά, που βρίσκεται στην καρδιά ενός ρεπερτορίου αιώνων.
        </p>

        <div class="article-highlight-box">
          <h4>Μικροτονικό εργαστήριο: τρεις τρίτες δίπλα δίπλα (μακάμ Ραστ και Μπαγιάτι)</h4>
          <p>Σύγκρινε πάνω στην ίδια νότα μια δυτική μεγάλη τρίτη (<code>400 ct</code>), μια αραβική ουδέτερη τρίτη (<code>350 ct</code>) και μια δυτική μικρή τρίτη (<code>300 ct</code>). Μετά γνώρισε το <strong>μακάμ Ραστ</strong> (με ουδέτερη 3η και 7η βαθμίδα) και τη χαρακτηριστική καμπή σε τέταρτα του τόνου στο <strong>μακάμ Μπαγιάτι</strong>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ Μεγάλη, ουδέτερη και μικρή τρίτη</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Μακάμ Ραστ (350 και 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Μακάμ Μπαγιάτι (καμπή 150 ct)</button>
          </div>
        </div>

        <h3>4. Νότια Ασία (Πακιστάν και Ινδία): ράγκα, 22 σρούτι, τανπούρα και τάλα</h3>
        <p>
          Στην κλασική παράδοση της βόρειας Ινδίας και του Πακιστάν, από το φωνητικό <em>khyal</em> και το λατρευτικό <em>qawwali</em> ως το σιτάρ, το σαράνγκι και το μπανσούρι, όλος ο μουσικός καμβάς στηρίζεται σε μία αδιάκοπη αναφορά γεμάτη αρμονικούς: τον λαμπερό ισοκράτη της <strong>τανπούρα</strong> (συνήθως τονική <code>Sa</code> και πέμπτη <code>Pa</code>). Επειδή η αρμονία δεν πηδά ποτέ από θεμέλιο σε θεμέλιο, δεν χρειάζονται συγκερασμένοι συμβιβασμοί.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 σρούτι (μικροτονικές άγκυρες):</strong> Ένα <em>ράγκα</em> έχει 5, 6 ή 7 κύριες βαθμίδες (<em>svara</em>), αλλά η τονική ακρίβεια αντλεί από <strong>22 λεπτές μικροτονικές θέσεις (σρούτι)</strong> μέσα στην οκτάβα. Για παράδειγμα, το πολύ χαμηλωμένο <code>ati-komal Re</code> στο ράγκα Bhairav βρίσκεται περίπου 90 σεντς πάνω από την τονική <code>Sa</code>, λίγο πιο κοντά από τη μικρή δευτέρα του πιάνου (100 σεντς). Έτσι αποκτά τη σοβαρή βαρύτητα του χαράματος.</li>
          <li><strong>Ο ζωντανός χώρος ανάμεσα στις νότες (meend, andolan και gamak):</strong> Στο σιτάρ ή στη φωνή μια άκαμπτη νότα χωρίς στολίδια ακούγεται συχνά γυμνή. Η πραγματική τέχνη κατοικεί στο <em>meend</em> (συνεχή γλιστρήματα από νότα σε νότα), στο <em>andolan</em> (αργή, στοχαστική ταλάντωση γύρω από έναν μικροτόνο) και στο <em>gamak</em> (δυνατά στολίδια). Η μουσική ζει στις καμπύλες γέφυρες ανάμεσα στις νότες όσο και στις ίδιες τις νότες.</li>
          <li><strong>Ράγκα και ώρα της ημέρας:</strong> Ένα ράγκα είναι ολόκληρη μελωδική προσωπικότητα, με κανόνες για την άνοδο (<em>aroha</em>) και την κάθοδο (<em>avaroha</em>), με κύρια νότα (<em>vadi</em>) και ακόμη και με ιδανική ώρα (πρωινά ράγκα όπως το <em>Bhairav</em>, μεταμεσονύχτια όπως το <em>Darbari Kanada</em>).</li>
          <li><strong>Τάλα (κυκλικός χρόνος):</strong> Ο ρυθμός στα <em>τάμπλα</em> δεν προχωρά ευθεία από μέτρο σε μέτρο, αλλά γυρίζει σε κλειστούς κύκλους, για παράδειγμα 16 χτύπων (<em>teental</em>), 10 χτύπων (<em>jhaptal</em>) ή 7 χτύπων (<em>rupak</em>). Και επιστρέφει πάντα στο σπίτι, στον πρώτο χτύπο, το μαγνητικό <strong>sam</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Εργαστήριο: ράγκα Bhairav πάνω από ισοκράτη τανπούρα (Sa–Pa)</h4>
          <p>Πρόσεξε την πολύ χαμηλή δεύτερη βαθμίδα (<code>ati-komal Re</code>) και τη χαμηλωμένη έκτη (<code>komal Dha</code>), καθώς η γραμμή γυρίζει ήρεμα στο <code>Sa</code>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Ράγκα Bhairav (τανπούρα + κούρδισμα με 22 σρούτι)</button>
          </div>
        </div>

        <h3>5. Ινδονησία (Ιάβα και Μπαλί): γκάμελαν, σλέντρο, πέλογκ και κύματα της θάλασσας</h3>
        <p>
          Λίγες παραδόσεις ανατρέπουν τόσο τολμηρά τις δυτικές βεβαιότητες όσο τα μπρούντζινα σύνολα <strong>γκάμελαν</strong> της Ιάβας και του Μπαλί. Δεν υπάρχει κοινός τόνος αναφοράς όπως <code>λα = 440 Hz</code>: <strong>κάθε σημαντική ορχήστρα γκάμελαν έχει το δικό της, προσεκτικά φυλαγμένο κούρδισμα!</strong> Συνήθως δύο ορχήστρες δεν μπορούν ούτε να παίξουν μαζί, γιατί καθεμία κρατά τη δική της ζωντανή ταυτότητα.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Σλέντρο: πέντε σχεδόν ίσα βήματα</h5>
            <p>Δεν χωρίζει την οκτάβα σε 12 κομμάτια, αλλά περίπου σε <strong>5 πλατιά βήματα</strong> γύρω στα <code>240 σεντς</code> το καθένα. Μια ιδανική κλίμακα σλέντρο δεν έχει ούτε δυτική μεγάλη τρίτη ούτε καθαρή πέμπτη ή τετάρτη. Έτσι το αυτί αφήνει εντελώς τις δυτικές συνήθειες της τρίφωνης συγχορδίας.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Πέλογκ και ombak (το λαμπερό «κύμα»)</h5>
            <p>Το <strong>πέλογκ</strong> έχει 7 άνισες νότες (στενά βήματα και μεγάλα πηδήματα), από τις οποίες φτιάχνονται τρόποι 5 νοτών. Στο γκάμελαν του Μπαλί τα μπρούντζινα μεταλλόφωνα κουρδίζονται σε ζευγάρια: το ένα είναι το <em>pengumbang</em> (λίγο πιο χαμηλά) και το δίδυμό του το <em>pengisep</em> (~<strong>5–8 Hz πιο ψηλά</strong>). Όταν χτυπούν μαζί, γεννούν το <strong>ombak</strong> («κύμα της θάλασσας»), έναν σκόπιμο ακουστικό παλμό, όπου το ελαφρύ ξεκούρδισμα είναι η ψυχή του συνόλου.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Κλίμακα σλέντρο (~240 ct, ίσα βήματα)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Διακρότημα ombak του Μπαλί (~7 Hz)</button>
        </div>

        <h3>6. Υποσαχάρια Αφρική και Ανατολική Ασία: πολυρυθμία, blue notes και η τέχνη της σιωπής</h3>
        <ul class="article-steps-list">
          <li><strong>Υποσαχάρια Αφρική, κύκλοι που κουμπώνουν και timelines:</strong> Εκεί που οι ευρωπαϊκές συμφωνίες υφαίνουν κάθετες αρμονίες, τα παραδοσιακά σύνολα της Δυτικής και Κεντρικής Αφρικής χτίζουν συναρπαστικά ρυθμικά πλέγματα. Οι μουσικοί συνδυάζουν ταυτόχρονα διαφορετικούς παλμούς (<strong>3 πάνω σε 4</strong> ή <strong>3 πάνω σε 2</strong>, αληθινή <em>πολυρυθμία</em>). Τους καθοδηγεί μια ασύμμετρη γραμμή σε σιδερένια καμπάνα, το <strong>bell timeline</strong> (όπως το κλασικό μοτίβο 12/8 <code>x . x . x x . x . x . x</code>). Καμία φωνή δεν κυριαρχεί. Το ζωντανό γκρουβ γεννιέται από το ομαδικό κούμπωμα και το <em>κάλεσμα και απάντηση</em>.</li>
          <li><strong>Πώς η Δυτική Αφρική άλλαξε το μπλουζ, την τζαζ και την ποπ (blue notes!):</strong> Όταν σκλαβωμένοι Αφρικανοί μουσικοί συνάντησαν στη Βόρεια Αμερική δυτικές κιθάρες, πιάνα και χάλκινα, οι τραγουδιστές, ελαστικά χαμηλωμένες 3ες, 5ες και 7ες τους δεν χωρούσαν στα άκαμπτα, συγκερασμένα τάστα και πλήκτρα. Από αυτή την πολιτισμική σύγκρουση γεννήθηκαν οι μικροτονικές <strong>blue notes</strong>, ο εκφραστικός παλμός πίσω από το μπλουζ, το γκόσπελ, την τζαζ, τη soul και το ροκ του σήμερα.</li>
          <li><strong>Ανατολική Ασία, ηχόχρωμα, κίνηση των δαχτύλων και «Ma»:</strong> Η κλασική κινεζική μουσική (το επτάχορδο <em>guqin</em> με πάνω από 100 τεχνικές για άγγιγμα και γλίστρημα) και η ιαπωνική (το φλάουτο από μπαμπού <em>shakuhachi</em>) χτίζουν συχνά γύρω από πεντατονικές άγκυρες. Βάζουν τεράστια λεπτότητα στα γλιστρήματα του τονικού ύψους, στην υφή της ανάσας και στην αισθητική του <strong>Ma (間)</strong>, της φορτισμένης σιωπής <em>ανάμεσα</em> στις νότες, που έχει τόσο βάρος όσο και ο ίδιος ο ήχος.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ Bell timeline 12/8 + πολυρυθμία 4 πάνω σε 3</button>
        </div>

        <h3>7. Τέσσερις άξονες ανάμεσα στους πολιτισμούς και τι δίνουν στο αυτί σου</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Νότες και κούρδισμα</strong>
              <span>Δύση: 12 σταθερά βήματα των 100 σεντς (12-TET). Αλλού στον κόσμο: σλέντρο 5 βημάτων (~240 ct), 22 σρούτι, μακάμ με 53 κόμματα ή ρευστά φωνητικά κέντρα.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Κάθετη και οριζόντια αρχιτεκτονική</strong>
              <span>Η δυτική αρμονία κινείται με στοιβαγμένες συγχορδίες. Το μακάμ και το ράγκα υφαίνουν λεπτές μικροτονικές γραμμές πάνω από μια αδιάκοπη τονική άγκυρα.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Ιδανικό του ήχου</strong>
              <span>Καθαρό αρμονικό δέσιμο ή λαμπερά διακροτήματα <em>ombak</em> του Μπαλί, αρμονικοί που βουίζουν στη γέφυρα του σιτάρ (<em>jawari</em>) ή αντήχηση του μπαμπού με πολλή ανάσα.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Αίσθηση του μουσικού χρόνου</strong>
              <span>Ευθύγραμμα μέτρα 3/4 και 4/4 ή κύκλοι <em>τάλα</em>, ασύμμετρα timelines 12/8 ή πλατιά, στοχαστική σιωπή (<em>Ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>Τι κερδίζει το αυτί σου από όλα αυτά;</strong> Κάθε παράδοση γυμνάζει μια άλλη μουσική υπερδύναμη: η δυτική αρμονία ακονίζει την ακοή για λειτουργίες συγχορδιών και μετατροπίες. Το μακάμ και το ράγκα ρυθμίζουν το <strong>μικροτονικό σου ραντάρ</strong> και την τονική ακρίβεια σε φωνή και έγχορδα. Το γκάμελαν και η αφρικανική πολυρυθμία σπάνε το άκαμπτο μέτρημα και στεριώνουν το γκρουβ σε όλο το σώμα. Κάθε φορά που εξασκείς διαστήματα στον Lauscher, ακούς <em>σχέσεις και όχι άκαμπτες ετικέτες</em>. Αυτή η περιέργεια ανοίγει κάθε μουσικό πολιτισμό της γης.
        </div>
      </div>
    `,
    fi: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Kulttuurit, viritys ja mikrotonaalisuus</span>
        <h2>12 sävelen ruudukko on keksintö – ei luonnonlaki</h2>
        <p class="article-lead">
          Jos olet kasvanut pianon, kitaran tai länsimaisen popin parissa, oktaavin 12 kiinteää puolisävelaskelta voivat tuntua kaiken musiikin luonnolliselta rakenteelta. Maailmalta löytyy kuitenkin paljon rikkaampi kuva: perinteitä, jotka jakavat oktaavin 22 tai 53 hienoon askeleeseen, taivuttavat säveliä pianon koskettimien väleihin, virittävät orkesterin soitinparit tarkoituksella huojuviksi tai kertovat tunnin mittaisia tarinoita ilman yhtäkään länsimaista sointukulkua.
        </p>

        <h3>1. Länsimainen kompromissi: miksi piano viritettiin hieman ”epävireeseen”</h3>
        <p>
          Fysiikassa puhtaimmat intervallit värähtelevät yksinkertaisina kokonaislukusuhteina (<em>puhdas viritys</em>): puhdas kvintti on <code>3:2</code> ( 701,96 senttiä) ja puhdas suuri terssi <code>5:4</code> (386,31 senttiä). Kun pinoat kaksitoista puhdasta kvinttiä päällekkäin, et kuitenkaan osu tarkasti seitsemää oktaavia ylemmäs – menet yli noin <strong>23,5 senttiä</strong> (<em>pythagoralainen komma</em>). Jos soittimessa on kiinteät koskettimet ja yksi sävellaji viritetään kristallinpuhtaaksi, kaukaiset sävellajit kuulostavat pahasti epävireisiltä.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Länsimainen valinta (1800-luku → nykyaika)</h5>
            <p>Vuosisatoja käytettiin epätasaisia <em>hyvin temperoituja</em> virityksiä (kuten Bachilla, jolla jokainen sävellaji säilytti oman luonteensa). Sitten länsimaissa vakiintui <strong>12-säveltasavireisyys (12-TET)</strong>: jokainen puolisävelaskel on matemaattisesti tasan <code>100 senttiä</code>. Korva maksaa siitä pienen akustisen hinnan – jokainen suuri terssi on noin <strong>+14 senttiä</strong> liian suuri ja jokainen kvintti <strong>−2 senttiä</strong> liian pieni – ja saa vastineeksi rajattoman modulaation kaikkiin 12 sävellajiin ja mahtavan moniäänisen harmonian (<em>pystysuora</em> rakenne).</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Monien maailman perinteiden tie</h5>
            <p>Musiikissa, jonka ytimessä on taidokas melodinen kerronta (<em>vaakasuora</em> rakenne) pitkän vertailusävelen (<em>bordunan</em>) päällä, sointuja ei tarvitse koskaan kuljettaa kaikkien 12 sävellajin läpi. Kun tasakokoisista puolisävelaskelista luovutaan, yläsävelet säilyvät soivan puhtaina, länsimaisten sävelten väliin avautuu ilmeikkäitä mikrosävyjä ja syntyy laajoja sävelmaailmoja (<em>maqamat</em>, <em>ragat</em>, <em>dastgāh</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Kuuntelulaboratorio: luonnonpuhdas kolmisointu ja länsimainen tasavireinen piano</h4>
          <p>Kuuntele ensin akustisesti puhdas duurikolmisointu (<code>4:5:6</code> – kvintti <code>3:2</code>, suuri terssi <code>5:4</code>) ja heti perään sama C-duurisointu tasavireisenä (12-TET). Huomaa tasavireisen suuren terssin hieno väreily!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Puhdas kolmisointu (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Tasavireinen 12-TET</button>
          </div>
        </div>

        <h3>2. Mitä ”mikrotonaalisuus” oikeastaan tarkoittaa? (sentit ja kommat)</h3>
        <p>
          Jotta sävelkorkeutta voidaan mitata länsimaisen koskettimiston ulkopuolella, akustiikassa oktaavi jaetaan täsmälleen <strong>1 200 senttiin</strong>. Pianon jokainen puolisävelaskel on <code>100 senttiä</code> – mutta näiden merkkien välissä on valtava ilmaisun maailma:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Mitä ihmiskorva erottaa</strong> Keskialueella harjaantunut kuulija huomaa luotettavasti jo <strong>3–6 sentin</strong> eron – etenkin pitkän bordunan päällä, hienon huojunnan tai värin muutoksen ansiosta.
          </div>
          <div class="physics-fact-item">
            <strong>Neljäsosasävelaskeleet ja neutraalit askeleet</strong> Todellinen <strong>neljäsosasävelaskel</strong> on <code>50 senttiä</code>, ja neutraali <strong>kolmen neljäsosan askel</strong> on <code>150 senttiä</code>. Niistä syntyy melodioita, jotka eivät kuulosta duurin kirkkailta eivätkä mollin surullisilta vaan syvästi tasapainoisilta.
          </div>
          <div class="physics-fact-item">
            <strong>Komma ( 22–24 senttiä)</strong> Turkkilaisen makamin teoriassa kokosävelaskel jaetaan <strong>9 Holderin kommaan</strong> (kukin  22,6 senttiä) – siitä syntyy erittäin hieno <strong>53 sävelen ruudukko oktaavia kohti</strong>!
          </div>
          <div class="physics-fact-item">
            <strong>Sävel liikkeenä, ei pisteenä</strong> Suuressa osassa maailmaa sävel ei ole paikallaan pysyvä koskettimen painallus, vaan elävä ele: liukuja, vibratoa ja vetoa sävelkeskuksen ympärillä.
          </div>
        </div>

        <h3>3. Arabialaiset, persialaiset ja turkkilaiset perinteet: maqam, makam ja dastgāh</h3>
        <p>
          Marokosta Kairon, Bagdadin ja Teheranin kautta Istanbuliin klassinen taidemusiikki ei elä sointukuluista, vaan syvästi ilmeikkäistä melodisista poluista: <strong>maqamat</strong> (arabialainen), <strong>makamlar</strong> (turkkilainen) ja <strong>dastgāh-hā</strong> (persialainen, jossa on mikrotonaalisia merkkejä kuten <em>koron</em> ja <em>sori</em>). Seitsemän sävelen asteikko ei ole valmista raaka-ainetta, vaan muusikot säveltävät 3–5 sävelen rakennuspaloilla, joiden nimi on <strong>jins</strong> (mon. <em>ajnas</em>). Maqam määrää yhtä aikaa virityksen vivahteet, melodian suosiman kulun (<em>sayr</em> – missä fraasi alkaa, kääntyy ja purkautuu) ja tunteen luonteen.
        </p>
        <p>
          Sen tunnetuin sointi on <strong>neutraali intervalli</strong> – etenkin <em>neutraali terssi</em>, noin <strong>350 senttiä</strong> (300 sentin pienen terssin ja 400 sentin suuren terssin puolivälissä!). Länsimaisessa pianossa tätä säveltä ei ole; nauhattomalla <em>udilla</em> tai <em>ney</em>-huilulla se säteilee valoisaa, haikeaa lämpöä, joka on ollut ohjelmiston ytimessä vuosisatoja.
        </p>

        <div class="article-highlight-box">
          <h4>Mikrotonaalinen laboratorio: kolme terssiä rinnakkain (maqam Rast ja Bayati)</h4>
          <p>Vertaa saman perussävelen päällä länsimaista suurta terssiä (<code>400 ct</code>), arabialaista neutraalia terssiä (<code>350 ct</code>) ja länsimaista pientä terssiä (<code>300 ct</code>) – ja tutustu sitten <strong>maqam Rastiin</strong> (neutraali 3. ja 7. aste) ja <strong>maqam Bayatin</strong> tunnusomaiseen neljäsosasävelaskeleen käänteeseen:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ Suuri, neutraali ja pieni terssi</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqam Rast (350 ja 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqam Bayati (150 ct:n käänne)</button>
          </div>
        </div>

        <h3>4. Etelä-Aasia (Pakistan ja Intia): raga, 22 shrutia, tanpura ja tala</h3>
        <p>
          Pohjois-Intian ja Pakistanin klassisissa perinteissä – <em>khyal</em>-laulusta hengelliseen <em>qawwaliin</em>, sitariin, sarangiin ja bansuriin – koko musiikki lepää yhden katkeamattoman, yläsävelistä rikkaan vertailuäänen päällä: se on <strong>tanpuran</strong> hohtava borduna (yleensä perussävel <code>Sa</code> ja kvintti <code>Pa</code>). Koska harmonia ei koskaan hyppää pohjasävelestä toiseen, tasavireisen virityksen kompromisseja ei tarvita.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 shrutia (mikrotonaaliset kiintopisteet):</strong> <em>Ragassa</em> on 5, 6 tai 7 pääsäveltä (<em>svara</em>), mutta intonaatio ammentaa oktaavin <strong>22 hienosta mikrotonaalisesta paikasta (shruti)</strong>. Esimerkiksi Raga Bhairavin hyvin matala <code>Ati-Komal Re</code> on noin 90 senttiä perussävelen <code>Sa</code> yläpuolella – hieman lähempänä kuin pianon pieni sekunti (100 senttiä) – ja siitä syntyy ragan juhlava, aamuhämärän vakavuus.</li>
          <li><strong>Sävelten välinen elävä tila (meend, andolan ja gamak):</strong> Sitarilla tai laulettuna jäykkä, koristelematon sävel tuntuu usein paljaalta. Todellinen taito asuu <em>meendissä</em> (saumattomat liu’ut sävelestä toiseen), <em>andolanissa</em> (hidas, meditatiivinen keinunta mikrosävelen ympärillä) ja <em>gamakissa</em> (voimakkaat koristekaaret). Musiikki elää sävelten välisissä silloissa yhtä paljon kuin itse sävelissä.</li>
          <li><strong>Raga ja vuorokaudenaika:</strong> Raga on kokonainen melodinen persoona: sillä on omat sääntönsä nousulle (<em>aroha</em>) ja laskulle (<em>avaroha</em>), tärkein leposävel (<em>vadi</em>) ja jopa oma vuorokaudenaikansa (aamuragat kuten <em>Bhairav</em>, keskiyön ragat kuten <em>Darbari Kanada</em>).</li>
          <li><strong>Tala (kiertävä aika):</strong> Rytmi ei marssi tahtiviivoja pitkin, vaan kiertää <em>tablalla</em> suljettuina jaksoina – esimerkiksi 16 iskua (<em>teental</em>), 10 iskua (<em>jhaptal</em>) tai 7 iskua (<em>rupak</em>) – ja palaa aina kotiin ykköselle, magneettiselle <strong>samille</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Kuuntelulaboratorio: Raga Bhairav tanpuran bordunan päällä (Sa–Pa)</h4>
          <p>Kuuntele tarkasti erityisen matalaa toista astetta (<code>Ati-Komal Re</code>) ja alennettua kuudetta astetta (<code>Komal Dha</code>), kun linja laskeutuu takaisin <code>Sa</code>:han:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Raga Bhairav (tanpura + 22 shrutin intonaatio)</button>
          </div>
        </div>

        <h3>5. Indonesia (Jaava ja Bali): gamelan, sléndro, pélog ja meren aallot</h3>
        <p>
          Harva perinne haastaa länsimaisia oletuksia yhtä rohkeasti kuin Jaavan ja Balin pronssiset <strong>gamelan</strong>-orkesterit. Yhteistä viritystaajuutta kuten <code>A = 440 Hz</code> ei ole: <strong>jokaisella merkittävällä gamelan-orkesterilla on oma, tarkoin varjeltu virityksensä!</strong> Kaksi eri orkesteria ei yleensä voi edes soittaa yhdessä – jokainen vaalii omaa elävää sointiaan.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Sléndro: viisi lähes yhtä suurta askelta</h5>
            <p>Jakaa oktaavin ei 12 osaan, vaan noin <strong>5 suureen askeleeseen</strong>, joista kukin on keskimäärin noin <code>240 senttiä</code>. Ihanteellisessa sléndro-asteikossa ei ole tavallista länsimaista suurta terssiä eikä puhdasta kvinttiä tai kvarttia – se opettaa korvan päästämään irti länsimaisista kolmisointutottumuksista.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pélog ja ombak (väreilevä ”aalto”)</h5>
            <p><strong>Pélogissa</strong> on 7 epätasaisin välein olevaa säveltä (pieniä askeleita ja suuria hyppyjä), joista valitaan viisisävelisiä moodeja. Balilaisessa gamelanissa pronssiset metallofonit viritetään pareittain: <em>pengumbang</em> (hieman matalampi) ja sen kaksonen <em>pengisep</em> ( <strong>5–8 Hz korkeampi</strong>). Yhdessä soitettuina niistä syntyy <strong>ombak</strong> (”meren aalto”) – tarkoituksellinen akustinen sykintä, jossa pientä vire-eroa arvostetaan yhteissoinnin sieluna.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Sléndro-asteikko ( 240 ct, tasavälinen)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Balilainen ombak-huojunta ( 7 Hz)</button>
        </div>

        <h3>6. Saharan eteläpuolinen Afrikka ja Itä-Aasia: polyrytmi, blue notet ja hiljaisuuden taito</h3>
        <ul class="article-steps-list">
          <li><strong>Saharan eteläpuolinen Afrikka – lomittuvia jaksoja ja aikalinjoja:</strong> Siinä missä eurooppalaiset sinfoniat kutovat pystysuoria sointuja, Länsi- ja Keski-Afrikan perinteiset yhtyeet rakentavat hengästyttäviä rytmien verkkoja. Soittajat lomittavat erilaisia sykkeitä yhtä aikaa (<strong>3 vastaan 4</strong> tai <strong>3 vastaan 2</strong> – aito <em>polyrytmi</em>), ja ankkurina on epäsymmetrinen rautakellon kuvio eli <strong>aikalinja (bell timeline)</strong> (kuten klassinen 12/8-kuvio <code>x . x . x x . x . x . x</code>). Mikään ääni ei hallitse yksin, vaan elävä groove syntyy yhteisestä lomittumisesta sekä <em>kutsusta ja vastauksesta</em>.</li>
          <li><strong>Miten Länsi-Afrikka muutti bluesin, jazzin ja popin (blue notet!):</strong> Kun orjuutetut afrikkalaiset muusikot kohtasivat Pohjois-Amerikassa länsimaisia kitaroita, pianoja ja vaskisoittimia, heidän laulunsa liukuvasti madalletut terssit, kvintit ja septimit eivät mahtuneet tasavireisten nauhojen ja koskettimien jäykkään ruudukkoon. Tästä kulttuurien kohtaamisesta syntyivät mikrotonaaliset <strong>blue notet</strong> – ilmaisun syke nykyisen bluesin, gospelin, jazzin, soulin ja rockin takana.</li>
          <li><strong>Itä-Aasia – sointiväri, sormien vivahteet ja ”ma”:</strong> Kiinan klassinen musiikki (<em>guqin</em>-sitra, jossa on yli 100 kosketus- ja liukutekniikkaa) ja Japanin musiikki (<em>shakuhachi</em>-bambuhuilu) rakentuvat usein pentatonisille kiintopisteille. Valtava määrä vivahteita syntyy sävelten taivutuksista, hengityksen äänistä ja <strong>man (間)</strong> estetiikasta – sävelten <em>välisestä</em> latautuneesta hiljaisuudesta, jolla on yhtä paljon ilmaisuvoimaa kuin itse äänellä.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ 12/8-aikalinja + polyrytmi 4 vastaan 3</button>
        </div>

        <h3>7. Neljä akselia kulttuurien välillä – ja mitä korvasi niistä saa</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Sävelvarasto ja viritys</strong>
              <span>Länsi: 12 kiinteää 100 sentin askelta (12-TET). Maailma: 5-sävelinen sléndro ( 240 ct), 22 shrutia, 53 komman makam tai laulun liikkuvat sävelkeskukset.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Pystysuora vai vaakasuora rakenne</strong>
              <span>Länsimainen harmonia liikkuu pinottuina sointuina. Maqam ja raga kutovat hienoja mikrotonaalisia linjoja katkeamattoman kiintosävelen päälle.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Sointi-ihanne</strong>
              <span>Puhdas harmoninen sulautuminen – tai Balin <em>ombakin</em> väreilevä huojunta, sitarin surisevan tallan (<em>jawari</em>) yläsävelet tai bambuhuilun hengittävä sointi.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Musiikillisen ajan taju</strong>
              <span>Suoraan eteenevät 3/4- ja 4/4-tahdit – tai kiertävät <em>tala</em>-jaksot, epäsymmetriset 12/8-aikalinjat tai avara, mietiskelevä hiljaisuus (<em>ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>Mitä korvasi saa tästä?</strong> Jokainen perinne harjoittaa omaa musiikillista supervoimaansa: länsimainen harmonia terävöittää sointujen tehtävien ja modulaation kuulemista; maqam ja raga herkistävät <strong>mikrotonaalisen tutkasi</strong> sekä laulun ja jousisoittimien intonaation; gamelan ja afrikkalainen polyrytmi irrottavat jäykästä tahtien laskemisesta ja ankkuroivat grooven koko kehoon. Aina kun harjoittelet intervalleja Lauscherissa, kuuntelet <em>suhteita etkä jäykkiä nimiä</em> – ja juuri tämä uteliaisuus avaa jokaisen musiikkikulttuurin maailmassa.
        </div>
      </div>
    `,
    pt: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Culturas, afinação &amp; microtonalidade</span>
        <h2>A grade de 12 notas é uma invenção, não uma lei da natureza</h2>
        <p class="article-lead">
          Para quem cresce com piano, violão e pop ocidental, 12 semitons fixos por oitava parecem a arquitetura natural de toda música. Mas, olhando para o mundo, o quadro é muito mais rico: há tradições que dividem a oitava em 22 ou 53 passos sutis, curvam notas pelas frestas entre as teclas do piano, afinam instrumentos em pares com batimentos propositais ou desenvolvem dramas de uma hora sem nenhuma progressão de acordes ocidental.
        </p>

        <h3>1. O acordo ocidental: por que “desafinamos” um pouco o piano</h3>
        <p>
          Na física pura, os intervalos mais puros vibram em proporções simples de números inteiros (<em>afinação pura</em>): a quinta pura em <code>3:2</code> ( 701,96 cents) e a terça maior pura em <code>5:4</code> (386,31 cents). Mas, empilhando doze quintas puras, não se chega exatamente sete oitavas acima: passa-se do ponto em cerca de <strong>23,5 cents</strong> (a <em>coma pitagórica</em>). Em um instrumento de teclas fixas, afinar uma tonalidade em proporções puras faz tonalidades distantes soarem dolorosamente desafinadas.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>A escolha do Ocidente (séc. XIX → hoje)</h5>
            <p>Depois de séculos de afinações desiguais <em>bem temperadas</em> (como em Bach, onde cada tonalidade tinha personalidade própria), o Ocidente padronizou o <strong>temperamento igual de 12 notas (12-TET)</strong>: cada semitom tem matematicamente <code>100 cents</code>. O ouvido paga um preço acústico sutil (toda terça maior fica cerca de <strong>+14 cents</strong> alta, e toda quinta, <strong>−2 cents</strong> estreita) em troca de modulação ilimitada pelas 12 tonalidades e de uma harmonia a várias vozes grandiosa (arquitetura <em>vertical</em>).</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>O caminho de muitas tradições do mundo</h5>
            <p>Músicas centradas na arte de contar histórias com a melodia (arquitetura <em>horizontal</em>), sobre uma nota de referência contínua (<em>bordão</em>), não precisam modular acordes pelas 12 tonalidades. Sem semitons todos iguais, elas mantêm harmônicos puros e ressonantes, exploram nuances expressivas entre as notas ocidentais e constroem mundos sonoros imensos (<em>maqamat</em>, <em>ragas</em>, <em>dastgāh</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Laboratório de escuta: tríade pura natural e piano em 12-TET</h4>
          <p>Ouça primeiro a tríade maior acusticamente pura (<code>4:5:6</code>: quinta <code>3:2</code>, terça maior <code>5:4</code>) e logo depois o mesmo acorde de Dó maior no temperamento igual (12-TET). Repare no leve cintilar da terça maior no 12-TET!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Tríade pura (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Temperamento igual (12-TET)</button>
          </div>
        </div>

        <h3>2. O que “microtonalidade” significa de verdade? (cents &amp; comas)</h3>
        <p>
          Para medir alturas fora da grade do teclado ocidental, a acústica divide cada oitava em exatamente <strong>1.200 cents</strong>. Cada semitom do piano tem <code>100 cents</code>, mas entre essas marcas existe um universo expressivo enorme:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>O que o ouvido humano percebe</strong> No registro médio, ouvintes treinados percebem com segurança diferenças de apenas <strong>3 a 6 cents</strong>, sobretudo sobre um bordão contínuo, por batimentos sutis ou mudanças de cor.
          </div>
          <div class="physics-fact-item">
            <strong>Quartos de tom &amp; passos neutros</strong> Um verdadeiro <strong>quarto de tom</strong> tem <code>50 cents</code>, e um passo neutro de <strong>três quartos de tom</strong> tem <code>150 cents</code>. Surgem melodias que não soam nem claras como maior nem tristes como menor, mas profundamente equilibradas.
          </div>
          <div class="physics-fact-item">
            <strong>A coma ( 22–24 cents)</strong> A teoria turca do makam divide um tom inteiro em <strong>9 comas de Holder</strong> ( 22,6 cents cada), formando uma grade finíssima de <strong>53 notas por oitava</strong>!
          </div>
          <div class="physics-fact-item">
            <strong>A nota como movimento, não como ponto</strong> Em grande parte do mundo, uma nota não é uma tecla estática, mas um gesto vivo de glissandos, vibratos e atrações em torno de um centro.
          </div>
        </div>

        <h3>3. Tradições árabes, persas &amp; turcas: maqam, makam &amp; dastgāh</h3>
        <p>
          Do Marrocos a Istambul, passando por Cairo, Bagdá e Teerã, a música clássica não vive de progressões de acordes, mas de caminhos melódicos muito expressivos: <strong>maqamat</strong> (árabe), <strong>makamlar</strong> (turco) e <strong>dastgāh-hā</strong> (persa, com sinais microtonais como <em>koron</em> e <em>sori</em>). Em vez de tratar uma escala de sete notas como matéria-prima estática, os músicos trabalham com pequenos blocos de 3 a 5 notas chamados <strong>jins</strong> (plural <em>ajnas</em>). Um maqam define ao mesmo tempo as nuances de afinação, o percurso melódico preferido (<em>sayr</em>: onde a frase começa, vira e se resolve) e o caráter emocional.
        </p>
        <p>
          Sua marca sonora mais típica é o <strong>intervalo neutro</strong>, sobretudo a <em>terça neutra</em>, em torno de <strong>350 cents</strong> (bem no meio entre a terça menor de 300 cents e a maior de 400!). No piano ocidental, essa nota simplesmente não existe; em instrumentos sem trastes, como o <em>oud</em>, ou na flauta <em>ney</em>, ela irradia um calor luminoso e agridoce que está no coração de séculos de repertório.
        </p>

        <div class="article-highlight-box">
          <h4>Laboratório microtonal: três terças lado a lado (maqam rast &amp; bayati)</h4>
          <p>Compare, sobre a mesma tônica, a terça maior ocidental (<code>400 ct</code>), a terça neutra árabe (<code>350 ct</code>) e a terça menor ocidental (<code>300 ct</code>). Depois explore o <strong>maqam rast</strong> (com 3º e 7º graus neutros) e a inflexão típica de três quartos de tom do <strong>maqam bayati</strong>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ 3ª maior, neutra e menor</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqam rast (350 &amp; 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqam bayati (passo de 150 ct)</button>
          </div>
        </div>

        <h3>4. Sul da Ásia (Paquistão &amp; Índia): raga, 22 shrutis, tanpura &amp; tala</h3>
        <p>
          Nas tradições clássicas do norte da Índia e do Paquistão (a arte vocal do <em>khyal</em>, o <em>qawwali</em> devocional, sitar, sarangi e bansuri), toda a música repousa sobre uma referência contínua e cheia de harmônicos: o bordão cintilante da <strong>tanpura</strong> (geralmente tônica <code>Sa</code> e quinta <code>Pa</code>). Como a harmonia não salta de fundamental em fundamental, ninguém precisa de concessões do temperamento.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 shrutis (âncoras microtonais):</strong> um <em>raga</em> usa 5, 6 ou 7 graus principais (<em>svara</em>), mas a afinação se serve de <strong>22 posições microtonais delicadas (shrutis)</strong> na oitava. Por exemplo, o <code>ati-komal Re</code>, bem abaixado, do raga bhairav fica cerca de 90 cents acima da tônica <code>Sa</code>, um pouco mais perto dela que a segunda menor do piano (100 cents), e cria sua gravidade solene de amanhecer.</li>
          <li><strong>O espaço vivo entre as notas (meend, andolan &amp; gamak):</strong> no sitar ou na voz, uma nota rígida, sem ornamento, muitas vezes parece vazia. A verdadeira arte está no <em>meend</em> (curvas deslizantes sem emenda entre as notas), no <em>andolan</em> (oscilação lenta e meditativa em torno de um microtom) e no <em>gamak</em> (arcos ornamentais vigorosos). A música vive tanto nas pontes curvas entre as notas quanto nos destinos.</li>
          <li><strong>Raga &amp; hora do dia:</strong> um raga é uma personalidade melódica completa, com regras para subir (<em>aroha</em>) e descer (<em>avaroha</em>), uma nota principal (<em>vadi</em>) e até uma hora ideal (ragas da manhã, como <em>bhairav</em>, e da meia-noite, como <em>darbari kanada</em>).</li>
          <li><strong>Tala (tempo cíclico):</strong> em vez de marchar de compasso em compasso, o ritmo da <em>tabla</em> gira em ciclos fechados, como 16 tempos (<em>teental</em>), 10 tempos (<em>jhaptal</em>) ou 7 tempos (<em>rupak</em>), e sempre volta ao primeiro tempo, o magnético <strong>sam</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Laboratório de escuta: raga bhairav sobre bordão de tanpura (Sa–Pa)</h4>
          <p>Preste muita atenção no segundo grau, especialmente baixo (<code>ati-komal Re</code>), e no sexto grau abaixado (<code>komal Dha</code>), enquanto a linha volta a pousar em <code>Sa</code>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Raga bhairav (tanpura + afinação de 22 shrutis)</button>
          </div>
        </div>

        <h3>5. Indonésia (Java &amp; Bali): gamelão, sléndro, pélog &amp; ondas do mar</h3>
        <p>
          Poucas tradições desafiam tanto as certezas ocidentais quanto os conjuntos de bronze de Java e Bali, os <strong>gamelões</strong>. Não existe um diapasão universal como <code>A = 440 Hz</code>: <strong>cada gamelão importante tem sua própria afinação exclusiva, bem guardada!</strong> Em geral, dois conjuntos diferentes nem podem tocar juntos, como se cada um tivesse uma voz própria e viva.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Sléndro: cinco passos quase iguais</h5>
            <p>Divide a oitava não em 12 partes, mas em cerca de <strong>5 passos largos</strong>, com média de <code>240 cents</code> cada. Um sléndro ideal não contém nem a terça maior ocidental padrão nem quinta ou quarta pura. O ouvido aprende a se soltar dos hábitos da tríade ocidental.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pélog &amp; ombak (a “onda” cintilante)</h5>
            <p>O <strong>pélog</strong> tem 7 notas assimétricas (passos estreitos misturados a saltos largos), das quais se formam modos de 5 notas. No gamelão balinês, os metalofones de bronze são afinados em pares: um <em>pengumbang</em> (um pouco mais grave) e seu gêmeo <em>pengisep</em> ( <strong>5–8 Hz mais agudo</strong>). Tocados juntos, produzem o <strong>ombak</strong> (“onda do mar”), uma pulsação acústica proposital, em que a leve diferença de afinação é apreciada como a alma do som do conjunto.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Escala sléndro (passos iguais de  240 ct)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Batimento ombak balinês ( 7 Hz)</button>
        </div>

        <h3>6. África Subsaariana &amp; Leste Asiático: polirritmia, blue notes &amp; a arte do silêncio</h3>
        <ul class="article-steps-list">
          <li><strong>África Subsaariana: ciclos entrelaçados &amp; linhas-guia:</strong> onde sinfonias europeias tecem harmonias verticais, conjuntos tradicionais da África Ocidental e Central constroem teias rítmicas impressionantes. Pulsos contrastantes se encaixam ao mesmo tempo (<strong>3 contra 4</strong> ou <strong>3 contra 2</strong>: <em>polirritmia</em> de verdade), ancorados por um padrão assimétrico de sino de ferro, a <strong>linha-guia</strong> ou <em>time line</em> (como o padrão clássico em 12/8 <code>x . x . x x . x . x . x</code>, ouvido também no agogô do candomblé). Nenhuma voz domina sozinha; o encaixe coletivo e a <em>pergunta e resposta</em> criam o groove vivo.</li>
          <li><strong>Como a África Ocidental transformou o blues, o jazz &amp; o pop (blue notes!):</strong> quando músicos africanos escravizados encontraram violões, pianos e metais ocidentais na América do Norte, suas 3as, 5as e 7as vocais, fluidas e abaixadas, não cabiam nos trastes e teclas rígidos do temperamento igual. Desse choque cultural nasceram as <strong>blue notes</strong> microtonais, o coração expressivo do blues, do gospel, do jazz, do soul e do rock até hoje.</li>
          <li><strong>Leste Asiático: timbre, inflexão &amp; “ma”:</strong> a música clássica chinesa (cítara <em>guqin</em>, com mais de 100 técnicas de toque e deslize) e a japonesa (flauta de bambu <em>shakuhachi</em>) costumam se apoiar em âncoras pentatônicas e colocam imensa nuance em inflexões de altura, texturas de sopro e na estética do <strong>ma (間)</strong>: o silêncio carregado <em>entre</em> as notas pesa tanto na expressão quanto o próprio som.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ Linha-guia em 12/8 + polirritmia 4 contra 3</button>
        </div>

        <h3>7. Quatro eixos entre culturas &amp; o que seu ouvido ganha com isso</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Material sonoro &amp; afinação</strong>
              <span>Ocidente: 12 passos fixos de 100 cents (12-TET). No mundo: sléndro de 5 notas ( 240 ct), 22 shrutis, makam de 53 comas ou centros vocais fluidos.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Arquitetura vertical e horizontal</strong>
              <span>A harmonia ocidental anda por acordes empilhados. Maqam e raga tecem linhas microtonais refinadas sobre uma âncora tonal contínua.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Ideal sonoro</strong>
              <span>Fusão harmônica limpa, batimentos cintilantes do <em>ombak</em> balinês, harmônicos zumbidos da ponte do sitar (<em>jawari</em>) ou a ressonância soprada do bambu.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Sensação de tempo musical</strong>
              <span>Compassos lineares em 3/4 e 4/4, ciclos circulares de <em>tala</em>, linhas-guia assimétricas em 12/8 ou o silêncio amplo e contemplativo (<em>ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>O que seu ouvido ganha com isso?</strong> Cada tradição treina um superpoder musical diferente: a harmonia ocidental afia a escuta de funções &amp; modulações; maqam e raga ajustam seu <strong>radar microtonal</strong> e a afinação na voz e nas cordas; gamelão e polirritmia africana rompem a contagem rígida de compassos e ancoram o groove no corpo inteiro. Ao treinar intervalos no Lauscher, você procura <em>relações, não rótulos rígidos</em>. Essa curiosidade abre as portas de todas as culturas musicais do planeta.
        </div>
      </div>
    `,
    ja: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">文化、音律、微分音</span>
        <h2>12の音の網目は「発明」。自然の法則ではない</h2>
        <p class="article-lead">
          ピアノやギター、西洋のポップスとともに育つと、1オクターブに12の決まった半音があることが、音楽の当たり前の姿に思えるかもしれません。でも世界を見わたすと、ずっと豊かな風景が広がります。オクターブを22や53の細かい歩みに分ける伝統、ピアノの鍵盤の間をすべるように音を曲げる伝統、2台1組の楽器をわざとうなりが出るように調律する伝統、西洋のコード進行を1つも使わずに1時間もの物語を語る伝統があります。
        </p>

        <h3>1. 西洋の折り合い：なぜピアノを少し「ずらして」調律したのか</h3>
        <p>
          物理では、いちばん澄んだ音程は、単純な整数の比で振動します（<em>純正律</em>）。純正な5度は<code>3:2</code>（約701.96セント）、純正な長3度は<code>5:4</code>（386.31セント）です。ところが純正な5度を12回重ねても、7オクターブ上にぴったりとは着きません。約<strong>23.5セント</strong>行きすぎてしまいます（<em>ピタゴラスコンマ</em>）。鍵盤楽器で1つの調を完全に純正に合わせると、遠い調はひどく外れて聞こえます。
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>西洋の選択（19世紀から今日まで）</h5>
            <p>何世紀もの間、不均等な<em>ウェル・テンペラメント</em>（バッハの時代のように、調ごとに性格がある音律）が使われたあと、西洋では<strong>12平均律（12-TET）</strong>が標準になりました。どの半音も、数学的にちょうど<code>100セント</code>です。耳は小さな代償を払います。長3度はどれも約<strong>14セント</strong>高く、5度はどれも約<strong>2セント</strong>狭くなります。その代わり、12の調すべてに自由に転調でき、声部が高く積み重なる和声（<em>縦</em>の構造）が手に入りました。</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>世界の多くの伝統が選んだ道</h5>
            <p>持続する基準の音（<em>ドローン／ブルドン</em>）の上で、巧みな旋律の物語（<em>横</em>の構造）を中心にする音楽は、和音で12の調をめぐる必要がありません。等しい半音を使わないので、倍音が澄んだまま残り、西洋の音の間にある表情豊かな微妙な色合いが使え、広大な音の世界（<em>マカーム</em>、<em>ラーガ</em>、<em>ダストガー</em>）が生まれます。</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>聴く実験：純正な三和音と、西洋の12平均律のピアノ</h4>
          <p>まず音響的に純正な長三和音（<code>4:5:6</code>。5度は<code>3:2</code>、長3度は<code>5:4</code>）を聴き、続けて同じハ長調の和音を12平均律で聴きましょう。12平均律の長3度の、わずかな揺らぎに気づきますか？</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ 純正な三和音（4:5:6）</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ 12平均律</button>
          </div>
        </div>

        <h3>2. 「微分音」とは？（セントとコンマ）</h3>
        <p>
          西洋の鍵盤の外にある音の高さを測るため、音響学ではオクターブをちょうど<strong>1,200セント</strong>に分けます。ピアノの半音は<code>100セント</code>。でもその間には、表情豊かな広い世界があります。
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>人の耳が聴き分けられる差</strong> 中音域では、訓練した耳なら、わずか<strong>3〜6セント</strong>の違いにも気づきます。とくに持続音に重ねると、小さなうなりや音色の変化でわかります。
          </div>
          <div class="physics-fact-item">
            <strong>四分音と中立の歩み</strong> 本物の<strong>四分音</strong>は<code>50セント</code>、中立の<strong>四分の三音</strong>は<code>150セント</code>です。長調のように明るくも、短調のように悲しくもない、独特の落ち着いた旋律が生まれます。
          </div>
          <div class="physics-fact-item">
            <strong>コンマ（約22〜24セント）</strong> トルコのマカーム理論では、全音を<strong>9つのホルダーのコンマ</strong>（1つ約22.6セント）に分けます。オクターブ全体では、とても細かい<strong>53の音の網目</strong>になります！
          </div>
          <div class="physics-fact-item">
            <strong>音は点ではなく、動き</strong> 世界の多くの地域では、音は止まった鍵盤の1打ではありません。すべり、ヴィブラート、中心の高さのまわりの引力からなる、生きた身ぶりです。
          </div>
        </div>

        <h3>3. アラブ、ペルシア、トルコの伝統：マカームとダストガー</h3>
        <p>
          モロッコからカイロ、バグダード、テヘランを経てイスタンブールまで、古典の芸術音楽はコード進行ではなく、表情豊かな旋律の道筋の中に息づいています。<strong>マカーム</strong>（アラブ）、<strong>マカム</strong>（トルコ）、<strong>ダストガー</strong>（ペルシア。<em>コロン</em>や<em>ソリ</em>という微分音の記号を使う）です。7音の音階を固定した材料として扱うのではなく、<strong>ジンス</strong>（複数形<em>アジュナース</em>）と呼ばれる、3〜5音の小さな部品で組み立てます。マカームは、細かな音律、好んで進む旋律の道（<em>サイル</em>。どこで始まり、向きを変え、落ち着くか）、感情の性格を、まとめて決めています。
        </p>
        <p>
          いちばん特徴的なのが<strong>中立の音程</strong>です。とくに<em>中立3度</em>は約<strong>350セント</strong>で、短3度（300セント）と長3度（400セント）のちょうど真ん中です！ 西洋のピアノには、この高さがありません。フレットのない<em>ウード</em>や、葦笛の<em>ナーイ（ネイ）</em>では、明るくほろ苦い温かさで輝き、何世紀ものレパートリーの中心になっています。
        </p>

        <div class="article-highlight-box">
          <h4>微分音の実験：3つの3度を並べる（マカーム・ラーストとバヤーティー）</h4>
          <p>同じ根音の上で、西洋の長3度（<code>400セント</code>）、アラブの中立3度（<code>350セント</code>）、西洋の短3度（<code>300セント</code>）を比べましょう。続いて<strong>マカーム・ラースト</strong>（中立の第3音と第7音）と、<strong>マカーム・バヤーティー</strong>の特徴的な四分音の動きを聴きます：</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ 長3度・中立3度・短3度</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ マカーム・ラースト（350と1050セント）</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ マカーム・バヤーティー（150セントの動き）</button>
          </div>
        </div>

        <h3>4. 南アジア（パキスタンとインド）：ラーガ、22のシュルティ、タンプーラ、ターラ</h3>
        <p>
          北インドとパキスタンの古典音楽には、声楽の<em>カヤール</em>、信仰の歌<em>カッワーリー</em>、シタール、サーランギー、バーンスリーなどがあります。すべては、途切れることのない、倍音豊かな1つの基準の上に成り立っています。<strong>タンプーラ</strong>のきらめく持続音（ふつう主音<code>サ</code>と5度<code>パ</code>）です。和音が根音から根音へ跳ばないので、平均律の折り合いも必要ありません。
        </p>
        <ul class="article-steps-list">
          <li><strong>22のシュルティ（微分音の目印）：</strong><em>ラーガ</em>が使う主な音（<em>スヴァラ</em>）は5、6、7つですが、音程は、オクターブの中の<strong>22の細かな位置（シュルティ）</strong>から選ばれます。たとえばラーガ・バイラヴの、とても低い<code>アティ・コーマル・レ</code>は、主音<code>サ</code>の約90セント上。ピアノの短2度（100セント）より少し近く、夜明けの荘厳な重みを生みます。</li>
          <li><strong>音と音の間で生きる（ミーンド、アーンドーラン、ガマク）：</strong>シタールや声では、飾りのないまっすぐな音は、物足りなく感じられることがよくあります。本当の芸は、<em>ミーンド</em>（音と音をつなぐなめらかなすべり）、<em>アーンドーラン</em>（微分音のまわりのゆっくりした揺れ）、<em>ガマク</em>（力強い装飾）に宿ります。音楽は、着いた先の音と同じくらい、その間の曲線の中に生きています。</li>
          <li><strong>ラーガと時間：</strong>ラーガは、1つの旋律の人格のようなものです。上行（<em>アーローハ</em>）と下行（<em>アヴァローハ</em>）の決まり、中心になる音（<em>ヴァーディー</em>）、さらにふさわしい時刻（朝の<em>バイラヴ</em>、真夜中の<em>ダルバーリー・カーナダー</em>など）まで決まっています。</li>
          <li><strong>ターラ（めぐる時間）：</strong><em>タブラ</em>のリズムは、小節線をまっすぐ進むのではなく、閉じた輪をめぐります。16拍（<em>ティーンタール</em>）、10拍（<em>ジャプタール</em>）、7拍（<em>ルーパク</em>）などです。そして、磁石のような1拍目、<strong>サム</strong>に、いつも戻ってきます。</li>
        </ul>

        <div class="article-highlight-box">
          <h4>聴く実験：タンプーラの持続音（サ–パ）の上のラーガ・バイラヴ</h4>
          <p>とくに低い第2音（<code>アティ・コーマル・レ</code>）と、下げた第6音（<code>コーマル・ダ</code>）に注目しましょう。旋律は<code>サ</code>へ戻って落ち着きます：</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ ラーガ・バイラヴ（タンプーラと22シュルティの音程）</button>
          </div>
        </div>

        <h3>5. インドネシア（ジャワとバリ）：ガムラン、スレンドロ、ペロッグ、海の波</h3>
        <p>
          ジャワとバリの青銅の合奏<strong>ガムラン</strong>ほど、西洋の常識を大きく揺さぶる伝統は、なかなかありません。<code>A = 440 Hz</code>のような共通の基準はなく、<strong>主なガムランの楽団は、それぞれ大切に守られた独自の調律をもっています！</strong> 2つの楽団がいっしょに演奏することさえ、ふつうはできません。どの楽団も、自分だけの生きた声を守っているのです。
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>スレンドロ：ほぼ等しい5つの歩み</h5>
            <p>オクターブを12ではなく、およそ<strong>5つの広い歩み</strong>に分けます。1つは平均して約<code>240セント</code>です。大切なのは、理想的なスレンドロには、西洋の長3度も、純正な5度や4度もないことです。耳を、西洋の三和音の習慣から解き放ってくれます。</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>ペロッグとオンバック（きらめく「波」）</h5>
            <p><strong>ペロッグ</strong>は、不均等な7つの音（狭い歩みと広い跳躍）をもち、そこから5音の旋法を選びます。バリのガムランでは、青銅の鍵盤打楽器を2台1組で調律します。少し低い<em>プングンバン</em>と、相棒の<em>プンギサップ</em>（<strong>5〜8 Hz高い</strong>）です。いっしょに鳴らすと<strong>オンバック</strong>（「海の波」）が生まれます。わざと作るうなりで、わずかなずれが、合奏の響きの魂として大切にされています。</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ スレンドロ（ほぼ等しい約240セント）</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ バリのオンバック（約7 Hzのうなり）</button>
        </div>

        <h3>6. サハラ以南のアフリカと東アジア：ポリリズム、ブルーノート、静けさの芸術</h3>
        <ul class="article-steps-list">
          <li><strong>サハラ以南のアフリカ – かみ合う輪とタイムライン：</strong>ヨーロッパの交響曲が縦の和声を織るのに対し、西アフリカや中央アフリカの伝統的な合奏は、息をのむようなリズムの網を作ります。対照的な拍を同時にかみ合わせ（<strong>3対4</strong>や<strong>3対2</strong>、本物の<em>ポリリズム</em>）、鉄のベルの不均等な型<strong>ベル・タイムライン</strong>（12/8の<code>x . x . x x . x . x . x</code>など）が全体を導きます。1つの声が支配するのではなく、みんなのかみ合いと<em>コール＆レスポンス</em>が、生きたグルーヴを生みます。</li>
          <li><strong>西アフリカが、ブルース、ジャズ、ポップスを変えた（ブルーノート！）：</strong>奴隷として連れて来られたアフリカの人々が、北アメリカで西洋のギター、ピアノ、金管に出会ったとき、声のように自在に下がる3度、5度、7度は、平均律の固いフレットや鍵盤には収まりませんでした。この文化の出会いから、微分音の<strong>ブルーノート</strong>が生まれました。今のブルース、ゴスペル、ジャズ、ソウル、ロックの、表情豊かな鼓動です。</li>
          <li><strong>東アジア – 音色、指の表情、「間（ま）」：</strong>中国の古典音楽（<em>古琴</em>には100を超える触れ方やすべりの技法があります）も、日本の音楽（竹の<em>尺八</em>など）も、五音音階を中心にすることが多く、音の揺れ、息の質感、そして<strong>間（ま）</strong>の美しさに、とても細やかな表情を込めます。音と音の<em>あいだ</em>の張りつめた静けさが、音そのものと同じくらいの重みをもちます。</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ 12/8のベル・タイムライン＋4対3のポリリズム</button>
        </div>

        <h3>7. 文化を見わたす4つの軸と、耳が得るもの</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. 音の材料と音律</strong>
              <span>西洋：12の固定した100セントの歩み（12平均律）。世界：5音のスレンドロ（約240セント）、22のシュルティ、53コンマのマカーム、自在に動く声の中心音。</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. 縦の構造と横の構造</strong>
              <span>西洋の和声は、積み重ねた和音で動きます。マカームやラーガは、途切れない基準の音の上に、細やかな微分音の線を織ります。</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. 理想の響き</strong>
              <span>きれいに溶け合う響きか、バリの<em>オンバック</em>のきらめくうなりか、シタールの駒（<em>ジャワーリー</em>）が生む「ビーン」という倍音か、竹の息まじりの響き（尺八）か。日本の三味線の「さわり」も、同じ仲間です。</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. 音楽の時間</strong>
              <span>まっすぐ進む3/4や4/4の小節か、めぐる<em>ターラ</em>か、不均等な12/8のタイムラインか、ゆったりと瞑想的な静けさ（<em>間</em>）か。</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>耳は何を得る？</strong> どの伝統も、それぞれ違う力を育てます。西洋の和声は、コードの働きや転調を聴く力を、マカームとラーガは<strong>微分音のレーダー</strong>と、歌や弦楽器の音程を、ガムランとアフリカのポリリズムは、小節線を数える癖を破り、グルーヴを体全体に根づかせます。Lauscherで音程を練習するとき、聴いているのは<em>名札ではなく、音の関係</em>です。その好奇心が、地球のすべての音楽文化への扉を開きます。
        </div>
      </div>
    `,
    ko: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">문화, 조율, 미분음</span>
        <h2>12음 격자는 자연법칙이 아니라 발명품이에요</h2>
        <p class="article-lead">
          피아노, 기타, 서양 팝 음악과 함께 자라면 옥타브를 고정된 반음 12개로 나누는 것이 모든 음악의 자연스러운 바탕이라고 생각하기 쉬워요. 하지만 지구를 한 바퀴 둘러보면 그렇지 않아요. 음계를 22개나 53개가 넘는 단계로 섬세하게 나누기도 하고, 음을 건반 사이로 일부러 구부리기도 하고, 악단 전체를 맥놀이가 생기게 조율하기도 해요. 서양식 화음 진행 없이 몇 시간씩 이야기를 풀어 가는 음악도 있어요.
        </p>

        <h3>1. 서양의 고민: 피아노를 왜 ‘살짝 어긋나게’ 조율했을까요?</h3>
        <p>
          자연의 물리에서 음정은 깔끔한 정수비로 진동해요(<em>순정률</em>). 순정 완전5도는 정확히 <code>3:2</code>(약 701.96센트), 순정 장3도는 <code>5:4</code>(386.31센트)예요. 그런데 순정 완전5도를 열두 번 쌓으면 일곱 옥타브 위에 꼭 맞게 닿지 않고 약 <strong>23.5센트</strong>가 남아요(<em>피타고라스 콤마</em>). 음이 고정된 건반 악기에서는 한 조를 수정처럼 맑게 맞추면 먼 조가 끔찍하게 어긋나 버려요.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>서양의 해결책 (19세기부터 오늘까지)</h5>
            <p>조마다 고유한 색이 남아 있던 여러 <em>웰 템퍼라먼트</em>(바흐의 시대)가 수백 년 이어진 다음, <strong>12평균율(12-TET)</strong>이 자리 잡았어요. 반음 12개가 모두 수학적으로 정확히 <code>100센트</code>예요. 그 대신 귀는 작은 값을 치러요. 장3도는 모두 약 <strong>+14센트</strong> 높고, 완전5도는 모두 <strong>−2센트</strong> 좁아요. 대신 12개 조를 자유롭게 옮겨 다니고, 오케스트라 전체로 화음을 <em>세로로</em> 쌓을 수 있어요.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>세계 여러 문화의 길</h5>
            <p>정교한 한 줄기 멜로디(<em>가로</em>)나 계속 울리는 으뜸음(<em>드론, 지속음</em>)에 집중하는 전통에서는 5도권을 가로지르는 조바꿈이 필요 없어요. 크기가 똑같은 반음을 일부러 쓰지 않고, 그 대신 종소리처럼 맑은 배음, 건반 사이의 섬세한 감정, 셀 수 없이 많은 음계의 색(<em>마캄</em>, <em>라가</em>, <em>다스트가</em>)을 얻어요.</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>비교 듣기: 순정 3화음과 서양의 12평균율 피아노</h4>
          <p>먼저 물리적으로 순수한 장3화음(<code>4:5:6</code>, 완전5도 <code>3:2</code>, 장3도 <code>5:4</code>)을 듣고, 바로 이어서 12평균율로 조율한 같은 C 메이저 코드를 들어 보세요. 12평균율의 3도에서 살짝 일렁이는 소리에 귀 기울여 보세요!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ 순정 장3화음 (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ 12평균율 (피아노)</button>
          </div>
        </div>

        <h3>2. ‘미분음’은 무슨 뜻일까요? (센트와 콤마)</h3>
        <p>
          피아노 격자 밖의 음높이를 정확히 재려고 음향학자는 옥타브를 정확히 <strong>1,200센트</strong>로 나눠요. 서양의 반음 하나가 꼭 <code>100센트</code>예요. 그 사이에 엄청난 우주가 펼쳐져 있어요:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>귀가 구별할 수 있는 한계</strong>
            잘 들리는 음역에서는 훈련된 귀가 <strong>3–6센트</strong> 차이부터 알아차려요. 길게 끄는 음에서는 미세한 맥놀이나 음색 변화 덕분에 더 잘 들려요.
          </div>
          <div class="physics-fact-item">
            <strong>4분음과 4분의 3음</strong>
            <strong>4분음</strong>은 <code>50센트</code>, 중립적인 <strong>4분의 3음</strong>은 <code>150센트</code>예요. 뒤의 것은 장조도 단조도 아닌, 전혀 다른 세계처럼 들려요.
          </div>
          <div class="physics-fact-item">
            <strong>콤마 (약 22–24센트)</strong>
            튀르키예의 마캄 이론에서는 온음을 <strong>홀더 콤마 9개</strong>(하나에 약 22.6센트)로 나눠요. 그러면 <strong>옥타브마다 53단계</strong>의 촘촘한 격자가 생겨요!
          </div>
          <div class="physics-fact-item">
            <strong>음은 점이 아니라 움직임</strong>
            많은 문화에서 음은 건반 위의 고정된 점이 아니에요. 중심을 향해 밀어 올리고, 떨고, 여운을 남기는 살아 있는 곡선이에요. 가야금의 농현과 판소리의 시김새도 그래요.
          </div>
        </div>

        <h3>3. 아랍, 페르시아, 튀르키예: 마캄과 다스트가</h3>
        <p>
          대서양에서 카이로, 바그다드, 테헤란을 지나 이스탄불까지, 예술 음악의 심장은 화음 진행이 아니라 섬세하게 조율된 멜로디의 길에서 뛰어요. 아랍의 <strong>마캄(Maqam)</strong>, 튀르키예의 <strong>마캄(Makam)</strong>, 페르시아의 <strong>다스트가(Dastgāh)</strong>(4분음 기호 <em>코론</em>과 <em>소리</em>를 써요)예요. 일곱 음 음계 전체를 재료로 보기보다 <strong>진스(Jins)</strong>(복수형 <em>아즈나스</em>)라는 3~5음짜리 작은 세포로 생각해요. 마캄은 음계인 동시에 멜로디가 나아가는 길(<em>사이르</em>: 어디서 시작하고, 어디서 쉬고, 어디로 풀리는지)이며 마음의 상태예요.
        </p>
        <p>
          이 세계의 가장 유명한 특징은 <strong>중립 음정</strong>이에요. 예를 들어 <em>중립 3도</em>는 약 <strong>350센트</strong>예요. 서양의 단3도(300센트)와 장3도(400센트)의 꼭 가운데예요! 서양 피아노에는 이 음이 아예 없어요. 프렛 없는 현악기 <em>우드</em>나 세로로 부는 피리 <em>네이</em>에서는 이 음이 환하면서도 부드러운 중심이 돼요.
        </p>

        <div class="article-highlight-box">
          <h4>미분음 실험: 세 가지 3도 바로 비교하기 (마캄 라스트와 바야티)</h4>
          <p>같은 근음 위에서 서양의 장3도(<code>400 ct</code>), 아랍의 중립 3도(<code>350 ct</code>), 서양의 단3도(<code>300&nbsp;ct</code>)를 들어 보세요. 그다음에는 <strong>마캄 라스트</strong>의 진짜 가락(3음과 7음이 중립)과 <strong>마캄 바야티</strong>의 특징적인 4분음 흔들림이 나와요:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ 장3도, 중립 3도, 단3도</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ 마캄 라스트 (350, 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ 마캄 바야티 (150 ct 음도)</button>
          </div>
        </div>

        <h3>4. 남아시아 (파키스탄, 인도): 라가, 22슈루티, 탄푸라, 탈라</h3>
        <p>
          북인도와 파키스탄에 깊이 뿌리내린 힌두스탄 고전 음악(<em>카얄</em> 노래, 영적인 <em>카왈리</em>, 시타르·사랑기·반수리 연주)에서는 모든 것이 끊임없이 울리는 하나의 소리 위에 놓여요. 배음이 풍부한 <strong>탄푸라</strong>의 지속음이에요(대개 으뜸음 <code>Sa</code>와 완전5도 <code>Pa</code>). 화성이 자꾸 으뜸음을 바꾸지 않으니 평균율로 타협할 필요가 없어요.
        </p>
        <ul class="article-steps-list">
          <li><strong>22슈루티 (아주 작은 음 단계):</strong> <em>라가</em>는 대개 5~7개의 주요 음(<em>스바라</em>)을 쓰지만, 옥타브마다 <strong>22개의 섬세한 미분음 자리(슈루티)</strong>에서 골라요. 라가 바이라브의 아주 낮은 <code>Ati-Komal Re</code>는 약 90센트예요. 서양의 단2도(100센트)보다 으뜸음에 조금 더 가까워서 새벽 같은 엄숙한 무게가 생겨요.</li>
          <li><strong>음과 음 사이의 공간 (민드, 안돌란, 가막):</strong> 시타르나 노래에서 곧고 움직이지 않는 음은 거의 벌거벗은 것처럼 여겨요. 진짜 아름다움은 <em>민드</em>(한 음에서 다른 음으로 매끄럽게 끌기), <em>안돌란</em>(미분음 둘레를 천천히 부드럽게 돌기), <em>가막</em>(힘찬 꾸밈)에 있어요. 점 하나가 음이 아니라, 그 사이의 휘어진 다리가 이야기를 들려줘요.</li>
          <li><strong>라가와 하루의 시간:</strong> 라가는 올라가는 길(<em>아로하</em>)과 내려오는 길(<em>아바로하</em>), 중심이 되는 음(<em>바디</em>), 고유한 시간을 가진 음악의 인물이에요. 아침 라가 <em>바이라브</em>, 밤 라가 <em>다르바리 카나다</em>처럼요.</li>
          <li><strong>탈라 (돌고 도는 시간):</strong> 마디를 따라 앞으로만 나아가지 않고, <em>타블라</em>의 리듬은 닫힌 주기를 돌아요. 16박(<em>틴탈</em>), 10박(<em>잡탈</em>), 7박(<em>루팍</em>) 같은 주기마다 늘 황금 같은 첫 박 <strong>삼(Sam)</strong>으로 돌아와요. 국악의 장단도 이렇게 돌고 돌아요.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>들어 볼 예: 울리는 탄푸라 지속음(Sa–Pa) 위의 라가 바이라브</h4>
          <p>아주 낮게 잡은 2음(<code>Ati-Komal Re</code>)과 똑같이 낮춘 6음(<code>Komal Dha</code>)의 긴장에 귀 기울여 보세요. 이 긴장은 천천히 편안한 <code>Sa</code>로 내려앉아요:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ 라가 바이라브 (탄푸라 + 22슈루티 조율)</button>
          </div>
        </div>

        <h3>5. 인도네시아 (자바, 발리): 가믈란, 슬렌드로, 펠로그, 바다의 물결</h3>
        <p>
          서양 학교 음악의 상식을 자바와 발리의 <strong>가믈란</strong>만큼 시원하게 깨는 전통도 드물어요. 모두에게 통하는 기준음 <code>A = 440 Hz</code>가 없어요. <strong>이름난 가믈란 악단은 저마다 세상에 하나뿐인 조율을 가지고 있어요!</strong> 그래서 두 악단이 그냥 함께 연주할 수 없어요. 악단마다 자기만의 소리를 지켜요.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>슬렌드로: 거의 같은 크기의 다섯 걸음</h5>
            <p>옥타브를 반음 12개로 나누지 않고 약 <code>240센트</code>씩 <strong>비슷한 간격 5개</strong>로 나눠요. 재미있게도 이상적인 슬렌드로 조율에는 정확한 서양식 장3도도, 순정 완전5도나 완전4도도 없어요. 귀가 서양 화음에 대한 기대를 그냥 내려놓게 돼요!</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>펠로그와 옴박 (‘바다의 물결’)</h5>
            <p><strong>펠로그</strong>에는 간격이 고르지 않은 음 7개(좁은 반음도 있고 아주 큰 도약도 있어요)가 있고, 거기서 다섯 음을 골라 선법을 만들어요. 발리에서는 금속 건반 악기를 둘씩 짝지어 연주해요. 하나는 <em>픙움방</em>(조금 낮게), 짝은 <em>픙이습</em>(약 <strong>5–8 Hz 높게</strong>)이에요. 함께 치면 틀린 소리가 아니라, 숨 쉬듯 일렁이는 <strong>옴박</strong>(‘물결’)이 생겨요.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ 슬렌드로 음계 (~240 ct 고른 간격)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ 발리의 옴박 일렁임 (~7 Hz)</button>
        </div>

        <h3>6. 사하라 이남 아프리카와 동아시아: 폴리리듬, 블루 노트, 고요의 예술</h3>
        <ul class="article-steps-list">
          <li><strong>사하라 이남 아프리카 – 맞물린 주기와 비대칭:</strong> 서양 음악이 복잡한 화음 변화로 긴장을 만들 때, 서아프리카와 중앙아프리카의 전통 합주는 숨 막히게 정교한 리듬의 그물을 짜요. 여러 연주자가 서로 다른 기본 박(<strong>3 대 4</strong>나 <strong>3 대 2</strong>, 곧 진짜 <em>폴리리듬</em>)을 동시에 연주하고, <strong>벨 타임라인</strong>이라는 비대칭의 금속 소리 무늬(예: 12/8의 표준형 <code>x . x . x x . x . x . x</code>)가 모두를 묶어 줘요. 잘 들어 보면 어느 한 파트도 혼자 앞서지 않아요. 서로 맞물리고(<em>인터로킹</em>) 부르고 답할 때(<em>콜 앤드 리스폰스</em>) 비로소 전체 멜로디가 나타나요.</li>
          <li><strong>서아프리카에서 블루스, 재즈, 팝으로 (블루 노트!):</strong> 노예로 끌려온 아프리카 음악가들이 북아메리카에서 서양의 기타, 피아노, 금관악기를 만났을 때, 목소리처럼 살짝 낮게 구부린 3음, 5음, 7음은 고정된 건반에 맞지 않았어요. 이 만남에서 유명한 미분음 <strong>블루 노트</strong>가 태어났어요. 오늘까지 블루스, 가스펠, 재즈, 소울, 록에서 감정이 가장 짙은 ‘사이의 음’이에요!</li>
          <li><strong>동아시아 – 음색, 손가락의 힘, 그리고 여백:</strong> 중국의 <em>구친</em>(5음 음계에 100가지가 넘는 뜯기와 끌기 주법), 일본의 대나무 피리 <em>샤쿠하치</em>, 한국의 <em>대금</em>과 <em>가야금</em>은 흔히 다섯 음을 바탕으로 해요. 그 예술은 미분음의 휨, 숨소리, 떨림(한국의 <em>농현</em>과 <em>시김새</em>), 그리고 <strong>여백</strong>에 있어요. 일본에서는 ‘마’라고 불러요. 두 소리 <em>사이</em>의 팽팽한 고요가 연주한 음만큼이나 무게를 지녀요.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ 12/8 벨 타임라인 + 4 대 3 폴리리듬</button>
        </div>

        <h3>7. 세계를 견주는 네 가지 축, 그리고 귀에 주는 의미</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. 쓰는 음과 조율</strong>
              <span>서양: 100센트씩 고정된 12단계(12-TET). 세계: 5음 슬렌드로(~240 ct), 22슈루티, 53콤마 마캄, 미끄러지는 음의 중심.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. 세로와 가로</strong>
              <span>서양 클래식과 팝은 여러 성부의 화음 진행으로 이야기해요. 마캄과 라가는 하나의 으뜸음 위에서 미분음의 선과 꾸밈으로 이야기해요.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. 바라는 소리</strong>
              <span>‘깨끗하고 고요하게’ 섞이려는 서양의 소리와, 발리의 <em>옴박</em> 일렁임, 시타르의 윙윙거리는 줄받침(<em>자와리</em>), 바람 소리가 섞인 피리의 배음.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. 시간 감각</strong>
              <span>앞으로 나아가는 3/4박자와 4/4박자, 그리고 닫힌 주기(<em>탈라</em>, <em>장단</em>), 맞물린 폴리리듬(12/8 타임라인), 숨 쉬는 여백의 아름다움.</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>귀는 여기서 무엇을 얻을까요?</strong> 음악 전통마다 특별한 듣기 능력을 갈고닦아요. 서양 체계는 화음의 기능과 조바꿈을 길러 줘요. 마캄과 라가는 노래하거나 현악기를 연주할 때 필요한 <strong>미분음 레이더</strong>와 섬세한 인토네이션을 길러 줘요. 가믈란과 아프리카 폴리리듬은 딱딱한 박 세기를 풀어 주고 리듬 감각을 몸 깊이 심어 줘요. Lauscher에서 음정을 들을 때도 언제나 <em>이름표가 아니라 관계</em>를 찾는 거예요. 바로 그 호기심이 세상의 모든 소리 문화를 열어 줘요.
        </div>
      </div>
    `,
    hu: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Kultúrák, hangolás és mikrotonalitás</span>
        <h2>A 12 hangos rács találmány – nem természeti törvény</h2>
        <p class="article-lead">
          Aki zongorával, gitárral vagy nyugati popzenével nő fel, gyakran az oktávonkénti 12 rögzített félhangot tartja minden zene természetes alaprendjének. Ha azonban körülnézünk a világban, épp az ellenkezőjét látjuk: más kultúrák 22 vagy akár 53 fokozatra finomítják a skálát, tudatosan a zongorabillentyűk közé hajlítják a hangokat, egész zenekarokat hangolnak szándékos lebegéssel – vagy órákig tartó drámákat mesélnek el nyugati akkordmenetek nélkül.
        </p>

        <h3>1. A nyugati dilemma: miért „hangoltuk el” kicsit a zongorát</h3>
        <p>
          A természetben a hangközök egyszerű számarányokban rezegnek (<em>tiszta hangolás</em>): a tiszta kvint aránya pontosan <code>3:2</code> (kb. 701,96 cent), a tiszta nagy tercé <code>5:4</code> (386,31 cent). Ha azonban tizenkét tiszta kvintet egymásra építünk, nem pontosan hét oktávval feljebb érkezünk – marad egy kis többlet, nagyjából <strong>23,5 cent</strong> (a <em>püthagoraszi komma</em>). Egy kötött hangolású billentyűs hangszeren ez azt jelenti: ha az egyik hangnemet kristálytisztára hangolod, a távoli hangnemek szörnyen hamisak lesznek.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>A nyugati megoldás (a 19. századtól máig)</h5>
            <p>A <em>jól temperált hangolások</em> évszázadai után (mint Bachnál, ahol még minden hangnemnek megvolt a maga színe) az <strong>egyenletes lebegésű 12 fokú hangolás (12-TET)</strong> terjedt el: mind a 12 félhang matematikailag pontosan <code>100 cent</code>. Ezért a fülünk halk árat fizet: minden nagy terc nagyjából <strong>+14 centtel</strong> tágabb, minden kvint pedig <strong>−2 centtel</strong> szűkebb a tisztánál – jutalmul viszont mind a 12 hangnem között szabadon modulálhatunk, és egész zenekarok szólamait rétegezhetjük egymásra (<em>függőlegesen</em>).</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Sok más kultúra útja</h5>
            <p>Azoknak a hagyományoknak, amelyek a mesteri dallamvonalra (<em>vízszintesen</em>) vagy a kitartott alaphangra (<em>bordun / drone</em>) összpontosítanak, nincs szükségük a kvintkörön átívelő akkordmodulációkra. Tudatosan lemondanak az egyforma félhangokról – és cserébe csengően tiszta felhangokat, a billentyűk közötti legfinomabb érzelmi árnyalatokat és számtalan skálaszínt nyernek (<em>maqamat</em>, <em>ragák</em>, <em>dastgāh</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Halláspróba: tiszta természetes hármashangzat és nyugati 12-TET zongora</h4>
          <p>Hallgasd meg előbb a fizikailag tiszta dúr hármashangzatot (<code>4:5:6</code> – kvint <code>3:2</code>, terc <code>5:4</code>) – majd közvetlenül utána ugyanazt a C-dúr akkordot egyenletes 12-TET hangolásban. Figyelj a 12-TET terc halk vibrálására!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Tiszta dúr hármashangzat (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Egyenletes 12-TET (zongora)</button>
          </div>
        </div>

        <h3>2. Mit jelent valójában a „mikrotonalitás”? (Centek és kommák)</h3>
        <p>
          Hogy a zongora rácsán túli hangmagasságokat is pontosan mérhessék, az akusztikusok minden oktávot pontosan <strong>1200 centre</strong> osztanak. Minden nyugati félhang pontosan <code>100 cent</code> – közöttük azonban óriási világegyetem rejtőzik:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Amit a fül még megkülönböztet</strong>
            Jó hallható fekvésben a gyakorlott fül már <strong>3–6 cent</strong> eltérést is észrevesz – különösen kitartott hangoknál, a finom lebegésből vagy a színváltásból.
          </div>
          <div class="physics-fact-item">
            <strong>Negyedhang és háromnegyedhang</strong>
            Egy valódi <strong>negyedhang</strong> <code>50 cent</code>, egy semleges <strong>háromnegyedhang</strong> <code>150 cent</code> – ez utóbbi se dúrnak, se mollnak nem hangzik, hanem egy egészen önálló világnak.
          </div>
          <div class="physics-fact-item">
            <strong>A komma (kb. 22–24 cent)</strong>
            A török makámelmélet az egészhangot <strong>9 Holder-kommára</strong> osztja (egyenként ~22,6 cent) – így <strong>oktávonként 53 fokozatú</strong> finom rács jön létre!
          </div>
          <div class="physics-fact-item">
            <strong>A hang mozgás, nem pont</strong>
            Sok kultúrában a hang nem mozdulatlan pont egy zongorabillentyűn, hanem egy célközpont köré rajzolt, élő ív rácsúszásból, vibratóból és lecsengésből.
          </div>
        </div>

        <h3>3. Arab, perzsa és török világ: maqam, makám és dastgāh</h3>
        <p>
          Az Atlanti-óceántól Kairón, Bagdadon és Teheránon át Isztambulig a műzene szíve nem akkordmenetekben dobog, hanem a legfinomabban összehangolt dallamutakban: a <strong>maqamat</strong> (arab), a <strong>makamlar</strong> (török) vagy a <strong>dastgāh-ha</strong> (perzsa, a <em>koron</em> és <em>sori</em> negyedhangjelekkel) világában. A teljes hétfokú skála mint puszta nyersanyag helyett itt kis, 3–5 hangos sejtekben gondolkodnak, ezek neve <strong>jins</strong> (többes száma <em>ajnas</em>). A maqam egyszerre skála, kedvelt dallamirány (<em>sayr</em> – hol indul a dallam, hol pihen meg, merre oldódik?) és lelkiállapot.
        </p>
        <p>
          E világ leghíresebb védjegyei a <strong>semleges hangközök</strong> – például a <em>semleges terc</em> nagyjából <strong>350 centtel</strong> (pontosan félúton a nyugati kis terc 300 és a nagy terc 400 centje között!). Egy nyugati zongorán ez a hang egyszerűen nem létezik; a bund nélküli húros hangszereken, mint az <em>úd</em>, vagy a <em>ney</em> nevű fuvolán viszont egész korszakok ragyogó, mégis lágy középpontja.
        </p>

        <div class="article-highlight-box">
          <h4>Mikrohang-kísérlet: három terc közvetlen összehasonlításban (maqam rast és bayati)</h4>
          <p>Hallgasd meg ugyanazt az alaphangot nyugati nagy terccel (<code>400 ct</code>), arab semleges terccel (<code>350 ct</code>) és nyugati kis terccel (<code>300 ct</code>) – utána egy valódi dallamfordulatot <strong>maqam rastban</strong> (semleges III. és VII. fokkal), valamint a <strong>maqam bayati</strong> jellegzetes negyedhangos ingamozgását:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ Nagy, semleges és kis terc</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqam rast (350 és 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqam bayati (150 ct-es lépés)</button>
          </div>
        </div>

        <h3>4. Dél-Ázsia (Pakisztán és India): rága, 22 sruti, tanpura és tala</h3>
        <p>
          A klasszikus hindusztáni zenében – amely egész Észak-Indiában és Pakisztánban mélyen gyökerezik (például a <em>khyal</em> és a spirituális <em>qawwali</em> énekében, vagy szitáron, szárangin és bánszurin) – minden egyetlen, szüntelenül rezgő hangszőnyegen nyugszik: a <strong>tanpura</strong> felhangokban gazdag bordunján (többnyire a <code>Sa</code> alaphang és a <code>Pa</code> kvint). Mivel a harmónia nem váltogatja folyton az alaphangot, senkinek sincs szüksége temperált, kompromisszumos hangokra.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 sruti (mikrofokozat):</strong> bár egy <em>rága</em> többnyire 5, 6 vagy 7 fő fokot (<em>szvara</em>) használ, a rendszer oktávonként <strong>22 finom mikrohang-helyből (sruti)</strong> választ. A Bhairav rága mélyen leszállított <code>Ati-Komal Re</code> hangja nagyjából 90 centtel még közelebb van az alaphanghoz, mint a nyugati kis szekund (100 cent) – és éppen ettől lesz olyan ünnepélyes, hajnalian súlyos.</li>
          <li><strong>A hangok közötti tér (meend, andolan és gamak):</strong> szitáron vagy énekhangon az egyenes, mozdulatlan hang szinte csupasznak számít. Az igazi szépség a <em>meendben</em> (sima csúszás egyik hangról a másikra), az <em>andolanban</em> (egy mikrohang lassú, gyengéd körüljárása) és a <em>gamakban</em> (erőteljes díszítőívek) rejlik. Nem az egyetlen pont a hang – a köztük ívelő híd meséli el a történetet.</li>
          <li><strong>Rága és napszak:</strong> a rága zenei személyiség, felfelé (<em>aroha</em>) és lefelé vezető úttal (<em>avaroha</em>), fő nyugvóhanggal (<em>vadi</em>) és saját napszakkal (reggeli rágák, mint a <em>Bhairav</em>, és éjszakai rágák, mint a <em>Darbari Kanada</em>).</li>
          <li><strong>Tala (ciklikus idő):</strong> a ritmus nem egyenes ütemekben menetel előre, hanem a <em>tablán</em> zárt ciklusokban kering, pl. 16 ütéssel (<em>teental</em>), 10 ütéssel (<em>jhaptal</em>) vagy 7 ütéssel (<em>rupak</em>), és mindig visszatér az arany „egyhez” – ez a <strong>sam</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Hangzó példa: Bhairav rága rezgő tanpurabordun fölött (Sa–Pa)</h4>
          <p>Figyelj tudatosan a nagyon mélyen intonált második fokra (<code>Ati-Komal Re</code>) és a szintén leszállított hatodik fok (<code>Komal Dha</code>) feszültségére, amint lassan visszaereszkedik a nyugvó <code>Sa</code> hangra:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Bhairav rága (tanpura + 22 srutis intonáció)</button>
          </div>
        </div>

        <h3>5. Indonézia (Jáva és Bali): gamelán, sléndro, pélog és tengerhullámok</h3>
        <p>
          Aligha dönt nagyobb tabukat a nyugati iskolai zeneoktatásban bármely más hagyomány, mint a jávai és balinéz <strong>gamelán</strong> zenekar. Itt nem az általános érvényű kamarahangról, az <code>A = 440 Hz</code>-ről van szó: <strong>minden jelentős gamelánegyüttesnek teljesen saját, összetéveszthetetlen hangolása van!</strong> Két együttest ezért nem lehet egyszerűen együtt megszólaltatni – ahogyan minden zenekar őrzi a maga jellegzetes hangzását.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Sléndro: 5 csaknem egyforma lépés</h5>
            <p>Az oktávot nem 12 félhangra, hanem nagyjából <strong>5 hasonló nagyságú távolságra</strong> osztja, egyenként kb. <code>240 centtel</code>. A lenyűgöző benne: egy ideális sléndro hangolásban nincs se pontos nyugati nagy terc, se klasszikus tiszta kvint vagy kvart – a fül egyszerűen elengedi a nyugati akkordokhoz fűződő elvárásait!</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pélog és ombak (a „tengerhullám”)</h5>
            <p>A <strong>pélog</strong> 7 aszimmetrikus hangot feszít ki (hol szűk félhangokat, hol óriási ugrásokat), ebből választanak ötfokú móduszokat. Balin a metallofonokat ráadásul párban szólaltatják meg: az egyik hangszer neve <em>pengumbang</em> (kissé mélyebb), a párjáé <em>pengisep</em> (nagyjából <strong>5–8 Hz-cel magasabb</strong>). Együtt megütve nem hiba születik, hanem az <strong>ombak</strong> („hullám”) nevű csillogó, lélegző lüktetés.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Sléndro sor (~240 ct, egyenletes)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Balinéz ombak-csillogás (~7 Hz)</button>
        </div>

        <h3>6. Szubszaharai Afrika és Kelet-Ázsia: poliritmika, blue note-ok és a csend művészete</h3>
        <ul class="article-steps-list">
          <li><strong>Szubszaharai Afrika – egymásba fogódzó ciklusok és aszimmetria:</strong> ahol a nyugati zene gyakran összetett akkordváltásokból épül, ott a hagyományos nyugat- és közép-afrikai együttesek lélegzetelállító ritmushálókat építenek. Több zenész játszik egyszerre ellentétes alaplüktetésben (<strong>3 a 4 ellen</strong> vagy <strong>3 a 2 ellen</strong>, tehát valódi <em>poliritmikában</em>), és egy aszimmetrikus fémes vezérfigura, a <strong>bell timeline</strong> tartja össze őket (pl. a 12/8-os alapminta: <code>x . x . x x . x . x . x</code>). Figyelj jól – egyik szólam sem uralkodik egyedül; az összfonódás (<em>interlocking</em>) és a hívás-válasz váltakozása (<em>call &amp; response</em>) adja ki együtt a teljes dallamot.</li>
          <li><strong>Nyugat-Afrikából a bluesba, a jazzbe és a popba (blue note-ok!):</strong> amikor a rabszolgasorba hurcolt afrikai zenészek Észak-Amerikában találkoztak a nyugati gitárral, zongorával és rézfúvósokkal, énekelt, kissé lefelé hajlított terceik, kvintjeik és szeptimjeik nem illettek a rögzített zongorabillentyűkre. Ebből a találkozásból születtek a híres mikrotonális <strong>blue note-ok</strong> – a blues, a gospel, a jazz, a soul és a rock legérzelmesebb „köztes tere” mind a mai napig!</li>
          <li><strong>Kelet-Ázsia – hangszín, ujjnyomás és a „ma” elve:</strong> a hagyományos kínai (<em>guqin</em>, pentatónia több mint 100 pengetési és húzási technikával) és japán zene (<em>shakuhachi</em> bambuszfuvola) gyakran öt alaphangot használ (pentatónia), de a művészetet mélyen a mikrohangos hajlításokba, a lélegzet zajába és a <strong>ma (間)</strong> tudatos időérzetébe helyezi – ez a két hangzás <em>közötti</em> feszült csend, amelynek ugyanakkora súlya van, mint magának a megszólaló hangnak.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ 12/8-os bell timeline + 4 a 3 ellen poliritmika</button>
        </div>

        <h3>7. Négy tengely a világ összehasonlításában – és mit jelent ez a hallásodnak</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Hangkészlet és hangolás</strong>
              <span>Nyugat: 12 rögzített, 100 centes fokozat (12-TET). Világszerte: ötfokú sléndro (~240 ct), 22 sruti, 53 kommás makám vagy csúszó hangközpontok.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Függőleges és vízszintes</strong>
              <span>A nyugati klasszikus és popzene többszólamú akkordmenetekkel mesél. A maqam és a rága mikrotonális dallamvezetéssel és díszítéssel mesél egy alaphang fölött.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Hangzásideál</strong>
              <span>A nyugati törekvés a „tisztán nyugodt” összeolvadásra, szemben a balinéz <em>ombak</em>-csillogással, a szitár zizegő húrlábával (<em>jawari</em>) vagy a levegős fuvolafelhangokkal.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Időérzet</strong>
              <span>Egyenes vonalú 3/4-es és 4/4-es ütemek, szemben a zárt ciklusokkal (<em>tala</em>), az egymásba fonódó poliritmikával (12/8-os timeline-ok) vagy a lélegző szünetek esztétikájával (<em>ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>Mit visz magával ebből a füled?</strong> Minden zenei hagyomány egy-egy sajátos hallási szuperképességet élesít: a nyugati rendszer az akkordfunkciókat és a modulációt gyakoroltatja; a maqam és a rága a <strong>mikrohang-radarodat</strong> és a legfinomabb intonációt edzi éneklés közben vagy vonós hangszereken; a gamelán és az afrikai poliritmika feloldja a merev számolást, és mélyen a testedbe gyökerezteti a ritmusérzéked. Amikor a Lauscherben hangközöket hallgatsz, mindig <em>viszonyokat keresel, nem puszta címkéket</em> – és éppen ez a kíváncsiság nyitja meg előtted a világ minden hangkultúráját.
        </div>
      </div>
    `
  }))
});
