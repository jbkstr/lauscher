// Lauscher • Wissen – articles/14-nashville-number-system
"use strict";

registerArticle({
  id: "art-nashville-number-system",
  icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3.5\" width=\"18\" height=\"17\" rx=\"2.5\"/><line x1=\"3\" y1=\"12\" x2=\"21\" y2=\"12\" opacity=\"0.55\"/><line x1=\"12\" y1=\"3.5\" x2=\"12\" y2=\"20.5\" opacity=\"0.55\"/><text x=\"7.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">1</text><text x=\"16.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"7.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"16.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"5.8\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">6-</text></svg>",
  badgeClass: "badge-peach",
  title: text({
    "de": "Das Nashville-Zahlensystem",
    "en": "The Nashville Number System",
    "fr": "Le système numérique de Nashville",
    "es": "El sistema numérico de Nashville",
    "it": "Il sistema numerico di Nashville",
    "nl": "Het Nashville-cijfersysteem",
    "da": "Nashville-talsystemet",
    "no": "Nashville-tallsystemet",
    "pl": "System liczbowy Nashville",
    "cs": "Nashvillský číselný systém",
    "tr": "Nashville Sayı Sistemi",
    "uk": "Система цифр Нешвілла",
    "ur": "نیش وِل نمبر سسٹم",
    "ar": "نظام أرقام ناشفيل (Nashville Number System)",
    sv: "Nashvillesystemet",
    el: "Το σύστημα αριθμών του Νάσβιλ",
    fi: "Nashvillen numerojärjestelmä",
    pt: "O sistema numérico de Nashville",
    ja: "ナッシュビル・ナンバー・システム",
    ko: "내슈빌 넘버 시스템",
    hu: "A Nashville-számrendszer"
  }),
  subtitle: text({
    "de": "Wie Ziffern statt Akkordnamen ganze Bands sekundenschnell transponieren lassen",
    "en": "How scale-degree numbers let an entire studio band transpose in seconds",
    "fr": "Comment de simples chiffres permettent à tout un groupe de transposer en un instant",
    "es": "Cómo los números en lugar de nombres de acordes permiten transponer en segundos",
    "it": "Come i numeri al posto dei nomi degli accordi permettono di trasporre in pochi secondi",
    "nl": "Hoe trapcijfers een hele studioband binnen enkele seconden laten transponeren",
    "da": "Hvordan trintal i stedet for akkordnavn lader et helt band transponere på sekunder",
    "no": "Hvordan trinntall i stedet for akkordnavn lar et helt band transponere på sekunder",
    "pl": "Jak cyfry zamiast nazw akordów pozwalają zespołowi transponować w kilka sekund",
    "cs": "Jak čísla místo názvů akordů umožní celé kapele transponovat během vteřiny",
    "tr": "Akor adları yerine rakamlar kullanarak saniyeler içinde transpoze etmek",
    "uk": "Як цифри замість назв акордів дозволяють гурту миттєво транспонувати пісню",
    "ur": "کس طرح کورڈ کے ناموں کے بجائے ہندسے پورے بینڈ کو لمحوں میں اسکیل بدلنے دیتے ہیں",
    "ar": "كيف تتيح أرقام درجات السلم لفرقة استوديو كاملة تغيير السلم في ثوانٍ",
    sv: "Så transponerar ett helt studioband på några sekunder med siffror för skalstegen",
    el: "Πώς οι αριθμοί των βαθμίδων επιτρέπουν σε μια ολόκληρη μπάντα στούντιο να αλλάξει τονικότητα σε δευτερόλεπτα",
    fi: "Miten asteiden numerot auttavat koko studiobändiä transponoimaan sekunneissa",
    pt: "Como números para os graus permitem que uma banda de estúdio inteira transponha em segundos",
    ja: "度数の数字だけで、スタジオのバンド全員が数秒で移調できるわけ",
    ko: "코드 이름 대신 숫자를 쓰면 밴드 전체가 몇 초 만에 조를 옮길 수 있는 까닭",
    hu: "Hogyan transzponálnak egész zenekarok pillanatok alatt, ha akkordnevek helyett számokat írnak"
  }),
  tag: text({
    "de": "Praxis & Studio",
    "en": "Studio & Practice",
    "fr": "Studio & Pratique",
    "es": "Estudio y práctica",
    "it": "Studio e pratica",
    "nl": "Studio & praktijk",
    "da": "Studio og praksis",
    "no": "Studio og praksis",
    "pl": "Studio i praktyka",
    "cs": "Praxe a studio",
    "tr": "Stüdyo & pratik",
    "uk": "Студія та практика",
    "ur": "اسٹوڈیو اور مشق",
    "ar": "الاستوديو والتطبيق",
    sv: "Praktik & studio",
    el: "Πράξη και στούντιο",
    fi: "Studio ja käytäntö",
    pt: "Estúdio e prática",
    ja: "スタジオと実践",
    ko: "스튜디오와 실전",
    hu: "Gyakorlat és stúdió"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Studio-Praxis &amp; Harmonielehre</span>
        <h2>Das Nashville-Zahlensystem (Nashville Number System)</h2>
        <p class="article-lead">
          Stell dir eine Aufnahmesession vor: Fünf Musiker hören einen neuen Song zum allerersten Mal, schreiben sich in drei Minuten ein Blatt mit Zahlen wie <strong>1 – 5 – 6- – 4</strong> auf – und als der Sänger spontan ruft <em>„Lass uns das einen Ganzton tiefer probieren!“</em>, ändert niemand auch nur eine einzige Ziffer. Genau dafür wurde das <strong>Nashville Number System</strong> erfunden.
        </p>

        <h3>1. Wie ist das System entstanden?</h3>
        <p>
          Die Wurzeln des Systems liegen im <strong>Nashville der späten 1950er Jahre</strong> rund um die legendäre <em>Music Row</em>:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. &amp; The Jordanaires (späte 1950er):</strong> Als Backgroundsänger von Elvis Presley und zahllosen Country-Stars standen die Jordanaires täglich vor wechselnden Sängern und ständig geänderten Tonarten. Um vierstimmige Gesangsarrangements blitzschnell anzupassen, begann Neal Matthews, die Harmonien nicht als feste Buchstaben, sondern als einfache Ziffern der Tonleiter zu notieren.
          </li>
          <li>
            <strong>Charlie McCoy &amp; das Studio-Handwerk (1960er):</strong> Der Mundharmonika-Virtuose und Multiinstrumentalist <strong>Charlie McCoy</strong> übernahm das Prinzip Anfang der 1960er und entwickelte es für komplette Rhythmusgruppen (Gitarre, Bass, Klavier, Pedal Steel, Schlagzeug) weiter. In den dicht getakteten 3-Stunden-Sessions der Studio-Elite (bekannt als das <em>Nashville A-Team</em>) mussten oft drei bis vier Songs pro Termin eingespielt werden – ohne vorgefertigte Partituren.
          </li>
          <li>
            <strong>Vom Geheimcode zum Weltstandard:</strong> Weil ein einzelnes Ziffernblatt in jeder beliebigen Tonart sofort funktioniert, eroberte das System längst nicht nur Country-Studios, sondern auch Pop-, Rock-, Gospel-, Worship- und Live-Bands weltweit.
          </li>
        </ul>

        <h3>2. Wie funktioniert es?</h3>
        <p>
          Die Grundidee ist verblüffend einfach: Statt absoluter Akkordnamen (wie <em>G, C, D, Em</em>) schreibst du die <strong>Stufe innerhalb der Dur-Tonleiter</strong> als arabische Ziffer von <strong>1 bis 7</strong>. Ganz oben auf dem Blatt steht nur einmal die gewünschte Tonart (z. B. <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — Die drei Dur-Stufen (Tonika, Subdominante, Dominante)</strong>
              <span>Tragen in der Grundform kein Zusatzzeichen: In C-Dur sind das <strong>C (1)</strong>, <strong>F (4)</strong> und <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — Die drei Moll-Stufen</strong>
              <span>Ein kleines Minus (<strong>-</strong>) oder <strong>m</strong> markiert Moll: In C-Dur also <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> und <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — Die verminderte Stufe (oder 5/7)</strong>
              <span>Die 7. Stufe ist von Natur aus vermindert (in C-Dur: <strong>H° / B°</strong>). In Pop und Country taucht stattdessen extrem häufig die Umkehrung <strong>5/7</strong> (G über Basston H) auf!</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Unterschied zu römischen Stufen (I – V – vi – IV)</h4>
          <p>
            Musikalisch meinen <strong>I – V – vi – IV</strong> und <strong>1 – 5 – 6- – 4</strong> genau dasselbe. Römische Ziffern kommen aus der klassischen Harmonielehre – im hektischen Studio sind arabische Ziffern jedoch viel schneller handschriftlich zu notieren und auf zwei Metern Abstand am Notenständer sofort eindeutig unterscheidbar (niemand verwechselt <code>4</code> und <code>6-</code>, während <code>iv</code> und <code>vi</code> im Halbdunkel ähnlich aussehen!).
          </p>
        </div>

        <h3>3. Die wichtigsten Chart-Zeichen (Studio-Kurzschrift)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Minus (oder m) = Moll-Akkord</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Slash = Akkord über anderem Basston</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Unterstrichen = 2 Akkorde in einem Takt (Split Bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Diamant = einmal anschlagen &amp; ausklingen lassen</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Kreis = verminderter Dreiklang</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = vorgezogener Einsatz (Synkope)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li>
            <strong>1 Ziffer = 1 ganzer Takt:</strong> Steht dort <code>1  4  5  1</code>, bekommt jeder Akkord einen vollen Takt (meist 4 Schläge).
          </li>
          <li>
            <strong>Unterstreichung = Split Bar (geteilter Takt):</strong> Stehen zwei Zahlen gemeinsam unterstrichen (<u>4 &nbsp; 5</u>), teilen sie sich einen Takt (je 2 Schläge).
          </li>
          <li>
            <strong>Moll-Songs im Studio:</strong> Viele Nashville-Musiker denken auch bei Moll-Songs von der <em>parallelen Dur-Tonleiter</em> aus. Ein Song in a-Moll steht dann oft unter „Key: C“ als <strong>6- – 4 – 1 – 5</strong> – so bleiben alle gewohnten Zahl-Muster sofort abrufbar.
          </li>
        </ul>

        <h3>4. Typische Studio-Farben &amp; Slash-Akkorde</h3>
        <p>
          Über die 7 Grundstufen hinaus begegnen dir in fast jedem modernen Country-, Pop- oder Gospel-Chart diese sechs Studio-Klassiker (Beispiel in <strong>C-Dur</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1/3 (C/E) — Erste Umkehrung mit Terz im Bass</strong>
              <span>Verbindet <strong>1 → 1/3 → 4</strong> (C → C/E → F) mit einer wunderbar fließenden Basslinie (C → E → F).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4/5 (F/G) — Der Gospel- &amp; Pop-Vorhalt (9sus4-Klang)</strong>
              <span>Klingt warm, schwebend und edel vor dem Schlussakkord – das Erkennungszeichen tausender 80er/90er-Balladen.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5/7 (G/H) — Durchgangsbass (h)</strong>
              <span>Ersetzt im Studio sehr oft die verminderte 7° und führt über den absteigenden Bass <strong>1 → 5/7 → 6-</strong> sanft nach unten.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>♭7 (B / B♭) — Rock- &amp; Southern-Country-Farbe</strong>
              <span>Aus dem Mixolydischen geliehen (z. B. <strong>1 – ♭7 – 4 – 1</strong> wie in <em>Sweet Home Alabama</em> oder zahllosen Rock-Hymnen).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4- (Fm) — Die Moll-Subdominante</strong>
              <span>Ein kurzer Wechsel von <strong>4 → 4- → 1</strong> (F → Fm → C) zaubert sofort wehmütige Kino-Emotion in den Refrain.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2 (D-Dur statt Dm) — Doppeldominante zur 5</strong>
              <span>Wird die 2. Stufe ohne Minus als Dur-Akkord notiert, zieht sie mit starkem Schwung direkt in die <strong>5</strong> (D → G → C).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Direkt nachschlagen im interaktiven Diagramm</h4>
          <p>
            Im <strong>Nashville-Number-System-Werkzeug</strong> kannst du jede der 12 Tonarten antippen und alle Stufen direkt anhören – und im eigenständigen <strong>Kapodaster-Übersetzer</strong> rechnest du klingende Tonart, Bund und Greif-Formen direkt um:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Nashville-Diagramm-Werkzeug öffnen</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Kapodaster-Übersetzer öffnen</button>
        </div>
      </div>
    `,
    en: `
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
            <strong>Minor Songs in NNS:</strong> Many Nashville players still chart minor-key songs relative to the <em>parallel major</em>. A song in A Minor is often written under “Key: C” as <strong>6- – 4 – 1 – 5</strong> so familiar visual patterns stay intact.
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
    `,
    fr: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Pratique studio &amp; harmonie</span>
        <h2>Le système numérique de Nashville (Nashville Number System)</h2>
        <p class="article-lead">
          Imagine une séance d’enregistrement : cinq musiciens découvrent une chanson pour la première fois, notent en trois minutes une grille de chiffres comme <strong>1 – 5 – 6- – 4</strong> – et quand le chanteur demande <em>« On la baisse d’un ton ? »</em>, personne ne change un seul chiffre. C’est la force du <strong>Nashville Number System</strong>.
        </p>

        <h3>1. Comment ce système est-il né ?</h3>
        <p>
          Le système est apparu à <strong>Nashville à la fin des années 1950</strong>, sur la célèbre <em>Music Row</em> :
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. &amp; The Jordanaires (fin des années 1950) :</strong> Choristes d’Elvis Presley et de nombreux artistes country, ils devaient adapter leurs harmonies vocales à chaque chanteur et aux changements de tonalité de dernière minute. Neal Matthews eut l’idée de noter les degrés par des chiffres plutôt que par des noms d’accords fixes.
          </li>
          <li>
            <strong>Charlie McCoy &amp; les studios (années 1960) :</strong> Le multi-instrumentiste <strong>Charlie McCoy</strong> reprit cette méthode et l’étendit à toute la section rythmique (guitare, basse, piano, batterie). Lors des séances très rythmées du légendaire <em>Nashville A-Team</em> (souvent 3 ou 4 titres enregistrés en trois heures), il n’y avait pas de temps pour réécrire des partitions complètes.
          </li>
          <li>
            <strong>D’un code de studio à un standard mondial :</strong> Comme une seule grille fonctionne immédiatement dans les 12 tonalités, le NNS s’est imposé en pop, rock, gospel et sur scène partout dans le monde.
          </li>
        </ul>

        <h3>2. Comment ça marche ?</h3>
        <p>
          Au lieu de noms d’accords absolus, on numérote les <strong>7 degrés de la gamme majeure</strong> de <strong>1 à 7</strong>. La tonalité n’est indiquée qu’en haut de la feuille (ex. <strong>Key : G</strong>) :
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — Les trois accords majeurs (Tonique, Sous-dominante, Dominante)</strong>
              <span>Chiffres simples : en Do majeur, cela donne <strong>C (1)</strong>, <strong>F (4)</strong> et <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — Les trois accords mineurs</strong>
              <span>Un tiret (<strong>-</strong>) ou <strong>m</strong> indique le mineur : en Do majeur, <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> et <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — Le degré diminué (ou 5/7)</strong>
              <span>Le 7e degré est naturellement diminué (en Do : <strong>B°</strong>), mais en pop et country on utilise souvent le renversement <strong>5/7</strong> (G/B).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Différence avec les chiffres romains (I – V – vi – IV)</h4>
          <p>
            Sur le plan harmonique, <strong>I – V – vi – IV</strong> et <strong>1 – 5 – 6- – 4</strong> sont identiques. Les chiffres arabes sont simplement plus rapides à écrire à la main et lisibles sans confusion à distance (personne ne confond <code>4</code> et <code>6-</code>, alors que <code>iv</code> et <code>vi</code> se ressemblent dans la pénombre).
          </p>
        </div>

        <h3>3. Les symboles essentiels d’une grille studio</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Tiret (ou m) = accord mineur</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Barre oblique = accord sur une autre basse</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Souligné = 2 accords dans une mesure (Split Bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Losange = plaquer une fois &amp; laisser résonner</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Cercle = accord diminué</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = attaque anticipée (syncope)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li><strong>1 chiffre = 1 mesure complète :</strong> Chaque chiffre vaut généralement 4 temps.</li>
          <li><strong>Chansons mineures :</strong> En studio, on les note souvent en relatif majeur (en commençant sur <strong>6-</strong>) afin de garder les mêmes repères visuels.</li>
        </ul>

        <h3>4. Couleurs studio &amp; accords slash typiques</h3>
        <p>
          En plus des 7 degrés diatoniques, ces six tournures reviennent sans cesse en studio (exemples en <strong>Do majeur</strong>) :
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row"><div><strong>1/3 (C/E) — Basse à la tierce</strong><span>Enchaîne en douceur <strong>1 → 1/3 → 4</strong> (C → C/E → F).</span></div></div>
          <div class="song-cheat-row"><div><strong>4/5 (F/G) — Suspension gospel / pop</strong><span>Tension douce et chaleureuse avant la résolution sur <strong>1</strong>.</span></div></div>
          <div class="song-cheat-row"><div><strong>5/7 (G/B) — Basse sensible</strong><span>Remplace souvent 7° dans la descente <strong>1 → 5/7 → 6-</strong>.</span></div></div>
          <div class="song-cheat-row"><div><strong>♭7 (B♭) — Couleur rock &amp; country</strong><span>Emprunt mixolydien typique (<strong>1 – ♭7 – 4 – 1</strong>).</span></div></div>
          <div class="song-cheat-row"><div><strong>4- (Fm) — Sous-dominante mineure</strong><span>Le passage <strong>4 → 4- → 1</strong> apporte une touche nostalgique immédiate.</span></div></div>
          <div class="song-cheat-row"><div><strong>2 (D majeur) — Dominante secondaire → 5</strong><span>Sans tiret, le 2 majeur pousse directement vers le <strong>5</strong> (D → G → C).</span></div></div>
        </div>

        <div class="article-highlight-box">
          <h4>Essayer directement dans l’outil interactif</h4>
          <p>
            Ouvre l’<strong>outil Nashville Number System</strong> pour explorer le diagramme des 12 tonalités et écouter chaque degré, ou le <strong>Traducteur de capodastre</strong> autonome pour convertir tonalité réelle, case et positions :
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Ouvrir l’outil Nashville</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Ouvrir le traducteur de capodastre</button>
        </div>
      </div>
    `,
    es: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Práctica de estudio y armonía</span>
        <h2>El sistema numérico de Nashville (NNS)</h2>
        <p class="article-lead">
          Imagina una sesión de grabación: cinco músicos escuchan una canción por primera vez, apuntan en tres minutos una hoja con números como <strong>1 – 5 – 6- – 4</strong> y, cuando el cantante dice <em>«¡Bajémosla un tono!»</em>, nadie cambia ni un solo número. Para eso nació el <strong>Nashville Number System</strong>.
        </p>

        <h3>1. ¿Cómo surgió este sistema?</h3>
        <p>
          Sus raíces están en el <strong>Nashville de finales de los años 50</strong>, en la legendaria <em>Music Row</em>:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. y The Jordanaires (finales de los 50):</strong> Como coristas de Elvis Presley y grandes figuras del country, adaptaban arreglos vocales cada día a cantantes y tonalidades cambiantes. Neal Matthews empezó a anotar los acordes con números de la escala en lugar de letras fijas.
          </li>
          <li>
            <strong>Charlie McCoy y los estudios (años 60):</strong> El multiinstrumentista <strong>Charlie McCoy</strong> adoptó la idea y la perfeccionó para toda la sección rítmica (guitarra, bajo, piano, batería). En sesiones de 3 horas con el mítico <em>Nashville A-Team</em> se grababan tres o cuatro temas seguidos sin partituras previas.
          </li>
          <li>
            <strong>De código de estudio a estándar mundial:</strong> Al funcionar al instante en las 12 tonalidades, hoy se usa en pop, rock, gospel y bandas de directo en todo el mundo.
          </li>
        </ul>

        <h3>2. ¿Cómo funciona?</h3>
        <p>
          En lugar de nombres fijos de acordes, numeras los <strong>7 grados de la escala mayor</strong> del <strong>1 al 7</strong> y anotas la tonalidad una sola vez arriba (por ejemplo, <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — Los tres acordes mayores (Tónica, Subdominante, Dominante)</strong>
              <span>Sin símbolo adicional: en Do mayor son <strong>C (1)</strong>, <strong>F (4)</strong> y <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — Los tres acordes menores</strong>
              <span>Un guion (<strong>-</strong>) o <strong>m</strong> indica menor: en Do mayor son <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> y <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — El grado disminuido (o 5/7)</strong>
              <span>El 7.º grado es disminuido (en Do: <strong>B°</strong>), aunque en pop y country suele sustituirse por la inversión <strong>5/7</strong> (G/B).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Diferencia con los números romanos (I – V – vi – IV)</h4>
          <p>
            Armónicamente significan exactamente lo mismo. Los números arábigos son simplemente más rápidos de escribir a mano y se leen sin errores desde un atril con poca luz (nadie confunde <code>4</code> con <code>6-</code>, mientras que <code>iv</code> y <code>vi</code> se parecen mucho).
          </p>
        </div>

        <h3>3. Símbolos clave de un chart (taquigrafía de estudio)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Guion (o m) = acorde menor</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Barra = acorde sobre otro bajo</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Subrayado = 2 acordes en un compás (Split Bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Diamante = tocar una vez y dejar sonar</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Círculo = tríada disminuida</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = entrada anticipada (síncopa)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li><strong>1 número = 1 compás completo:</strong> Cada cifra suele ocupar 4 pulsos.</li>
          <li><strong>Temas menores:</strong> Muchos músicos de estudio los anotan en relativo mayor (empezando en <strong>6-</strong>) para conservar los mismos patrones.</li>
        </ul>

        <h3>4. Colores de estudio y acordes con barra (Slash)</h3>
        <p>
          Además de los 7 grados diatónicos, estos seis recursos aparecen a diario en estudio (ejemplos en <strong>Do mayor</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row"><div><strong>1/3 (C/E) — Primera inversión</strong><span>Enlaza suavemente <strong>1 → 1/3 → 4</strong> (C → C/E → F) con una línea de bajo ascendente.</span></div></div>
          <div class="song-cheat-row"><div><strong>4/5 (F/G) — Suspensión góspel / pop</strong><span>Tensión cálida y flotante antes de resolver en <strong>1</strong>.</span></div></div>
          <div class="song-cheat-row"><div><strong>5/7 (G/B) — Bajo sensible hacia 1</strong><span>Suele sustituir al 7° en descensos clásicos como <strong>1 → 5/7 → 6-</strong>.</span></div></div>
          <div class="song-cheat-row"><div><strong>♭7 (B♭) — Color rock y country</strong><span>Préstamo mixolidio clásico (<strong>1 – ♭7 – 4 – 1</strong>).</span></div></div>
          <div class="song-cheat-row"><div><strong>4- (Fm) — Subdominante menor</strong><span>El paso <strong>4 → 4- → 1</strong> añade un matiz melancólico inmediato.</span></div></div>
          <div class="song-cheat-row"><div><strong>2 (D mayor) — Dominante secundaria → 5</strong><span>Sin guion, el 2 mayor empuja directamente hacia el <strong>5</strong> (D → G → C).</span></div></div>
        </div>

        <div class="article-highlight-box">
          <h4>Pruébalo en directo en el diagrama interactivo</h4>
          <p>
            Abre la <strong>herramienta Nashville Number System</strong> para explorar las 12 tonalidades y escuchar cada grado, o abre el <strong>Traductor de cejilla</strong> independiente para convertir tonalidad real, traste y posiciones:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Abrir herramienta Nashville</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Abrir traductor de cejilla</button>
        </div>
      </div>
    `,
    it: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Pratica in studio e armonia</span>
        <h2>Il sistema numerico di Nashville (NNS)</h2>
        <p class="article-lead">
          Immagina una sessione di registrazione: cinque musicisti ascoltano una canzone per la prima volta, buttano giù in tre minuti un foglio con numeri come <strong>1 – 5 – 6- – 4</strong> e, quando il cantante dice <em>«Abbassiamola di un tono!»</em>, nessuno cambia un solo numero. Ecco perché è nato il <strong>Nashville Number System</strong>.
        </p>

        <h3>1. Come è nato questo sistema?</h3>
        <p>
          Le sue radici affondano nella <strong>Nashville di fine anni ’50</strong>, lungo la leggendaria <em>Music Row</em>:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. e The Jordanaires (fine anni ’50):</strong> Come coristi di Elvis Presley e delle stelle del country, adattavano ogni giorno arrangiamenti vocali a cantanti e tonalità sempre diversi. Neal Matthews iniziò ad annotare gli accordi con i numeri della scala invece di lettere fisse.
          </li>
          <li>
            <strong>Charlie McCoy e gli studi (anni ’60):</strong> Il polistrumentista <strong>Charlie McCoy</strong> riprese l’idea e la perfezionò per l’intera sezione ritmica (chitarra, basso, pianoforte, batteria). In sessioni di 3 ore con il mitico <em>Nashville A-Team</em> si incidevano tre o quattro brani di fila senza spartiti scritti in anticipo.
          </li>
          <li>
            <strong>Da codice di studio a standard mondiale:</strong> Poiché funziona all’istante in tutte e 12 le tonalità, oggi si usa nel pop, nel rock, nel gospel e nelle band live di tutto il mondo.
          </li>
        </ul>

        <h3>2. Come funziona?</h3>
        <p>
          Al posto dei nomi fissi degli accordi, numeri i <strong>7 gradi della scala maggiore</strong> da <strong>1 a 7</strong> e annoti la tonalità una sola volta in cima (ad esempio <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — I tre accordi maggiori (Tonica, Sottodominante, Dominante)</strong>
              <span>Senza simboli aggiuntivi: in Do maggiore sono <strong>C (1)</strong>, <strong>F (4)</strong> e <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — I tre accordi minori</strong>
              <span>Un trattino (<strong>-</strong>) o <strong>m</strong> indica minore: in Do maggiore sono <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> e <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — Il grado diminuito (o 5/7)</strong>
              <span>Il 7° grado è diminuito (in Do: <strong>B°</strong>), ma nel pop e nel country viene spesso sostituito dal rivolto <strong>5/7</strong> (G/B).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Differenza rispetto ai numeri romani (I – V – vi – IV)</h4>
          <p>
            Armonicamente significano esattamente la stessa cosa. Le cifre arabe sono semplicemente più veloci da scrivere a mano e si leggono senza errori da un leggio poco illuminato (nessuno confonde <code>4</code> con <code>6-</code>, mentre <code>iv</code> e <code>vi</code> si assomigliano molto).
          </p>
        </div>

        <h3>3. Simboli chiave di una chart (stenografia da studio)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Trattino (o m) = accordo minore</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Barra = accordo su un altro basso</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Sottolineato = 2 accordi in una battuta (Split Bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Rombo = suona una volta e lascia risuonare</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Cerchietto = triade diminuita</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = ingresso anticipato (sincope)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li><strong>1 numero = 1 battuta intera:</strong> Ogni cifra occupa in genere 4 battiti.</li>
          <li><strong>Brani minori:</strong> Molti turnisti li annotano nella relativa maggiore (partendo da <strong>6-</strong>) per mantenere gli stessi schemi.</li>
        </ul>

        <h3>4. Colori da studio e accordi con barra (Slash)</h3>
        <p>
          Oltre ai 7 gradi diatonici, queste sei soluzioni compaiono ogni giorno in studio (esempi in <strong>Do maggiore</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row"><div><strong>1/3 (C/E) — Primo rivolto</strong><span>Collega in modo fluido <strong>1 → 1/3 → 4</strong> (C → C/E → F) con una linea di basso ascendente.</span></div></div>
          <div class="song-cheat-row"><div><strong>4/5 (F/G) — Sospensione gospel / pop</strong><span>Tensione calda e sospesa prima di risolvere su <strong>1</strong>.</span></div></div>
          <div class="song-cheat-row"><div><strong>5/7 (G/B) — Basso sensibile verso 1</strong><span>Sostituisce spesso il 7° nelle discese classiche come <strong>1 → 5/7 → 6-</strong>.</span></div></div>
          <div class="song-cheat-row"><div><strong>♭7 (B♭) — Colore rock e country</strong><span>Prestito misolidio classico (<strong>1 – ♭7 – 4 – 1</strong>).</span></div></div>
          <div class="song-cheat-row"><div><strong>4- (Fm) — Sottodominante minore</strong><span>Il passaggio <strong>4 → 4- → 1</strong> aggiunge subito una sfumatura malinconica.</span></div></div>
          <div class="song-cheat-row"><div><strong>2 (D maggiore) — Dominante secondaria → 5</strong><span>Senza trattino, il 2 maggiore spinge direttamente verso il <strong>5</strong> (D → G → C).</span></div></div>
        </div>

        <div class="article-highlight-box">
          <h4>Provalo dal vivo nel diagramma interattivo</h4>
          <p>
            Apri lo <strong>strumento Sistema numerico di Nashville</strong> per esplorare tutte e 12 le tonalità e ascoltare ogni grado, oppure apri il <strong>Traduttore di capotasto</strong> dedicato per convertire tonalità reale, tasto e posizioni:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Apri strumento Nashville</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Apri traduttore di capotasto</button>
        </div>
      </div>
    `,
    nl: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Studiopraktijk &amp; harmonieleer</span>
        <h2>Het Nashville-cijfersysteem (Nashville Number System)</h2>
        <p class="article-lead">
          Stel je een opnamesessie voor: vijf muzikanten horen een nummer voor de allereerste keer, schrijven in drie minuten een blad vol cijfers als <strong>1 – 5 – 6- – 4</strong> op — en als de zanger roept: <em>“Laten we het een hele toon lager proberen!”</em>, verandert niemand ook maar één cijfer. Dat is de kracht van het <strong>Nashville Number System</strong>.
        </p>

        <h3>1. Hoe is het systeem ontstaan?</h3>
        <p>
          Het systeem ontstond aan het <strong>eind van de jaren 50 in Nashville</strong>, rond de beroemde <em>Music Row</em>:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. &amp; The Jordanaires (eind jaren 50):</strong> Als achtergrondzangers van Elvis Presley en talloze countrysterren kregen ze elke dag weer te maken met andere zangers en last-minute toonsoortwisselingen. Om vierstemmige zangpartijen razendsnel aan te passen, begon Neal Matthews akkoordtrappen te noteren als eenvoudige toonladdernummers in plaats van vaste letternamen.
          </li>
          <li>
            <strong>Charlie McCoy &amp; de ritmesectie in de studio (jaren 60):</strong> Mondharmonicavirtuoos en multi-instrumentalist <strong>Charlie McCoy</strong> pakte het idee op en verfijnde het tot een complete schrijftaal voor ritmesecties (gitaar, bas, piano, pedal steel, drums). In strakke studiosessies van drie uur namen de legendarische sessiemuzikanten uit Nashville (het <em>Nashville A-Team</em>) vaak drie of vier nummers per sessie op zonder enige gedrukte bladmuziek.
          </li>
          <li>
            <strong>Van studio-steno naar wereldstandaard:</strong> Omdat één enkel cijferblad direct in alle 12 toonsoorten werkt, verspreidde het systeem zich tot ver buiten de countrymuziek naar pop-, rock-, gospel-, worship- en livebands over de hele wereld.
          </li>
        </ul>

        <h3>2. Hoe werkt het?</h3>
        <p>
          In plaats van vaste akkoordletters (zoals <em>G, C, D, Em</em>) nummer je de <strong>7 trappen van de majeurtoonladder</strong> van <strong>1 tot en met 7</strong>. De toonsoort staat maar één keer bovenaan de pagina (bijv. <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — De drie majeurakkoorden (tonica, subdominant, dominant)</strong>
              <span>Worden als gewone cijfers geschreven: in C-majeur zijn dat <strong>C (1)</strong>, <strong>F (4)</strong> en <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — De drie mineurakkoorden</strong>
              <span>Een minteken (<strong>-</strong>) of <strong>m</strong> geeft mineur aan: in C-majeur dus <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> en <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — De verminderde trap (of 5/7)</strong>
              <span>De 7e trap is van nature verminderd (in C-majeur: <strong>B°</strong>). In pop en country gebruiken studio’s in plaats daarvan heel vaak het slash-akkoord in eerste omkering <strong>5/7</strong> (G/B).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Cijfers vs. Romeinse cijfers (I – V – vi – IV)</h4>
          <p>
            Harmonisch betekenen <strong>I – V – vi – IV</strong> en <strong>1 – 5 – 6- – 4</strong> precies hetzelfde. Arabische cijfers winnen het in een drukke studio simpelweg op snelheid — ze zijn vlugger met de hand op te krabbelen en vanaf een schemerige lessenaar direct te onderscheiden (niemand haalt <code>4</code> en <code>6-</code> door elkaar, terwijl handgeschreven <code>iv</code> en <code>vi</code> gevaarlijk veel op elkaar lijken).
          </p>
        </div>

        <h3>3. Belangrijkste notatiesymbolen (studio-steno)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Minteken (of m) = mineurakkoord</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Slash = akkoord met een andere bastoon</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Onderstreept = 2 akkoorden in één maat (split bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Ruit = één keer aanslaan &amp; laten doorklinken</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Cirkel = verminderde drieklank</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = vooruitgeschoven inzet (syncope)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li>
            <strong>Eén cijfer = één hele maat:</strong> Als er <code>1  4  5  1</code> staat, krijgt elk akkoord een volledige maat (meestal 4 tellen).
          </li>
          <li>
            <strong>Onderstreping = split bar (gedeelde maat):</strong> Twee cijfers samen onderstreept (<u>4 &nbsp; 5</u>) delen één maat (elk 2 tellen).
          </li>
          <li>
            <strong>Mineurnummers in het NNS:</strong> Veel muzikanten in Nashville noteren ook nummers in mineur vanuit de <em>parallelle majeurtoonladder</em>. Een nummer in A-mineur staat dan vaak onder “Key: C” genoteerd als <strong>6- – 4 – 1 – 5</strong>, zodat bekende visuele patronen intact blijven.
          </li>
        </ul>

        <h3>4. Veelvoorkomende studiokleuren &amp; slash-akkoorden</h3>
        <p>
          Naast de 7 diatonische akkoorden kom je deze zes studioklassiekers vrijwel dagelijks tegen in moderne country-, pop- en gospelschema’s (weergegeven in <strong>C-majeur</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1/3 (C/E) — Eerste omkering met stijgende baslijn</strong>
              <span>Verbindt <strong>1 → 1/3 → 4</strong> (C → C/E → F) vloeiend met een melodieuze baslijn omhoog (C → E → F).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4/5 (F/G) — Gospel- &amp; popvoorhouding (9sus4)</strong>
              <span>Warme, zwevende spanning vlak voor de oplossing naar huis — hét handelsmerk van klassieke pop- en soulballads.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5/7 (G/B) — Leidtoon in de bas naar 1</strong>
              <span>Vervangt in bands vaak de verminderde 7° en zorgt voor klassieke dalende baslijnen zoals <strong>1 → 5/7 → 6-</strong>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>♭7 (B♭) — Geleend akkoord uit rock &amp; southern country</strong>
              <span>Geleend uit mixolydisch (<strong>1 – ♭7 – 4 – 1</strong>), wat direct energie en swing geeft.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4- (Fm) — De mineur-subdominant</strong>
              <span>De overgang <strong>4 → 4- → 1</strong> (F → Fm → C) zorgt voor bitterzoete, filmische warmte.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2 (D-majeur in plaats van Dm) — Tussendominant → 5</strong>
              <span>Zonder minteken genoteerd trekt de grote <strong>2</strong> met veel vaart richting het <strong>5</strong>-akkoord (D → G → C).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Bekijk het live in het interactieve diagram</h4>
          <p>
            In het <strong>Nashville Number System-hulpmiddel</strong> kun je elke van de 12 toonsoorten aantikken en alle trappen direct beluisteren — en gebruik de losse <strong>Capo-vertaler</strong> om klinkende toonsoort, capopositie en akkoordgrepen rechtstreeks om te rekenen:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Nashville-diagram openen</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Capo-vertaler openen</button>
        </div>
      </div>
    `,
    da: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Studiopraksis &amp; harmonilære</span>
        <h2>Nashville-talsystemet (Nashville Number System)</h2>
        <p class="article-lead">
          Forestil dig en indspilning: Fem musikere hører en ny sang for første gang, noterer sig et ark med tal som <strong>1 – 5 – 6- – 4</strong> på tre minutter – og når vokalisten spontant råber <em>»Lad os prøve den en heltone dybere!«</em>, ændrer ingen så meget som ét eneste ciffer. Præcis til det blev <strong>Nashville Number System</strong> opfundet.
        </p>

        <h3>1. Hvordan opstod systemet?</h3>
        <p>
          Rødderne til systemet ligger i <strong>Nashville i slutningen af 1950-tallet</strong> rundt den legendariske <em>Music Row</em>:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. &amp; The Jordanaires (sent på 1950-tallet):</strong> Som korister for Elvis Presley og utallige countrystjerner stod The Jordanaires daglig overfor skiftende vokalister og stadig nye tonearter. For at tilpasse firestemmige vokalarrangementer lynhurtigt begyndte Neal Matthews at notere harmonierne som enkle tal i skalaen i stedet for faste bogstaver.
          </li>
          <li>
            <strong>Charlie McCoy &amp; studiehåndværket (1960-tallet):</strong> Mundharmonikavirtuosen og multiinstrumentalisten <strong>Charlie McCoy</strong> tog op princippet tidlig på 1960-tallet og videreudviklede det for komplette rytmesektioner (guitar, bas, klaver, pedal steel, trommer). I de stramme 3-timersøvelser til studioeliten (kendt som <em>Nashville A-Team</em>) måtte ofte tre til fire sange spilles ind per øvepas – helt uden færdige partiturer.
          </li>
          <li>
            <strong>Fra Nashville til resten af verden:</strong> Det samme ark med tal kan bruges i alle tonearter. Derfor har systemet også bredt sig til pop, rock, gospel og mange andre genrer.
          </li>
        </ul>

        <h3>2. Hvordan fungerer det?</h3>
        <p>
          Grundidéen er forbløffende enkel: I stedet for absolute akkordnavn (som <em>G, C, D, Em</em>) skriver du <strong>trinnet i durskalaen</strong> som arabisk tal fra <strong>1 til 7</strong>. Helt øverst på arket står ønsket toneart kun én gang (f.eks. <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — De tre durtrin (tonika, subdominant, dominant)</strong>
              <span>Har ingen tilføjelsestegn i grundformen: I c-dur er det <strong>C (1)</strong>, <strong>F (4)</strong> og <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — De tre moltrin</strong>
              <span>Et lille minus (<strong>-</strong>) eller <strong>m</strong> markerer mol: I c-dur altså <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> og <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — Det formindskede trin (eller 5/7)</strong>
              <span>I dur er treklangen på 7. trin formindsket. I c-dur hedder den <strong>H° (internationalt B°)</strong>. I pop og country møder du også <strong>5/7</strong>. Det er en G-durakkord med H i bassen, altså G/H.</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Forskel fra romertal (I – V – vi – IV)</h4>
          <p>
            Musikalsk betyder <strong>I – V – vi – IV</strong> og <strong>1 – 5 – 6- – 4</strong> præcis det samme. Romertal kommer fra klassisk harmonilære – i et hektisk studio er arabiske tal derimod meget hurtigere at skrive for hånd og umulige at tage fejl af på to meters afstand fra nodestativet (ingen forveksler <code>4</code> og <code>6-</code>, mens håndskrevet <code>iv</code> og <code>vi</code> ser farlig lige ud i dæmpet lys!).
          </p>
        </div>

        <h3>3. De vigtigste tegn (studio-hurtigskrift)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Minus (eller m) = molakkord</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Skråstrek = akkord over en anden bastone</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Understreget = 2 akkorder i én takt (split bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Diamant = slå an én gang &amp; lade klinge ud</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Cirkel = formindsket treklang</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = fremskudt indsats (synkope)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li>
            <strong>1 tal = 1 hel takt:</strong> Står der <code>1  4  5  1</code>, får hver akkord én hel takt (almindeligvis 4 slag).
          </li>
          <li>
            <strong>Understregning = Split Bar (delt takt):</strong> Står to tal understreget sammen (<u>4 &nbsp; 5</u>), deler de én takt (2 slag hver).
          </li>
          <li>
            <strong>Sange i mol</strong> Mange musikere i Nashville tager udgangspunkt i den <em>parallelle durtoneart</em>. En sang i a-mol kan derfor være noteret med c-dur som udgangspunkt og akkordfølgen <strong>6- – 4 – 1 – 5</strong>. Tallet 6- står her for Am.
          </li>
        </ul>

        <h3>4. Typiske studiofarver &amp; slash-akkorder</h3>
        <p>
          Udover de 7 grundtrinnene møder du disse seks studioklassiker i næsten hvert eneste moderne country-, pop- eller gospelark (vist i <strong>c-dur</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1/3 (C/E) — Første omvending med terts i bassen</strong>
              <span>Binder sammen <strong>1 → 1/3 → 4</strong> (C → C/E → F) med en nydelig, flydende baslinje (C → E → F).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4/5 (F/G) — Gospel- &amp; pop-forudholdet (9sus4-klang)</strong>
              <span>Klinger varmt, svævende og ædelt før slutakkorden – kendemærket på tusindvis af 80- og 90-talsballader.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5/7 (G/H) — Gennemgangsbas (h)</strong>
              <span>Erstatter meget ofte den formindskede 7° i studio og leder blødt nedad gennem den faldende bas <strong>1 → 5/7 → 6-</strong>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>♭7 i c-dur – B (internationalt B♭) i rock og country</strong>
              <span>Lånt fra mixolydisk (f.eks. <strong>1 – ♭7 – 4 – 1</strong> som i Sweet Home Alabama eller utallige rockehymner).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4- (Fm) — Molsubdominanten</strong>
              <span>Et kort skifte fra <strong>4 → 4- → 1</strong> (F → Fm → C) tryller umiddelbart frem vemodig kinofølelse i omkvædet.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2 (d-dur i stedet for Dm) — Bidominant til 5</strong>
              <span>Noteres <strong>2</strong> uden minus som durakkord, trækker den med stærk fremdrift lige ind i <strong>5</strong> (D → G → C).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Slå op direkte i det interaktive diagram</h4>
          <p>
            I <strong>Nashville Number System-værktøjet</strong> kan du trykke på hver af de 12 tonearter og høre alle trin direkte – og i den fritstående <strong>Capoberegneren</strong> regner du enkelt om klingende toneart, bånd og grebsformer:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Åbn Nashville-diagramværktøj</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Åbn Capoberegner</button>
        </div>
      </div>
    `,
    no: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Studiopraksis &amp; harmonilære</span>
        <h2>Nashville-tallsystemet (Nashville Number System)</h2>
        <p class="article-lead">
          Se for deg en innspillingsøkt: Fem musikere hører en ny låt for aller første gang, noterer seg et ark med tall som <strong>1 – 5 – 6- – 4</strong> på tre minutter – og når vokalisten spontant roper <em>«La oss prøve den en heltone dypere!»</em>, endrer ingen så mye som ett eneste siffer. Akkurat til det ble <strong>Nashville Number System</strong> oppfunnet.
        </p>

        <h3>1. Hvordan oppsto systemet?</h3>
        <p>
          Røttene til systemet ligger i <strong>Nashville på slutten av 1950-tallet</strong> rundt den legendariske <em>Music Row</em>:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. &amp; The Jordanaires (sent på 1950-tallet):</strong> Som korister for Elvis Presley og utallige countrystjerner sto The Jordanaires daglig overfor skiftende vokalister og stadig nye tonearter. For å tilpasse firestemmige vokalarrangementer lynraskt begynte Neal Matthews å notere harmoniene som enkle tall i skalaen i stedet for faste bokstaver.
          </li>
          <li>
            <strong>Charlie McCoy &amp; studiohåndverket (1960-tallet):</strong> Munnspillvirtuosen og multiinstrumentalisten <strong>Charlie McCoy</strong> tok opp prinsippet tidlig på 1960-tallet og videreutviklet det for komplette rytmeseksjoner (gitar, bass, piano, pedal steel, trommer). I de stramme 3-timersøktene til studioeliten (kjent som <em>Nashville A-Team</em>) måtte ofte tre til fire låter spilles inn per økt – helt uten ferdige partiturer.
          </li>
          <li>
            <strong>Fra hemmelig kode til verdensstandard:</strong> Fordi ett enkelt tallark fungerer umiddelbart i hvilken som helst toneart, erobret systemet langt mer enn bare countrystudioer – i dag brukes det av pop-, rock-, gospel-, lovsang- og liveband over hele verden.
          </li>
        </ul>

        <h3>2. Hvordan fungerer det?</h3>
        <p>
          Grunnidéen er forbløffende enkel: I stedet for absolutte akkordnavn (som <em>G, C, D, Em</em>) skriver du <strong>trinnet i durskalaen</strong> som arabisk tall fra <strong>1 til 7</strong>. Helt øverst på arket står ønsket toneart bare én gang (f.eks. <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — De tre durtrinnene (tonika, subdominant, dominant)</strong>
              <span>Har ingen tilleggstegn i grunnformen: I C-dur er det <strong>C (1)</strong>, <strong>F (4)</strong> og <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — De tre molltrinnene</strong>
              <span>Et lite minus (<strong>-</strong>) eller <strong>m</strong> markerer moll: I C-dur altså <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> og <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — Det forminskede trinnet (eller 5/7)</strong>
              <span>Det 7. trinnet er av natur forminsket (i C-dur: <strong>H° / B°</strong>). I pop og country dukker i stedet omvendingen <strong>5/7</strong> (G over basstone H) ekstremt ofte opp!</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Forskjell fra romertall (I – V – vi – IV)</h4>
          <p>
            Musikalsk betyr <strong>I – V – vi – IV</strong> og <strong>1 – 5 – 6- – 4</strong> nøyaktig det samme. Romertall kommer fra klassisk harmonilære – i et hektisk studio er arabiske tall derimot mye raskere å skrive for hånd og umulige å ta feil av på to meters avstand fra notestativet (ingen forveksler <code>4</code> og <code>6-</code>, mens håndskrevet <code>iv</code> og <code>vi</code> ser farlig like ut i dempet lys!).
          </p>
        </div>

        <h3>3. De viktigste tegnene (studio-hurtigskrift)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Minus (eller m) = mollakkord</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Skråstrek = akkord over en annen basstone</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Understreket = 2 akkorder i én takt (split bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Diamant = slå an én gang &amp; la klinge ut</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Sirkel = forminsket treklang</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = fremskutt innsats (synkope)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li>
            <strong>1 tall = 1 hel takt:</strong> Står det <code>1  4  5  1</code>, får hver akkord én hel takt (vanligvis 4 slag).
          </li>
          <li>
            <strong>Understreking = Split Bar (delt takt):</strong> Står to tall understreket sammen (<u>4 &nbsp; 5</u>), deler de én takt (2 slag hver).
          </li>
          <li>
            <strong>Moll-låter i studio:</strong> Mange Nashville-musikere tenker også i moll-låter ut fra den <em>parallelle durskalaen</em>. En låt i a-moll står da ofte under «Key: C» som <strong>6- – 4 – 1 – 5</strong> – slik forblir alle kjente tallmønstre umiddelbart tilgjengelige.
          </li>
        </ul>

        <h3>4. Typiske studiofarger &amp; slash-akkorder</h3>
        <p>
          Utover de 7 grunntrinnene møter du disse seks studioklassikerne i nesten hvert eneste moderne country-, pop- eller gospelark (vist i <strong>C-dur</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1/3 (C/E) — Første omvending med ters i bassen</strong>
              <span>Binder sammen <strong>1 → 1/3 → 4</strong> (C → C/E → F) med en nydelig, flytende basslinje (C → E → F).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4/5 (F/G) — Gospel- &amp; pop-forholdningen (9sus4-klang)</strong>
              <span>Klinger varmt, svevende og edelt før sluttakkorden – kjennemerket på tusenvis av 80- og 90-tallsballader.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5/7 (G/H) — Gjennomgangsbass (h)</strong>
              <span>Erstatter svært ofte den forminskede 7° i studio og leder mykt nedover gjennom den fallende bassen <strong>1 → 5/7 → 6-</strong>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>♭7 (B / B♭) — Rock- &amp; sørstatscountry-farge</strong>
              <span>Lånt fra miksolydisk (f.eks. <strong>1 – ♭7 – 4 – 1</strong> som i Sweet Home Alabama eller utallige rockehymner).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4- (Fm) — Mollsubdominanten</strong>
              <span>Et kort skifte fra <strong>4 → 4- → 1</strong> (F → Fm → C) tryller umiddelbart fram vemodig kinofølelse i refrenget.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2 (D-dur i stedet for Dm) — Bidominant til 5</strong>
              <span>Noteres <strong>2</strong> uten minus som durakkord, trekker den med sterk fremdrift rett inn i <strong>5</strong> (D → G → C).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Slå opp direkte i det interaktive diagrammet</h4>
          <p>
            I <strong>Nashville Number System-verktøyet</strong> kan du trykke på hver av de 12 toneartene og høre alle trinnene direkte – og i den frittstående <strong>Kapo-oversetteren</strong> regner du enkelt om klingende toneart, bånd og grepsformer:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Åpne Nashville-diagramverktøy</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Åpne Kapo-oversetter</button>
        </div>
      </div>
    `,
    pl: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praktyka studyjna i harmonia</span>
        <h2>System liczbowy Nashville (Nashville Number System)</h2>
        <p class="article-lead">
          Wyobraź sobie sesję nagraniową: pięciu muzyków słyszy piosenkę po raz pierwszy, w trzy minuty zapisuje kartkę z cyframi takimi jak <strong>1 – 5 – 6- – 4</strong>, a gdy wokalista prosi <em>„Zróbmy to cały ton niżej!”</em>, nikt nie zmienia ani jednej cyfry. Do tego właśnie powstał <strong>Nashville Number System</strong>.
        </p>

        <h3>1. Jak powstał ten system?</h3>
        <p>
          Korzenie systemu sięgają <strong>Nashville końca lat 50.</strong> i słynnej ulicy <em>Music Row</em>:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. i The Jordanaires (koniec lat 50.):</strong> Jako chórki Elvisa Presleya i gwiazd country codziennie dopasowywali partie wokalne do zmienianych w ostatniej chwili tonacji. Neal Matthews zaczął zapisywać akordy prostymi cyframi stopni skali.
          </li>
          <li>
            <strong>Charlie McCoy i muzycy studyjni (lata 60.):</strong> Multiinstrumentalista <strong>Charlie McCoy</strong> rozwinął zapis dla całej sekcji rytmicznej (gitara, bas, pianino, perkusja). Podczas szybkich 3-godzinnych sesji legendarnego <em>Nashville A-Team</em> nagrywano kilka utworów bez gotowych nut.
          </li>
          <li>
            <strong>Od studyjnego skrótu do światowego standardu:</strong> Jeden zapis działa natychmiast we wszystkich 12 tonacjach, dlatego system przyjął się w popie, rocku, gospel i na scenach całego świata.
          </li>
        </ul>

        <h3>2. Jak to działa?</h3>
        <p>
          Zamiast stałych liter akordów numerujesz <strong>7 stopni skali durowej</strong> od <strong>1 do 7</strong>, a tonację wpisujesz tylko raz u góry (np. <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — Trzy akordy durowe (Tonika, Subdominanta, Dominanta)</strong>
              <span>Bez dodatkowego znaku: w C-dur są to <strong>C (1)</strong>, <strong>F (4)</strong> i <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — Trzy akordy molowe</strong>
              <span>Minus (<strong>-</strong>) lub <strong>m</strong> oznacza moll: w C-dur są to <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> i <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — Stopień zmniejszony (lub 5/7)</strong>
              <span>7. stopień jest zmniejszony (w C-dur: <strong>B° / H°</strong>), a w popie i country często zastępuje go przewrót <strong>5/7</strong> (G/B).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Cyfry arabskie a rzymskie (I – V – vi – IV)</h4>
          <p>
            Harmonicznie oznaczają dokładnie to samo. Cyfry arabskie wygrywają w studiu szybkością zapisu odręcznego i czytelnością z daleka (nikt nie pomyli <code>4</code> z <code>6-</code>, podczas gdy <code>iv</code> i <code>vi</code> wyglądają bardzo podobnie).
          </p>
        </div>

        <h3>3. Najważniejsze symbole w chartach (skróty studyjne)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Minus (lub m) = akord molowy</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Ukośnik = akord z innym basem</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Podkreślenie = 2 akordy w jednym takcie (Split Bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Romb = jedno uderzenie i wybrzmienie</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Kółko = trójdźwięk zmniejszony</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = wyprzedzenie rytmiczne (synkopa)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li><strong>1 cyfra = 1 pełny takt:</strong> Zwykle 4 miary.</li>
          <li><strong>Utwory molowe:</strong> Często zapisuje się je w tonacji równoległej durowej (start od <strong>6-</strong>), by zachować znane wzorce.</li>
        </ul>

        <h3>4. Typowe barwy studyjne i akordy łamane (Slash)</h3>
        <p>
          Poza 7 stopniami diatonicznymi w studiach najczęściej pojawiają się te sześć rozwiązań (przykład w <strong>C-dur</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row"><div><strong>1/3 (C/E) — Pierwszy przewrót</strong><span>Płynnie łączy <strong>1 → 1/3 → 4</strong> (C → C/E → F) wznoszącą linią basu.</span></div></div>
          <div class="song-cheat-row"><div><strong>4/5 (F/G) — Zawieszenie gospel / pop</strong><span>Ciepłe napięcie tuż przed rozwiązaniem na <strong>1</strong>.</span></div></div>
          <div class="song-cheat-row"><div><strong>5/7 (G/B) — Bas prowadzący do 1</strong><span>Często zastępuje 7° w zejściu <strong>1 → 5/7 → 6-</strong>.</span></div></div>
          <div class="song-cheat-row"><div><strong>♭7 (B♭) — Barwa rock / country</strong><span>Klasyczne zapożyczenie miksolidyjskie (<strong>1 – ♭7 – 4 – 1</strong>).</span></div></div>
          <div class="song-cheat-row"><div><strong>4- (Fm) — Subdominanta molowa</strong><span>Przejście <strong>4 → 4- → 1</strong> od razu dodaje melancholii.</span></div></div>
          <div class="song-cheat-row"><div><strong>2 (D-dur) — Dominanta wtrącona → 5</strong><span>Bez minusa durowa dwójka silnie ciągnie do <strong>5</strong> (D → G → C).</span></div></div>
        </div>

        <div class="article-highlight-box">
          <h4>Wypróbuj w interaktywnym diagramie</h4>
          <p>
            Otwórz <strong>narzędzie Nashville Number System</strong>, aby przeglądać 12 tonacji i odsłuchiwać stopnie, lub osobny <strong>Tłumacz kapodastra</strong> do przeliczania tonacji brzmiącej, progu i chwytów:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Otwórz narzędzie Nashville</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Otwórz tłumacz kapodastra</button>
        </div>
      </div>
    `,
    cs: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Studiová praxe a harmonie</span>
        <h2>Nashvillský číselný systém (Nashville Number System)</h2>
        <p class="article-lead">
          Představ si nahrávání: pět muzikantů slyší novou píseň úplně poprvé, za tři minuty si napíšou list s čísly jako <strong>1 – 5 – 6- – 4</strong> – a když zpěvák najednou zavolá <em>„Zkusme to o celý tón níž!“</em>, nikdo nezmění ani jedinou číslici. Přesně proto vznikl <strong>Nashville Number System</strong>.
        </p>

        <h3>1. Jak systém vznikl?</h3>
        <p>
          Kořeny systému leží v <strong>Nashvillu konce 50. let 20. století</strong> v okolí legendární <em>Music Row</em>:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. a The Jordanaires (konec 50. let):</strong> Jako doprovodní zpěváci Elvise Presleyho a bezpočtu country hvězd čelili Jordanaires každý den jiným zpěvákům a stále se měnícím tóninám. Aby čtyřhlasá pěvecká aranžmá bleskově přizpůsobil, začal Neal Matthews zapisovat harmonie ne pevnými písmeny, ale jednoduchými čísly stupňů stupnice.
          </li>
          <li>
            <strong>Charlie McCoy a studiové řemeslo (60. léta):</strong> Virtuos na foukací harmoniku a multiinstrumentalista <strong>Charlie McCoy</strong> princip na začátku 60. let převzal a rozvinul ho pro celé rytmické sekce (kytara, basa, klavír, pedal steel, bicí). V nabitých tříhodinových nahrávacích frekvencích studiové elity (známé jako <em>Nashville A-Team</em>) se často musely natočit tři až čtyři písně za termín – bez hotových partitur.
          </li>
          <li>
            <strong>Od tajného kódu ke světovému standardu:</strong> Protože jediný list s čísly funguje hned v libovolné tónině, dobyl systém už dávno nejen countryová studia, ale i popové, rockové, gospelové, chválové a koncertní kapely po celém světě.
          </li>
        </ul>

        <h3>2. Jak to funguje?</h3>
        <p>
          Základní myšlenka je překvapivě jednoduchá: místo absolutních názvů akordů (jako <em>G, C, D, Em</em>) napíšeš <strong>stupeň v durové stupnici</strong> arabskou číslicí od <strong>1 do 7</strong>. Úplně nahoře na listu stojí jen jednou požadovaná tónina (např. <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — Tři durové stupně (tónika, subdominanta, dominanta)</strong> <span>V základní podobě nemají žádnou značku navíc: v C dur jsou to <strong>C (1)</strong>, <strong>F (4)</strong> a <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — Tři mollové stupně</strong> <span>Malé minus (<strong>-</strong>) nebo <strong>m</strong> označuje moll: v C dur tedy <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> a <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — Zmenšený stupeň (nebo 5/7)</strong> <span>7. stupeň je od přírody zmenšený (v C dur: <strong>H°, mezinárodně B°</strong>). V popu a country se místo něj velmi často objevuje obrat <strong>5/7</strong> (G nad basovým tónem H)!</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Rozdíl oproti římským stupňům (I – V – vi – IV)</h4>
          <p>
            Hudebně znamenají <strong>I – V – vi – IV</strong> a <strong>1 – 5 – 6- – 4</strong> přesně totéž. Římské číslice pocházejí z klasické harmonie – v hektickém studiu se ale arabské číslice píšou rukou mnohem rychleji a na notovém pultu je hned rozeznáš i ze dvou metrů (nikdo si nesplete <code>4</code> a <code>6-</code>, zatímco <code>iv</code> a <code>vi</code> vypadají v pološeru podobně!).
          </p>
        </div>

        <h3>3. Nejdůležitější značky v zápisu (studiový těsnopis)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span> <span class="nns-legend-desc">Minus (nebo m) = mollový akord</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span> <span class="nns-legend-desc">Lomítko = akord nad jiným basovým tónem</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span> <span class="nns-legend-desc">Podtrženo = 2 akordy v jednom taktu (split bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span> <span class="nns-legend-desc">Kosočtverec = zahrát jednou a nechat doznít</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span> <span class="nns-legend-desc">Kroužek = zmenšený kvintakord</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span> <span class="nns-legend-desc">Push = předsunutý nástup (synkopa)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li>
            <strong>1 číslice = 1 celý takt:</strong> Když tam stojí <code>1  4  5  1</code>, má každý akord celý takt (většinou 4 doby).
          </li>
          <li>
            <strong>Podtržení = split bar (rozdělený takt):</strong> Když jsou dvě čísla podtržená společně (<u>4 &nbsp; 5</u>), dělí se o jeden takt (každé má 2 doby).
          </li>
          <li>
            <strong>Mollové písně ve studiu:</strong> Mnoho muzikantů v Nashvillu přemýšlí i u mollových písní od <em>paralelní durové stupnice</em>. Píseň v a moll pak bývá zapsaná pod „Key: C“ jako <strong>6- – 4 – 1 – 5</strong> – všechny navyklé číselné vzorce tak zůstanou hned po ruce.
          </li>
        </ul>

        <h3>4. Typické studiové barvy a akordy s jiným basem</h3>
        <p>
          Kromě 7 základních stupňů potkáš skoro v každém moderním zápisu country, popu nebo gospelu těchto šest studiových klasik (příklad v <strong>C dur</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1/3 (C/E) — První obrat s tercií v base</strong> <span>Spojuje <strong>1 → 1/3 → 4</strong> (C → C/E → F) nádherně plynulou basovou linkou (C → E → F).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4/5 (F/G) — Gospelový a popový průtah (zvuk 9sus4)</strong> <span>Před závěrečným akordem zní teple, vznášivě a ušlechtile – poznávací znamení tisíců balad 80. a 90. let.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5/7 (G/H) — Průchodný bas (H)</strong> <span>Ve studiu velmi často nahrazuje zmenšený 7° a přes klesající bas <strong>1 → 5/7 → 6-</strong> vede jemně dolů.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>♭7 (B / B♭) — Barva rocku a jižanského country</strong> <span>Vypůjčená z mixolydického modu (<strong>1 – ♭7 – 4 – 1</strong>, třeba v bezpočtu rockových hymen).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4- (Fm) — Mollová subdominanta</strong> <span>Krátká změna <strong>4 → 4- → 1</strong> (F → Fm → C) hned vykouzlí v refrénu teskné filmové emoce.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2 (D dur místo Dm) — Dominanta dominanty k 5</strong> <span>Když je durový akord na <strong>2</strong> zapsaný bez minusu, táhne velkou silou přímo do <strong>5</strong> (D → G → C).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Rovnou vyhledat v interaktivním diagramu</h4>
          <p>
            V <strong>nástroji Nashvillský číselný systém</strong> můžeš klepnout na kteroukoli z 12 tónin a hned si poslechnout všechny stupně – a v samostatném <strong>kapodastrovém překladači</strong> rovnou přepočítáš znějící tóninu, pražec a hmaty:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Otevřít nashvillský diagram</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Otevřít kapodastrový překladač</button>
        </div>
      </div>
    `,
    tr: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Stüdyo pratiği ve armoni</span>
        <h2>Nashville Sayı Sistemi (NNS)</h2>
        <p class="article-lead">
          Bir kayıt seansı hayal et: beş müzisyen bir şarkıyı ilk kez dinliyor, üç dakikada kâğıda <strong>1 – 5 – 6- – 4</strong> gibi rakamlar karalıyor ve solist <em>«Bir tam ton aşağı alalım!»</em> dediğinde kimse tek bir rakamı bile değiştirmiyor. İşte <strong>Nashville Sayı Sistemi</strong> tam bunun için doğdu.
        </p>

        <h3>1. Bu sistem nasıl doğdu?</h3>
        <p>
          Kökleri <strong>1950'lerin sonundaki Nashville'e</strong>, efsanevi <em>Music Row</em> stüdyolarına uzanır:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. ve The Jordanaires (50'lerin sonu):</strong> Elvis Presley ve country yıldızlarının vokal grubu olarak her gün vokal düzenlemelerini farklı şarkıcılara ve tonlara uyarlıyorlardı. Neal Matthews sabit harfler yerine akorları dizi derecelerinin rakamlarıyla not etmeye başladı.
          </li>
          <li>
            <strong>Charlie McCoy ve stüdyolar (60'lar):</strong> Çok enstrümanlı müzisyen <strong>Charlie McCoy</strong> bu fikri alıp tüm ritim bölümüne (gitar, bas, piyano, davul) uyarladı. Efsanevi <em>Nashville A-Team</em> 3 saatlik seanslarda önceden yazılmış nota olmadan art arda üç dört parça kaydediyordu.
          </li>
          <li>
            <strong>Stüdyo şifresinden dünya standardına:</strong> 12 tonun hepsinde anında çalıştığı için bugün tüm dünyada pop, rock, gospel ve canlı sahne gruplarında kullanılıyor.
          </li>
        </ul>

        <h3>2. Nasıl çalışır?</h3>
        <p>
          Sabit akor adları yerine <strong>majör dizinin 7 derecesini</strong> <strong>1'den 7'ye</strong> kadar numaralandırır ve tonu sayfanın tepesine tek bir kez yazarsın (örneğin <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — Üç majör akor (Tonik, Subdominant, Dominant)</strong>
              <span>Ek sembol gerekmez: Do majörde bunlar <strong>C (1)</strong>, <strong>F (4)</strong> ve <strong>G (5)</strong>'tir.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — Üç minör akor</strong>
              <span>Bir tire (<strong>-</strong>) veya <strong>m</strong> minör gösterir: Do majörde <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> ve <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — Eksik derece (veya 5/7)</strong>
              <span>7. derece eksiktir (Do tonunda <strong>B°</strong>), ama pop ve country'de çoğu zaman <strong>5/7</strong> (G/B) çevrimiyle değiştirilir.</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Roma rakamlarından farkı (I – V – vi – IV)</h4>
          <p>
            Armonik olarak birebir aynı anlama gelirler. Arap rakamlarını elle yazmak daha hızlıdır ve loş sahne ışığında nota sehpasından hatasız okunur (kimse <code>4</code> ile <code>6-</code>'yı karıştırmaz, oysa <code>iv</code> ile <code>vi</code> birbirine çok benzer).
          </p>
        </div>

        <h3>3. Bir chart'ın temel sembolleri (stüdyo kısaltmaları)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Tire (veya m) = minör akor</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Eğik çizgi = başka bas üzerinde akor</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Altı çizili = tek ölçüde 2 akor (Split Bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Baklava = tek kez vur ve tınlamaya bırak</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Küçük daire = eksik üçlü akor</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = erken giriş (senkop)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li><strong>1 rakam = 1 tam ölçü:</strong> Her rakam genellikle 4 vuruş sürer.</li>
          <li><strong>Minör parçalar:</strong> Pek çok stüdyo müzisyeni aynı kalıpları korumak için bunları ilgili majörden (<strong>6-</strong> ile başlayarak) yazar.</li>
        </ul>

        <h3>4. Stüdyo renkleri ve eğik çizgili (Slash) akorlar</h3>
        <p>
          7 diyatonik derecenin ötesinde bu altı çözüm stüdyoda her gün karşımıza çıkar (<strong>Do majör</strong> örnekleri):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row"><div><strong>1/3 (C/E) — Birinci çevrim</strong><span>Yükselen bir bas çizgisiyle <strong>1 → 1/3 → 4</strong> (C → C/E → F) akışını pürüzsüzce bağlar.</span></div></div>
          <div class="song-cheat-row"><div><strong>4/5 (F/G) — Gospel / pop askısı</strong><span><strong>1</strong>'e çözülmeden önce sıcak, askıda bir gerilim yaratır.</span></div></div>
          <div class="song-cheat-row"><div><strong>5/7 (G/B) — 1'e giden yeden bas</strong><span><strong>1 → 5/7 → 6-</strong> gibi klasik inişlerde çoğu zaman 7° yerine kullanılır.</span></div></div>
          <div class="song-cheat-row"><div><strong>♭7 (B♭) — Rock ve country rengi</strong><span>Klasik miksolidyen ödünçleme (<strong>1 – ♭7 – 4 – 1</strong>).</span></div></div>
          <div class="song-cheat-row"><div><strong>4- (Fm) — Minör subdominant</strong><span><strong>4 → 4- → 1</strong> geçişi anında melankolik bir nüans katar.</span></div></div>
          <div class="song-cheat-row"><div><strong>2 (D majör) — İkincil dominant → 5</strong><span>Tiresiz majör 2, doğrudan <strong>5</strong>'e doğru iter (D → G → C).</span></div></div>
        </div>

        <div class="article-highlight-box">
          <h4>Etkileşimli şemada canlı dene</h4>
          <p>
            12 tonun hepsini keşfetmek ve her dereceyi dinlemek için <strong>Nashville Sayı Sistemi aracını</strong> aç; ya da gerçek ton, perde ve akor şekillerini dönüştürmek için özel <strong>Kapo Çeviriciyi</strong> kullan:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Nashville aracını aç</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Kapo çeviriciyi aç</button>
        </div>
      </div>
    `,
    uk: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Студійна практика й гармонія</span>
        <h2>Система цифр Нешвілла (Nashville Number System)</h2>
        <p class="article-lead">
          Уявіть студійну сесію: п’ятеро музикантів уперше чують пісню, за три хвилини записують аркуш із цифрами на кшталт <strong>1 – 5 – 6- – 4</strong>, і коли вокаліст каже <em>«Спробуймо на тон нижче!»</em>, ніхто не виправляє жодної цифри. Саме для цього виникла <strong>Nashville Number System</strong>.
        </p>

        <h3>1. Як з’явилася ця система?</h3>
        <p>
          Її коріння — у <strong>Нешвіллі кінця 1950-х</strong>, на легендарній <em>Music Row</em>:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Ніл Метьюз-молодший і The Jordanaires (кінець 1950-х):</strong> Бек-вокалісти Елвіса Преслі та зірок кантрі щодня підлаштовували вокальні партії під раптові зміни тональностей. Ніл Метьюз почав позначати гармонію простими цифрами ступенів гами.
          </li>
          <li>
            <strong>Чарлі Маккой і студійні ритм-секції (1960-ті):</strong> Мультиінструменталіст <strong>Чарлі Маккой</strong> поширив цей запис на всю ритм-секцію (гітара, бас, фортепіано, ударні). Під час 3-годинних сесій легендарної <em>Nashville A-Team</em> записували по 3–4 пісні без готових нот.
          </li>
          <li>
            <strong>Від студійного коду до світового стандарту:</strong> Один аркуш одразу працює в усіх 12 тональностях, тому система поширилася в попі, році, госпелі та живих виступах у всьому світі.
          </li>
        </ul>

        <h3>2. Як вона працює?</h3>
        <p>
          Замість фіксованих назв акордів ви нумеруєте <strong>7 ступенів мажорної гами</strong> від <strong>1 до 7</strong>, а тональність зазначаєте один раз угорі (наприклад, <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — Три мажорні акорди (Тоніка, Субдомінанта, Домінанта)</strong>
              <span>Без додаткових знаків: у До мажорі це <strong>C (1)</strong>, <strong>F (4)</strong> і <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — Три мінорні акорди</strong>
              <span>Мінус (<strong>-</strong>) або <strong>m</strong> означає мінор: у До мажорі це <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> і <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — Зменшений ступінь (або 5/7)</strong>
              <span>7-й ступінь є зменшеним (у До: <strong>B°</strong>), але в попі й кантрі дуже часто використовують обернення <strong>5/7</strong> (G/B).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Арабські цифри проти римських (I – V – vi – IV)</h4>
          <p>
            Гармонійний зміст однаковий, але в студії арабські цифри швидше писати від руки й легше читати з відстані (ніхто не сплутає <code>4</code> і <code>6-</code>, тоді як <code>iv</code> та <code>vi</code> легко переплутати).
          </p>
        </div>

        <h3>3. Головні символи в чартах (студійні позначення)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Мінус (або m) = мінорний акорд</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Слеш = акорд на іншому басі</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Підкреслення = 2 акорди в одному такті (Split Bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Ромб = один удар і вільне звучання</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Кружечок = зменшений тризвук</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = випереджальний вступ (синкопа)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li><strong>1 цифра = 1 повний такт:</strong> Зазвичай 4 долі.</li>
          <li><strong>Мінорні пісні:</strong> У студіях їх часто записують відносно паралельного мажору (починаючи з <strong>6-</strong>).</li>
        </ul>

        <h3>4. Типові студійні барви й слеш-акорди</h3>
        <p>
          Крім 7 основних ступенів, у студійних чартах постійно трапляються ці шість прийомів (приклад у <strong>До мажорі</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row"><div><strong>1/3 (C/E) — Перше обернення</strong><span>Плавно поєднує <strong>1 → 1/3 → 4</strong> (C → C/E → F) висхідною басовою лінією.</span></div></div>
          <div class="song-cheat-row"><div><strong>4/5 (F/G) — Госпел-/поп-затримання</strong><span>Тепле «зависле» звучання перед розв’язанням у <strong>1</strong>.</span></div></div>
          <div class="song-cheat-row"><div><strong>5/7 (G/B) — Ввідний бас до 1</strong><span>Часто замінює 7° у спадному ході <strong>1 → 5/7 → 6-</strong>.</span></div></div>
          <div class="song-cheat-row"><div><strong>♭7 (B♭) — Рок- і кантрі-барва</strong><span>Міксолідійське запозичення (<strong>1 – ♭7 – 4 – 1</strong>).</span></div></div>
          <div class="song-cheat-row"><div><strong>4- (Fm) — Мінорна субдомінанта</strong><span>Перехід <strong>4 → 4- → 1</strong> миттєво додає теплої меланхолії.</span></div></div>
          <div class="song-cheat-row"><div><strong>2 (D мажор) — Подвійна домінанта → 5</strong><span>Без мінуса мажорна «2» енергійно тягне в <strong>5</strong> (D → G → C).</span></div></div>
        </div>

        <div class="article-highlight-box">
          <h4>Спробуйте наживо в інтерактивній діаграмі</h4>
          <p>
            Відкрийте <strong>інструмент Nashville Number System</strong>, щоб перемикати 12 тональностей і слухати ступені, або окремий <strong>Перекладач каподастра</strong> для перерахунку звучання, ладу й аплікатур:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Відкрити інструмент Nashville</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Відкрити перекладач каподастра</button>
        </div>
      </div>
    `,
    ur: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">اسٹوڈیو پریکٹس اور ہارمونی</span>
        <h2>نیش وِل نمبر سسٹم (Nashville Number System)</h2>
        <p class="article-lead">
          ایک اسٹوڈیو سیشن کا تصور کریں: پانچ موسیقار پہلی بار کوئی گانا سنتے ہیں، تین منٹ میں ایک صفحے پر <strong>1 – 5 – 6- – 4</strong> جیسے ہندسے لکھتے ہیں، اور جب گلوکار کہتا ہے <em>«آؤ ایک پورا سر نیچے گاتے ہیں!»</em> تو کسی کو ایک بھی ہندسہ نہیں بدلنا پڑتا۔ یہی <strong>نیش وِل نمبر سسٹم</strong> کا کمال ہے۔
        </p>

        <h3>1. یہ نظام کیسے شروع ہوا؟</h3>
        <p>
          اس کی جڑیں <strong>1950 کی دہائی کے آخر میں نیش وِل</strong> کی مشہور <em>Music Row</em> میں ہیں:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>نیل میتھیوز جونیئر اور دی جارڈنیئرز (1950 کی دہائی کے آخر میں):</strong> ایلوس پریسلے اور کنٹری گلوکاروں کے ساتھ بیکنگ ووکلز گاتے ہوئے روزانہ کی تبدیل کرنا پڑتی تھی۔ نیل میتھیوز نے فکسڈ حروف کے بجائے اسکیل کے ہندسوں سے کورڈ لکھنا شروع کیے۔
          </li>
          <li>
            <strong>چارلی مکائے اور اسٹوڈیو بینڈز (1960 کی دہائی):</strong> ملٹی انسٹرومینٹلسٹ <strong>چارلی مکائے</strong> نے اس طریقے کو پورے ردم سیکشن (گٹار، باس، پیانو، ڈرمز) کے لیے معیاری چارٹ کی شکل دی، جہاں مختصر سیشنز میں بغیر نوٹیشن شیٹ کے کئی گانے ریکارڈ کیے جاتے تھے۔
          </li>
          <li>
            <strong>اسٹوڈیو کوڈ سے عالمی معیار تک:</strong> ایک ہی چارٹ تمام 12 کیز میں فوراً کام کرتا ہے، اس لیے آج یہ پاپ، راک، گوسپل اور لائیو بینڈز میں دنیا بھر میں استعمال ہوتا ہے۔
          </li>
        </ul>

        <h3>2. یہ کیسے کام کرتا ہے؟</h3>
        <p>
          کورڈ کے مستقل ناموں کے بجائے میجر اسکیل کے <strong>7 درجات کو 1 سے 7</strong> تک نمبر دیے جاتے ہیں اور اوپر صرف ایک بار کی لکھی جاتی ہے (مثلاً <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — تین میجر کورڈز (ٹانک، سب ڈومیننٹ، ڈومیننٹ)</strong>
              <span>بغیر علامت کے: C میجر میں یہ <strong>C (1)</strong>، <strong>F (4)</strong> اور <strong>G (5)</strong> ہیں۔</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — تین مائنر کورڈز</strong>
              <span>مائنس (<strong>-</strong>) یا <strong>m</strong> مائنر کی علامت ہے: C میجر میں <strong>Dm (2-)</strong>، <strong>Em (3-)</strong> اور <strong>Am (6-)</strong>۔</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — ڈمنشڈ درجہ (یا 5/7)</strong>
              <span>ساتواں درجہ ڈمنشڈ ہوتا ہے (C میں <strong>B°</strong>)، لیکن پاپ اور کنٹری میں اکثر <strong>5/7</strong> (G/B) استعمال ہوتا ہے۔</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>عربی ہندسے بمقابلہ رومن ہندسے (I – V – vi – IV)</h4>
          <p>
            موسیقی کے لحاظ سے دونوں کا مطلب بالکل ایک ہے، لیکن اسٹوڈیو میں عربی ہندسے ہاتھ سے تیزی سے لکھے جا سکتے ہیں اور دور سے بغیر غلطی پڑھے جا سکتے ہیں۔
          </p>
        </div>

        <h3>3. چارٹ کی اہم علامات (اسٹوڈیو مختصر علامات)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">مائنس (یا m) = مائنر کورڈ</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">سلیش = متبادل باس نوٹ پر کورڈ</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">انڈر لائن = ایک بار میں 2 کورڈز (Split Bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">ڈائمنڈ = ایک بار بجا کر گونجنے دیں</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">دائرہ = ڈمنشڈ ٹرائڈ</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">پُش = سنکوپیشن کے ساتھ پیشگی آغاز</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li><strong>1 ہندسہ = 1 پورا بار:</strong> عام طور پر 4 بیٹس۔</li>
          <li><strong>مائنر گانے:</strong> اسٹوڈیو میں اکثر انہیں متوازی میجر کے حوالے سے (<strong>6-</strong> سے شروع کر کے) لکھا جاتا ہے۔</li>
        </ul>

        <h3>4. عام اسٹوڈیو رنگ اور سلیش کورڈز</h3>
        <p>
          بنیادی 7 درجات کے علاوہ یہ چھ اسٹوڈیو کورڈز جدید کنٹری، پاپ اور گوسپل چارٹس میں بار بار آتے ہیں (مثال <strong>C میجر</strong> میں):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row"><div><strong>1/3 (C/E) — تیسرے باس پر پہلا درجہ</strong><span><strong>1 → 1/3 → 4</strong> (C → C/E → F) کو رواں باس لائن سے جوڑتا ہے۔</span></div></div>
          <div class="song-cheat-row"><div><strong>4/5 (F/G) — گوسپل/پاپ سسپنشن</strong><span><strong>1</strong> پر ختم ہونے سے پہلے خوبصورت اور گرم تناؤ پیدا کرتا ہے۔</span></div></div>
          <div class="song-cheat-row"><div><strong>5/7 (G/B) — 1 کی طرف لیڈنگ ٹون باس</strong><span>اکثر 7° کی جگہ <strong>1 → 5/7 → 6-</strong> میں استعمال ہوتا ہے۔</span></div></div>
          <div class="song-cheat-row"><div><strong>⁦♭7⁩ (B♭) — راک اور کنٹری رنگ</strong><span>مکسولیڈین انداز (<strong>1 – ⁦♭7⁩ – 4 – 1</strong>) کے لیے مشہور۔</span></div></div>
          <div class="song-cheat-row"><div><strong>4- (Fm) — مائنر سب ڈومیننٹ</strong><span><strong>4 → 4- → 1</strong> فوری جذباتی گہرائی لاتا ہے۔</span></div></div>
          <div class="song-cheat-row"><div><strong>2 (D میجر) — ثانوی ڈومیننٹ → 5</strong><span>مائنس کے بغیر میجر 2 سیدھا <strong>5</strong> کی طرف کھینچتا ہے (D → G → C)۔</span></div></div>
        </div>

        <div class="article-highlight-box">
          <h4>انٹرایکٹو ڈایاگرام میں براہِ راست آزمائیں</h4>
          <p>
            <strong>نیش وِل نمبر سسٹم ٹول</strong> کھول کر تمام 12 کیز اور کورڈز سنیں، اور علیحدہ <strong>کیپو ٹرانسلیٹر</strong> میں اصل کی، فریٹ اور گٹار شیپس کو فوراً تبدیل کریں:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ نیش وِل ٹول کھولیں</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ کیپو ٹرانسلیٹر کھولیں</button>
        </div>
      </div>
    `,
    ar: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">ممارسة الاستوديو والهارمونية</span>
        <h2>نظام أرقام ناشفيل (NNS)</h2>
        <p class="article-lead">
          تخيّل جلسة تسجيل: يسمع خمسة موسيقيين أغنية لأول مرة في حياتهم، فيدوّنون صفحة واحدة من الأرقام مثل <strong>1 – 5 – 6- – 4</strong> خلال ثلاث دقائق — وحين يقول المغنّي <em>«لنخفضها درجة كاملة!»</em>، لا يغيّر أحد رقماً واحداً. هذا هو سحر <strong>نظام أرقام ناشفيل</strong>.
        </p>

        <h3>1. كيف بدأ؟</h3>
        <p>
          وُلد النظام في <strong>أواخر خمسينيات القرن العشرين في ناشفيل</strong> على طول شارع <em>Music Row</em> الشهير:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>نيل ماثيوز جونيور وفرقة The Jordanaires (أواخر الخمسينيات):</strong> مرافقة إلفيس بريسلي وعشرات نجوم الكانتري كانت تعني تكييف الهارمونيات الصوتية مع مغنّين مختلفين وتغييرات سلم مفاجئة كل يوم. فبدأ نيل ماثيوز بكتابة درجات التآلفات كأرقام سلم بسيطة بدلاً من أسماء الحروف الثابتة.
          </li>
          <li>
            <strong>تشارلي ماكوي وقسم إيقاع الاستوديو (الستينيات):</strong> التقط عازف الهارمونيكا المتعدد الآلات <strong>تشارلي ماكوي</strong> الفكرة وطوّرها إلى لغة خرائط كاملة لأقسام الإيقاع (الجيتار، الباس، البيانو، البيدال ستيل، الطبول). وفي جلسات مدتها 3 ساعات فقط، كان عازفو ناشفيل الأسطوريون (<em>Nashville A-Team</em>) يسجلون ثلاث أو أربع أغانٍ في الجلسة بلا أي نوتة مطبوعة.
          </li>
          <li>
            <strong>من اختصار استوديو إلى معيار عالمي:</strong> لأن ورقة واحدة تعمل فوراً في جميع السلالم الـ 12، انتشر النظام بعيداً عن الكانتري إلى البوب والروك والغوسبل وفرق الحفلات حول العالم.
          </li>
        </ul>

        <h3>2. كيف يعمل؟</h3>
        <p>
          بدلاً من كتابة حروف تآلفات ثابتة (مثل <em>G, C, D, Em</em>)، ترقّم <strong>درجات السلم الكبير السبع</strong> من <strong>1 إلى 7</strong>. ويُكتب السلم مرة واحدة فقط في أعلى الصفحة (مثلاً <strong>السلم: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — التآلفات الكبيرة الثلاثة (القرار، تحت المسيطرة، المسيطرة)</strong>
              <span>تُكتب كأرقام عادية: في دو الكبير تعني <strong>C (1)</strong> و <strong>F (4)</strong> و <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — التآلفات الصغيرة الثلاثة</strong>
              <span>علامة الناقص (<strong>-</strong>) أو <strong>m</strong> تشير إلى الصغير: في دو الكبير <strong>Dm (2-)</strong> و <strong>Em (3-)</strong> و <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — الدرجة الناقصة (أو 5/7)</strong>
              <span>الدرجة السابعة ناقصة بطبيعتها (في دو الكبير: <strong>B°</strong>). وفي البوب والكانتري، تستخدم الاستوديوهات غالباً التآلف المقلوب الأول <strong>5/7</strong> (G/B) بدلاً منها.</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>الأرقام مقابل الأرقام الرومانية (I – V – vi – IV)</h4>
          <p>
            المعنى الهارموني متطابق تماماً: <strong>I – V – vi – IV</strong> و <strong>1 – 5 – 6- – 4</strong> تصفان التآلفات نفسها بالضبط. لكن الأرقام العربية (1، 2، 3…) تنتصر في وتيرة الاستوديو السريعة — فهي أسرع في الكتابة باليد ولا يُخطأ في قراءتها على حامل نوتة خافت الإضاءة (لا أحد يخلط بين <code>4</code> و <code>6-</code>، بينما تبدو <code>iv</code> و <code>vi</code> بخط اليد متشابهتين بشكل خطير).
          </p>
        </div>

        <h3>3. رموز الخرائط الأساسية (اختصارات الاستوديو)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">ناقص (أو m) = تآلف صغير</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">شرطة مائلة = تآلف فوق نغمة باس بديلة</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">تحته خط = تآلفان يتقاسمان مازورة واحدة</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">معيّن = ضربة واحدة وتركها ترنّ</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">دائرة = تآلف ثلاثي ناقص</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">دفع (Push) = استباق النبضة (سنكوب)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li>
            <strong>رقم واحد = مازورة كاملة:</strong> كتابة <code>1  4  5  1</code> تمنح كل تآلف مازورة كاملة (عادةً 4 نبضات).
          </li>
          <li>
            <strong>خط سفلي = مازورة مقسّمة:</strong> رقمان تحتهما خط مشترك (<u>4 &nbsp; 5</u>) يتقاسمان مازورة واحدة (نبضتان لكل منهما).
          </li>
          <li>
            <strong>الأغاني الصغيرة في نظام NNS:</strong> لا يزال كثير من عازفي ناشفيل يكتبون الأغاني ذات السلم الصغير نسبةً إلى <em>السلم الكبير الموازي</em>. فأغنية في لا الصغير تُكتب غالباً تحت «السلم: C» هكذا: <strong>6- – 4 – 1 – 5</strong> لتبقى الأنماط البصرية المألوفة كما هي.
          </li>
        </ul>

        <h3>4. ألوان الاستوديو الشائعة وتآلفات الباس البديل (Slash Chords)</h3>
        <p>
          إلى جانب التآلفات الدياتونية السبعة، تظهر هذه الألوان الستة يومياً في خرائط الكانتري والبوب والغوسبل الحديثة (معروضة في <strong>دو الكبير</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1/3 (C/E) — مسيرة باس بالانقلاب الأول</strong>
              <span>يربط بسلاسة بين <strong>1 → 1/3 → 4</strong> (C → C/E → F) بخط باس لحني صاعد (C → E → F).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4/5 (F/G) — تعليق الغوسبل والبوب (9sus4)</strong>
              <span>توتر دافئ وعائم قبيل العودة إلى القرار — بصمة شهيرة في أغاني البوب والسول الهادئة.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5/7 (G/B) — باس النغمة الحساسة نحو 1</strong>
              <span>يحلّ غالباً محل 7° الناقص في الفرق، ويقود مسيرات هابطة كلاسيكية مثل <strong>1 → 5/7 → 6-</strong>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>⁦♭7⁩ (B♭) — تآلف مستعار من الروك والكانتري الجنوبي</strong>
              <span>مستعار من النمط الميكسوليدي (<strong>1 – ⁦♭7⁩ – 4 – 1</strong>)، يمنح ثقة واندفاعاً فورياً.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4- (Fm) — تحت المسيطرة الصغير</strong>
              <span>الانتقال <strong>4 → 4- → 1</strong> (F → Fm → C) يمنح دفئاً سينمائياً حلواً ومُرّاً.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2 (ري كبير بدلاً من Dm) — دومينانت ثانوي ← 5</strong>
              <span>عندما يُكتب بلا علامة ناقص، يميل <strong>2</strong> الكبير بلهفة نحو تآلف <strong>5</strong> (D → G → C).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>استكشفه مباشرةً في المخطط التفاعلي</h4>
          <p>
            في <strong>أداة نظام أرقام ناشفيل</strong>، انقر أيّاً من السلالم الـ 12 واعزف كل درجة — واستخدم <strong>مترجم الكابو</strong> المستقل لتحويل السلم المسموع وموضع الكابو وأشكال التآلفات مباشرةً:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ فتح أداة مخطط ناشفيل</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ فتح مترجم الكابو</button>
        </div>
      </div>
    `,
    sv: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Studiopraktik &amp; harmonilära</span>
        <h2>Nashvillesystemet (Nashville Number System)</h2>
        <p class="article-lead">
          Tänk dig en inspelning: fem musiker hör en ny låt för allra första gången och skriver på tre minuter ner ett blad med siffror som <strong>1 – 5 – 6- – 4</strong>. När sångaren spontant ropar <em>”Vi testar en helton lägre!”</em> behöver ingen ändra en enda siffra. Just därför uppfanns <strong>Nashville Number System</strong>.
        </p>

        <h3>1. Hur kom systemet till?</h3>
        <p>
          Systemet har sina rötter i <strong>Nashville i slutet av 1950-talet</strong>, runt den legendariska <em>Music Row</em>:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. &amp; The Jordanaires (slutet av 1950-talet):</strong> Som körsångare åt Elvis Presley och otaliga countrystjärnor mötte The Jordanaires varje dag nya sångare och tonarter som ändrades hela tiden. För att blixtsnabbt kunna anpassa fyrstämmiga sångarrangemang började Neal Matthews skriva harmonierna som enkla siffror för skalstegen i stället för fasta bokstäver.
          </li>
          <li>
            <strong>Charlie McCoy &amp; studiohantverket (1960-talet):</strong> Munspelsvirtuosen och multiinstrumentalisten <strong>Charlie McCoy</strong> tog över principen i början av 1960-talet och utvecklade den för hela kompgrupper (gitarr, bas, piano, pedal steel, trummor). På studioelitens tätt schemalagda tretimmarspass (gruppen kallades <em>Nashville A-Team</em>) skulle ofta tre till fyra låtar spelas in per tillfälle, utan färdiga partitur.
          </li>
          <li>
            <strong>Från hemlig kod till världsstandard:</strong> Eftersom ett enda sifferblad fungerar direkt i vilken tonart som helst har systemet för länge sedan erövrat inte bara countrystudior utan även pop-, rock-, gospel-, lovsångs- och liveband i hela världen.
          </li>
        </ul>

        <h3>2. Hur fungerar det?</h3>
        <p>
          Grundidén är förbluffande enkel: i stället för absoluta ackordnamn (som <em>G, C, D, Em</em>) skriver du <strong>steget i durskalan</strong> som en arabisk siffra från <strong>1 till 7</strong>. Högst upp på bladet står den önskade tonarten en enda gång (t.ex. <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 – de tre durstegen (tonika, subdominant, dominant)</strong>
              <span>Har inget extra tecken i grundformen: i C-dur är de <strong>C (1)</strong>, <strong>F (4)</strong> och <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- – de tre mollstegen</strong>
              <span>Ett litet minus (<strong>-</strong>) eller <strong>m</strong> markerar moll: i C-dur alltså <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> och <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° – det förminskade steget (eller 5/7)</strong>
              <span>Det 7:e steget är av naturen förminskat (i C-dur: <strong>B°</strong>). I pop och country dyker i stället omvändningen <strong>5/7</strong> (G över bastonen B) upp extremt ofta!</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Skillnaden mot romerska siffror (I – V – vi – IV)</h4>
          <p>
            Musikaliskt betyder <strong>I – V – vi – IV</strong> och <strong>1 – 5 – 6- – 4</strong> exakt samma sak. Romerska siffror kommer från klassisk harmonilära, men i den stressiga studion går arabiska siffror mycket snabbare att skriva för hand och är lätta att skilja åt på två meters avstånd (ingen blandar ihop <code>4</code> och <code>6-</code>, medan <code>iv</code> och <code>vi</code> ser lika ut i halvmörkret!).
          </p>
        </div>

        <h3>3. De viktigaste tecknen (studions kortskrift)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Minus (eller m) = mollackord</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Snedstreck = ackord över en annan baston</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Understruket = 2 ackord i en takt (split bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Diamant = slå an en gång &amp; låt klinga ut</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Cirkel = förminskad treklang</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = tidigarelagd insats (synkop)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li>
            <strong>1 siffra = 1 hel takt:</strong> Står det <code>1 4 5 1</code> får varje ackord en hel takt (oftast 4 slag).
          </li>
          <li>
            <strong>Understrykning = split bar (delad takt):</strong> Står två siffror understrukna tillsammans (<u>4 &nbsp; 5</u>) delar de på en takt (2 slag var).
          </li>
          <li>
            <strong>Mollåtar i studion:</strong> Många musiker i Nashville tänker utifrån den <em>parallella durskalan</em> även i mollåtar. En låt i a-moll står då ofta under ”Key: C” som <strong>6- – 4 – 1 – 5</strong>. Då går alla invanda siffermönster att använda direkt.
          </li>
        </ul>

        <h3>4. Typiska studiofärger &amp; slashackord</h3>
        <p>
          Utöver de 7 grundstegen möter du de här sex studioklassikerna i nästan varje modernt country-, pop- eller gospelblad (exempel i <strong>C-dur</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1/3 (C/E) – första omvändningen med tersen i basen</strong>
              <span>Binder ihop <strong>1 → 1/3 → 4</strong> (C → C/E → F) med en härligt flytande baslinje (C → E → F).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4/5 (F/G) – förhållningen i gospel &amp; pop (9sus4-klang)</strong>
              <span>Låter varmt, svävande och elegant före slutackordet. Kännetecknet för tusentals ballader från 80- och 90-talet.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5/7 (G/B) – genomgångsbas (b)</strong>
              <span>Ersätter mycket ofta den förminskade 7° i studion och leder mjukt nedåt med den fallande basen <strong>1 → 5/7 → 6-</strong>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>♭7 (B♭) – rock- &amp; southernfärg</strong>
              <span>Lånad från mixolydisk (t.ex. <strong>1 – ♭7 – 4 – 1</strong> som i otaliga rockhymner).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4- (Fm) – mollsubdominanten</strong>
              <span>Ett kort byte <strong>4 → 4- → 1</strong> (F → Fm → C) trollar genast in vemodig filmkänsla i refrängen.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2 (D-dur i stället för Dm) – växeldominant till 5</strong>
              <span>Skrivs det 2:a steget utan minus, som durackord, drar det med full fart rakt in i <strong>5</strong> (D → G → C).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Slå upp direkt i det interaktiva diagrammet</h4>
          <p>
            I <strong>Nashvilleverktyget</strong> kan du trycka på vilken som helst av de 12 tonarterna och lyssna på alla steg direkt. I den fristående <strong>Capoöversättaren</strong> räknar du om klingande tonart, band och ackordgrepp:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Öppna Nashvilleverktyget</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Öppna Capoöversättaren</button>
        </div>
      </div>
    `,
    el: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Πράξη στο στούντιο και αρμονία</span>
        <h2>Το σύστημα αριθμών του Νάσβιλ (NNS)</h2>
        <p class="article-lead">
          Φαντάσου μια ηχογράφηση: πέντε μουσικοί ακούν ένα τραγούδι για πρώτη φορά, γράφουν μέσα σε τρία λεπτά μία σελίδα με αριθμούς όπως <strong>1 – 5 – 6- – 4</strong>, και όταν η τραγουδίστρια λέει <em>«Πάμε έναν τόνο πιο κάτω!»</em>, κανείς δεν αλλάζει ούτε ένα ψηφίο. Αυτή είναι η μαγεία του <strong>συστήματος αριθμών του Νάσβιλ</strong>.
        </p>

        <h3>1. Πώς ξεκίνησε;</h3>
        <p>
          Το σύστημα γεννήθηκε στο <strong>Νάσβιλ στα τέλη της δεκαετίας του 1950</strong>, στη διάσημη <em>Music Row</em>:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. και The Jordanaires (τέλη δεκαετίας του 1950):</strong> Συνόδευαν τον Elvis Presley και αμέτρητα αστέρια της κάντρι και έπρεπε κάθε μέρα να προσαρμόζουν τις φωνές σε άλλους τραγουδιστές και σε αλλαγές τονικότητας της τελευταίας στιγμής. Ο Neal Matthews άρχισε να γράφει τις συγχορδίες ως απλούς αριθμούς βαθμίδων και όχι με σταθερά γράμματα.
          </li>
          <li>
            <strong>Charlie McCoy και η ρυθμική ομάδα των στούντιο (δεκαετία του 1960):</strong> Ο δεξιοτέχνης της φυσαρμόνικας και πολυοργανίστας <strong>Charlie McCoy</strong> πήρε την ιδέα και την εξέλιξε σε ολόκληρη γλώσσα για ρυθμικές ομάδες (κιθάρα, μπάσο, πιάνο, pedal steel, ντραμς). Σε σφιχτές ηχογραφήσεις 3 ωρών οι θρυλικοί μουσικοί των στούντιο του Νάσβιλ (η <em>Nashville A-Team</em>) έγραφαν συχνά τρία ή τέσσερα τραγούδια χωρίς ούτε μία τυπωμένη παρτιτούρα.
          </li>
          <li>
            <strong>Από σημείωση στούντιο σε παγκόσμιο πρότυπο:</strong> Επειδή ένα φύλλο λειτουργεί αμέσως και στις 12 τονικότητες, το σύστημα ξεπέρασε την κάντρι και απλώθηκε σε ποπ, ροκ, γκόσπελ, εκκλησιαστική μουσική και μπάντες σε περιοδεία σε όλο τον κόσμο.
          </li>
        </ul>

        <h3>2. Πώς λειτουργεί;</h3>
        <p>
          Αντί για σταθερά γράμματα συγχορδιών (όπως <em>G, C, D, Em</em>) αριθμείς τις <strong>7 βαθμίδες της μείζονας κλίμακας</strong> από το <strong>1 ως το 7</strong>. Η τονικότητα γράφεται μόνο μία φορά στην κορυφή της σελίδας (π.χ. <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5: οι τρεις μείζονες συγχορδίες (τονική, υποδεσπόζουσα, δεσπόζουσα)</strong>
              <span>Γράφονται ως σκέτοι αριθμοί: στη Ντο μείζονα είναι <strong>C (1)</strong>, <strong>F (4)</strong> και <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6-: οι τρεις ελάσσονες συγχορδίες</strong>
              <span>Ένα μείον (<strong>-</strong>) ή ένα <strong>m</strong> δείχνει την ελάσσονα: στη Ντο μείζονα <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> και <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7°: η ελαττωμένη βαθμίδα (ή 5/7)</strong>
              <span>Η 7η βαθμίδα είναι από τη φύση της ελαττωμένη (στη Ντο μείζονα: <strong>B°</strong>). Στην ποπ και στην κάντρι τα στούντιο προτιμούν συχνά τη συγχορδία σε πρώτη αναστροφή <strong>5/7</strong> (G/B).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Αριθμοί και λατινικά νούμερα (I – V – vi – IV)</h4>
          <p>
            Η αρμονική σημασία είναι ίδια: <strong>I – V – vi – IV</strong> και <strong>1 – 5 – 6- – 4</strong> περιγράφουν τις ίδιες ακριβώς συγχορδίες. Στη γρήγορη ζωή του στούντιο κερδίζουν οι αραβικοί αριθμοί. Γράφονται πιο γρήγορα με το χέρι και διαβάζονται χωρίς λάθος σε ένα μισοσκότεινο αναλόγιο (κανείς δεν μπερδεύει το <code>4</code> με το <code>6-</code>, ενώ το χειρόγραφο <code>iv</code> μοιάζει επικίνδυνα με το <code>vi</code>).
          </p>
        </div>

        <h3>3. Τα βασικά σύμβολα (στενογραφία του στούντιο)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Μείον (ή m) = ελάσσονα συγχορδία</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Κάθετος = συγχορδία με άλλο μπάσο</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Υπογράμμιση = 2 συγχορδίες στο ίδιο μέτρο (split bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Ρόμβος = χτύπα μία φορά και άσε να ηχεί</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Κύκλος = ελαττωμένη τρίφωνη</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = πρόωρος χτύπος (συγκοπή)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li>
            <strong>Ένας αριθμός = ένα ολόκληρο μέτρο:</strong> Το <code>1 4 5 1</code> δίνει σε κάθε συγχορδία ένα ολόκληρο μέτρο (συνήθως 4 χτύπους).
          </li>
          <li>
            <strong>Υπογράμμιση = μοιρασμένο μέτρο:</strong> Δύο αριθμοί υπογραμμισμένοι μαζί (<u>4 &nbsp; 5</u>) μοιράζονται ένα μέτρο (2 χτύποι ο καθένας).
          </li>
          <li>
            <strong>Τραγούδια σε ελάσσονα στο NNS:</strong> Πολλοί μουσικοί του Νάσβιλ γράφουν και τα ελάσσονα τραγούδια σε σχέση με τη <em>σχετική μείζονα</em>. Ένα τραγούδι σε Λα ελάσσονα γράφεται συχνά κάτω από το «Key: C» ως <strong>6- – 4 – 1 – 5</strong>, ώστε να μένουν ίδια τα γνωστά μοτίβα.
          </li>
        </ul>

        <h3>4. Συνηθισμένα χρώματα του στούντιο και συγχορδίες με κάθετο</h3>
        <p>
          Πέρα από τις 7 διατονικές συγχορδίες, αυτά τα έξι βασικά του στούντιο εμφανίζονται κάθε μέρα σε φύλλα κάντρι, ποπ και γκόσπελ (εδώ σε <strong>Ντο μείζονα</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1/3 (C/E): πρώτη αναστροφή με μπάσο που περπατά</strong>
              <span>Ενώνει ομαλά <strong>1 → 1/3 → 4</strong> (C → C/E → F) με μελωδικό μπάσο προς τα πάνω (ντο → μι → φα).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4/5 (F/G): γκόσπελ και ποπ καθυστέρηση (9sus4)</strong>
              <span>Ζεστή, αιωρούμενη ένταση λίγο πριν από τη λύση, σήμα κατατεθέν σε κλασικές μπαλάντες ποπ και soul.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5/7 (G/B): προσαγωγέας στο μπάσο προς το 1</strong>
              <span>Στις μπάντες αντικαθιστά συχνά την ελαττωμένη 7° και οδηγεί κλασικές καθόδους όπως <strong>1 → 5/7 → 6-</strong>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>♭7 (B♭): δανεική συγχορδία από το ροκ και την κάντρι του Νότου</strong>
              <span>Δανεική από τον μιξολύδιο (<strong>1 – ♭7 – 4 – 1</strong>), δίνει αμέσως τσαμπουκά και ώθηση.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4- (Fm): ελάσσονα υποδεσπόζουσα</strong>
              <span>Η κίνηση <strong>4 → 4- → 1</strong> (F → Fm → C) δίνει γλυκόπικρη, κινηματογραφική ζεστασιά.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2 (D αντί για Dm): παρενθετική δεσπόζουσα → 5</strong>
              <span>Χωρίς το μείον, η μείζονα <strong>2</strong> γέρνει ανυπόμονα προς τη συγχορδία <strong>5</strong> (D → G → C).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Εξερεύνησέ το ζωντανά στο διαδραστικό διάγραμμα</h4>
          <p>
            Στο <strong>σύστημα αριθμών του Νάσβιλ</strong> διάλεξε μία από τις 12 τονικότητες και παίξε κάθε βαθμίδα. Με τον ξεχωριστό <strong>μεταφραστή καποτάστο</strong> μετατρέπεις άμεσα τονικότητα που ακούγεται, τάστο του καποτάστο και σχήματα συγχορδιών:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Άνοιξε το διάγραμμα του Νάσβιλ</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Άνοιξε τον μεταφραστή καποτάστο</button>
        </div>
      </div>
    `,
    fi: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Studiokäytäntö ja harmonia</span>
        <h2>Nashvillen numerojärjestelmä (NNS)</h2>
        <p class="article-lead">
          Kuvittele äänityssessio: viisi muusikkoa kuulee kappaleen ensimmäistä kertaa ja kirjoittaa kolmessa minuutissa yhden sivun numeroita kuten <strong>1 – 5 – 6- – 4</strong>. Ja kun laulaja sanoo <em>”Lasketaan kokosävelaskel!”</em>, kenenkään ei tarvitse muuttaa yhtäkään numeroa. Se on <strong>Nashvillen numerojärjestelmän</strong> taika.
        </p>

        <h3>1. Miten se alkoi?</h3>
        <p>
          Järjestelmä syntyi <strong>Nashvillessa 1950-luvun lopulla</strong> kuuluisan <em>Music Row</em>’n varrella:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. ja The Jordanaires (1950-luvun loppu):</strong> Elvis Presleyn ja lukemattomien country-tähtien taustalaulajina yhtye sovitti lauluharmoniansa joka päivä eri laulajille ja viime hetken sävellajinvaihdoksiin. Neal Matthews alkoi kirjoittaa sointujen asteet pelkkinä asteikon numeroina kiinteiden kirjainten sijaan.
          </li>
          <li>
            <strong>Charlie McCoy ja studion rytmiryhmä (1960-luku):</strong> Huuliharppuvirtuoosi ja monisoittaja <strong>Charlie McCoy</strong> tarttui ideaan ja kehitti siitä kokonaisen merkintätavan rytmiryhmälle (kitara, basso, piano, pedal steel, rummut). Tiukoissa kolmen tunnin sessioissa Nashvillen legendaariset studiomuusikot (<em>Nashville A-Team</em>) äänittivät usein kolme tai neljä kappaletta ilman yhtään painettua nuottia.
          </li>
          <li>
            <strong>Studion pikakirjoituksesta maailmanlaajuiseksi käytännöksi:</strong> Koska yksi lappu toimii heti kaikissa 12 sävellajissa, järjestelmä levisi countrysta popiin, rockiin, gospeliin, seurakuntamusiikkiin ja kiertueorkestereihin ympäri maailmaa.
          </li>
        </ul>

        <h3>2. Miten se toimii?</h3>
        <p>
          Kiinteiden sointukirjainten (kuten <em>G, C, D, Em</em>) sijaan numeroit <strong>duuriasteikon 7 astetta</strong> numeroilla <strong>1–7</strong>. Sävellaji kirjoitetaan vain kerran sivun yläreunaan (esim. <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 – kolme duurisointua (toonika, subdominantti, dominantti)</strong>
              <span>Kirjoitetaan pelkkinä numeroina: C-duurissa ne ovat <strong>C (1)</strong>, <strong>F (4)</strong> ja <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- – kolme mollisointua</strong>
              <span>Miinusmerkki (<strong>-</strong>) tai <strong>m</strong> tarkoittaa mollia: C-duurissa <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> ja <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° – vähennetty aste (tai 5/7)</strong>
              <span>7. aste on luonnostaan vähennetty (C-duurissa: <strong>H°</strong>). Popissa ja countryssa studiot käyttävät sen sijaan usein 1. käännöstä kauttaviivasointuna <strong>5/7</strong> (G/H).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Numerot ja roomalaiset numerot (I – V – vi – IV)</h4>
          <p>
            Harmoninen merkitys on sama: <strong>I – V – vi – IV</strong> ja <strong>1 – 5 – 6- – 4</strong> kuvaavat täsmälleen samoja sointuja. Arabialaiset numerot voittavat studion kiireessä – ne on nopeampi kirjoittaa käsin, ja ne erottuvat hämärässäkin nuottitelineeltä (kukaan ei sekoita merkkejä <code>4</code> ja <code>6-</code>, mutta käsin kirjoitetut <code>iv</code> ja <code>vi</code> näyttävät vaarallisen samanlaisilta).
          </p>
        </div>

        <h3>3. Tärkeimmät merkit (studion pikakirjoitus)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Miinus (tai m) = mollisointu</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Kauttaviiva = sointu toisen bassosävelen päällä</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Alleviivaus = 2 sointua samassa tahdissa</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Vinoneliö = soita kerran ja anna soida</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Ympyrä = vähennetty kolmisointu</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = ennakoitu isku (synkooppi)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li>
            <strong>Yksi numero = yksi kokonainen tahti:</strong> Merkintä <code>1 4 5 1</code> antaa jokaiselle soinnulle kokonaisen tahdin (yleensä 4 iskua).
          </li>
          <li>
            <strong>Alleviivaus = jaettu tahti:</strong> Kaksi yhdessä alleviivattua numeroa (<u>4 &nbsp; 5</u>) jakaa yhden tahdin (2 iskua kummallekin).
          </li>
          <li>
            <strong>Mollikappaleet NNS:ssä:</strong> Monet Nashvillen muusikot kirjoittavat mollikappaleetkin suhteessa <em>rinnakkaisduuriin</em>. A-mollissa oleva kappale kirjoitetaan usein merkinnällä ”Key: C” muodossa <strong>6- – 4 – 1 – 5</strong>, jotta tutut kuviot säilyvät.
          </li>
        </ul>

        <h3>4. Studion yleiset värit ja kauttaviivasoinnut</h3>
        <p>
          Seitsemän diatonisen soinnun lisäksi nämä kuusi vakiosointua näkyvät joka päivä countryn, popin ja gospelin lapuissa (tässä <strong>C-duurissa</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1/3 (C/E) – 1. käännös, basso kulkee</strong>
              <span>Yhdistää kulun <strong>1 → 1/3 → 4</strong> (C → C/E → F) sulavasti melodisella nousevalla bassolla (C → E → F).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4/5 (F/G) – gospelin ja popin pidätys (9sus4)</strong>
              <span>Lämmin, leijuva jännite juuri ennen kotiinpaluuta – klassisten pop- ja soulballadien tunnusmerkki.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5/7 (G/H) – johtosävel bassossa kohti 1:tä</strong>
              <span>Korvaa bändeissä usein vähennetyn 7°:n ja kuljettaa klassisia laskevia bassoja kuten <strong>1 → 5/7 → 6-</strong>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>♭7 (B) – rockin ja etelän countryn lainasointu</strong>
              <span>Lainattu miksolyydisestä (<strong>1 – ♭7 – 4 – 1</strong>), antaa heti asennetta ja nostetta.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4- (Fm) – mollisubdominantti</strong>
              <span>Kulku <strong>4 → 4- → 1</strong> (F → Fm → C) tuo haikeaa, elokuvallista lämpöä.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2 (D-duuri Dm:n sijaan) – välidominantti → 5</strong>
              <span>Ilman miinusmerkkiä kirjoitettu duurimuotoinen <strong>2</strong> pyrkii voimakkaasti <strong>5</strong>-soinnulle (D → G → C).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Kokeile itse vuorovaikutteisessa kaaviossa</h4>
          <p>
            <strong>Nashvillen numerojärjestelmän työkalussa</strong> voit napauttaa mitä tahansa 12 sävellajista ja soittaa jokaisen asteen – ja erillisellä <strong>capomuuntimella</strong> muunnat soivan sävellajin, capon nauhan ja sointuotteet suoraan toisikseen:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Avaa Nashville-kaavio</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Avaa capomuunnin</button>
        </div>
      </div>
    `,
    pt: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Prática de estúdio &amp; harmonia</span>
        <h2>O sistema numérico de Nashville (NNS)</h2>
        <p class="article-lead">
          Imagine uma sessão de gravação: cinco músicos ouvem uma canção pela primeira vez, anotam em três minutos uma única página de números como <strong>1 – 5 – 6- – 4</strong>, e quando a cantora diz <em>“Vamos baixar um tom!”</em>, ninguém muda um só número. Essa é a mágica do <strong>sistema numérico de Nashville</strong>.
        </p>

        <h3>1. Como surgiu?</h3>
        <p>
          O sistema nasceu na <strong>Nashville do fim dos anos 1950</strong>, na famosa <em>Music Row</em>:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. &amp; The Jordanaires (fim dos anos 1950):</strong> acompanhar Elvis Presley e inúmeras estrelas do country exigia adaptar harmonias vocais todos os dias a vozes diferentes e mudanças de tonalidade de última hora. Neal Matthews começou a escrever os graus dos acordes como simples números da escala, em vez de cifras fixas.
          </li>
          <li>
            <strong>Charlie McCoy &amp; a seção rítmica de estúdio (anos 1960):</strong> <strong>Charlie McCoy</strong>, virtuose da gaita e multi-instrumentista, retomou a ideia e a transformou em uma linguagem completa de cifras para seções rítmicas (guitarra, baixo, piano, pedal steel, bateria). Em sessões apertadas de 3 horas, os lendários músicos de estúdio de Nashville (a <em>Nashville A-Team</em>) muitas vezes gravavam três ou quatro músicas sem nenhuma partitura impressa.
          </li>
          <li>
            <strong>Do atalho de estúdio ao padrão mundial:</strong> como uma única folha serve na hora para as 12 tonalidades, o sistema se espalhou muito além do country: pop, rock, gospel, louvor e bandas em turnê no mundo inteiro.
          </li>
        </ul>

        <h3>2. Como funciona?</h3>
        <p>
          Em vez de escrever cifras fixas (como <em>G, C, D, Em</em>), você numera os <strong>7 graus da escala maior</strong> de <strong>1 a 7</strong>. A tonalidade aparece uma única vez no alto da página (por exemplo, <strong>Key: G</strong>, tom de Sol):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5: os três acordes maiores (tônica, subdominante, dominante)</strong>
              <span>Escritos como números simples: em Dó maior, são <strong>C (1)</strong>, <strong>F (4)</strong> e <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6-: os três acordes menores</strong>
              <span>Um sinal de menos (<strong>-</strong>) ou <strong>m</strong> indica menor: em Dó maior, <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> e <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7°: o grau diminuto (ou 5/7)</strong>
              <span>O 7º grau é naturalmente diminuto (em Dó maior: <strong>B°</strong>). No pop e no country, os estúdios costumam usar no lugar dele o acorde com baixo <strong>5/7</strong> (G/B), em 1ª inversão.</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Números e algarismos romanos (I – V – vi – IV)</h4>
          <p>
            O sentido harmônico é o mesmo: <strong>I – V – vi – IV</strong> e <strong>1 – 5 – 6- – 4</strong> descrevem exatamente os mesmos acordes. No ritmo rápido do estúdio, os números arábicos levam vantagem: são mais rápidos de escrever à mão e inconfundíveis até em uma estante mal iluminada (ninguém confunde <code>4</code> com <code>6-</code>, mas <code>iv</code> e <code>vi</code> escritos à mão ficam perigosamente parecidos).
          </p>
        </div>

        <h3>3. Os sinais mais importantes (atalhos de estúdio)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Menos (ou m) = acorde menor</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Barra = acorde com outra nota no baixo</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Sublinhado = 2 acordes no mesmo compasso</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Losango = tocar uma vez &amp; deixar soar</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Círculo = tríade diminuta</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = tempo antecipado (síncope)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li>
            <strong>Um número = um compasso inteiro:</strong> <code>1 4 5 1</code> dá a cada acorde um compasso completo (geralmente 4 tempos).
          </li>
          <li>
            <strong>Sublinhado = compasso dividido:</strong> dois números sublinhados juntos (<u>4 &nbsp; 5</u>) dividem o mesmo compasso (2 tempos cada).
          </li>
          <li>
            <strong>Músicas em menor no NNS:</strong> muitos músicos de Nashville anotam músicas em menor em relação à <em>relativa maior</em>. Uma música em Lá menor costuma aparecer sob “Key: C” como <strong>6- – 4 – 1 – 5</strong>, para que os desenhos conhecidos continuem iguais.
          </li>
        </ul>

        <h3>4. Cores comuns de estúdio &amp; acordes com baixo</h3>
        <p>
          Além dos 7 acordes diatônicos, estes seis clássicos de estúdio aparecem todo dia em cifras modernas de country, pop e gospel (aqui em <strong>Dó maior</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1/3 (C/E): 1ª inversão com baixo que caminha</strong>
              <span>Liga com suavidade <strong>1 → 1/3 → 4</strong> (C → C/E → F) com uma subida melódica do baixo (Dó → Mi → Fá).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4/5 (F/G): suspensão de gospel &amp; pop (9sus4)</strong>
              <span>Tensão quente e flutuante logo antes de voltar para casa, marca registrada de baladas clássicas de pop e soul.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5/7 (G/B): sensível no baixo a caminho do 1</strong>
              <span>Nas bandas, costuma substituir o 7° diminuto e conduz descidas clássicas como <strong>1 → 5/7 → 6-</strong>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>♭7 (B♭): acorde emprestado do rock &amp; do country sulista</strong>
              <span>Emprestado do mixolídio (<strong>1 – ♭7 – 4 – 1</strong>), traz na hora atitude e leveza.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4- (Fm): subdominante menor</strong>
              <span>O movimento <strong>4 → 4- → 1</strong> (F → Fm → C) dá um calor agridoce de cinema.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2 (D maior em vez de Dm): dominante secundária → 5</strong>
              <span>Escrito sem o sinal de menos, o <strong>2</strong> maior se inclina com vontade para o acorde <strong>5</strong> (D → G → C).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Experimente ao vivo no diagrama interativo</h4>
          <p>
            Na <strong>ferramenta do sistema numérico de Nashville</strong>, toque em qualquer uma das 12 tonalidades e ouça cada grau. E use o <strong>Conversor de capotraste</strong> para converter direto tonalidade real, casa do capo e formas de acordes:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Abrir o diagrama de Nashville</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Abrir o Conversor de capotraste</button>
        </div>
      </div>
    `,
    ja: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">スタジオの現場と和声</span>
        <h2>ナッシュビル・ナンバー・システム（NNS）</h2>
        <p class="article-lead">
          レコーディングの場面を想像してください。5人のミュージシャンが初めて曲を聴き、3分で<strong>1 – 5 – 6- – 4</strong>のような数字だけの紙を1枚書きます。歌手が<em>「全音下げよう！」</em>と言っても、数字は1つも変わりません。これが<strong>ナッシュビル・ナンバー・システム</strong>の魔法です。
        </p>

        <h3>1. どうやって生まれた？</h3>
        <p>
          <strong>1950年代後半のナッシュビル</strong>、有名な<em>ミュージック・ロウ</em>で生まれました：
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>ニール・マシューズ・ジュニアとジョーダネアーズ（1950年代後半）：</strong>エルヴィス・プレスリーや多くのカントリー歌手のコーラスを務めた彼らは、毎日、違う歌手や直前の調の変更に合わせる必要がありました。そこでマシューズは、コードを音名ではなく、音階の数字で書き始めました。
          </li>
          <li>
            <strong>チャーリー・マッコイとスタジオのリズムセクション（1960年代）：</strong>ハーモニカの名手でマルチ奏者の<strong>チャーリー・マッコイ</strong>が、このアイデアを、リズムセクション（ギター、ベース、ピアノ、ペダルスティール、ドラム）のための記譜法に育てました。わずか3時間のセッションで、ナッシュビルの伝説的なスタジオ奏者たち（<em>ナッシュビル・Aチーム</em>）は、楽譜なしで3〜4曲を録音することもよくありました。
          </li>
          <li>
            <strong>スタジオのメモから、世界の標準へ：</strong>1枚の紙が12の調すべてですぐに使えるので、カントリーを越えて、ポップス、ロック、ゴスペル、世界中のツアーバンドに広まりました。
          </li>
        </ul>

        <h3>2. どう使う？</h3>
        <p>
          決まったコード名（<em>G、C、D、Em</em>など）の代わりに、<strong>長音階の7つの音</strong>に<strong>1〜7</strong>の番号を付けます。調は、いちばん上に1回だけ書きます（例：<strong>Key: G</strong>）：
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 – 3つのメジャーコード（トニック、サブドミナント、ドミナント）</strong>
              <span>数字だけで書きます。ハ長調なら、<strong>C（1）</strong>、<strong>F（4）</strong>、<strong>G（5）</strong>です。</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- – 3つのマイナーコード</strong>
              <span>マイナス記号（<strong>-</strong>）か<strong>m</strong>がマイナーを表します。ハ長調なら、<strong>Dm（2-）</strong>、<strong>Em（3-）</strong>、<strong>Am（6-）</strong>です。</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° – ディミニッシュの度数（または5/7）</strong>
              <span>第7音の上は、自然にディミニッシュになります（ハ長調なら<strong>B°</strong>）。ポップスやカントリーでは、代わりに第1転回形の分数コード<strong>5/7</strong>（G/B）をよく使います。</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>数字とローマ数字（I – V – vi – IV）</h4>
          <p>
            和声の意味はまったく同じです。<strong>I – V – vi – IV</strong>も<strong>1 – 5 – 6- – 4</strong>も、同じコードを表します。忙しいスタジオでは、算用数字のほうが有利です。手早く書けて、暗い譜面台でも見間違えません（<code>4</code>と<code>6-</code>は間違えませんが、手書きの<code>iv</code>と<code>vi</code>はとてもよく似ています）。
          </p>
        </div>

        <h3>3. 大切な記号（スタジオの略記）</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">マイナス（またはm）＝マイナーコード</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">スラッシュ＝別のバス音の上のコード</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">下線＝1小節に2つのコード（分割小節）</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">ひし形＝1回弾いて、響かせたまま</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">丸＝ディミニッシュの三和音</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">プッシュ＝先取りの拍（シンコペーション）</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li>
            <strong>数字1つ＝1小節：</strong><code>1  4  5  1</code>と書けば、コードはそれぞれ1小節（ふつう4拍）です。
          </li>
          <li>
            <strong>下線＝分割小節：</strong>下線でつないだ2つの数字（<u>4 &nbsp; 5</u>）は、1小節を分け合います（2拍ずつ）。
          </li>
          <li>
            <strong>NNSの短調の曲：</strong>ナッシュビルでは、短調の曲も<em>平行長調</em>の番号で書く人が多くいます。イ短調の曲は、「Key: C」と書いて<strong>6- – 4 – 1 – 5</strong>とすることがよくあります。見慣れた並びがそのまま使えます。
          </li>
        </ul>

        <h3>4. スタジオでよく使う色と分数コード</h3>
        <p>
          7つの基本のコードのほかに、カントリー、ポップス、ゴスペルの譜面に毎日のように出てくる、6つの定番があります（<strong>ハ長調</strong>の例）：
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1/3（C/E） – 第1転回形のベースの動き</strong>
              <span><strong>1 → 1/3 → 4</strong>（C → C/E → F）を、上へ歌うようなベース（C → E → F）でなめらかにつなぎます。</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4/5（F/G） – ゴスペルとポップスの浮遊感（9sus4）</strong>
              <span>家に帰る直前の、温かく漂う緊張。ポップスやソウルのバラードの定番です。</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5/7（G/B） – 1へ向かう導音のベース</strong>
              <span>バンドでは、ディミニッシュの7°の代わりによく使います。<strong>1 → 5/7 → 6-</strong>のように、ベースが下がっていく進行を支えます。</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>♭7（B♭） – ロックやサザンの借用コード</strong>
              <span>ミクソリディアから借りたコードで（<strong>1 – ♭7 – 4 – 1</strong>）、すぐに勢いと高揚感が出ます。</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4-（Fm） – サブドミナント・マイナー</strong>
              <span><strong>4 → 4- → 1</strong>（F → Fm → C）は、映画のような、ほろ苦い温かさを生みます。</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2（Dmではなく、Dメジャー） – 副属和音 → 5</strong>
              <span>マイナス記号のない、メジャーの<strong>2</strong>は、<strong>5</strong>のコードへ強く進みたがります（D → G → C）。</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>動く図で試してみる</h4>
          <p>
            <strong>ナッシュビル・ナンバー・システム</strong>のツールで、12の調のどれかをタップして、すべての度数を鳴らしてみましょう。<strong>カポ早見</strong>では、実際の調、カポの位置、コードの形をすぐに変換できます：
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ ナッシュビルの図を開く</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ カポ早見を開く</button>
        </div>
      </div>
    `,
    ko: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">스튜디오 실전과 화성</span>
        <h2>내슈빌 넘버 시스템 (Nashville Number System)</h2>
        <p class="article-lead">
          녹음 현장을 떠올려 보세요. 연주자 다섯 명이 새 노래를 처음 듣고 3분 만에 <strong>1 – 5 – 6- – 4</strong> 같은 숫자를 종이에 적어요. 그때 가수가 갑자기 <em>“온음 하나 낮춰서 해 볼까요!”</em> 하고 말해도 숫자는 하나도 고칠 필요가 없어요. 바로 이런 때를 위해 <strong>내슈빌 넘버 시스템</strong>이 태어났어요.
        </p>

        <h3>1. 어떻게 생겨났을까요?</h3>
        <p>
          이 시스템의 뿌리는 <strong>1950년대 후반의 내슈빌</strong>, 전설적인 <em>뮤직 로</em> 거리에 있어요:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>닐 매슈스 주니어와 더 조더네어스 (1950년대 후반):</strong> 엘비스 프레슬리와 수많은 컨트리 스타의 코러스를 맡은 조더네어스는 날마다 다른 가수, 자꾸 바뀌는 키를 만났어요. 4성부 코러스 편곡을 번개처럼 맞추려고 닐 매슈스는 화음을 고정된 알파벳이 아니라 음계의 숫자로 적기 시작했어요.
          </li>
          <li>
            <strong>찰리 매코이와 스튜디오의 기술 (1960년대):</strong> 하모니카 명인이자 여러 악기를 다루는 <strong>찰리 매코이</strong>가 1960년대 초에 이 원리를 받아들여 리듬 섹션 전체(기타, 베이스, 피아노, 페달 스틸, 드럼)에 맞게 발전시켰어요. 스튜디오 정예 연주자들(<em>내슈빌 A팀</em>)의 빽빽한 3시간 세션에서는 미리 만든 악보도 없이 한 번에 서너 곡을 녹음해야 할 때가 많았어요.
          </li>
          <li>
            <strong>비밀 암호에서 세계 표준으로:</strong> 숫자 악보 한 장이 어떤 조에서든 바로 통하기 때문에, 이제는 컨트리 스튜디오만이 아니라 전 세계의 팝, 록, 가스펠, 워십, 라이브 밴드에서 널리 쓰여요.
          </li>
        </ul>

        <h3>2. 어떻게 쓸까요?</h3>
        <p>
          기본 생각은 놀랄 만큼 단순해요. 정해진 코드 이름(<em>G, C, D, Em</em> 등) 대신 <strong>장음계의 음도</strong>를 <strong>1부터 7까지</strong> 아라비아 숫자로 적어요. 원하는 키는 종이 맨 위에 한 번만 적어요(예: <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — 메이저 코드 세 개 (으뜸화음, 버금딸림화음, 딸림화음)</strong>
              <span>기본형에는 덧붙는 표시가 없어요. 다장조에서는 <strong>C (1)</strong>, <strong>F (4)</strong>, <strong>G (5)</strong>예요.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — 마이너 코드 세 개</strong>
              <span>작은 빼기 표시(<strong>-</strong>)나 <strong>m</strong>이 마이너를 나타내요. 다장조에서는 <strong>Dm (2-)</strong>, <strong>Em (3-)</strong>, <strong>Am (6-)</strong>이에요.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — 디미니쉬드 코드 (또는 5/7)</strong>
              <span>7도 화음은 본래 디미니쉬드예요(다장조에서는 <strong>B°</strong>). 팝과 컨트리에서는 그 대신 자리바꿈한 <strong>5/7</strong>(베이스 B 위의 G)이 아주 자주 나와요!</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>로마 숫자(I – V – vi – IV)와 다른 점</h4>
          <p>
            음악으로는 <strong>I – V – vi – IV</strong>와 <strong>1 – 5 – 6- – 4</strong>가 똑같은 뜻이에요. 로마 숫자는 고전 화성학에서 왔어요. 하지만 바쁜 스튜디오에서는 아라비아 숫자가 훨씬 빨리 써지고, 2미터 떨어진 보면대에서도 바로 구별돼요(<code>4</code>와 <code>6-</code>는 아무도 헷갈리지 않지만, <code>iv</code>와 <code>vi</code>는 어두운 데서 비슷해 보여요!).
          </p>
        </div>

        <h3>3. 가장 중요한 차트 기호 (스튜디오 약어)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">빼기 표시(또는 m) = 마이너 코드</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">슬래시 = 베이스음이 다른 코드</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">밑줄 = 한 마디에 코드 2개 (스플릿 바)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">다이아몬드 = 한 번 치고 울리게 두기</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">동그라미 = 감3화음</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">푸시 = 앞당겨 들어가기 (당김음)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li>
            <strong>숫자 1개 = 1마디:</strong> <code>1  4  5  1</code>이라고 적혀 있으면 코드마다 한 마디(대개 4박)씩이에요.
          </li>
          <li>
            <strong>밑줄 = 스플릿 바 (나눈 마디):</strong> 두 숫자에 함께 밑줄이 있으면(<u>4 &nbsp; 5</u>) 한 마디를 나눠 써요(각각 2박).
          </li>
          <li>
            <strong>스튜디오의 단조 노래:</strong> 많은 내슈빌 연주자는 단조 노래도 <em>나란한조인 장음계</em>로 생각해요. 가단조 노래는 흔히 ‘Key: C’ 아래에 <strong>6- – 4 – 1 – 5</strong>로 적어요. 그래서 익숙한 숫자 무늬를 언제나 바로 쓸 수 있어요. 단조의 으뜸음을 ‘라’로 부르는 계이름과 같은 생각이에요.
          </li>
        </ul>

        <h3>4. 스튜디오의 대표적인 색과 슬래시 코드</h3>
        <p>
          기본 화음 7개 말고도, 요즘 컨트리·팝·가스펠 차트에는 거의 언제나 이 여섯 가지 단골이 나와요(예: <strong>C 키</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1/3 (C/E) — 3음이 베이스인 첫째자리바꿈</strong>
              <span><strong>1 → 1/3 → 4</strong>(C → C/E → F)를 아름답게 흐르는 베이스 라인(C → E → F)으로 이어 줘요.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4/5 (F/G) — 가스펠과 팝의 걸림음 (9sus4 소리)</strong>
              <span>마지막 코드 앞에서 따뜻하고 떠 있는 듯 고급스럽게 들려요. 수많은 80~90년대 발라드의 상징이에요.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5/7 (G/B) — 지나가는 베이스 (B)</strong>
              <span>스튜디오에서 디미니쉬드 7° 대신 아주 자주 쓰고, 내려가는 베이스 <strong>1 → 5/7 → 6-</strong>로 부드럽게 이끌어요.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>♭7 (B♭) — 록과 서던 컨트리의 색</strong>
              <span>믹솔리디안에서 빌려왔어요(예: <em>Sweet Home Alabama</em>나 수많은 록 찬가의 <strong>1 – ♭7 – 4 – 1</strong>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4- (Fm) — 마이너 버금딸림화음</strong>
              <span><strong>4 → 4- → 1</strong>(F → Fm → C)로 짧게 바꾸면 후렴에 바로 애틋한 영화 같은 감정이 생겨요.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2 (Dm 대신 D) — 5도로 가는 부속딸림화음</strong>
              <span>2에 빼기 표시가 없으면 메이저 코드예요. 힘차게 <strong>5</strong>로 바로 이끌어요(D → G → C).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>표에서 바로 찾아보기</h4>
          <p>
            <strong>내슈빌 넘버 시스템 도구</strong>에서는 12개 키를 눌러 모든 코드를 바로 들을 수 있어요. 따로 있는 <strong>카포 변환기</strong>에서는 실제로 울리는 키, 프렛, 잡는 코드 폼을 바로 바꿔 계산해요:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ 내슈빌 표 도구 열기</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ 카포 변환기 열기</button>
        </div>
      </div>
    `,
    hu: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Stúdiógyakorlat és összhangzattan</span>
        <h2>A Nashville-számrendszer (Nashville Number System)</h2>
        <p class="article-lead">
          Képzelj el egy stúdiófelvételt: öt zenész életében először hall egy új dalt, három perc alatt felír egy lapra számokat, például <strong>1 – 5 – 6- – 4</strong> – és amikor az énekes hirtelen így szól: <em>„Próbáljuk meg egy egészhanggal mélyebben!”</em>, senkinek sem kell egyetlen számot sem átírnia. Pontosan erre találták ki a <strong>Nashville Number Systemet</strong>.
        </p>

        <h3>1. Hogyan született a rendszer?</h3>
        <p>
          A rendszer gyökerei az <strong>1950-es évek végi Nashville-be</strong>, a legendás <em>Music Row</em> környékére nyúlnak vissza:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. és a The Jordanaires (az 1950-es évek vége):</strong> Elvis Presley és számtalan countrysztár vokalistáiként a Jordanaires tagjai nap mint nap más énekesekkel és folyton változó hangnemekkel dolgoztak. Hogy a négyszólamú vokálokat villámgyorsan átalakíthassák, Neal Matthews a harmóniákat nem rögzített betűkkel, hanem a skála egyszerű számaival kezdte jelölni.
          </li>
          <li>
            <strong>Charlie McCoy és a stúdiómesterség (1960-as évek):</strong> a szájharmonika-virtuóz és multiinstrumentalista <strong>Charlie McCoy</strong> az 1960-as évek elején átvette az elvet, és teljes ritmusszekciókra (gitár, basszus, zongora, pedal steel, dob) fejlesztette tovább. A stúdióelit (a <em>Nashville A-Team</em>) feszes, háromórás felvételein gyakran alkalmanként három-négy dalt kellett feljátszani – kész partitúra nélkül.
          </li>
          <li>
            <strong>Titkos kódból világszintű szabvány:</strong> mivel egyetlen számos lap bármelyik hangnemben azonnal működik, a rendszer rég nemcsak a countrystúdiókat hódította meg, hanem a pop-, rock-, gospel-, dicsőítő és élő zenekarokat is világszerte.
          </li>
        </ul>

        <h3>2. Hogyan működik?</h3>
        <p>
          Az alapötlet meglepően egyszerű: abszolút akkordnevek (mint <em>G, C, D, Em</em>) helyett a <strong>dúr skálán belüli fokot</strong> írod fel arab számmal, <strong>1-től 7-ig</strong>. A lap tetején csak egyszer szerepel a kívánt hangnem (pl. <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — A három dúr fok (tonika, szubdomináns, domináns)</strong>
              <span>Alapalakjukban nincs mellettük külön jel: C-dúrban ezek a <strong>C (1)</strong>, az <strong>F (4)</strong> és a <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — A három moll fok</strong>
              <span>Egy kis mínuszjel (<strong>-</strong>) vagy <strong>m</strong> jelöli a mollt: C-dúrban tehát <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> és <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — A szűkített fok (vagy 5/7)</strong>
              <span>A 7. fok természeténél fogva szűkített (C-dúrban: <strong>H°</strong>, nemzetközi jelöléssel <strong>B°</strong>). A popban és a countryban helyette rendkívül gyakran az <strong>5/7</strong> fordítás bukkan fel (G akkord H basszushanggal)!</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Különbség a római számokhoz képest (I – V – vi – IV)</h4>
          <p>
            Zeneileg az <strong>I – V – vi – IV</strong> és az <strong>1 – 5 – 6- – 4</strong> pontosan ugyanazt jelenti. A római számok a klasszikus összhangzattanból származnak – a lázas stúdiómunkában azonban az arab számokat sokkal gyorsabb kézzel leírni, és két méterről is azonnal egyértelműek a kottatartón (senki sem keveri össze a <code>4</code> és a <code>6-</code> jelet, míg az <code>iv</code> és a <code>vi</code> félhomályban hasonló!).
          </p>
        </div>

        <h3>3. A legfontosabb jelek a lapon (stúdiós gyorsírás)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Mínusz (vagy m) = moll akkord</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Perjel = akkord más basszushang fölött</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Aláhúzva = 2 akkord egy ütemben (split bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Gyémánt = egyszer megütni és kicsengetni</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Kör = szűkített hármashangzat</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = előrehozott belépés (szinkópa)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li>
            <strong>1 szám = 1 teljes ütem:</strong> ha <code>1  4  5  1</code> áll ott, minden akkord egy teljes ütemet kap (többnyire 4 ütést).
          </li>
          <li>
            <strong>Aláhúzás = split bar (osztott ütem):</strong> ha két szám közösen van aláhúzva (<u>4 &nbsp; 5</u>), egy ütemen osztoznak (2-2 ütés).
          </li>
          <li>
            <strong>Moll dalok a stúdióban:</strong> sok nashville-i zenész a moll dalokat is a <em>párhuzamos dúr skálából</em> gondolja végig. Egy a-moll dal ekkor gyakran a „Key: C” alatt szerepel, <strong>6- – 4 – 1 – 5</strong> alakban – így minden megszokott számminta azonnal kéznél marad.
          </li>
        </ul>

        <h3>4. Jellegzetes stúdiószínek és törtakkordok</h3>
        <p>
          A 7 alapfokon túl szinte minden modern country-, pop- vagy gospellapon találkozol ezzel a hat stúdióklasszikussal (példa <strong>C-dúrban</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1/3 (C/E) — Első fordítás, terccel a basszusban</strong>
              <span>Az <strong>1 → 1/3 → 4</strong> menetet (C → C/E → F) csodálatosan folyékony basszusmenettel (C → E → F) köti össze.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4/5 (F/G) — A gospel és a pop késleltetése (9sus4-hangzás)</strong>
              <span>Meleg, lebegő és nemes hangzás a záróakkord előtt – a 80-as és 90-es évek ezernyi balladájának ismertetőjele.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5/7 (G/H) — Átmenő basszus (h)</strong>
              <span>A stúdióban nagyon gyakran a szűkített 7° helyett áll, és a lépcsőzetes basszussal (<strong>1 → 5/7 → 6-</strong>) lágyan vezet lefelé.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>♭7 (B / B♭) — Rock- és southern country szín</strong>
              <span>A mixolídból kölcsönzött akkord (pl. <strong>1 – ♭7 – 4 – 1</strong>, mint a <em>Sweet Home Alabama</em> című dalban vagy számtalan rockhimnuszban).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4- (Fm) — A moll szubdomináns</strong>
              <span>Egy rövid <strong>4 → 4- → 1</strong> váltás (F → Fm → C) azonnal borongós mozihangulatot varázsol a refrénbe.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2 (D-dúr a Dm helyett) — Váltódomináns az 5-höz</strong>
              <span>Ha a 2. fok mínusz nélkül, dúr akkordként szerepel, erős lendülettel húz közvetlenül az <strong>5</strong> felé (D → G → C).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Nézz utána az interaktív diagramon</h4>
          <p>
            A <strong>Nashville-számrendszer eszközben</strong> mind a 12 hangnemre rákoppinthatsz, és minden fokot azonnal meghallgathatsz – a különálló <strong>Kápóátszámítóban</strong> pedig közvetlenül átszámíthatod a hangzó hangnemet, a bundot és a lefogott formákat:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Nashville-diagram megnyitása</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Kápóátszámító megnyitása</button>
        </div>
      </div>
    `
  }))
});
