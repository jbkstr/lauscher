// Lauscher • Wissen – articles/22-enharmonics
"use strict";

registerArticle({
  id: "art-enharmonics",
  icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 5v14M9.5 4v14M3 10l9-2M3 15.5l9-2"/><path d="M16 3.5V19c3-1.6 5-3.6 5-5.7 0-2.6-3.2-2.9-5-.6"/></svg>',
  badgeClass: "badge-lilac",
  title: text({
    "de": "Enharmonik: Ist Fis dasselbe wie Ges?",
    "en": "Enharmonics: Is F♯ the Same as G♭?",
    "fr": "Enharmonie : Fa♯ est-il identique à Sol♭ ?",
    "es": "Enarmonía: ¿es Fa♯ lo mismo que Sol♭?",
    "it": "Enarmonia: Fa♯ è uguale a Sol♭?",
    "nl": "Enharmoniek: Is Fis hetzelfde als Ges?",
    "da": "Enharmonik: Er Fis det samme som Ges?",
    "no": "Enharmonikk: Er Fiss det samme som Gess?",
    "pl": "Enharmonia: czy Fis to to samo co Ges?",
    "cs": "Enharmonika: Je Fis totéž co Ges?",
    "tr": "Anarmoni: Fa♯ ile Sol♭ aynı mı?",
    "uk": "Енгармонізм: чи F♯ — це те саме, що G♭?",
    "ur": "این ہارمونک سُر: کیا F♯‎ اور G♭‎ ایک ہی ہیں؟",
    "ar": "الترادف الإنهارموني: هل F♯‎ هي نفسها G♭‎؟",
    sv: "Enharmonik: Är Fiss samma sak som Gess?",
    el: "Εναρμόνιες νότες: είναι η φα♯ ίδια με τη σολ♭;",
    fi: "Enharmonia: onko Fis sama kuin Ges?",
    pt: "Enarmonia: Fá♯ é igual a Sol♭?",
    ja: "異名同音：F♯とG♭は同じ音？",
    ko: "딴이름한소리: F♯과 G♭은 같은 음일까요?",
    hu: "Enharmónia: ugyanaz a Fisz, mint a Gesz?"
  }),
  subtitle: text({
    "de": "Eine Taste, zwei Namen: warum die Schreibweise verrät, wohin ein Ton will",
    "en": "One key, two names: why the spelling tells you where a note wants to go",
    "fr": "Une touche, deux noms : pourquoi l’écriture révèle où une note veut aller",
    "es": "Una tecla, dos nombres: por qué la escritura revela adónde quiere ir una nota",
    "it": "Un tasto, due nomi: perché la scrittura rivela dove vuole andare una nota",
    "nl": "Eén toets, twee namen: waarom de schrijfwijze verraadt waar een noot naartoe wil",
    "da": "Én tangent, to navn: hvorfor skrivemåden afslører hvor en tone vil",
    "no": "Én tangent, to navn: hvorfor skrivemåten avslører hvor en tone vil",
    "pl": "Jeden klawisz, dwie nazwy: dlaczego zapis zdradza, dokąd zmierza dźwięk",
    "cs": "Jedna klávesa, dvě jména: proč zápis prozradí, kam tón směřuje",
    "tr": "Tek tuş, iki ad: yazılış bir sesin nereye gitmek istediğini neden gösterir",
    "uk": "Одна клавіша, дві назви: чому запис показує, куди прагне звук",
    "ur": "ایک کنجی، دو نام: لکھنے کا طریقہ کیوں بتاتا ہے کہ سُر کہاں جانا چاہتا ہے",
    "ar": "مفتاح واحد واسمان: لماذا تكشف الكتابة إلى أين تتجه النغمة",
    sv: "En tangent, två namn: därför visar stavningen vart en ton vill",
    el: "Ένα πλήκτρο, δύο ονόματα: γιατί η γραφή δείχνει πού θέλει να πάει μια νότα",
    fi: "Yksi kosketin, kaksi nimeä: miksi kirjoitusasu kertoo, minne sävel haluaa",
    pt: "Uma tecla, dois nomes: por que a escrita mostra para onde a nota quer ir",
    ja: "1つの鍵盤、2つの名前。書き方で、音の行き先がわかる",
    ko: "건반은 하나, 이름은 둘. 적는 방법이 음이 가려는 곳을 알려 주는 까닭",
    hu: "Egy billentyű, két név: miért árulja el az írásmód, merre tart egy hang"
  }),
  tag: text({
    "de": "Harmonie & Notation",
    "en": "Harmony & Notation",
    "fr": "Harmonie & Notation",
    "es": "Armonía y notación",
    "it": "Armonia e notazione",
    "nl": "Harmonie & Notatie",
    "da": "Harmoni & notation",
    "no": "Harmoni & notasjon",
    "pl": "Harmonia i notacja",
    "cs": "Harmonie a notace",
    "tr": "Armoni ve notasyon",
    "uk": "Гармонія та нотація",
    "ur": "ہارمونی اور نوٹیشن",
    "ar": "الهارموني والتدوين",
    sv: "Harmonik & notation",
    el: "Αρμονία και σημειογραφία",
    fi: "Harmonia ja nuottikirjoitus",
    pt: "Harmonia e notação",
    ja: "和声と記譜",
    ko: "화성과 기보",
    hu: "Harmónia és hangjegyírás"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmonie &amp; Notation</span>
        <h2>Eine Taste, zwei Namen</h2>
        <p class="article-lead">
          Zwischen F und G liegt auf dem Klavier eine einzige schwarze Taste. Mal heißt sie Fis, mal Ges. Töne, die gleich klingen, aber verschieden geschrieben werden, nennt man <strong>enharmonisch gleich</strong>. Wer den einen Namen durch den anderen ersetzt, nimmt eine <strong>enharmonische Verwechslung</strong> vor.
        </p>

        <h3>Diese Töne teilen sich eine Taste</h3>
        <ul class="article-steps-list">
          <li><strong>Schwarze Tasten:</strong> Cis = Des, Dis = Es, Fis = Ges, Gis = As, Ais = B. Das deutsche B heißt international B♭.</li>
          <li><strong>Weiße Tasten:</strong> Eis = F, Fes = E, His = C, Ces = H. Auch sie können also ein Vorzeichen tragen.</li>
          <li><strong>Doppelte Vorzeichen:</strong> Fisis (F mit Doppelkreuz) = G, Heses (H mit Doppel-B) = A.</li>
        </ul>

        <h3>Warum ein Name nicht reicht</h3>
        <p>
          Dur- und Molltonleitern verwenden jeden Stammton genau einmal. D-Dur heißt deshalb D – E – <strong>Fis</strong> – G – A – H – Cis. Mit Ges stünden zwei verschiedene G in der Leiter und gar kein F. In Des-Dur ist es umgekehrt: Des – Es – F – <strong>Ges</strong> – As – B – C. Hier würde Fis die Ordnung stören.
        </p>
        <p>
          Dasselbe gilt für Akkorde. Dreiklänge werden aus Terzen gebaut, also aus jedem zweiten Stammton. c-Moll schreibt man C – Es – G. C – Dis – G klingt auf dem Klavier gleich, sieht aber nicht mehr wie ein Dreiklang aus.
        </p>

        <h3>Die Schreibweise zeigt die Richtung</h3>
        <p>
          Ein Kreuz weist oft nach oben, ein B oft nach unten: Gis strebt zum A, As zum G. Hör dir zuerst die Taste allein an und dann in zwei Umgebungen.
        </p>
        <div class="article-highlight-box">
          <h4>Hör-Check: Gis oder As?</h4>
          <p>Der mittlere Akkord enthält beide Male dieselbe Taste. In a-Moll ist sie die Terz von E7 und zieht als Leitton hinauf zum A. In C-Dur ist sie die Terz von f-Moll und sinkt hinab zum G.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Nur der Ton</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Als Gis: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ Als As: C – Fm – C</button>
          </div>
        </div>
        <p>
          Auch Intervalle ändern dadurch ihren Namen. F – As ist eine <strong>kleine Terz</strong>, F – Gis eine <strong>übermäßige Sekunde</strong>. Beide umfassen drei Halbtöne. Das Ohr entscheidet nach dem Zusammenhang, die Noten halten diese Entscheidung fest.
        </p>

        <h3>Ein Tritonus, zwei Ziele</h3>
        <p>
          Besonders spannend wird es beim Tritonus. Die Tasten H und F stecken in G7 und, als Ces und F geschrieben, auch in Des7. Beide Akkorde teilen sich also ihren spannungsreichsten Kern und lösen sich trotzdem in ganz verschiedene Tonarten auf.
        </p>
        <div class="article-highlight-box">
          <h4>Hör-Check: dieselbe Spannung, zwei Auflösungen</h4>
          <p>H – F ist eine verminderte Quinte und zieht sich zu C – E zusammen. Ces – F ist eine übermäßige Quarte und öffnet sich zu B – Ges.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Nur der Tritonus</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ Des7 → Ges</button>
          </div>
        </div>
        <p>
          Komponist:innen nutzen solche Doppeldeutigkeiten, um überraschend in entfernte Tonarten zu wechseln. Das heißt <strong>enharmonische Modulation</strong>. Im Jazz ersetzt man G7 gern direkt durch Des7, die <strong>Tritonussubstitution</strong>.
        </p>

        <h3>Auch Tonarten haben Doppelgänger</h3>
        <p>
          Fis-Dur (6 ♯) und Ges-Dur (6 ♭) liegen auf denselben Tasten und treffen sich unten im Quintenzirkel. Bei anderen Paaren gewinnt meist die Schreibweise mit weniger Vorzeichen: Des-Dur (5 ♭) statt Cis-Dur (7 ♯), H-Dur (5 ♯) statt Ces-Dur (7 ♭).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Zum Quintenzirkel →</button>
        </div>

        <h3>Klingt es wirklich immer gleich?</h3>
        <p>
          Auf Klavier und Keyboard ja, denn die gleichstufige Stimmung macht alle Halbtöne gleich groß. In reiner Stimmung nicht: Baut man von C aus zwei reine große Terzen nach oben, landet man bei einem Gis. Das As liegt eine reine große Terz unter dem oberen C und ist rund 41 Cent höher, also fast einen halben Halbton.
        </p>
        <div class="article-highlight-box">
          <h4>Hör-Check: reines Gis gegen reines As</h4>
          <p>Vergleiche zuerst die einzelnen Töne. Zusammen reiben sie sich deutlich.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Reines Gis</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ Reines As</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ Beide zusammen</button>
          </div>
        </div>
        <p>
          Einige Orgeln und Cembali der Renaissance und des Barock hatten deshalb geteilte schwarze Tasten. Wer singt oder ein Streichinstrument spielt, passt die Tonhöhe bis heute dem Zusammenhang an. In Melodien rückt ein Leitton wie Gis dabei oft sogar näher an sein Ziel und gerät höher als As.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">Zum Artikel über die Stimmung →</button>
        </div>

        <h3>So findest du die richtige Schreibweise</h3>
        <ul class="article-steps-list">
          <li><strong>Tonart prüfen:</strong> Gehört der Ton zur Leiter, gilt deren Vorzeichen.</li>
          <li><strong>Akkord prüfen:</strong> Schreibe Dreiklänge und Septakkorde so, dass sie sich aus Terzen aufbauen.</li>
          <li><strong>Richtung prüfen:</strong> Chromatische Durchgänge schreibt man aufwärts meist mit ♯ (F – Fis – G), abwärts meist mit ♭ (G – Ges – F).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Vorzeichen im Notensystem ansehen →</button>
        </div>
      </div>
    `,
    en: `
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
    `,
    fr: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmonie &amp; Notation</span>
        <h2>Une touche, deux noms</h2>
        <p class="article-lead">
          Entre Fa et Sol, le piano n’a qu’une seule touche noire. Elle s’appelle tantôt Fa♯, tantôt Sol♭. Des notes qui sonnent pareil mais s’écrivent différemment sont dites <strong>enharmoniques</strong>. Remplacer un nom par l’autre s’appelle un <strong>changement enharmonique</strong>.
        </p>

        <h3>Ces notes partagent une touche</h3>
        <ul class="article-steps-list">
          <li><strong>Touches noires :</strong> Do♯ = Ré♭, Ré♯ = Mi♭, Fa♯ = Sol♭, Sol♯ = La♭, La♯ = Si♭. En allemand, Si♭ s’appelle simplement B.</li>
          <li><strong>Touches blanches :</strong> Mi♯ = Fa, Fa♭ = Mi, Si♯ = Do, Do♭ = Si. Une touche blanche peut donc aussi porter une altération.</li>
          <li><strong>Doubles altérations :</strong> Fa double dièse = Sol, Si double bémol = La.</li>
        </ul>

        <h3>Pourquoi un seul nom ne suffit pas</h3>
        <p>
          Les gammes majeures et mineures utilisent chaque nom de note exactement une fois. C’est pourquoi Ré majeur s’écrit Ré – Mi – <strong>Fa♯</strong> – Sol – La – Si – Do♯. Avec Sol♭, la gamme aurait deux Sol différents et aucun Fa. En Ré♭ majeur, c’est l’inverse : Ré♭ – Mi♭ – Fa – <strong>Sol♭</strong> – La♭ – Si♭ – Do. Ici, c’est Fa♯ qui romprait l’ordre.
        </p>
        <p>
          Il en va de même pour les accords. Les accords de trois sons se construisent en tierces, donc en prenant un nom de note sur deux. Do mineur s’écrit Do – Mi♭ – Sol. Do – Ré♯ – Sol sonne pareil au piano, mais ne ressemble plus à un accord de trois sons.
        </p>

        <h3>L’écriture montre la direction</h3>
        <p>
          Un dièse pointe souvent vers le haut, un bémol souvent vers le bas : Sol♯ tend vers La, La♭ vers Sol. Écoute d’abord la touche seule, puis dans deux contextes.
        </p>
        <div class="article-highlight-box">
          <h4>Test d’écoute : Sol♯ ou La♭ ?</h4>
          <p>L’accord du milieu contient les deux fois la même touche. En La mineur, c’est la tierce de Mi7, et elle monte vers La comme note sensible. En Do majeur, c’est la tierce de Fa mineur, et elle descend vers Sol.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ La note seule</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ En Sol♯ : Lam – Mi7 – Lam</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ En La♭ : Do – Fam – Do</button>
          </div>
        </div>
        <p>
          Les intervalles changent de nom de la même façon. Fa – La♭ est une <strong>tierce mineure</strong>, Fa – Sol♯ une <strong>seconde augmentée</strong>. Les deux comptent trois demi-tons. L’oreille tranche selon le contexte, et la partition garde la trace de ce choix.
        </p>

        <h3>Un triton, deux destinations</h3>
        <p>
          Avec le triton, cela devient particulièrement passionnant. Les touches Si et Fa font partie de Sol7 et, écrites Do♭ et Fa, aussi de Ré♭7. Les deux accords partagent donc leur noyau le plus tendu, et se résolvent pourtant dans des tonalités très différentes.
        </p>
        <div class="article-highlight-box">
          <h4>Test d’écoute : même tension, deux résolutions</h4>
          <p>Si – Fa est une quinte diminuée et se resserre vers Do – Mi. Do♭ – Fa est une quarte augmentée et s’ouvre vers Si♭ – Sol♭.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Le triton seul</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ Sol7 → Do</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ Ré♭7 → Sol♭</button>
          </div>
        </div>
        <p>
          Les compositeurs exploitent cette ambiguïté pour glisser par surprise vers des tonalités éloignées. C’est la <strong>modulation enharmonique</strong>. En jazz, on remplace souvent directement Sol7 par Ré♭7 : c’est la <strong>substitution tritonique</strong>.
        </p>

        <h3>Les tonalités aussi ont leur double</h3>
        <p>
          Fa♯ majeur (6 ♯) et Sol♭ majeur (6 ♭) utilisent les mêmes touches et se rejoignent en bas du cycle des quintes. Pour les autres paires, l’écriture avec le moins d’altérations l’emporte en général : Ré♭ majeur (5 ♭) plutôt que Do♯ majeur (7 ♯), Si majeur (5 ♯) plutôt que Do♭ majeur (7 ♭).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Vers le cycle des quintes →</button>
        </div>

        <h3>Est-ce que ça sonne vraiment toujours pareil ?</h3>
        <p>
          Au piano et au clavier, oui, car le tempérament égal donne la même taille à tous les demi-tons. En intonation juste, non : monte de deux tierces majeures pures à partir de Do et tu arrives à un Sol♯. La♭ se trouve une tierce majeure pure sous le Do supérieur et sonne environ 41 cents plus haut, soit presque un demi demi-ton.
        </p>
        <div class="article-highlight-box">
          <h4>Test d’écoute : Sol♯ pur contre La♭ pur</h4>
          <p>Compare d’abord les notes seules. Ensemble, elles frottent nettement.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Sol♯ pur</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ La♭ pur</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ Les deux ensemble</button>
          </div>
        </div>
        <p>
          C’est pourquoi certains orgues et clavecins de la Renaissance et du baroque avaient des touches noires divisées. Aujourd’hui encore, les personnes qui chantent ou jouent d’un instrument à cordes frottées adaptent la hauteur au contexte. Dans une mélodie, une sensible comme Sol♯ se rapproche même souvent de son but et finit plus haut que La♭.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">Vers l’article sur le tempérament →</button>
        </div>

        <h3>Comment trouver la bonne écriture</h3>
        <ul class="article-steps-list">
          <li><strong>Vérifie la tonalité :</strong> Si la note appartient à la gamme, garde l’altération de la gamme.</li>
          <li><strong>Vérifie l’accord :</strong> Écris les accords de trois sons et de septième de façon à empiler des tierces.</li>
          <li><strong>Vérifie la direction :</strong> Les notes de passage chromatiques s’écrivent en général avec ♯ en montant (Fa – Fa♯ – Sol) et avec ♭ en descendant (Sol – Sol♭ – Fa).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Voir les altérations sur la portée →</button>
        </div>
      </div>
    `,
    es: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Armonía y notación</span>
        <h2>Una tecla, dos nombres</h2>
        <p class="article-lead">
          Entre Fa y Sol, el piano tiene una sola tecla negra. Unas veces se llama Fa♯ y otras Sol♭. Las notas que suenan igual pero se escriben de forma distinta se llaman <strong>enarmónicas</strong>. Sustituir un nombre por el otro se llama <strong>cambio enarmónico</strong>.
        </p>

        <h3>Estas notas comparten tecla</h3>
        <ul class="article-steps-list">
          <li><strong>Teclas negras:</strong> Do♯ = Re♭, Re♯ = Mi♭, Fa♯ = Sol♭, Sol♯ = La♭, La♯ = Si♭. En alemán, Si♭ se llama simplemente B.</li>
          <li><strong>Teclas blancas:</strong> Mi♯ = Fa, Fa♭ = Mi, Si♯ = Do, Do♭ = Si. Así que las teclas blancas también pueden llevar una alteración.</li>
          <li><strong>Alteraciones dobles:</strong> Fa doble sostenido = Sol, Si doble bemol = La.</li>
        </ul>

        <h3>Por qué no basta con un nombre</h3>
        <p>
          Las escalas mayores y menores usan cada nombre de nota exactamente una vez. Por eso Re mayor se escribe Re – Mi – <strong>Fa♯</strong> – Sol – La – Si – Do♯. Con Sol♭, la escala tendría dos Sol distintos y ningún Fa. En Re♭ mayor ocurre lo contrario: Re♭ – Mi♭ – Fa – <strong>Sol♭</strong> – La♭ – Si♭ – Do. Aquí sería Fa♯ el que rompería el orden.
        </p>
        <p>
          Lo mismo vale para los acordes. Las tríadas se construyen por terceras, es decir, con un nombre de nota sí y otro no. Do menor se escribe Do – Mi♭ – Sol. Do – Re♯ – Sol suena igual en el piano, pero ya no parece una tríada.
        </p>

        <h3>La escritura muestra la dirección</h3>
        <p>
          Un sostenido suele apuntar hacia arriba y un bemol, hacia abajo: Sol♯ tiende a La, La♭ a Sol. Escucha primero la tecla sola y luego en dos contextos.
        </p>
        <div class="article-highlight-box">
          <h4>Prueba auditiva: ¿Sol♯ o La♭?</h4>
          <p>El acorde central contiene las dos veces la misma tecla. En La menor es la tercera de Mi7 y sube a La como nota sensible. En Do mayor es la tercera de Fa menor y baja a Sol.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Solo la nota</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Como Sol♯: Lam – Mi7 – Lam</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ Como La♭: Do – Fam – Do</button>
          </div>
        </div>
        <p>
          Los intervalos cambian de nombre del mismo modo. Fa – La♭ es una <strong>tercera menor</strong>, Fa – Sol♯ una <strong>segunda aumentada</strong>. Ambas abarcan tres semitonos. El oído decide según el contexto y la partitura deja constancia de esa decisión.
        </p>

        <h3>Un tritono, dos destinos</h3>
        <p>
          Con el tritono la cosa se pone especialmente interesante. Las teclas Si y Fa forman parte de Sol7 y, escritas como Do♭ y Fa, también de Re♭7. Los dos acordes comparten su núcleo más tenso y, aun así, resuelven en tonalidades muy distintas.
        </p>
        <div class="article-highlight-box">
          <h4>Prueba auditiva: la misma tensión, dos resoluciones</h4>
          <p>Si – Fa es una quinta disminuida y se cierra hacia Do – Mi. Do♭ – Fa es una cuarta aumentada y se abre hacia Si♭ – Sol♭.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Solo el tritono</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ Sol7 → Do</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ Re♭7 → Sol♭</button>
          </div>
        </div>
        <p>
          En composición se aprovecha esta ambigüedad para pasar por sorpresa a tonalidades lejanas. Esto se llama <strong>modulación enarmónica</strong>. En el jazz es habitual cambiar Sol7 directamente por Re♭7, lo que se conoce como <strong>sustitución tritonal</strong>.
        </p>

        <h3>Las tonalidades también tienen dobles</h3>
        <p>
          Fa♯ mayor (6 ♯) y Sol♭ mayor (6 ♭) usan las mismas teclas y se encuentran en la parte inferior del círculo de quintas. En otras parejas suele ganar la escritura con menos alteraciones: Re♭ mayor (5 ♭) en vez de Do♯ mayor (7 ♯), Si mayor (5 ♯) en vez de Do♭ mayor (7 ♭).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Ir al círculo de quintas →</button>
        </div>

        <h3>¿De verdad suenan siempre igual?</h3>
        <p>
          En el piano y el teclado sí, porque el temperamento igual da el mismo tamaño a todos los semitonos. En la afinación justa, no: sube dos terceras mayores puras desde Do y llegarás a un Sol♯. La♭ está una tercera mayor pura por debajo del Do superior y suena unos 41 cents más alto, casi medio semitono.
        </p>
        <div class="article-highlight-box">
          <h4>Prueba auditiva: Sol♯ puro frente a La♭ puro</h4>
          <p>Compara primero las notas por separado. Juntas chocan con claridad.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Sol♯ puro</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ La♭ puro</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ Las dos juntas</button>
          </div>
        </div>
        <p>
          Por eso algunos órganos y clavecines del Renacimiento y del Barroco tenían teclas negras partidas. Quienes cantan o tocan un instrumento de cuerda frotada siguen adaptando hoy la afinación al contexto. En las melodías, una sensible como Sol♯ a menudo se acerca aún más a su meta y acaba más alta que La♭.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">Ir al artículo sobre la afinación →</button>
        </div>

        <h3>Cómo encontrar la escritura correcta</h3>
        <ul class="article-steps-list">
          <li><strong>Comprueba la tonalidad:</strong> Si la nota pertenece a la escala, usa la alteración de la escala.</li>
          <li><strong>Comprueba el acorde:</strong> Escribe las tríadas y los acordes de séptima de modo que se apilen por terceras.</li>
          <li><strong>Comprueba la dirección:</strong> Las notas de paso cromáticas suelen escribirse con ♯ al subir (Fa – Fa♯ – Sol) y con ♭ al bajar (Sol – Sol♭ – Fa).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Ver las alteraciones en el pentagrama →</button>
        </div>
      </div>
    `,
    it: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Armonia e notazione</span>
        <h2>Un tasto, due nomi</h2>
        <p class="article-lead">
          Tra Fa e Sol il pianoforte ha un solo tasto nero. A volte si chiama Fa♯, a volte Sol♭. Le note che suonano uguali ma si scrivono in modo diverso si dicono <strong>enarmoniche</strong>. Sostituire un nome con l’altro si chiama <strong>cambio enarmonico</strong>.
        </p>

        <h3>Queste note condividono un tasto</h3>
        <ul class="article-steps-list">
          <li><strong>Tasti neri:</strong> Do♯ = Re♭, Re♯ = Mi♭, Fa♯ = Sol♭, Sol♯ = La♭, La♯ = Si♭. In tedesco Si♭ si chiama semplicemente B.</li>
          <li><strong>Tasti bianchi:</strong> Mi♯ = Fa, Fa♭ = Mi, Si♯ = Do, Do♭ = Si. Anche i tasti bianchi possono quindi avere un’alterazione.</li>
          <li><strong>Doppie alterazioni:</strong> Fa doppio diesis = Sol, Si doppio bemolle = La.</li>
        </ul>

        <h3>Perché un nome solo non basta</h3>
        <p>
          Le scale maggiori e minori usano ogni nome di nota esattamente una volta. Per questo Re maggiore si scrive Re – Mi – <strong>Fa♯</strong> – Sol – La – Si – Do♯. Con Sol♭ la scala avrebbe due Sol diversi e nessun Fa. In Re♭ maggiore è il contrario: Re♭ – Mi♭ – Fa – <strong>Sol♭</strong> – La♭ – Si♭ – Do. Qui sarebbe Fa♯ a rompere l’ordine.
        </p>
        <p>
          Lo stesso vale per gli accordi. Le triadi si costruiscono per terze, cioè prendendo un nome di nota sì e uno no. Do minore si scrive Do – Mi♭ – Sol. Do – Re♯ – Sol suona uguale al pianoforte, ma non sembra più una triade.
        </p>

        <h3>La scrittura mostra la direzione</h3>
        <p>
          Un diesis punta spesso verso l’alto, un bemolle spesso verso il basso: Sol♯ tende a La, La♭ a Sol. Ascolta prima il tasto da solo, poi in due contesti.
        </p>
        <div class="article-highlight-box">
          <h4>Prova d’ascolto: Sol♯ o La♭?</h4>
          <p>L’accordo centrale contiene entrambe le volte lo stesso tasto. In La minore è la terza di Mi7 e sale a La come sensibile. In Do maggiore è la terza di Fa minore e scende a Sol.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Solo la nota</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Come Sol♯: Lam – Mi7 – Lam</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ Come La♭: Do – Fam – Do</button>
          </div>
        </div>
        <p>
          Anche gli intervalli cambiano nome allo stesso modo. Fa – La♭ è una <strong>terza minore</strong>, Fa – Sol♯ una <strong>seconda eccedente</strong>. Entrambe comprendono tre semitoni. L’orecchio decide in base al contesto e la notazione fissa questa decisione.
        </p>

        <h3>Un tritono, due destinazioni</h3>
        <p>
          Con il tritono la faccenda si fa particolarmente interessante. I tasti Si e Fa fanno parte di Sol7 e, scritti Do♭ e Fa, anche di Re♭7. I due accordi condividono quindi il loro nucleo più teso, eppure risolvono in tonalità completamente diverse.
        </p>
        <div class="article-highlight-box">
          <h4>Prova d’ascolto: stessa tensione, due risoluzioni</h4>
          <p>Si – Fa è una quinta diminuita e si chiude su Do – Mi. Do♭ – Fa è una quarta eccedente e si apre su Si♭ – Sol♭.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Solo il tritono</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ Sol7 → Do</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ Re♭7 → Sol♭</button>
          </div>
        </div>
        <p>
          Chi compone sfrutta questa ambiguità per passare a sorpresa in tonalità lontane. Si parla di <strong>modulazione enarmonica</strong>. Nel jazz si sostituisce spesso Sol7 direttamente con Re♭7: è la <strong>sostituzione di tritono</strong>.
        </p>

        <h3>Anche le tonalità hanno un doppio</h3>
        <p>
          Fa♯ maggiore (6 ♯) e Sol♭ maggiore (6 ♭) usano gli stessi tasti e si incontrano in basso nel circolo delle quinte. Nelle altre coppie di solito vince la scrittura con meno alterazioni: Re♭ maggiore (5 ♭) invece di Do♯ maggiore (7 ♯), Si maggiore (5 ♯) invece di Do♭ maggiore (7 ♭).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Vai al circolo delle quinte →</button>
        </div>

        <h3>Suonano davvero sempre uguali?</h3>
        <p>
          Su pianoforte e tastiera sì, perché il temperamento equabile rende uguali tutti i semitoni. Nell’intonazione naturale no: sali di due terze maggiori pure da Do e arrivi a un Sol♯. La♭ si trova una terza maggiore pura sotto il Do superiore ed è più alto di circa 41 cent, quasi mezzo semitono.
        </p>
        <div class="article-highlight-box">
          <h4>Prova d’ascolto: Sol♯ puro contro La♭ puro</h4>
          <p>Confronta prima le singole note. Insieme stridono chiaramente.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Sol♯ puro</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ La♭ puro</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ Entrambi insieme</button>
          </div>
        </div>
        <p>
          Per questo alcuni organi e clavicembali del Rinascimento e del Barocco avevano i tasti neri spezzati. Chi canta o suona uno strumento ad arco adatta ancora oggi l’intonazione al contesto. Nelle melodie una sensibile come Sol♯ spesso si avvicina ancora di più alla sua meta e finisce più in alto di La♭.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">Vai all’articolo sull’accordatura →</button>
        </div>

        <h3>Come trovare la scrittura giusta</h3>
        <ul class="article-steps-list">
          <li><strong>Controlla la tonalità:</strong> Se la nota appartiene alla scala, usa l’alterazione della scala.</li>
          <li><strong>Controlla l’accordo:</strong> Scrivi triadi e accordi di settima in modo che si sovrappongano per terze.</li>
          <li><strong>Controlla la direzione:</strong> Le note di passaggio cromatiche si scrivono di solito con ♯ salendo (Fa – Fa♯ – Sol) e con ♭ scendendo (Sol – Sol♭ – Fa).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Guarda le alterazioni sul pentagramma →</button>
        </div>
      </div>
    `,
    nl: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmonie &amp; notatie</span>
        <h2>Eén toets, twee namen</h2>
        <p class="article-lead">
          Op de piano zit er tussen F en G maar één zwarte toets. De ene keer heet hij Fis, de andere keer Ges. Tonen die hetzelfde klinken maar verschillend worden geschreven, heten <strong>enharmonisch gelijk</strong>. Als je de ene naam vervangt door de andere, heet dat een <strong>enharmonische verwisseling</strong>.
        </p>

        <h3>Deze tonen delen een toets</h3>
        <ul class="article-steps-list">
          <li><strong>Zwarte toetsen:</strong> Cis = Des, Dis = Es, Fis = Ges, Gis = As, Ais = Bes. In het Duits heet Bes (B♭) gewoon B.</li>
          <li><strong>Witte toetsen:</strong> Eis = F, Fes = E, Bis = C, Ces = B. Ook witte toetsen kunnen dus een voorteken krijgen.</li>
          <li><strong>Dubbele voortekens:</strong> Fisis (F met dubbelkruis) = G, Beses (B met dubbelmol) = A.</li>
        </ul>

        <h3>Waarom één naam niet genoeg is</h3>
        <p>
          Majeur- en mineurtoonladders gebruiken elke stamtoon precies één keer. Daarom spel je D-majeur als D – E – <strong>Fis</strong> – G – A – B – Cis. Met Ges zouden er twee verschillende G’s in de toonladder staan en helemaal geen F. In Des-majeur is het precies andersom: Des – Es – F – <strong>Ges</strong> – As – Bes – C. Hier zou Fis de volgorde verstoren.
        </p>
        <p>
          Hetzelfde geldt voor akkoorden. Drieklanken zijn opgebouwd uit tertsen, dus uit elke tweede stamtoon. c-mineur schrijf je als C – Es – G. C – Dis – G klinkt op de piano hetzelfde, maar ziet er niet meer uit als een drieklank.
        </p>

        <h3>De schrijfwijze laat de richting zien</h3>
        <p>
          Een kruis wijst vaak omhoog, een mol vaak omlaag: Gis neigt naar A, As naar G. Luister eerst naar de toets alleen en daarna in twee verschillende omgevingen.
        </p>
        <div class="article-highlight-box">
          <h4>Luistercheck: Gis of As?</h4>
          <p>Het middelste akkoord bevat beide keren dezelfde toets. In a-mineur is het de terts van E7 en trekt hij als leidtoon omhoog naar A. In C-majeur is het de terts van f-mineur en zakt hij omlaag naar G.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Alleen de toon</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Als Gis: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ Als As: C – Fm – C</button>
          </div>
        </div>
        <p>
          Ook intervallen veranderen daardoor van naam. F – As is een <strong>kleine terts</strong>, F – Gis een <strong>overmatige secunde</strong>. Allebei beslaan ze drie halve tonen. Je gehoor beslist op basis van de context, en het notenschrift legt die keuze vast.
        </p>

        <h3>Eén tritonus, twee bestemmingen</h3>
        <p>
          Bij de tritonus wordt het extra spannend. De toetsen B en F zitten in G7 en, geschreven als Ces en F, ook in Des7. Beide akkoorden delen dus hun meest spanningsvolle kern en lossen toch op naar heel verschillende toonsoorten.
        </p>
        <div class="article-highlight-box">
          <h4>Luistercheck: dezelfde spanning, twee oplossingen</h4>
          <p>B – F is een verminderde kwint en trekt samen naar C – E. Ces – F is een overmatige kwart en opent zich naar Bes – Ges.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Alleen de tritonus</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ Des7 → Ges</button>
          </div>
        </div>
        <p>
          Componisten gebruiken zulke dubbelzinnigheden om verrassend naar verre toonsoorten over te stappen. Dat heet <strong>enharmonische modulatie</strong>. In de jazz vervangt men G7 vaak direct door Des7, de zogenoemde <strong>tritonussubstitutie</strong>.
        </p>

        <h3>Ook toonsoorten hebben dubbelgangers</h3>
        <p>
          Fis-majeur (6 ♯) en Ges-majeur (6 ♭) gebruiken dezelfde pianotoetsen en komen elkaar onderaan de kwintencirkel tegen. Bij andere paren wint meestal de schrijfwijze met de minste voortekens: Des-majeur (5 ♭) in plaats van Cis-majeur (7 ♯), B-majeur (5 ♯) in plaats van Ces-majeur (7 ♭).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Naar de kwintencirkel →</button>
        </div>

        <h3>Klinkt het echt altijd hetzelfde?</h3>
        <p>
          Op een piano en keyboard wel, want de gelijkzwevende stemming maakt alle halve tonen precies even groot. In de reine stemming niet: stapel je vanaf C twee reine grote tertsen op elkaar, dan kom je uit op een Gis. De As ligt één reine grote terts onder de bovenste C en is ongeveer 41 cent hoger, dus bijna de helft van een halve toon.
        </p>
        <div class="article-highlight-box">
          <h4>Luistercheck: reine Gis tegen reine As</h4>
          <p>Vergelijk eerst de afzonderlijke tonen. Samen wrijven ze duidelijk.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Reine Gis</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ Reine As</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ Beide samen</button>
          </div>
        </div>
        <p>
          Sommige orgels en klavecimbels uit de renaissance en barok hadden daarom gedeelde zwarte toetsen. Wie zingt of een strijkinstrument bespeelt, past de toonhoogte vandaag de dag nog steeds aan de context aan. In melodieën schuift een leidtoon zoals Gis daardoor vaak nog dichter naar zijn doel toe en komt zo hoger uit dan As.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">Naar het artikel over stemming →</button>
        </div>

        <h3>Zo vind je de juiste schrijfwijze</h3>
        <ul class="article-steps-list">
          <li><strong>Controleer de toonsoort:</strong> Hoort de toon bij de toonladder, gebruik dan het bijbehorende voorteken.</li>
          <li><strong>Controleer het akkoord:</strong> Schrijf drieklanken en septiemakkoorden zo dat ze zijn opgebouwd uit tertsen.</li>
          <li><strong>Controleer de richting:</strong> Chromatische doorgangstonen schrijf je stijgend meestal met ♯ (F – Fis – G) en dalend meestal met ♭ (G – Ges – F).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Voortekens op de notenbalk bekijken →</button>
        </div>
      </div>
    `,
    da: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmoni &amp; notation</span>
        <h2>Én tangent, to navn</h2>
        <p class="article-lead">
          Mellem F og G er der én sort tangent. Tonen kan hedde Fis eller Ges. På et ligesvævende klaver er de to toner <strong>enharmonisk ens</strong>. Når du skriver den samme klang med et andet tonenavn, kaldes det en <strong>enharmonisk omtydning</strong>.
        </p>

        <h3>Disse toner deler samme tangent</h3>
        <ul class="article-steps-list">
          <li><strong>Sorte tangenter:</strong> Cis = Des, Dis = Es, Fis = Ges, Gis = As, Ais = B. Det dansk-tyske B hedder internationalt B♭.</li>
          <li><strong>Hvide tangenter</strong> Eis = F, Fes = E, His = C, Ces = H. Et fortegn kan altså også føre til en hvid tangent.</li>
          <li><strong>Dobbelte fortegn:</strong> Fisis (F med dobbeltkryds) = G, Hesses (H med dobbelt-b) = A.</li>
        </ul>

        <h3>Hvorfor ét navn ikke er nok</h3>
        <p>
          Dur- og molskalaer bruger hvert stamtonenavne præcis én gang. d-dur hedder derfor D – E – <strong>Fis</strong> – G – A – H – Cis. Med Ges ville det stået to forskellige G’er i skalaen og ingen F i det hele taget. I des-dur er det omvendt: Des – Es – F – <strong>Ges</strong> – As – B – C. Her ville Fis ødelagt mønsteret.
        </p>
        <p>
          Det samme gælder for akkorder. Treklange bygges af tertser, altså af hver anden stamtone. c-mol skrives C – Es – G. C – Dis – G klinger ens på klaveret, men ser ikke længere ud som en treklang.
        </p>

        <h3>Skrivemåden viser retningen</h3>
        <p>
          Et kryds peger ofte opad, en b ofte nedad: Gis stræber mod A, As mod G. Lyt først til tangenten alene, og derefter i to forskellige sammenhænge.
        </p>
        <div class="article-highlight-box">
          <h4>Lyttetjek: Gis eller As?</h4>
          <p>Den midterste akkord indeholder den samme tangent begge gange. I a-mol er den terts i E7 og trækker som ledetone opad mod A. I c-dur er den terts i f-mol og synker nedad mod G.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Kun tonen</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Som Gis: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ Som As: C – Fm – C</button>
          </div>
        </div>
        <p>
          Tæl først tonenavnene. Fra F til As er der tre navne, F, G og A. Derfor er F–As en <strong>lille terts</strong>. Fra F til Gis er der kun to navne, F og G. Derfor er F–Gis en <strong>forstørret sekund</strong>. Begge intervaller spænder over tre halvtoner og lyder ens i ligesvævende stemning.
        </p>

        <h3>Én tritonus, to mål</h3>
        <p>
          Særlig spændende bliver det med tritonus. Tangenterne H og F indgår i G7, og – skrevet som Ces og F – også i D♭7. Begge akkorder deler altså sin mest spændingsfyldte kerne, og alligevel løser de sig op til helt forskellige tonearter.
        </p>
        <div class="article-highlight-box">
          <h4>Lyttetjek: samme spænding, to opløsninger</h4>
          <p>H – F er en formindsket kvint og trækker sig sammen til C – E. Ces – F er en forstørret kvart og åbner sig ud til B – Ges.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Kun tritonus</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ D♭7 → G♭</button>
          </div>
        </div>
        <p>
          Komponister udnytter sådan dobbelttydighed til at glide overraskende ind i fjerne tonearter. Dette kaldes <strong>enharmonisk modulation</strong>. I jazz erstatter man ofte G7 direkte med D♭7, såkalt <strong>tritonussubstitution</strong>.
        </p>

        <h3>Også tonearter har dobbeltgængere</h3>
        <p>
          fis-dur (6 ♯) og ges-dur (6 ♭) ligger på de samme tangenter og mødes nederst i kvintcirklen. For andre par vinder som regel skrivemåden med færrest fortegn: des-dur (5 ♭) i stedet for cis-dur (7 ♯), h-dur (5 ♯) i stedet for ces-dur (7 ♭).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Til kvintcirklen →</button>
        </div>

        <h3>Klinger det virkelig altid ens?</h3>
        <p>
          På et ligesvævende klaver er Gis og As den samme tangent. Prøv nu at tænke i rene tertser. Går du to rene store tertser op fra C, får du Gis. Går du en ren stor terts ned fra det høje C, får du As. I denne stemning ligger As ca. 41 cent højere end Gis, næsten en halv halvtone.
        </p>
        <div class="article-highlight-box">
          <h4>Lyttetjek: ren Gis mod ren As</h4>
          <p>Sammenlign først enkelttonerne. Sammen gnider de tydelig mod hinanden.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Ren Gis</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ Ren As</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ Begge sammen</button>
          </div>
        </div>
        <p>
          Nogle orgler og cembali fra renæssancen og barokken havde derfor delte sorte tangenter. Sangere og strygere tilpasser stadig tonehøjden efter sammenhængen den dag i dag. I melodier rykker en ledetone som Gis ofte endnu nærmere sit mål og bliver højere end As.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">Til artiklen om stemning →</button>
        </div>

        <h3>Sådan finder du rigtigt skrivemåde</h3>
        <ul class="article-steps-list">
          <li><strong>Tjek tonearten:</strong> Hører tonen hjemme i skalaen, gælder skalaens fortegn.</li>
          <li><strong>Tjek akkorden:</strong> Skriv treklange og firklange så de bygges op af tertser.</li>
          <li><strong>Tjek retningen:</strong> Kromatiske gennemgangstoner skrives almindeligvis med ♯ opad (F – Fis – G) og med ♭ nedad (G – Ges – F).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Se fortegn i nodesystemet →</button>
        </div>
      </div>
    `,
    no: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmoni &amp; notasjon</span>
        <h2>Én tangent, to navn</h2>
        <p class="article-lead">
          Mellom F og G på pianoet ligger det én enkelt svart tangent. Noen ganger heter den Fiss, andre ganger Gess. Toner som klinger likt, men skrives forskjellig, kalles <strong>enharmonisk like</strong>. Å bytte ut det ene navnet med det andre kalles <strong>enharmonisk forveksling</strong>.
        </p>

        <h3>Disse tonene deler samme tangent</h3>
        <ul class="article-steps-list">
          <li><strong>Svarte tangenter:</strong> Ciss = Dess, Diss = Ess, Fiss = Gess, Giss = Ass, Aiss = B. Det norsk-tyske B heter internasjonalt B♭.</li>
          <li><strong>Hvite tangenter:</strong> Eiss = F, Fess = E, Hiss = C, Cess = H. Også hvite tangenter kan altså ha fortegn.</li>
          <li><strong>Dobbelte fortegn:</strong> Fississ (F med dobbeltkryss) = G, Hessess (H med dobbelt-b) = A.</li>
        </ul>

        <h3>Hvorfor ett navn ikke er nok</h3>
        <p>
          Dur- og mollskalaer bruker hvert stamtonenavn nøyaktig én gang. D-dur heter derfor D – E – <strong>Fiss</strong> – G – A – H – Ciss. Med Gess ville det stått to ulike G-er i skalaen og ingen F i det hele tatt. I Dess-dur er det omvendt: Dess – Ess – F – <strong>Gess</strong> – Ass – B – C. Her ville Fiss ødelagt mønsteret.
        </p>
        <p>
          Det samme gjelder for akkorder. Treklanger bygges av terser, altså av annenhver stamtone. c-moll skrives C – Ess – G. C – Diss – G klinger likt på pianoet, men ser ikke lenger ut som en treklang.
        </p>

        <h3>Skrivemåten viser retningen</h3>
        <p>
          Et kryss peker ofte oppover, en b ofte nedover: Giss streber mot A, Ass mot G. Lytt først til tangenten alene, og deretter i to ulike sammenhenger.
        </p>
        <div class="article-highlight-box">
          <h4>Lyttesjekk: Giss eller Ass?</h4>
          <p>Den midterste akkorden inneholder den samme tangenten begge gangene. I a-moll er den tersen i E7 og trekker som ledetone oppover mot A. I C-dur er den tersen i f-moll og synker nedover mot G.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Bare tonen</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Som Giss: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ Som Ass: C – Fm – C</button>
          </div>
        </div>
        <p>
          Også intervaller skifter navn på denne måten. F – Ass er en <strong>liten ters</strong>, F – Giss en <strong>forstørret sekund</strong>. Begge spenner over tre halvtoner. Øret avgjør ut fra sammenhengen, og notasjonen holder fast på denne avgjørelsen.
        </p>

        <h3>Én tritonus, to mål</h3>
        <p>
          Særlig spennende blir det med tritonus. Tangentene H og F inngår i G7, og – skrevet som Cess og F – også i D♭7. Begge akkordene deler altså sin mest spenningsfylte kjerne, og likevel løser de seg opp til helt ulike tonearter.
        </p>
        <div class="article-highlight-box">
          <h4>Lyttesjekk: samme spenning, to oppløsninger</h4>
          <p>H – F er en forminsket kvint og trekker seg sammen til C – E. Cess – F er en forstørret kvart og åpner seg ut til B – Gess.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Bare tritonus</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ D♭7 → G♭</button>
          </div>
        </div>
        <p>
          Komponister utnytter slik dobbelttydighet til å skli overraskende inn i fjerne tonearter. Dette kalles <strong>enharmonisk modulasjon</strong>. I jazz erstatter man ofte G7 direkte med D♭7, såkalt <strong>tritonussubstitusjon</strong>.
        </p>

        <h3>Også tonearter har dobbeltgjengere</h3>
        <p>
          Fiss-dur (6 ♯) og Gess-dur (6 ♭) ligger på de samme tangentene og møtes nederst i kvintsirkelen. For andre par vinner som regel skrivemåten med færrest fortegn: Dess-dur (5 ♭) i stedet for Ciss-dur (7 ♯), H-dur (5 ♯) i stedet for Cess-dur (7 ♭).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Til kvintsirkelen →</button>
        </div>

        <h3>Klinger det virkelig alltid likt?</h3>
        <p>
          På piano og keyboard gjør det det, for likesvevende temperatur gjør alle halvtoner like store. I ren stemming derimot: Går man opp to rene store terser fra C, havner man på en Giss. Ass ligger én ren stor ters under den øvre C-en og er rundt 41 cent høyere, altså nesten en halv halvtone.
        </p>
        <div class="article-highlight-box">
          <h4>Lyttesjekk: ren Giss mot ren Ass</h4>
          <p>Sammenlign først enkelttonene. Sammen gnisser de tydelig mot hverandre.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Ren Giss</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ Ren Ass</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ Begge sammen</button>
          </div>
        </div>
        <p>
          Noen orgler og cembali fra renessansen og barokken hadde derfor delte svarte tangenter. Sangere og strykere tilpasser fortsatt tonehøyden etter sammenhengen den dag i dag. I melodier rykker en ledetone som Giss ofte enda nærmere målet sitt og blir høyere enn Ass.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">Til artikkelen om stemming →</button>
        </div>

        <h3>Slik finner du riktig skrivemåte</h3>
        <ul class="article-steps-list">
          <li><strong>Sjekk tonearten:</strong> Hører tonen hjemme i skalaen, gjelder skalaens fortegn.</li>
          <li><strong>Sjekk akkorden:</strong> Skriv treklanger og firklanger slik at de bygges opp av terser.</li>
          <li><strong>Sjekk retningen:</strong> Kromatiske gjennomgangstoner skrives vanligvis med ♯ oppover (F – Fiss – G) og med ♭ nedover (G – Gess – F).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Se fortegn i notesystemet →</button>
        </div>
      </div>
    `,
    pl: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmonia i notacja</span>
        <h2>Jeden klawisz, dwie nazwy</h2>
        <p class="article-lead">
          Między F a G fortepian ma tylko jeden czarny klawisz. Raz nazywa się Fis, raz Ges. Dźwięki, które brzmią tak samo, ale są inaczej zapisane, to dźwięki <strong>enharmonicznie równoważne</strong>. Zastąpienie jednej nazwy drugą to <strong>zamiana enharmoniczna</strong>.
        </p>

        <h3>Te dźwięki dzielą jeden klawisz</h3>
        <ul class="article-steps-list">
          <li><strong>Czarne klawisze:</strong> Cis = Des, Dis = Es, Fis = Ges, Gis = As, Ais = B. Polskie B to w zapisie międzynarodowym B♭.</li>
          <li><strong>Białe klawisze:</strong> Eis = F, Fes = E, His = C, Ces = H. Białe klawisze też mogą więc mieć znak chromatyczny.</li>
          <li><strong>Podwójne znaki:</strong> Fisis (F z podwójnym krzyżykiem) = G, Heses (H z podwójnym bemolem) = A.</li>
        </ul>

        <h3>Dlaczego jedna nazwa nie wystarcza</h3>
        <p>
          Gamy durowe i molowe używają każdej nazwy literowej dokładnie raz. Dlatego D-dur zapisuje się D – E – <strong>Fis</strong> – G – A – H – Cis. Z Ges gama miałaby dwa różne G i żadnego F. W Des-dur jest odwrotnie: Des – Es – F – <strong>Ges</strong> – As – B – C. Tutaj to Fis zaburzyłoby porządek.
        </p>
        <p>
          To samo dotyczy akordów. Trójdźwięki buduje się z tercji, czyli z co drugiej nazwy literowej. c-moll zapisuje się C – Es – G. C – Dis – G brzmi na fortepianie tak samo, ale nie wygląda już jak trójdźwięk.
        </p>

        <h3>Zapis pokazuje kierunek</h3>
        <p>
          Krzyżyk często wskazuje w górę, bemol często w dół: Gis dąży do A, As do G. Posłuchaj najpierw samego klawisza, a potem w dwóch kontekstach.
        </p>
        <div class="article-highlight-box">
          <h4>Test słuchowy: Gis czy As?</h4>
          <p>Środkowy akord za każdym razem zawiera ten sam klawisz. W a-moll jest tercją akordu E7 i jako dźwięk prowadzący ciągnie w górę do A. W C-dur jest tercją akordu f-moll i opada na G.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Tylko dźwięk</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Jako Gis: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ Jako As: C – Fm – C</button>
          </div>
        </div>
        <p>
          Tak samo zmieniają się nazwy interwałów. F – As to <strong>tercja mała</strong>, F – Gis to <strong>sekunda zwiększona</strong>. Oba interwały mają trzy półtony. Ucho rozstrzyga na podstawie kontekstu, a nuty utrwalają tę decyzję.
        </p>

        <h3>Jeden tryton, dwa cele</h3>
        <p>
          Z trytonem robi się szczególnie ciekawie. Klawisze H i F należą do G7, a zapisane jako Ces i F także do Des7. Oba akordy mają więc wspólny, najbardziej napięty rdzeń, a mimo to rozwiązują się do zupełnie różnych tonacji.
        </p>
        <div class="article-highlight-box">
          <h4>Test słuchowy: to samo napięcie, dwa rozwiązania</h4>
          <p>H – F to kwinta zmniejszona, która zwęża się do C – E. Ces – F to kwarta zwiększona, która rozszerza się do B – Ges.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Tylko tryton</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ Des7 → Ges</button>
          </div>
        </div>
        <p>
          Kompozytorzy wykorzystują tę dwuznaczność, by niespodziewanie przejść do odległych tonacji. To <strong>modulacja enharmoniczna</strong>. W jazzie często zastępuje się G7 bezpośrednio akordem Des7. To <strong>substytucja trytonowa</strong>.
        </p>

        <h3>Tonacje też mają sobowtóry</h3>
        <p>
          Fis-dur (6 ♯) i Ges-dur (6 ♭) leżą na tych samych klawiszach i spotykają się na dole koła kwintowego. W innych parach zwykle wygrywa zapis z mniejszą liczbą znaków: Des-dur (5 ♭) zamiast Cis-dur (7 ♯), H-dur (5 ♯) zamiast Ces-dur (7 ♭).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Do koła kwintowego →</button>
        </div>

        <h3>Czy naprawdę zawsze brzmią tak samo?</h3>
        <p>
          Na fortepianie i keyboardzie tak, bo w stroju równomiernie temperowanym wszystkie półtony są równe. W stroju naturalnym nie: idąc od C o dwie czyste tercje wielkie w górę, dojdziesz do Gis. As leży czystą tercję wielką poniżej górnego C i brzmi o około 41 centów wyżej, czyli prawie o pół półtonu.
        </p>
        <div class="article-highlight-box">
          <h4>Test słuchowy: czyste Gis kontra czyste As</h4>
          <p>Najpierw porównaj pojedyncze dźwięki. Razem wyraźnie się ścierają.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Czyste Gis</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ Czyste As</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ Oba razem</button>
          </div>
        </div>
        <p>
          Dlatego niektóre organy i klawesyny renesansu i baroku miały dzielone czarne klawisze. Kto śpiewa lub gra na instrumencie smyczkowym, do dziś dopasowuje wysokość dźwięku do kontekstu. W melodiach dźwięk prowadzący, taki jak Gis, często jeszcze bardziej zbliża się do celu i brzmi wyżej niż As.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">Do artykułu o stroju →</button>
        </div>

        <h3>Jak znaleźć właściwy zapis</h3>
        <ul class="article-steps-list">
          <li><strong>Sprawdź tonację:</strong> Jeśli dźwięk należy do gamy, użyj znaku z tej gamy.</li>
          <li><strong>Sprawdź akord:</strong> Zapisuj trójdźwięki i akordy septymowe tak, by układały się w tercje.</li>
          <li><strong>Sprawdź kierunek:</strong> Chromatyczne dźwięki przejściowe zapisuje się zwykle w górę z ♯ (F – Fis – G), a w dół z ♭ (G – Ges – F).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Zobacz znaki chromatyczne na pięciolinii →</button>
        </div>
      </div>
    `,
    cs: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmonie a notace</span>
        <h2>Jedna klávesa, dvě jména</h2>
        <p class="article-lead">
          Mezi F a G leží na klavíru jediná černá klávesa. Jednou se jmenuje Fis, jindy Ges. Tónům, které znějí stejně, ale píšou se různě, říkáme <strong>enharmonické</strong>. Když jedno jméno nahradíš druhým, provádíš <strong>enharmonickou záměnu</strong>.
        </p>

        <h3>Tyto tóny sdílejí jednu klávesu</h3>
        <ul class="article-steps-list">
          <li><strong>Černé klávesy:</strong> Cis = Des, Dis = Es, Fis = Ges, Gis = As, Ais = B. České B se mezinárodně píše B♭.</li>
          <li><strong>Bílé klávesy:</strong> Eis = F, Fes = E, His = C, Ces = H. I ony tedy můžou mít posuvku.</li>
          <li><strong>Dvojité posuvky:</strong> Fisis (F s dvojkřížkem) = G, Heses (H s dvojitým béčkem) = A.</li>
        </ul>

        <h3>Proč jedno jméno nestačí</h3>
        <p>
          Durové a mollové stupnice používají každé písmeno notové abecedy přesně jednou. D dur se proto píše D – E – <strong>Fis</strong> – G – A – H – Cis. S Ges by ve stupnici stála dvě různá G a žádné F. V Des dur je to naopak: Des – Es – F – <strong>Ges</strong> – As – B – C. Tady by pořádek narušilo Fis.
        </p>
        <p>
          Totéž platí pro akordy. Kvintakordy se stavějí z tercií, tedy z každého druhého písmena. c moll se píše C – Es – G. C – Dis – G zní na klavíru stejně, ale už nevypadá jako kvintakord.
        </p>

        <h3>Zápis ukazuje směr</h3>
        <p>
          Křížek často míří nahoru, béčko často dolů: Gis směřuje k A, As ke G. Poslechni si klávesu nejdřív samotnou a potom ve dvou prostředích.
        </p>
        <div class="article-highlight-box">
          <h4>Zkouška sluchu: Gis, nebo As?</h4>
          <p>Prostřední akord obsahuje v obou případech tutéž klávesu. V a moll je tercií E7 a jako citlivý tón táhne nahoru k A. V C dur je tercií f moll a klesá dolů na G.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Jen tón</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Jako Gis: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ Jako As: C – Fm – C</button>
          </div>
        </div>
        <p>
          Tím mění jméno i intervaly. F – As je <strong>malá tercie</strong>, F – Gis <strong>zvětšená sekunda</strong>. Obě mají tři půltóny. Ucho rozhoduje podle souvislosti, noty toto rozhodnutí zachytí.
        </p>

        <h3>Jeden tritón, dva cíle</h3>
        <p>
          Obzvlášť zajímavé je to u tritónu. Klávesy H a F jsou v G7 a, zapsané jako Ces a F, také v Des7. Oba akordy tedy sdílejí své nejnapjatější jádro, a přesto se rozvádějí do úplně různých tónin.
        </p>
        <div class="article-highlight-box">
          <h4>Zkouška sluchu: stejné napětí, dva rozvody</h4>
          <p>H – F je zmenšená kvinta a stáhne se do C – E. Ces – F je zvětšená kvarta a otevře se do B – Ges.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Jen tritón</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ Des7 → Ges</button>
          </div>
        </div>
        <p>
          Ve skladbách se takové dvojznačnosti využívají k překvapivým přechodům do vzdálených tónin. Říká se tomu <strong>enharmonická modulace</strong>. V jazzu se G7 rádo nahrazuje přímo akordem Des7, to je <strong>tritónová substituce</strong>.
        </p>

        <h3>I tóniny mají dvojníky</h3>
        <p>
          Fis dur (6 ♯) a Ges dur (6 ♭) leží na stejných klávesách a setkávají se dole v kvintovém kruhu. U ostatních dvojic většinou vyhraje zápis s menším počtem posuvek: Des dur (5 ♭) místo Cis dur (7 ♯), H dur (5 ♯) místo Ces dur (7 ♭).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Na kvintový kruh →</button>
        </div>

        <h3>Zní to opravdu vždycky stejně?</h3>
        <p>
          Na klavíru a klávesách ano, protože rovnoměrně temperované ladění má všechny půltóny stejně velké. V čistém ladění ne: když od C postavíš dvě čisté velké tercie nahoru, dojdeš na Gis. As leží čistou velkou tercii pod horním C a je asi o 41 centů výš, tedy skoro o polovinu půltónu.
        </p>
        <div class="article-highlight-box">
          <h4>Zkouška sluchu: čisté Gis vs. čisté As</h4>
          <p>Nejdřív porovnej jednotlivé tóny. Společně se o sebe zřetelně třou.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Čisté Gis</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ Čisté As</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ Obě společně</button>
          </div>
        </div>
        <p>
          Některé varhany a cembala v renesanci a baroku měly proto dělené černé klávesy. Kdo zpívá nebo hraje na smyčcový nástroj, přizpůsobuje výšku souvislosti dodnes. V melodiích se přitom citlivý tón jako Gis často posune ještě blíž ke svému cíli a vyjde výš než As.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">Na článek o ladění →</button>
        </div>

        <h3>Jak najít správný zápis</h3>
        <ul class="article-steps-list">
          <li><strong>Zkontroluj tóninu:</strong> Když tón patří do stupnice, platí její předznamenání.</li>
          <li><strong>Zkontroluj akord:</strong> Kvintakordy a septakordy piš tak, aby byly postavené z tercií.</li>
          <li><strong>Zkontroluj směr:</strong> Chromatické průchody se nahoru většinou píšou s ♯ (F – Fis – G), dolů většinou s ♭ (G – Ges – F).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Podívat se na posuvky v notové osnově →</button>
        </div>
      </div>
    `,
    tr: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Armoni ve notasyon</span>
        <h2>Tek tuş, iki ad</h2>
        <p class="article-lead">
          Piyanoda Fa ile Sol arasında tek bir siyah tuş vardır. Bazen adı Fa♯, bazen Sol♭ olur. Aynı tınlayan ama farklı yazılan seslere <strong>anarmonik sesler</strong> denir. Bir adın yerine ötekini koymaya ise <strong>anarmonik değişim</strong> denir.
        </p>

        <h3>Bu sesler aynı tuşu paylaşır</h3>
        <ul class="article-steps-list">
          <li><strong>Siyah tuşlar:</strong> Do♯ = Re♭, Re♯ = Mi♭, Fa♯ = Sol♭, Sol♯ = La♭, La♯ = Si♭. Almancada Si♭ kısaca B diye adlandırılır.</li>
          <li><strong>Beyaz tuşlar:</strong> Mi♯ = Fa, Fa♭ = Mi, Si♯ = Do, Do♭ = Si. Yani beyaz tuşlar da değiştirme işareti alabilir.</li>
          <li><strong>Çift işaretler:</strong> Fa çift diyez = Sol, Si çift bemol = La.</li>
        </ul>

        <h3>Neden tek ad yetmez</h3>
        <p>
          Majör ve minör diziler her nota adını tam bir kez kullanır. Bu yüzden Re majör şöyle yazılır: Re – Mi – <strong>Fa♯</strong> – Sol – La – Si – Do♯. Sol♭ yazılsaydı dizide iki farklı Sol olur, hiç Fa olmazdı. Re♭ majörde durum tersidir: Re♭ – Mi♭ – Fa – <strong>Sol♭</strong> – La♭ – Si♭ – Do. Burada düzeni Fa♯ bozardı.
        </p>
        <p>
          Aynısı akorlar için de geçerlidir. Üç sesli akorlar üçlülerden, yani birer atlanan nota adlarından kurulur. Do minör Do – Mi♭ – Sol diye yazılır. Do – Re♯ – Sol piyanoda aynı tınlar, ama artık üç sesli bir akor gibi görünmez.
        </p>

        <h3>Yazılış yönü gösterir</h3>
        <p>
          Diyez çoğu zaman yukarıyı, bemol çoğu zaman aşağıyı gösterir: Sol♯ La'ya, La♭ Sol'e yönelir. Önce tuşu tek başına, sonra iki farklı ortamda dinle.
        </p>
        <div class="article-highlight-box">
          <h4>Dinleme testi: Sol♯ mi, La♭ mi?</h4>
          <p>Ortadaki akor iki seferde de aynı tuşu içerir. La minörde bu ses Mi7 akorunun üçlüsüdür ve yeden olarak La'ya çıkar. Do majörde ise Fa minör akorunun üçlüsüdür ve Sol'e iner.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Yalnızca ses</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Sol♯ olarak: Lam – Mi7 – Lam</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ La♭ olarak: Do – Fam – Do</button>
          </div>
        </div>
        <p>
          Aralıkların adı da böyle değişir. Fa – La♭ bir <strong>küçük üçlü</strong>, Fa – Sol♯ ise bir <strong>artık ikili</strong> aralığıdır. İkisi de üç yarım ses genişliğindedir. Kulağın bağlama göre karar verir, nota yazısı da bu kararı kayda geçirir.
        </p>

        <h3>Tek triton, iki hedef</h3>
        <p>
          Triton işi özellikle ilginç kılar. Si ve Fa tuşları Sol7 akorunda yer alır; Do♭ ve Fa diye yazıldıklarında Re♭7 akorunda da bulunurlar. İki akor en gergin çekirdeğini paylaşır, yine de bambaşka tonlara çözülür.
        </p>
        <div class="article-highlight-box">
          <h4>Dinleme testi: aynı gerilim, iki çözüm</h4>
          <p>Si – Fa eksik beşlidir ve Do – Mi aralığına doğru kapanır. Do♭ – Fa artık dörtlüdür ve Si♭ – Sol♭ aralığına doğru açılır.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Yalnızca triton</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ Sol7 → Do</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ Re♭7 → Sol♭</button>
          </div>
        </div>
        <p>
          Besteciler bu belirsizlikten yararlanarak uzak tonlara şaşırtıcı biçimde geçer. Buna <strong>anarmonik modülasyon</strong> denir. Cazda Sol7 yerine çoğu zaman doğrudan Re♭7 çalınır. Bunun adı <strong>triton ikamesi</strong>.
        </p>

        <h3>Tonların da ikizi var</h3>
        <p>
          Fa♯ majör (6 ♯) ile Sol♭ majör (6 ♭) aynı tuşları kullanır ve beşliler çemberinin en altında buluşur. Diğer çiftlerde genellikle daha az işaretli yazılış kazanır: Do♯ majör (7 ♯) yerine Re♭ majör (5 ♭), Do♭ majör (7 ♭) yerine Si majör (5 ♯).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Beşliler çemberine git →</button>
        </div>

        <h3>Gerçekten her zaman aynı mı tınlar?</h3>
        <p>
          Piyanoda ve klavyede evet, çünkü eşit tamperaman bütün yarım sesleri aynı büyüklükte yapar. Saf akortta ise hayır: Do'dan iki saf büyük üçlü yukarı çıkarsan bir Sol♯ sesine varırsın. La♭ ise üstteki Do'nun bir saf büyük üçlü altındadır ve yaklaşık 41 sent daha tizdir, yani neredeyse yarım sesin yarısı kadar.
        </p>
        <div class="article-highlight-box">
          <h4>Dinleme testi: saf Sol♯ ve saf La♭</h4>
          <p>Önce sesleri tek tek karşılaştır. Birlikte belirgin biçimde sürtüşürler.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Saf Sol♯</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ Saf La♭</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ İkisi birlikte</button>
          </div>
        </div>
        <p>
          Bu yüzden Rönesans ve Barok döneminin bazı org ve klavsenlerinde bölünmüş siyah tuşlar vardı. Şarkı söyleyenler ve yaylı çalgı çalanlar bugün de ses yüksekliğini bağlama göre ayarlar. Ezgilerde Sol♯ gibi bir yeden çoğu zaman hedefine daha da yaklaşır ve La♭ sesinden daha tiz olur.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">Akort makalesine git →</button>
        </div>

        <h3>Doğru yazılış nasıl bulunur</h3>
        <ul class="article-steps-list">
          <li><strong>Tonu kontrol et:</strong> Ses diziye aitse dizinin işaretini kullan.</li>
          <li><strong>Akoru kontrol et:</strong> Üç sesli akorları ve yedili akorları üçlüler üst üste gelecek şekilde yaz.</li>
          <li><strong>Yönü kontrol et:</strong> Kromatik geçiş sesleri genellikle çıkarken ♯ ile (Fa – Fa♯ – Sol), inerken ♭ ile (Sol – Sol♭ – Fa) yazılır.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Değiştirme işaretlerini portede gör →</button>
        </div>
      </div>
    `,
    uk: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Гармонія та нотація</span>
        <h2>Одна клавіша, дві назви</h2>
        <p class="article-lead">
          Між F і G на фортепіано є лише одна чорна клавіша. Іноді вона зветься F♯, іноді G♭. Звуки, які звучать однаково, але записуються по-різному, називають <strong>енгармонічно рівними</strong>. Заміну однієї назви іншою називають <strong>енгармонічною заміною</strong>.
        </p>

        <h3>Ці звуки ділять одну клавішу</h3>
        <ul class="article-steps-list">
          <li><strong>Чорні клавіші:</strong> C♯ = D♭, D♯ = E♭, F♯ = G♭, G♯ = A♭, A♯ = B♭. У німецькій традиції B♭ називають просто B.</li>
          <li><strong>Білі клавіші:</strong> E♯ = F, F♭ = E, B♯ = C, C♭ = B. Отже, білі клавіші теж можуть мати знак альтерації.</li>
          <li><strong>Подвійні знаки:</strong> F із дубль-дієзом = G, B із дубль-бемолем = A.</li>
        </ul>

        <h3>Чому однієї назви замало</h3>
        <p>
          Мажорні й мінорні гами використовують кожну назву ноти рівно один раз. Тому ре мажор записують D – E – <strong>F♯</strong> – G – A – B – C♯. Із G♭ у гамі було б дві різні G і жодної F. У ре-бемоль мажорі навпаки: D♭ – E♭ – F – <strong>G♭</strong> – A♭ – B♭ – C. Тут порядок порушила б F♯.
        </p>
        <p>
          Те саме стосується акордів. Тризвуки будують із терцій, тобто беруть назви нот через одну. До мінор записують C – E♭ – G. C – D♯ – G звучить на фортепіано так само, але вже не схоже на тризвук.
        </p>

        <h3>Запис показує напрямок</h3>
        <p>
          Дієз часто вказує вгору, бемоль часто вниз: G♯ прагне до A, A♭ до G. Послухай спершу саму клавішу, а потім у двох контекстах.
        </p>
        <div class="article-highlight-box">
          <h4>Тест на слух: G♯ чи A♭?</h4>
          <p>Середній акорд обидва рази містить ту саму клавішу. У ля мінорі це терція акорду E7, і як ввідний тон вона тягнеться вгору до A. У до мажорі це терція фа мінору, і вона сходить униз до G.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Лише звук</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Як G♯: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ Як A♭: C – Fm – C</button>
          </div>
        </div>
        <p>
          Так само змінюються й назви інтервалів. F – A♭ — це <strong>мала терція</strong>, F – G♯ — це <strong>збільшена секунда</strong>. Обидва інтервали охоплюють три півтони. Слух вирішує за контекстом, а ноти фіксують це рішення.
        </p>

        <h3>Один тритон, дві цілі</h3>
        <p>
          З тритоном стає особливо цікаво. Клавіші B і F входять до G7, а записані як C♭ і F — також до D♭7. Обидва акорди мають спільне найнапруженіше ядро, але розв’язуються в зовсім різні тональності.
        </p>
        <div class="article-highlight-box">
          <h4>Тест на слух: та сама напруга, два розв’язання</h4>
          <p>B – F — це зменшена квінта, вона стискається до C – E. C♭ – F — це збільшена кварта, вона розширюється до B♭ – G♭.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Лише тритон</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ D♭7 → G♭</button>
          </div>
        </div>
        <p>
          Композитори використовують цю двозначність, щоб несподівано перейти в далекі тональності. Це називається <strong>енгармонічна модуляція</strong>. У джазі G7 часто замінюють одразу на D♭7. Це <strong>тритонова заміна</strong>.
        </p>

        <h3>Тональності теж мають двійників</h3>
        <p>
          Фа-дієз мажор (6 ♯) і соль-бемоль мажор (6 ♭) лежать на тих самих клавішах і зустрічаються внизу квінтового кола. В інших парах зазвичай перемагає запис із меншою кількістю знаків: ре-бемоль мажор (5 ♭) замість до-дієз мажору (7 ♯), сі мажор (5 ♯) замість до-бемоль мажору (7 ♭).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">До квінтового кола →</button>
        </div>

        <h3>Чи справді вони завжди звучать однаково?</h3>
        <p>
          На фортепіано й клавішних так, бо рівномірна темперація робить усі півтони однаковими. У чистому строї ні: піднімись від C на дві чисті великі терції, і ти дійдеш до G♯. A♭ лежить на чисту велику терцію нижче від верхнього C і звучить приблизно на 41 цент вище, тобто майже на пів півтону.
        </p>
        <div class="article-highlight-box">
          <h4>Тест на слух: чистий G♯ проти чистого A♭</h4>
          <p>Спершу порівняй окремі звуки. Разом вони виразно труться один об одного.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Чистий G♯</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ Чистий A♭</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ Обидва разом</button>
          </div>
        </div>
        <p>
          Тому деякі органи й клавесини епохи Відродження та бароко мали розділені чорні клавіші. Ті, хто співає або грає на смичкових, і сьогодні пристосовують висоту звуку до контексту. У мелодіях ввідний тон, як-от G♯, часто ще ближче підходить до своєї цілі й стає вищим за A♭.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">До статті про стрій →</button>
        </div>

        <h3>Як знайти правильний запис</h3>
        <ul class="article-steps-list">
          <li><strong>Перевір тональність:</strong> Якщо звук належить до гами, використовуй знак цієї гами.</li>
          <li><strong>Перевір акорд:</strong> Записуй тризвуки й септакорди так, щоб вони складалися з терцій.</li>
          <li><strong>Перевір напрямок:</strong> Хроматичні прохідні звуки вгору зазвичай пишуть із ♯ (F – F♯ – G), а вниз із ♭ (G – G♭ – F).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Переглянути знаки альтерації на нотному стані →</button>
        </div>
      </div>
    `,
    ur: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">ہارمونی اور نوٹیشن</span>
        <h2>ایک کنجی، دو نام</h2>
        <p class="article-lead">
          پیانو پر F اور G کے درمیان صرف ایک کالی کنجی ہے۔ کبھی اس کا نام F♯‎ ہوتا ہے، کبھی G♭‎۔ جو سُر ایک جیسے سنائی دیں مگر مختلف لکھے جائیں، انہیں <strong>این ہارمونک برابر</strong> کہتے ہیں۔ ایک نام کی جگہ دوسرا نام لکھنا <strong>این ہارمونک تبدیلی</strong> کہلاتا ہے۔
        </p>

        <h3>یہ سُر ایک ہی کنجی پر ہیں</h3>
        <ul class="article-steps-list">
          <li><strong>کالی کنجیاں:</strong> C♯‎ = D♭‎, D♯‎ = E♭‎, F♯‎ = G♭‎, G♯‎ = A♭‎, A♯‎ = B♭‎۔ جرمن میں B♭‎ کو صرف B کہتے ہیں۔</li>
          <li><strong>سفید کنجیاں:</strong> E♯‎ = F, F♭‎ = E, B♯‎ = C, C♭‎ = B۔ یعنی سفید کنجیوں کے ساتھ بھی شارپ یا فلیٹ آ سکتا ہے۔</li>
          <li><strong>دہری علامتیں:</strong> F ڈبل شارپ اور G ایک ہی کنجی ہیں، اسی طرح B ڈبل فلیٹ اور A۔</li>
        </ul>

        <h3>ایک نام کافی کیوں نہیں</h3>
        <p>
          میجر اور مائنر اسکیل ہر حرف کو ٹھیک ایک بار استعمال کرتے ہیں۔ اسی لیے D میجر یوں لکھا جاتا ہے: D – E – <strong>F♯‎</strong> – G – A – B – C♯‎۔ اگر G♭‎ لکھیں تو اسکیل میں دو مختلف G ہوں گے اور F بالکل نہیں ہوگا۔ D♭‎ میجر میں معاملہ الٹا ہے: D♭‎ – E♭‎ – F – <strong>G♭‎</strong> – A♭‎ – B♭‎ – C۔ یہاں F♯‎ ترتیب بگاڑ دے گا۔
        </p>
        <p>
          کورڈز پر بھی یہی اصول لاگو ہے۔ ٹرائڈ تھرڈز سے بنتے ہیں، یعنی ایک حرف چھوڑ کر اگلا حرف۔ C مائنر کو C – E♭‎ – G لکھتے ہیں۔ C – D♯‎ – G پیانو پر ایک جیسا سنائی دیتا ہے، مگر دیکھنے میں ٹرائڈ نہیں لگتا۔
        </p>

        <h3>لکھائی سمت بتاتی ہے</h3>
        <p>
          شارپ اکثر اوپر اور فلیٹ اکثر نیچے کی طرف اشارہ کرتا ہے: G♯‎ کا رخ A کی طرف ہے، A♭‎ کا G کی طرف۔ پہلے کنجی اکیلی سنیں، پھر دو مختلف ماحول میں۔
        </p>
        <div class="article-highlight-box">
          <h4>سننے کا امتحان: G♯‎ یا A♭‎؟</h4>
          <p>درمیانی کورڈ میں دونوں بار وہی کنجی ہے۔ A مائنر میں یہ E7 کا تھرڈ ہے اور لیڈنگ ٹون کے طور پر اوپر A کی طرف کھنچتی ہے۔ C میجر میں یہ F مائنر کا تھرڈ ہے اور نیچے G پر اترتی ہے۔</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ صرف سُر</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ بطور G♯‎: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ بطور A♭‎: C – Fm – C</button>
          </div>
        </div>
        <p>
          وقفوں کے نام بھی اسی طرح بدلتے ہیں۔ F – A♭‎ ایک <strong>چھوٹا تھرڈ</strong> ہے، جبکہ F – G♯‎ ایک <strong>آگمینٹڈ سیکنڈ</strong> ہے۔ دونوں میں تین سیمی ٹون ہیں۔ کان سیاق سے فیصلہ کرتا ہے اور نوٹیشن اس فیصلے کو محفوظ کر لیتی ہے۔
        </p>

        <h3>ایک ٹرائی ٹون، دو منزلیں</h3>
        <p>
          ٹرائی ٹون میں بات خاص طور پر دلچسپ ہو جاتی ہے۔ B اور F کی کنجیاں G7 میں شامل ہیں، اور C♭‎ اور F لکھی جائیں تو D♭‎7 میں بھی۔ دونوں کورڈز کا سب سے تناؤ بھرا حصہ مشترک ہے، پھر بھی وہ بالکل مختلف سُروں میں حل ہوتے ہیں۔
        </p>
        <div class="article-highlight-box">
          <h4>سننے کا امتحان: وہی تناؤ، دو حل</h4>
          <p>B – F ڈمنشڈ ففتھ ہے اور اندر کی طرف C – E پر سمٹتا ہے۔ C♭‎ – F آگمینٹڈ فورتھ ہے اور باہر کی طرف B♭‎ – G♭‎ پر کھلتا ہے۔</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ صرف ٹرائی ٹون</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ D♭‎7 → G♭‎</button>
          </div>
        </div>
        <p>
          موسیقار اس دہرے مطلب سے فائدہ اٹھا کر اچانک دور کی کیز میں چلے جاتے ہیں۔ اسے <strong>این ہارمونک ماڈیولیشن</strong> کہتے ہیں۔ جاز میں اکثر G7 کی جگہ سیدھا D♭‎7 بجایا جاتا ہے۔ اس کا نام <strong>ٹرائی ٹون سبسٹی ٹیوشن</strong> ہے۔
        </p>

        <h3>کیز کے بھی ہم شکل ہوتے ہیں</h3>
        <p>
          F♯‎ میجر ‎(6 ♯)‎ اور G♭‎ میجر ‎(6 ♭)‎ انہی کنجیوں پر بجتے ہیں اور سرکل آف ففتھس کے نچلے سرے پر ملتے ہیں۔ باقی جوڑوں میں عموماً کم علامتوں والی لکھائی جیتتی ہے: C♯‎ میجر ‎(7 ♯)‎ کے بجائے D♭‎ میجر ‎(5 ♭)‎، اور C♭‎ میجر ‎(7 ♭)‎ کے بجائے B میجر ‎(5 ♯)‎۔
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">سرکل آف ففتھس کی طرف →</button>
        </div>

        <h3>کیا یہ واقعی ہمیشہ ایک جیسے سنائی دیتے ہیں؟</h3>
        <p>
          پیانو اور کی بورڈ پر ہاں، کیونکہ مساوی ٹیمپرامنٹ تمام آدھے سُر برابر کر دیتا ہے۔ خالص ٹیوننگ میں نہیں: C سے دو خالص بڑے تھرڈ اوپر جائیں تو آپ G♯‎ پر پہنچتے ہیں۔ A♭‎ اوپر والے C سے ایک خالص بڑا تھرڈ نیچے ہے اور تقریباً 41 سینٹ اونچا ہے، یعنی تقریباً آدھے سُر کا نصف۔
        </p>
        <div class="article-highlight-box">
          <h4>سننے کا امتحان: خالص G♯‎ بمقابلہ خالص A♭‎</h4>
          <p>پہلے الگ الگ سُروں کا موازنہ کریں۔ ایک ساتھ وہ صاف ٹکراتے ہیں۔</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ خالص G♯‎</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ خالص A♭‎</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ دونوں ایک ساتھ</button>
          </div>
        </div>
        <p>
          اسی لیے نشاۃ ثانیہ اور باروک دور کے کچھ آرگن اور ہارپسیکورڈ میں کالی کنجیاں دو حصوں میں بٹی ہوتی تھیں۔ گانے والے اور گز سے بجنے والے تار ساز بجانے والے آج بھی سُر کی اونچائی سیاق کے مطابق ڈھالتے ہیں۔ دھنوں میں G♯‎ جیسا لیڈنگ ٹون اکثر اپنی منزل کے اور قریب چلا جاتا ہے اور A♭‎ سے اونچا ہو جاتا ہے۔
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">ٹیوننگ والے مضمون کی طرف →</button>
        </div>

        <h3>درست لکھائی کیسے ڈھونڈیں</h3>
        <ul class="article-steps-list">
          <li><strong>کی دیکھیں:</strong> اگر سُر اسکیل کا حصہ ہے تو اسکیل ہی کی علامت استعمال کریں۔</li>
          <li><strong>کورڈ دیکھیں:</strong> ٹرائڈ اور سیونتھ کورڈ اس طرح لکھیں کہ وہ تھرڈز کی ترتیب میں بیٹھیں۔</li>
          <li><strong>سمت دیکھیں:</strong> کرومیٹک گزرتے سُر اوپر جاتے ہوئے عموماً ♯‎ سے ‎(F – F♯‎ – G)‎ اور نیچے آتے ہوئے ♭‎ سے ‎(G – G♭‎ – F)‎ لکھے جاتے ہیں۔</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">اسٹاف پر شارپ اور فلیٹ دیکھیں →</button>
        </div>
      </div>
    `,
    ar: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">الهارموني والتدوين</span>
        <h2>مفتاح واحد واسمان</h2>
        <p class="article-lead">
          بين F وG على البيانو مفتاح أسود واحد فقط. يُسمّى أحياناً F♯‎ وأحياناً G♭‎. النغمات التي تبدو متطابقة في السمع لكنها تُكتب بشكل مختلف تُسمّى <strong>مترادفات إنهارمونية</strong>. أما استبدال أحد الاسمين بالآخر فيُسمّى <strong>التبديل الإنهارموني</strong>.
        </p>

        <h3>هذه النغمات تتشارك مفتاحاً واحداً</h3>
        <ul class="article-steps-list">
          <li><strong>المفاتيح السوداء:</strong> C♯‎ = D♭‎, D♯‎ = E♭‎, F♯‎ = G♭‎, G♯‎ = A♭‎, A♯‎ = B♭‎. وفي الألمانية تُسمّى B♭‎ ببساطة B.</li>
          <li><strong>المفاتيح البيضاء:</strong> E♯‎ = F, F♭‎ = E, B♯‎ = C, C♭‎ = B. إذن يمكن للمفاتيح البيضاء أيضاً أن تحمل علامة تحويل.</li>
          <li><strong>العلامات المزدوجة:</strong> F مع دييز مزدوج هي نفسها G، وB مع بيمول مزدوج هي نفسها A.</li>
        </ul>

        <h3>لماذا لا يكفي اسم واحد</h3>
        <p>
          تستخدم السلالم الكبيرة والصغيرة كل حرف مرة واحدة بالضبط. لذلك يُكتب سلم D الكبير هكذا: D – E – <strong>F♯‎</strong> – G – A – B – C♯‎. ولو كتبنا G♭‎ لكان في السلم نغمتا G مختلفتان ولا توجد F إطلاقاً. وفي D♭‎ الكبير يحدث العكس: D♭‎ – E♭‎ – F – <strong>G♭‎</strong> – A♭‎ – B♭‎ – C. هنا تُخلّ F♯‎ بالترتيب.
        </p>
        <p>
          ينطبق الأمر نفسه على التآلفات. تُبنى التآلفات الثلاثية من ثالثات، أي بأخذ حرف وترك الذي يليه. يُكتب C الصغير هكذا: C – E♭‎ – G. أما C – D♯‎ – G فيبدو مطابقاً في السمع على البيانو، لكنه لم يعد يشبه تآلفاً ثلاثياً.
        </p>

        <h3>الكتابة تُظهر الاتجاه</h3>
        <p>
          يشير الدييز غالباً إلى الأعلى والبيمول غالباً إلى الأسفل: تميل G♯‎ إلى A، وتميل A♭‎ إلى G. استمع أولاً إلى المفتاح وحده، ثم في سياقين مختلفين.
        </p>
        <div class="article-highlight-box">
          <h4>اختبار سمعي: G♯‎ أم A♭‎؟</h4>
          <p>يحتوي التآلف الأوسط في المرتين على المفتاح نفسه. في A الصغير هو ثالثة E7 ويصعد إلى A بوصفه النغمة الحساسة. وفي C الكبير هو ثالثة F الصغير ويهبط إلى G.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ النغمة وحدها</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ بوصفها G♯‎: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ بوصفها A♭‎: C – Fm – C</button>
          </div>
        </div>
        <p>
          تتغيّر أسماء المسافات بالطريقة نفسها. F – A♭‎ هي <strong>ثالثة صغيرة</strong>، أما F – G♯‎ فهي <strong>ثانية زائدة</strong>. كلتاهما تضم ثلاثة أنصاف درجات. تقرّر الأذن بحسب السياق، ويثبّت التدوين هذا القرار.
        </p>

        <h3>ترايتون واحد ووجهتان</h3>
        <p>
          يصبح الأمر مشوّقاً جداً مع الترايتون. المفتاحان B وF جزء من G7، وإذا كُتبا C♭‎ وF فهما أيضاً جزء من D♭‎7. يتشارك التآلفان نواتهما الأشد توتراً، ومع ذلك ينحلّان إلى سلّمين مختلفين تماماً.
        </p>
        <div class="article-highlight-box">
          <h4>اختبار سمعي: التوتر نفسه وحلّان</h4>
          <p>B – F خامسة ناقصة تنغلق نحو C – E. وC♭‎ – F رابعة زائدة تنفتح نحو B♭‎ – G♭‎.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ الترايتون وحده</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ D♭‎7 → G♭‎</button>
          </div>
        </div>
        <p>
          يستغل المؤلفون هذا الالتباس للانتقال المفاجئ إلى سلالم بعيدة. يُسمّى ذلك <strong>التحويل الإنهارموني</strong>. وفي الجاز كثيراً ما يُستبدل G7 مباشرةً بـ D♭‎7، ويُعرف ذلك باسم <strong>استبدال الترايتون</strong>.
        </p>

        <h3>للسلالم أيضاً توائم</h3>
        <p>
          يستخدم F♯‎ الكبير ‎(6 ♯)‎ وG♭‎ الكبير ‎(6 ♭)‎ المفاتيح نفسها ويلتقيان في أسفل دائرة الخامسات. وفي الأزواج الأخرى تفوز عادةً الكتابة ذات العلامات الأقل: D♭‎ الكبير ‎(5 ♭)‎ بدلاً من C♯‎ الكبير ‎(7 ♯)‎، وB الكبير ‎(5 ♯)‎ بدلاً من C♭‎ الكبير ‎(7 ♭)‎.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">إلى دائرة الخامسات →</button>
        </div>

        <h3>هل تتطابق في السمع دائماً حقاً؟</h3>
        <p>
          على البيانو ولوحات المفاتيح نعم، لأن التعديل المتساوي يجعل كل أنصاف الدرجات بالحجم نفسه. أما في الضبط النقي فلا: اصعد من C ثالثتين كبيرتين نقيتين فتصل إلى G♯‎. وتقع A♭‎ تحت C العليا بثالثة كبيرة نقية، وهي أعلى بنحو 41 سنت، أي ما يقارب نصف نصف الدرجة.
        </p>
        <div class="article-highlight-box">
          <h4>اختبار سمعي: G♯‎ النقية مقابل A♭‎ النقية</h4>
          <p>قارن أولاً بين النغمتين منفردتين. معاً تتصادمان بوضوح.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ G♯‎ النقية</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ A♭‎ النقية</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ الاثنتان معاً</button>
          </div>
        </div>
        <p>
          لهذا كانت لبعض آلات الأرغن والهاربسيكورد في عصر النهضة والباروك مفاتيح سوداء مقسومة. وما زال المغنون وعازفو الآلات الوترية القوسية يكيّفون طبقة الصوت مع السياق حتى اليوم. وفي الألحان كثيراً ما تقترب نغمة حساسة مثل G♯‎ أكثر من هدفها فتصبح أعلى من A♭‎.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">إلى المقال عن الضبط →</button>
        </div>

        <h3>كيف تجد الكتابة الصحيحة</h3>
        <ul class="article-steps-list">
          <li><strong>تحقّق من السلم:</strong> إذا كانت النغمة من السلم فاستخدم علامة السلم نفسه.</li>
          <li><strong>تحقّق من التآلف:</strong> اكتب التآلفات الثلاثية وتآلفات السابعة بحيث تتراكب من ثالثات.</li>
          <li><strong>تحقّق من الاتجاه:</strong> تُكتب نغمات العبور الكروماتية عادةً بعلامة ♯‎ صعوداً ‎(F – F♯‎ – G)‎ وبعلامة ♭‎ هبوطاً ‎(G – G♭‎ – F)‎.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">شاهد علامات التحويل على المدرج →</button>
        </div>
      </div>
    `,
    sv: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmonik &amp; notation</span>
        <h2>En tangent, två namn</h2>
        <p class="article-lead">
          Mellan F och G ligger en enda svart tangent på pianot. Ibland heter den Fiss, ibland Gess. Toner som låter likadant men skrivs olika kallas <strong>enharmoniskt lika</strong>. Byter du det ena namnet mot det andra gör du en <strong>enharmonisk förväxling</strong>.
        </p>

        <h3>De här tonerna delar tangent</h3>
        <ul class="article-steps-list">
          <li><strong>Svarta tangenter:</strong> Ciss = Dess, Diss = Ess, Fiss = Gess, Giss = Ass, Aiss = Bess (B♭). I äldre svenska noter kan samma ton heta B.</li>
          <li><strong>Vita tangenter:</strong> Eiss = F, Fess = E, Biss = C, Cess = B. Även de kan alltså ha förtecken.</li>
          <li><strong>Dubbla förtecken:</strong> Fississ (F med dubbelkors) = G, Bessess (B med dubbel-b) = A.</li>
        </ul>

        <h3>Varför ett namn inte räcker</h3>
        <p>
          Dur- och mollskalor använder varje stamton exakt en gång. Därför heter D-dur D – E – <strong>Fiss</strong> – G – A – B – Ciss. Med Gess skulle det finnas två olika G i skalan och inget F alls. I Dess-dur är det tvärtom: Dess – Ess – F – <strong>Gess</strong> – Ass – Bess – C. Där skulle Fiss störa ordningen.
        </p>
        <p>
          Samma sak gäller ackord. Treklanger byggs av terser, alltså av varannan stamton. c-moll skrivs C – Ess – G. C – Diss – G låter likadant på pianot men ser inte längre ut som en treklang.
        </p>

        <h3>Stavningen visar riktningen</h3>
        <p>
          Ett kors pekar ofta uppåt, ett b ofta nedåt: Giss strävar mot A, Ass mot G. Hör först tangenten ensam och sedan i två sammanhang.
        </p>
        <div class="article-highlight-box">
          <h4>Lyssningstest: Giss eller Ass?</h4>
          <p>Mittenackordet innehåller samma tangent båda gångerna. I a-moll är den tersen i E7 och drar som ledton upp till A. I C-dur är den tersen i f-moll och sjunker ner till G.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Bara tonen</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Som Giss: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ Som Ass: C – Fm – C</button>
          </div>
        </div>
        <p>
          Även intervall byter namn på det sättet. F – Ass är en <strong>liten ters</strong>, F – Giss en <strong>överstigande sekund</strong>. Båda omfattar tre halvtoner. Örat avgör efter sammanhanget, och noterna skriver fast beslutet.
        </p>

        <h3>En tritonus, två mål</h3>
        <p>
          Extra spännande blir det med tritonus. Tangenterna B och F finns i G7 och, skrivna som Cess och F, även i Dess7. De båda ackorden delar alltså sin mest spänningsfyllda kärna och löses ändå upp i helt olika tonarter.
        </p>
        <div class="article-highlight-box">
          <h4>Lyssningstest: samma spänning, två upplösningar</h4>
          <p>B – F är en förminskad kvint och drar ihop sig till C – E. Cess – F är en överstigande kvart och öppnar sig till Bess – Gess.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Bara tritonus</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ Dess7 → Gess</button>
          </div>
        </div>
        <p>
          Tonsättare använder sådana dubbeltydigheter för att överraskande byta till avlägsna tonarter. Det kallas <strong>enharmonisk modulation</strong>. I jazz byter man gärna ut G7 direkt mot Dess7, <strong>tritonussubstitutionen</strong>.
        </p>

        <h3>Även tonarter har dubbelgångare</h3>
        <p>
          Fiss-dur (6 ♯) och Gess-dur (6 ♭) ligger på samma tangenter och möts längst ner i kvintcirkeln. Hos andra par vinner oftast stavningen med färre förtecken: Dess-dur (5 ♭) i stället för Ciss-dur (7 ♯), B-dur (5 ♯) i stället för Cess-dur (7 ♭).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Till kvintcirkeln →</button>
        </div>

        <h3>Låter det verkligen alltid likadant?</h3>
        <p>
          På piano och keyboard ja, för den liksvävande stämningen gör alla halvtoner lika stora. I ren stämning inte: bygger du två rena stora terser uppåt från C hamnar du på ett Giss. Ass ligger en ren stor ters under det höga C och är ungefär 41 cent högre, alltså nästan en halv halvton.
        </p>
        <div class="article-highlight-box">
          <h4>Lyssningstest: rent Giss mot rent Ass</h4>
          <p>Jämför först tonerna var för sig. Tillsammans skaver de tydligt.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Rent Giss</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ Rent Ass</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ Båda tillsammans</button>
          </div>
        </div>
        <p>
          Därför hade en del orglar och cembali under renässansen och barocken delade svarta tangenter. Den som sjunger eller spelar ett stråkinstrument anpassar än i dag tonhöjden efter sammanhanget. I melodier flyttar en ledton som Giss ofta till och med närmare sitt mål och hamnar högre än Ass.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">Till artikeln om stämning →</button>
        </div>

        <h3>Så hittar du rätt stavning</h3>
        <ul class="article-steps-list">
          <li><strong>Kontrollera tonarten:</strong> Hör tonen till skalan gäller skalans förtecken.</li>
          <li><strong>Kontrollera ackordet:</strong> Skriv treklanger och septimackord så att de byggs upp av terser.</li>
          <li><strong>Kontrollera riktningen:</strong> Kromatiska genomgångar skrivs uppåt oftast med ♯ (F – Fiss – G) och nedåt oftast med ♭ (G – Gess – F).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Se förtecken i notsystemet →</button>
        </div>
      </div>
    `,
    el: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Αρμονία και σημειογραφία</span>
        <h2>Ένα πλήκτρο, δύο ονόματα</h2>
        <p class="article-lead">
          Ανάμεσα στη φα και στη σολ υπάρχει στο πιάνο ένα μόνο μαύρο πλήκτρο. Άλλοτε το λέμε φα♯ και άλλοτε σολ♭. Νότες που ακούγονται ίδιες αλλά γράφονται διαφορετικά λέγονται <strong>εναρμόνιες</strong>. Όταν αλλάζεις το ένα όνομα με το άλλο, κάνεις <strong>εναρμόνια αλλαγή</strong>.
        </p>

        <h3>Αυτές οι νότες μοιράζονται ένα πλήκτρο</h3>
        <ul class="article-steps-list">
          <li><strong>Μαύρα πλήκτρα:</strong> ντο♯ = ρε♭, ρε♯ = μι♭, φα♯ = σολ♭, σολ♯ = λα♭, λα♯ = σι♭.</li>
          <li><strong>Άσπρα πλήκτρα:</strong> μι♯ = φα, φα♭ = μι, σι♯ = ντο, ντο♭ = σι. Αλλοίωση μπορούν λοιπόν να έχουν και τα άσπρα πλήκτρα.</li>
          <li><strong>Διπλές αλλοιώσεις:</strong> φα διπλή δίεση = σολ, σι διπλή ύφεση = λα.</li>
        </ul>

        <h3>Γιατί δεν αρκεί ένα όνομα</h3>
        <p>
          Οι μείζονες και οι ελάσσονες κλίμακες χρησιμοποιούν κάθε όνομα νότας ακριβώς μία φορά. Γι’ αυτό η Ρε μείζονα γράφεται ρε – μι – <strong>φα♯</strong> – σολ – λα – σι – ντο♯. Με σολ♭ η κλίμακα θα είχε δύο διαφορετικές σολ και καμία φα. Στη Ρε♭ μείζονα συμβαίνει το αντίθετο: ρε♭ – μι♭ – φα – <strong>σολ♭</strong> – λα♭ – σι♭ – ντο. Εδώ η φα♯ θα χαλούσε τη σειρά.
        </p>
        <p>
          Το ίδιο ισχύει για τις συγχορδίες. Οι τρίφωνες χτίζονται με τρίτες, δηλαδή με κάθε δεύτερο όνομα νότας. Η Cm γράφεται ντο – μι♭ – σολ. Το ντο – ρε♯ – σολ ακούγεται ίδιο στο πιάνο, αλλά δεν μοιάζει πια με τρίφωνη.
        </p>

        <h3>Η γραφή δείχνει την κατεύθυνση</h3>
        <p>
          Η δίεση δείχνει συχνά προς τα πάνω και η ύφεση συχνά προς τα κάτω: η σολ♯ γέρνει προς τη λα, η λα♭ προς τη σολ. Άκου πρώτα το πλήκτρο μόνο του και μετά σε δύο διαφορετικά περιβάλλοντα.
        </p>
        <div class="article-highlight-box">
          <h4>Δοκιμή ήχου: σολ♯ ή λα♭;</h4>
          <p>Η μεσαία συγχορδία έχει και τις δύο φορές το ίδιο πλήκτρο. Στη Λα ελάσσονα είναι η τρίτη της E7 και τραβά ως προσαγωγέας προς τα πάνω, στη λα. Στη Ντο μείζονα είναι η τρίτη της Fm και βουλιάζει προς τα κάτω, στη σολ.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Μόνο η νότα</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Ως σολ♯: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ Ως λα♭: C – Fm – C</button>
          </div>
        </div>
        <p>
          Και τα διαστήματα αλλάζουν όνομα με τον ίδιο τρόπο. Το φα – λα♭ είναι <strong>μικρή τρίτη</strong>, το φα – σολ♯ <strong>αυξημένη δευτέρα</strong>. Και τα δύο έχουν τρία ημιτόνια. Το αυτί σου αποφασίζει από τα συμφραζόμενα και η σημειογραφία καταγράφει αυτή την απόφαση.
        </p>

        <h3>Ένα τρίτονο, δύο προορισμοί</h3>
        <p>
          Με το τρίτονο γίνεται ακόμη πιο συναρπαστικό. Τα πλήκτρα σι και φα ανήκουν στη G7 και, γραμμένα ως ντο♭ και φα, ανήκουν και στη D♭7. Οι δύο συγχορδίες μοιράζονται τον πιο τεταμένο πυρήνα τους και όμως λύνονται σε εντελώς διαφορετικές τονικότητες.
        </p>
        <div class="article-highlight-box">
          <h4>Δοκιμή ήχου: ίδια ένταση, δύο λύσεις</h4>
          <p>Το σι – φα είναι ελαττωμένη πέμπτη και κλείνει στο ντο – μι. Το ντο♭ – φα είναι αυξημένη τετάρτη και ανοίγει στο σι♭ – σολ♭.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Μόνο το τρίτονο</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ D♭7 → G♭</button>
          </div>
        </div>
        <p>
          Οι συνθέτες χρησιμοποιούν αυτή τη διπλή σημασία για να περάσουν ξαφνικά σε μακρινές τονικότητες. Αυτό λέγεται <strong>εναρμόνια μετατροπία</strong>. Στην τζαζ βάζουν συχνά στη θέση της G7 κατευθείαν τη D♭7, την <strong>αντικατάσταση τριτόνου</strong>.
        </p>

        <h3>Και οι τονικότητες έχουν σωσίες</h3>
        <p>
          Η Φα♯ μείζονα (6 ♯) και η Σολ♭ μείζονα (6 ♭) έχουν τα ίδια πλήκτρα και συναντιούνται στο κάτω μέρος του κύκλου των πεμπτών. Στα άλλα ζευγάρια κερδίζει συνήθως η γραφή με τις λιγότερες αλλοιώσεις: Ρε♭ μείζονα (5 ♭) και όχι Ντο♯ μείζονα (7 ♯), Σι μείζονα (5 ♯) και όχι Ντο♭ μείζονα (7 ♭).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Στον κύκλο των πεμπτών →</button>
        </div>

        <h3>Ακούγονται πραγματικά πάντα ίδιες;</h3>
        <p>
          Στο πιάνο και στα πλήκτρα ναι, γιατί το συγκερασμένο κούρδισμα κάνει όλα τα ημιτόνια ίσα. Στο φυσικό κούρδισμα όχι: αν ανέβεις από τη ντο δύο φυσικές μεγάλες τρίτες, φτάνεις σε μια σολ♯. Η λα♭ βρίσκεται μία φυσική μεγάλη τρίτη κάτω από την πάνω ντο και είναι περίπου 41 σεντς πιο ψηλά, σχεδόν μισό ημιτόνιο.
        </p>
        <div class="article-highlight-box">
          <h4>Δοκιμή ήχου: φυσική σολ♯ και φυσική λα♭</h4>
          <p>Σύγκρινε πρώτα τις νότες μία μία. Μαζί τρίβονται καθαρά.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Φυσική σολ♯</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ Φυσική λα♭</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ Και οι δύο μαζί</button>
          </div>
        </div>
        <p>
          Γι’ αυτό μερικά εκκλησιαστικά όργανα και τσέμπαλα της Αναγέννησης και του μπαρόκ είχαν χωρισμένα μαύρα πλήκτρα. Στη φωνή και στα έγχορδα προσαρμόζουμε και σήμερα το ύψος στα συμφραζόμενα. Στις μελωδίες ένας προσαγωγέας όπως η σολ♯ πλησιάζει συχνά ακόμη περισσότερο τον στόχο του και καταλήγει πιο ψηλά από τη λα♭.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">Στο άρθρο για το κούρδισμα →</button>
        </div>

        <h3>Πώς βρίσκεις τη σωστή γραφή</h3>
        <ul class="article-steps-list">
          <li><strong>Κοίτα την τονικότητα:</strong> Αν η νότα ανήκει στην κλίμακα, χρησιμοποίησε την αλλοίωση της κλίμακας.</li>
          <li><strong>Κοίτα τη συγχορδία:</strong> Γράψε τρίφωνες και συγχορδίες με εβδόμη έτσι, ώστε να στοιβάζονται σε τρίτες.</li>
          <li><strong>Κοίτα την κατεύθυνση:</strong> Οι χρωματικές διαβατικές νότες γράφονται συνήθως με ♯ προς τα πάνω (φα – φα♯ – σολ) και με ♭ προς τα κάτω (σολ – σολ♭ – φα).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Δες τις αλλοιώσεις στο πεντάγραμμο →</button>
        </div>
      </div>
    `,
    fi: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmonia ja nuottikirjoitus</span>
        <h2>Yksi kosketin, kaksi nimeä</h2>
        <p class="article-lead">
          Pianossa F:n ja G:n välissä on yksi musta kosketin. Joskus sen nimi on Fis, joskus Ges. Säveliä, jotka kuulostavat samalta mutta kirjoitetaan eri tavalla, kutsutaan <strong>enharmonisiksi</strong>. Kun nimi vaihdetaan toiseen, puhutaan <strong>enharmonisesta vaihdosta</strong>.
        </p>

        <h3>Nämä sävelet jakavat koskettimen</h3>
        <ul class="article-steps-list">
          <li><strong>Mustat koskettimet:</strong> Cis = Des, Dis = Es, Fis = Ges, Gis = As, Ais = B. Kansainvälisesti B:n nimi on B♭.</li>
          <li><strong>Valkoiset koskettimet:</strong> Eis = F, Fes = E, His = C, Ces = H. Myös valkoisella koskettimella voi siis olla etumerkki.</li>
          <li><strong>Kaksoisetumerkit:</strong> Fisis = G, Heses = A.</li>
        </ul>

        <h3>Miksi yksi nimi ei riitä</h3>
        <p>
          Duuri- ja molliasteikoissa jokainen kirjainnimi esiintyy täsmälleen kerran. Siksi D-duuri kirjoitetaan D – E – <strong>Fis</strong> – G – A – H – Cis. Ges-sävelen kanssa asteikossa olisi kaksi eri G:tä eikä yhtään F:ää. Des-duurissa on toisin päin: Des – Es – F – <strong>Ges</strong> – As – B – C. Siinä Fis rikkoisi kuvion.
        </p>
        <p>
          Sama pätee sointuihin. Kolmisoinnut rakennetaan tersseistä eli joka toisesta kirjaimesta. c-molli kirjoitetaan C – Es – G. C – Dis – G kuulostaa pianossa samalta, mutta ei enää näytä kolmisoinnulta.
        </p>

        <h3>Kirjoitustapa näyttää suunnan</h3>
        <p>
          Ylennysmerkki osoittaa usein ylös, alennusmerkki usein alas: Gis nojaa kohti A:ta, As kohti G:tä. Kuuntele kosketin ensin yksinään ja sitten kahdessa eri ympäristössä.
        </p>
        <div class="article-highlight-box">
          <h4>Kuuntelukoe: Gis vai As?</h4>
          <p>Keskimmäisessä soinnussa on molemmilla kerroilla sama kosketin. a-mollissa se on E7:n terssi ja vetää johtosävelenä ylös A:han. C-duurissa se on f-mollisoinnun terssi ja laskeutuu G:hen.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Pelkkä sävel</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Gis-sävelenä: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ As-sävelenä: C – Fm – C</button>
          </div>
        </div>
        <p>
          Samalla tavalla intervallit vaihtavat nimeä. F – As on <strong>pieni terssi</strong>, F – Gis <strong>ylinouseva sekunti</strong>. Kummassakin on kolme puolisävelaskelta. Korva päättää yhteyden perusteella, ja nuottikirjoitus tallentaa päätöksen.
        </p>

        <h3>Yksi tritonus, kaksi päämäärää</h3>
        <p>
          Tritonuksessa tämä on erityisen jännittävää. Koskettimet H ja F kuuluvat G7:ään ja kirjoitusasussa Ces ja F myös Des7:ään. Soinnuilla on yhteinen jännittynein ydin, ja silti ne purkautuvat aivan eri sävellajeihin.
        </p>
        <div class="article-highlight-box">
          <h4>Kuuntelukoe: sama jännite, kaksi purkausta</h4>
          <p>H – F on vähennetty kvintti ja supistuu säveliin C – E. Ces – F on ylinouseva kvartti ja laajenee säveliin B – Ges.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Pelkkä tritonus</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ Des7 → Ges</button>
          </div>
        </div>
        <p>
          Säveltäjät käyttävät tätä kaksiselitteisyyttä päästäkseen yllättäen kaukaisiin sävellajeihin. Sitä kutsutaan <strong>enharmoniseksi modulaatioksi</strong>. Jazzmuusikot korvaavat G7:n usein suoraan Des7:llä – se on nimeltään <strong>tritonuskorvaus</strong>.
        </p>

        <h3>Myös sävellajeilla on kaksoisolentoja</h3>
        <p>
          Fis-duuri (6 ♯) ja Ges-duuri (6 ♭) käyttävät samoja pianon koskettimia ja kohtaavat kvinttiympyrän alaosassa. Muissa pareissa voittaa yleensä kirjoitusasu, jossa on vähemmän etumerkkejä: Des-duuri (5 ♭) eikä Cis-duuri (7 ♯), H-duuri (5 ♯) eikä Ces-duuri (7 ♭).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Siirry kvinttiympyrään →</button>
        </div>

        <h3>Kuulostavatko ne todella aina samalta?</h3>
        <p>
          Pianolla ja kosketinsoittimilla kyllä, koska tasavireisessä virityksessä jokainen puolisävelaskel on yhtä suuri. Puhtaassa virityksessä eivät: kun nouset C:stä kaksi puhdasta suurta terssiä, päädyt Gis-säveleen. As on yhden puhtaan suuren terssin ylemmän C:n alapuolella ja noin 41 senttiä korkeampi, siis lähes puolikkaan puolisävelaskelen verran.
        </p>
        <div class="article-highlight-box">
          <h4>Kuuntelukoe: puhdas Gis ja puhdas As</h4>
          <p>Vertaa ensin yksittäisiä säveliä. Yhdessä ne hankaavat selvästi.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Puhdas Gis</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ Puhdas As</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ Molemmat yhdessä</button>
          </div>
        </div>
        <p>
          Siksi joissakin renessanssin ja barokin uruissa ja cembaloissa oli jaettuja mustia koskettimia. Laulajat ja jousisoittajat sovittavat sävelkorkeutta yhä yhteyden mukaan. Melodiassa johtosävel kuten Gis siirtyy usein vielä lähemmäs kohdettaan ja on silloin As-säveltä korkeampi.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">Siirry viritystä käsittelevään artikkeliin →</button>
        </div>

        <h3>Näin löydät oikean kirjoitusasun</h3>
        <ul class="article-steps-list">
          <li><strong>Tarkista sävellaji:</strong> Jos sävel kuuluu asteikkoon, käytä asteikon etumerkkiä.</li>
          <li><strong>Tarkista sointu:</strong> Kirjoita kolmi- ja septimisoinnut niin, että ne pinoutuvat tersseittäin.</li>
          <li><strong>Tarkista suunta:</strong> Kromaattiset lomasävelet kirjoitetaan yleensä ylöspäin ♯-merkillä (F – Fis – G) ja alaspäin ♭-merkillä (G – Ges – F).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Katso etumerkit nuottiviivastolla →</button>
        </div>
      </div>
    `,
    pt: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmonia &amp; notação</span>
        <h2>Uma tecla, dois nomes</h2>
        <p class="article-lead">
          Entre Fá e Sol, o piano tem uma única tecla preta. Às vezes ela se chama Fá♯, às vezes Sol♭. Notas que soam iguais, mas se escrevem de forma diferente, são <strong>enarmônicas</strong>. Trocar um nome pelo outro se chama <strong>troca enarmônica</strong>.
        </p>

        <h3>Estas notas dividem a mesma tecla</h3>
        <ul class="article-steps-list">
          <li><strong>Teclas pretas:</strong> Dó♯ = Ré♭, Ré♯ = Mi♭, Fá♯ = Sol♭, Sol♯ = Lá♭, Lá♯ = Si♭.</li>
          <li><strong>Teclas brancas:</strong> Mi♯ = Fá, Fá♭ = Mi, Si♯ = Dó, Dó♭ = Si. Ou seja, teclas brancas também podem ter acidente.</li>
          <li><strong>Acidentes dobrados:</strong> Fá dobrado sustenido = Sol, Si dobrado bemol = Lá.</li>
        </ul>

        <h3>Por que um nome só não basta</h3>
        <p>
          Escalas maiores e menores usam cada nome de nota exatamente uma vez. Por isso, Ré maior se escreve Ré – Mi – <strong>Fá♯</strong> – Sol – Lá – Si – Dó♯. Com Sol♭, a escala teria dois tipos de Sol e nenhum Fá. Em Ré♭ maior é o contrário: Ré♭ – Mi♭ – Fá – <strong>Sol♭</strong> – Lá♭ – Si♭ – Dó. Aqui, Fá♯ quebraria o padrão.
        </p>
        <p>
          O mesmo vale para acordes. Tríades são feitas de terças, ou seja, pulam sempre um nome de nota. Dó menor se escreve Dó – Mi♭ – Sol. Dó – Ré♯ – Sol soa igual no piano, mas já não parece uma tríade.
        </p>

        <h3>A escrita mostra a direção</h3>
        <p>
          Um sustenido costuma apontar para cima, um bemol para baixo: Sol♯ se inclina para Lá, e Lá♭ para Sol. Ouça primeiro a tecla sozinha e depois em dois contextos diferentes.
        </p>
        <div class="article-highlight-box">
          <h4>Teste de escuta: Sol♯ ou Lá♭?</h4>
          <p>O acorde do meio contém a mesma tecla nas duas vezes. Em Lá menor, ela é a terça do E7 e sobe para Lá, como sensível. Em Dó maior, é a terça do Fá menor e desce para Sol.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Só a nota</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Como Sol♯: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ Como Lá♭: C – Fm – C</button>
          </div>
        </div>
        <p>
          Os intervalos também mudam de nome assim. Fá – Lá♭ é uma <strong>terça menor</strong>, e Fá – Sol♯, uma <strong>segunda aumentada</strong>. Os dois têm três semitons. O ouvido decide pelo contexto, e a notação registra essa decisão.
        </p>

        <h3>Um trítono, dois destinos</h3>
        <p>
          Com o trítono, isso fica ainda mais interessante. As teclas Si e Fá pertencem ao G7 e, escritas como Dó♭ e Fá, também ao D♭7. Os dois acordes têm em comum o núcleo mais tenso, mas se resolvem em tonalidades completamente diferentes.
        </p>
        <div class="article-highlight-box">
          <h4>Teste de escuta: mesma tensão, duas resoluções</h4>
          <p>Si – Fá é uma quinta diminuta e se fecha em Dó – Mi. Dó♭ – Fá é uma quarta aumentada e se abre em Si♭ – Sol♭.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Só o trítono</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ D♭7 → G♭</button>
          </div>
        </div>
        <p>
          Na composição, essa ambiguidade permite chegar de surpresa a tonalidades distantes. Isso se chama <strong>modulação enarmônica</strong>. No jazz, é comum trocar o G7 diretamente por D♭7, o que se chama <strong>substituição tritonal</strong>.
        </p>

        <h3>Tonalidades também têm duplos</h3>
        <p>
          Fá♯ maior (6 ♯) e Sol♭ maior (6 ♭) usam as mesmas teclas do piano e se encontram embaixo, no círculo das quintas. Em outros pares, costuma vencer a escrita com menos acidentes: Ré♭ maior (5 ♭) em vez de Dó♯ maior (7 ♯), Si maior (5 ♯) em vez de Dó♭ maior (7 ♭).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Ir para o círculo das quintas →</button>
        </div>

        <h3>Elas soam mesmo sempre iguais?</h3>
        <p>
          No piano e no teclado, sim, porque no temperamento igual todos os semitons têm o mesmo tamanho. Na afinação pura, não: subindo duas terças maiores puras a partir de Dó, chega-se a um Sol♯. O Lá♭ fica uma terça maior pura abaixo do Dó agudo e é cerca de 41 cents mais alto, quase meio semitom.
        </p>
        <div class="article-highlight-box">
          <h4>Teste de escuta: Sol♯ puro contra Lá♭ puro</h4>
          <p>Compare primeiro as notas sozinhas. Juntas, elas se chocam claramente.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Sol♯ puro</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ Lá♭ puro</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ Os dois juntos</button>
          </div>
        </div>
        <p>
          Por isso, alguns órgãos e cravos do Renascimento e do Barroco tinham teclas pretas divididas. Quem canta ou toca cordas ajusta a altura ao contexto até hoje. Em melodias, uma sensível como Sol♯ muitas vezes se aproxima ainda mais da nota de chegada e fica mais alta que o Lá♭.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">Ir para o artigo sobre afinação →</button>
        </div>

        <h3>Como encontrar a escrita certa</h3>
        <ul class="article-steps-list">
          <li><strong>Confira a tonalidade:</strong> se a nota pertence à escala, use o acidente da escala.</li>
          <li><strong>Confira o acorde:</strong> escreva tríades e acordes de sétima de modo que se empilhem em terças.</li>
          <li><strong>Confira a direção:</strong> notas de passagem cromáticas costumam ser escritas com ♯ subindo (Fá – Fá♯ – Sol) e com ♭ descendo (Sol – Sol♭ – Fá).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Ver acidentes na pauta →</button>
        </div>
      </div>
    `,
    ja: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">和声と記譜</span>
        <h2>1つの鍵盤、2つの名前</h2>
        <p class="article-lead">
          ピアノのFとGの間には、黒鍵が1つあります。F♯と呼ぶときも、G♭と呼ぶときもあります。同じ高さで書き方の違う音を<strong>異名同音</strong>（エンハーモニック）と言います。片方の名前をもう片方に書き換えることを、<strong>異名同音の読み替え</strong>と言います。
        </p>

        <h3>同じ鍵盤になる音</h3>
        <ul class="article-steps-list">
          <li><strong>黒鍵：</strong>C♯ = D♭、D♯ = E♭、F♯ = G♭、G♯ = A♭、A♯ = B♭。日本の音名では、嬰ハ＝変ニ、嬰ヘ＝変トのように言います。</li>
          <li><strong>白鍵：</strong>E♯ = F、F♭ = E、B♯ = C、C♭ = B。白鍵にも、臨時記号が付くことがあります。</li>
          <li><strong>ダブルシャープとダブルフラット：</strong>Fのダブルシャープ＝G、Bのダブルフラット＝A。</li>
        </ul>

        <h3>なぜ、名前が1つでは足りない？</h3>
        <p>
          長音階と短音階では、どの音名もちょうど1回ずつ使います。だからニ長調は、D – E – <strong>F♯</strong> – G – A – B – C♯と書きます。G♭と書くと、違うGが2つになり、Fがなくなってしまいます。変ニ長調では逆に、D♭ – E♭ – F – <strong>G♭</strong> – A♭ – B♭ – Cです。ここではF♯が並びを崩します。
        </p>
        <p>
          コードも同じです。三和音は3度の積み重ね、つまり音名を1つおきに使います。CマイナーはC – E♭ – Gと書きます。C – D♯ – Gも、ピアノでは同じ音ですが、もう三和音には見えません。
        </p>

        <h3>書き方が、向きを示す</h3>
        <p>
          ♯は上へ、♭は下へ向かうことが多くあります。G♯はAへ、A♭はGへ進みたがります。まず鍵盤の音だけを、次に2つの違う流れの中で聴きましょう。
        </p>
        <div class="article-highlight-box">
          <h4>聴いて確かめる：G♯かA♭か？</h4>
          <p>真ん中のコードには、どちらも同じ鍵盤が入っています。イ短調では、E7の3度で、導音としてAへ上がろうとします。ハ長調では、Fマイナーの3度で、Gへ沈んでいきます。</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ 音だけ</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ G♯として：Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ A♭として：C – Fm – C</button>
          </div>
        </div>
        <p>
          音程の名前も、同じように変わります。F – A♭は<strong>短3度</strong>、F – G♯は<strong>増2度</strong>。どちらも半音3つ分です。耳は前後関係から判断し、楽譜はその判断を書きとめます。
        </p>

        <h3>1つのトライトーン、2つの行き先</h3>
        <p>
          トライトーンでは、とくにおもしろいことが起こります。BとFの鍵盤はG7の一部ですが、C♭とFと書けばD♭7の一部でもあります。2つのコードは、いちばん緊張した核を分け合いながら、まったく違う調へ解決します。
        </p>
        <div class="article-highlight-box">
          <h4>聴いて確かめる：同じ緊張、2つの解決</h4>
          <p>B – Fは減5度で、内側のC – Eへ縮まります。C♭ – Fは増4度で、外側のB♭ – G♭へ開きます。</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ トライトーンだけ</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ D♭7 → G♭</button>
          </div>
        </div>
        <p>
          作曲家は、このあいまいさを使って、遠い調へふいに滑り込みます。これが<strong>異名同音の転調</strong>（エンハーモニック転調）です。ジャズでは、G7をそのままD♭7に置き換えることがよくあります。これが<strong>裏コード</strong>です。
        </p>

        <h3>調にも、そっくりさんがいる</h3>
        <p>
          嬰ヘ長調（♯6つ）と変ト長調（♭6つ）は、同じ鍵盤を使い、五度圏のいちばん下で出会います。ほかの組では、ふつう調号の少ないほうを使います。嬰ハ長調（♯7つ）より変ニ長調（♭5つ）、変ハ長調（♭7つ）よりロ長調（♯5つ）です。
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">五度圏へ →</button>
        </div>

        <h3>本当に、いつも同じ音？</h3>
        <p>
          ピアノやキーボードでは、同じです。平均律では、どの半音も同じ広さだからです。純正律では違います。Cから純正な長3度を2回上がるとG♯に着きます。A♭は、上のCから純正な長3度下で、約41セント高くなります。半音の半分近い差です。
        </p>
        <div class="article-highlight-box">
          <h4>聴いて確かめる：純正なG♯と純正なA♭</h4>
          <p>まず1音ずつ比べましょう。同時に鳴らすと、はっきりぶつかります。</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ 純正なG♯</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ 純正なA♭</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ 2つ同時に</button>
          </div>
        </div>
        <p>
          そのため、ルネサンスやバロックのオルガンやチェンバロには、黒鍵が2つに分かれたものもありました。歌手や弦楽器奏者は、今も前後関係に合わせて高さを変えます。旋律の中では、G♯のような導音は、目指す音にさらに近づき、A♭より高くなることがよくあります。
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">音律の記事へ →</button>
        </div>

        <h3>正しい書き方の見つけ方</h3>
        <ul class="article-steps-list">
          <li><strong>調を確かめる：</strong>音階の中の音なら、その音階の記号を使います。</li>
          <li><strong>コードを確かめる：</strong>三和音と七の和音は、3度で積み重なるように書きます。</li>
          <li><strong>向きを確かめる：</strong>半音の経過音は、ふつう、上がるときは♯（F – F♯ – G）、下がるときは♭（G – G♭ – F）で書きます。</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">五線の上の臨時記号を見る →</button>
        </div>
      </div>
    `,
    ko: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">화성과 기보</span>
        <h2>건반은 하나, 이름은 둘</h2>
        <p class="article-lead">
          피아노에서 F와 G 사이에는 검은건반이 딱 하나 있어요. 어떤 때는 F♯, 어떤 때는 G♭이라고 불러요. 소리는 같은데 다르게 적는 음을 <strong>딴이름한소리(이명동음)</strong>라고 해요. 한 이름을 다른 이름으로 바꿔 적는 것을 <strong>딴이름한소리 바꾸기</strong>라고 해요.
        </p>

        <h3>건반 하나를 나눠 쓰는 음</h3>
        <ul class="article-steps-list">
          <li><strong>검은건반:</strong> C♯ = D♭, D♯ = E♭, F♯ = G♭, G♯ = A♭, A♯ = B♭.</li>
          <li><strong>흰건반:</strong> E♯ = F, F♭ = E, B♯ = C, C♭ = B. 흰건반의 음에도 올림표나 내림표가 붙을 수 있어요.</li>
          <li><strong>겹올림표와 겹내림표:</strong> F𝄪(겹올림 바) = G, B𝄫(겹내림 나) = A.</li>
        </ul>

        <h3>이름 하나로는 왜 부족할까요?</h3>
        <p>
          장음계와 단음계는 알파벳 일곱 개를 꼭 한 번씩 써요. 그래서 라장조는 D – E – <strong>F♯</strong> – G – A – B – C♯이에요. G♭으로 적으면 음계에 서로 다른 G가 두 개 있고 F는 하나도 없게 돼요. 내림라장조에서는 거꾸로예요. D♭ – E♭ – F – <strong>G♭</strong> – A♭ – B♭ – C. 여기서는 F♯이 질서를 깨뜨려요.
        </p>
        <p>
          화음도 마찬가지예요. 3화음은 3도를 쌓아서, 곧 알파벳을 하나씩 건너뛰어 만들어요. C 마이너는 C – E♭ – G로 적어요. C – D♯ – G는 피아노에서 똑같이 들리지만 더는 3화음처럼 보이지 않아요.
        </p>

        <h3>적는 방법이 방향을 알려 줘요</h3>
        <p>
          ♯은 흔히 위를, ♭은 흔히 아래를 가리켜요. G♯은 A로, A♭은 G로 가려고 해요. 먼저 이 건반만 듣고, 그다음 두 가지 흐름 속에서 들어 보세요.
        </p>
        <div class="article-highlight-box">
          <h4>듣기 체크: G♯일까요, A♭일까요?</h4>
          <p>가운데 화음에는 두 번 다 같은 건반이 들어 있어요. 가단조에서는 E7의 3음이고, 이끎음으로서 A로 올라가요. 다장조에서는 F 마이너 코드의 3음이고 G로 내려가요.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ 음만</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ G♯으로: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ A♭으로: C – Fm – C</button>
          </div>
        </div>
        <p>
          음정의 이름도 달라져요. F – A♭은 <strong>단3도</strong>, F – G♯은 <strong>증2도</strong>예요. 둘 다 반음 세 개예요. 귀는 앞뒤 흐름으로 정하고, 악보는 그 결정을 적어 둬요.
        </p>

        <h3>트라이톤 하나, 목적지 둘</h3>
        <p>
          트라이톤에서는 더 재미있어요. 건반 B와 F는 G7 안에 있고, C♭과 F로 적으면 D♭7 안에도 있어요. 두 코드는 긴장이 가장 큰 알맹이를 나눠 가졌는데, 전혀 다른 조로 풀려요.
        </p>
        <div class="article-highlight-box">
          <h4>듣기 체크: 같은 긴장, 두 가지 해결</h4>
          <p>B – F는 감5도이고 C – E로 오므라들어요. C♭ – F는 증4도이고 B♭ – G♭으로 벌어져요.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ 트라이톤만</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ D♭7 → G♭</button>
          </div>
        </div>
        <p>
          작곡가는 이런 두 가지 뜻을 이용해 뜻밖에 먼 조로 옮겨 가요. 이것을 <strong>딴이름한소리 조바꿈</strong>이라고 해요. 재즈에서는 G7을 바로 D♭7로 바꾸기도 해요. <strong>트라이톤 대리</strong>예요.
        </p>

        <h3>조에도 똑같이 들리는 짝이 있어요</h3>
        <p>
          올림바장조(♯ 6개)와 내림사장조(♭ 6개)는 같은 건반을 쓰고 5도권의 맨 아래에서 만나요. 다른 짝은 대개 조표가 적은 쪽을 써요. 올림다장조(♯ 7개) 대신 내림라장조(♭ 5개), 내림다장조(♭ 7개) 대신 나장조(♯ 5개)예요.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">5도권으로 가기 →</button>
        </div>

        <h3>정말 언제나 똑같이 들릴까요?</h3>
        <p>
          피아노와 키보드에서는 그래요. 평균율이 모든 반음을 똑같은 크기로 만들기 때문이에요. 순정률에서는 달라요. C에서 순정 장3도 두 개를 위로 쌓으면 G♯에 닿아요. A♭은 위쪽 C에서 순정 장3도 아래에 있고 약 41센트 더 높아요. 거의 반음의 절반이에요.
        </p>
        <div class="article-highlight-box">
          <h4>듣기 체크: 순정 G♯과 순정 A♭</h4>
          <p>먼저 한 음씩 견주어 보세요. 함께 울리면 또렷하게 부딪쳐요.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ 순정 G♯</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ 순정 A♭</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ 둘 다 함께</button>
          </div>
        </div>
        <p>
          그래서 르네상스와 바로크 시대의 몇몇 오르간과 하프시코드에는 둘로 나뉜 검은건반이 있었어요. 노래하거나 현악기를 연주하는 사람은 오늘날에도 앞뒤 흐름에 맞춰 음높이를 조절해요. 멜로디에서는 G♯ 같은 이끎음이 목표 음에 더 가까이 붙어서 A♭보다 높아질 때도 많아요.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">조율에 관한 글로 가기 →</button>
        </div>

        <h3>맞는 표기 찾는 방법</h3>
        <ul class="article-steps-list">
          <li><strong>조성 확인하기:</strong> 음계에 있는 음이면 그 조의 조표를 따라요.</li>
          <li><strong>화음 확인하기:</strong> 3화음과 7화음은 3도로 쌓이도록 적어요.</li>
          <li><strong>방향 확인하기:</strong> 반음계로 지나갈 때는 올라가면 대개 ♯(F – F♯ – G), 내려가면 대개 ♭(G – G♭ – F)으로 적어요.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">오선 위의 임시표 보기 →</button>
        </div>
      </div>
    `,
    hu: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmónia és hangjegyírás</span>
        <h2>Egy billentyű, két név</h2>
        <p class="article-lead">
          A zongorán az F és a G között egyetlen fekete billentyű van. Hol Fisz a neve, hol Gesz. Az egyformán szóló, de másképp írt hangokat <strong>enharmonikusan egyenlőnek</strong> nevezzük. Aki az egyik nevet a másikra cseréli, <strong>enharmonikus átértelmezést</strong> végez.
        </p>

        <h3>Ezek a hangok egy billentyűn osztoznak</h3>
        <ul class="article-steps-list">
          <li><strong>Fekete billentyűk:</strong> Cisz = Desz, Disz = Esz, Fisz = Gesz, Gisz = Asz, Aisz = B. A magyar B nemzetközi jelölése B♭.</li>
          <li><strong>Fehér billentyűk:</strong> Eisz = F, Fesz = E, Hisz = C, Cesz = H. Tehát ezek előtt is állhat módosítójel.</li>
          <li><strong>Kettős módosítójelek:</strong> Fiszisz (F kettőskereszttel) = G, Heszesz (H kettős bével) = A.</li>
        </ul>

        <h3>Miért nem elég egy név</h3>
        <p>
          A dúr és a moll skálák minden törzshangot pontosan egyszer használnak. A D-dúr ezért D – E – <strong>Fisz</strong> – G – A – H – Cisz. Gesszel két különböző G állna a skálában, F viszont egy sem. Desz-dúrban fordítva van: Desz – Esz – F – <strong>Gesz</strong> – Asz – B – C. Itt a Fisz zavarná meg a rendet.
        </p>
        <p>
          Ugyanez érvényes az akkordokra. A hármashangzatok tercekből épülnek, tehát minden második törzshangból. A c-mollt így írjuk: C – Esz – G. A C – Disz – G a zongorán ugyanúgy szól, de már nem úgy néz ki, mint egy hármashangzat.
        </p>

        <h3>Az írásmód mutatja az irányt</h3>
        <p>
          A kereszt gyakran felfelé mutat, a bé gyakran lefelé: a Gisz az A felé törekszik, az Asz a G felé. Hallgasd meg előbb a billentyűt önmagában, aztán két környezetben.
        </p>
        <div class="article-highlight-box">
          <h4>Halláspróba: Gisz vagy Asz?</h4>
          <p>A középső akkordban mindkétszer ugyanaz a billentyű szól. A-mollban az E7 terce, és vezetőhangként felfelé, az A-ra húz. C-dúrban az f-moll terce, és lefelé, a G-re süllyed.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Csak a hang</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Giszként: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ Aszként: C – Fm – C</button>
          </div>
        </div>
        <p>
          Ettől a hangközök neve is megváltozik. Az F – Asz <strong>kis terc</strong>, az F – Gisz <strong>bővített szekund</strong>. Mindkettő három félhang. A fül az összefüggés alapján dönt, a kotta ezt a döntést rögzíti.
        </p>

        <h3>Egy tritónusz, két cél</h3>
        <p>
          A tritónusznál válik igazán izgalmassá a dolog. A H és az F billentyű benne van a G7-ben, és Cesz–F írásmóddal a Desz7-ben is. A két akkord tehát osztozik legfeszültebb magján, mégis egészen különböző hangnemekbe oldódik.
        </p>
        <div class="article-highlight-box">
          <h4>Halláspróba: ugyanaz a feszültség, két oldás</h4>
          <p>A H – F szűkített kvint, és befelé, a C – E tercre húzódik össze. A Cesz – F bővített kvart, és kifelé, a B – Gesz hangokra nyílik.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Csak a tritónusz</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ Desz7 → Gesz</button>
          </div>
        </div>
        <p>
          A zeneszerzők az ilyen kétértelműséget arra használják, hogy meglepő módon távoli hangnembe váltsanak. Ennek neve <strong>enharmonikus moduláció</strong>. A jazzben a G7-et szívesen cserélik közvetlenül Desz7-re, ez a <strong>tritónuszhelyettesítés</strong>.
        </p>

        <h3>A hangnemeknek is van hasonmásuk</h3>
        <p>
          A Fisz-dúr (6 ♯) és a Gesz-dúr (6 ♭) ugyanazokon a billentyűkön szól, és a kvintkör alján találkozik. Más pároknál többnyire a kevesebb előjegyzésű írásmód győz: Desz-dúr (5 ♭) a Cisz-dúr (7 ♯) helyett, H-dúr (5 ♯) a Cesz-dúr (7 ♭) helyett.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Tovább a kvintkörhöz →</button>
        </div>

        <h3>Valóban mindig ugyanúgy szól?</h3>
        <p>
          Zongorán és billentyűs hangszeren igen, mert az egyenletes hangolás minden félhangot egyformává tesz. Tiszta hangolásban nem: ha a C-től két tiszta nagy tercet építünk felfelé, egy Giszhez jutunk. Az Asz egy tiszta nagy terccel van a felső C alatt, és nagyjából 41 centtel magasabb, tehát majdnem egy fél félhanggal.
        </p>
        <div class="article-highlight-box">
          <h4>Halláspróba: tiszta Gisz és tiszta Asz</h4>
          <p>Hasonlítsd össze előbb külön a két hangot. Együtt jól hallhatóan súrlódnak.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Tiszta Gisz</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ Tiszta Asz</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ A kettő együtt</button>
          </div>
        </div>
        <p>
          Ezért néhány reneszánsz és barokk orgonának és csembalónak osztott fekete billentyűi voltak. Aki énekel vagy vonós hangszeren játszik, a hangmagasságot ma is az összefüggéshez igazítja. Dallamokban egy olyan vezetőhang, mint a Gisz, gyakran még közelebb is húzódik a céljához, és magasabb lesz az Asznál.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">Tovább a hangolásról szóló cikkhez →</button>
        </div>

        <h3>Így találod meg a helyes írásmódot</h3>
        <ul class="article-steps-list">
          <li><strong>Nézd meg a hangnemet:</strong> ha a hang a skálához tartozik, annak az előjegyzése érvényes.</li>
          <li><strong>Nézd meg az akkordot:</strong> a hármashangzatokat és szeptimakkordokat úgy írd le, hogy tercekből épüljenek fel.</li>
          <li><strong>Nézd meg az irányt:</strong> a kromatikus átmenőhangokat felfelé többnyire ♯ jellel írjuk (F – Fisz – G), lefelé többnyire ♭ jellel (G – Gesz – F).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Módosítójelek a vonalrendszerben →</button>
        </div>
      </div>
    `
  }))
});
