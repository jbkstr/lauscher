// Lauscher • Wissen – articles/16-modes-colors
"use strict";

registerArticle({
  id: "art-modes-colors",
  icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 20h4v-3.5h4V13h4V9.5h4V6\"/><circle cx=\"19\" cy=\"4.5\" r=\"1.6\"/><path d=\"M3 20h18\"/></svg>",
  badgeClass: "badge-lilac",
  title: text({
    "de": "Warum klingt Dorisch nach Santana?",
    "en": "Why Does Dorian Sound Like Santana?",
    "fr": "Pourquoi le dorien sonne-t-il comme Santana ?",
    "es": "¿Por qué el dórico suena a Santana?",
    "it": "Perché il dorico suona come Santana?",
    "nl": "Waarom klinkt dorisch als Santana?",
    "da": "Hvorfor lyder dorisk som Santana?",
    "no": "Hvorfor høres dorisk ut som Santana?",
    "pl": "Dlaczego skala dorycka brzmi jak Santana?",
    "cs": "Proč dórská zní jako Santana?",
    "tr": "Doryen mod neden Santana gibi tınlıyor?",
    "uk": "Чому дорійський лад звучить як Сантана?",
    "ur": "ڈورین موڈ سانتانا جیسا کیوں لگتا ہے؟",
    "ar": "لماذا يبدو النمط الدوري مثل سانتانا؟",
    sv: "Varför låter dorisk som Santana?",
    el: "Γιατί ο δώριος θυμίζει Santana;",
    fi: "Miksi doorinen kuulostaa Santanalta?",
    pt: "Por que o dórico lembra Santana?",
    ja: "ドリアは、なぜサンタナのように聞こえる？",
    ko: "도리안은 왜 산타나처럼 들릴까요?",
    hu: "Miért idézi a dór Santanát?"
  }),
  subtitle: text({
    "de": "Ein einziger Ton macht den Unterschied: So erkennst du Modi an ihrem Charakterton",
    "en": "One single note makes the difference: how to recognize modes by their characteristic note",
    "fr": "Une seule note fait la différence : reconnaître les modes à leur note caractéristique",
    "es": "Una sola nota marca la diferencia: así reconoces los modos por su nota característica",
    "it": "Una sola nota fa la differenza: così riconosci i modi dalla loro nota caratteristica",
    "nl": "Eén enkele noot maakt het verschil: zo herken je modi aan hun karakteristieke noot",
    "da": "Én enkelt tone gør forskellen: sådan genkender du kirketonearter på deres karaktertone",
    "no": "Én enkelt tone gjør forskjellen: slik gjenkjenner du modi på karaktertonen sin",
    "pl": "Jeden dźwięk robi różnicę: tak rozpoznasz skale modalne po ich dźwięku charakterystycznym",
    "cs": "Rozhoduje jediný tón: tak poznáš mody podle charakteristického tónu",
    "tr": "Tek bir nota farkı yaratır: modları karakteristik notalarından böyle tanırsın",
    "uk": "Одна нота робить різницю: так ти впізнаєш лади за їхнім характерним звуком",
    "ur": "ایک سُر فرق پیدا کرتا ہے: یوں آپ موڈز کو ان کے خاص سُر سے پہچانتے ہیں",
    "ar": "نغمة واحدة تصنع الفرق: هكذا تتعرّف على الأنماط من نغمتها المميّزة",
    sv: "En enda ton gör skillnaden: så känner du igen kyrkotonarter på deras karaktärston",
    el: "Μία μόνο νότα κάνει τη διαφορά: έτσι αναγνωρίζεις τους τρόπους από τη χαρακτηριστική τους νότα",
    fi: "Yksi ainoa sävel ratkaisee: näin tunnistat moodit niiden tunnussävelestä",
    pt: "Uma única nota faz a diferença: como reconhecer os modos pela nota característica",
    ja: "違いはたった1音。特性音でモードを聴き分ける方法",
    ko: "단 한 음이 차이를 만들어요. 특징음으로 선법을 알아보는 방법",
    hu: "Egyetlen hang teszi a különbséget: így ismered fel a móduszokat a karakterhangjukról"
  }),
  tag: text({
    "de": "Modi & Klangfarbe",
    "en": "Modes & Color",
    "fr": "Modes & Couleur",
    "es": "Modos y color",
    "it": "Modi e colore",
    "nl": "Modi & klankkleur",
    "da": "Kirketonearter & klangfarve",
    "no": "Modi & klangfarge",
    "pl": "Skale modalne i barwa",
    "cs": "Mody a barva zvuku",
    "tr": "Modlar ve ses rengi",
    "uk": "Лади й звукове забарвлення",
    "ur": "موڈز اور آواز کا رنگ",
    "ar": "الأنماط ولون الصوت",
    sv: "Modus & klangfärg",
    el: "Τρόποι και ηχόχρωμα",
    fi: "Moodit ja sointiväri",
    pt: "Modos e cor sonora",
    ja: "モードと色",
    ko: "선법과 색깔",
    hu: "Móduszok és hangszín"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Modi hören</span>
        <h2>Sieben Farben aus denselben sieben Tönen</h2>
        <p class="article-lead">
          Spiel auf dem Klavier nur die weißen Tasten – einmal von C bis C, einmal von D bis D. Es sind exakt dieselben Töne, und trotzdem klingt das eine nach Kinderlied und das andere nach Santanas <em>„Oye Como Va“</em>. Der Grund: Mit dem Grundton verschiebt sich das Zuhause, und damit liegen die Halbtonschritte an anderen Stellen. Genau das gibt jedem Modus seine Farbe.
        </p>

        <h3>Der Trick: Vergleiche immer mit Dur oder Moll</h3>
        <p>
          Niemand hört sieben Tonleitern auswendig. Geübte Ohren stellen stattdessen zwei Fragen: <strong>Klingt der Grundakkord nach Dur oder nach Moll?</strong> Und dann: <strong>Welcher eine Ton weicht vom normalen Dur oder Moll ab?</strong> Dieser Ton heißt <strong>Charakterton</strong> – er ist die ganze Persönlichkeit des Modus.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lydisch = Dur mit ♯4</h5>
            <p>Die erhöhte Quarte nimmt Dur die Bodenhaftung: schwebend, staunend, filmisch. Typisch für John Williams’ Filmmusik, das Titelthema der <em>Simpsons</em> und Joe Satriani.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Charakter-Wendung</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Pendel I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Mixolydisch = Dur mit ♭7</h5>
            <p>Die tiefe Septime macht Dur erdig, entspannt und rockig – ohne den drängenden Leitton. Zu hören in <em>„Sweet Home Alabama“</em>, <em>„Norwegian Wood“</em> und unzähligen Rock- und Folk-Riffs.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Charakter-Wendung</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Pendel I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dorisch = Moll mit ♮6</h5>
            <p>Die große Sexte hellt Moll auf: cool, groovig, ein bisschen hoffnungsvoll. <em>„Oye Como Va“</em>, Miles Davis’ <em>„So What“</em> und <em>„Scarborough Fair“</em> leben davon.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Charakter-Wendung</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Pendel i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Phrygisch = Moll mit ♭2</h5>
            <p>Die tiefe Sekunde direkt über dem Grundton klingt dunkel, spanisch und bedrohlich – Flamenco und Metal-Riffs lieben sie.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Charakter-Wendung</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Pendel i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Die Nachbarn mit nur einem Unterschied</h3>
        <p>Die meisten Verwechslungen passieren zwischen zwei Modi, die sich nur in einem einzigen Ton unterscheiden. Hör die Paare direkt nacheinander, jeweils vom Grundton C aus:</p>
        <p><strong>Ionisch ↔ Lydisch:</strong> nur die Quarte (F oder Fis)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C-Ionisch</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ C-Lydisch</button>
        </div>
        <p><strong>Ionisch ↔ Mixolydisch:</strong> nur die Septime (H oder B)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C-Ionisch</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ C-Mixolydisch</button>
        </div>
        <p><strong>Äolisch ↔ Dorisch:</strong> nur die Sexte (As oder A)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C-Äolisch</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ C-Dorisch</button>
        </div>
        <p><strong>Äolisch ↔ Phrygisch:</strong> nur die Sekunde (D oder Des)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C-Äolisch</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ C-Phrygisch</button>
        </div>

        <h3>Von hell bis dunkel</h3>
        <p>
          Sortiert man die sieben Modi danach, wie viele Töne gegenüber Lydisch erniedrigt sind, entsteht eine Leiter vom hellsten zum dunkelsten Klang: <strong>Lydisch → Ionisch → Mixolydisch → Dorisch → Äolisch → Phrygisch → Lokrisch</strong>. Jeder Schritt nach rechts senkt genau einen Ton. Lokrisch steht ganz unten: Mit seiner verminderten Quinte hat es keinen stabilen Grundakkord und taucht fast nur in Metal und Jazz auf.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Zum Nachschlagewerk Modi →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Tipps fürs Modi-Training</h4>
          <ul class="article-steps-list">
            <li><strong>Erst Dur oder Moll entscheiden:</strong> Die Terz über dem Grundton halbiert die Auswahl sofort.</li>
            <li><strong>Grundton-Fläche einschalten:</strong> Über einem liegenden Grundton hörst du jede Reibung des Charaktertons viel deutlicher.</li>
            <li><strong>Den Grundton mitsummen:</strong> Achte darauf, welcher Ton sich „fremd, aber schön“ anfühlt. Das ist fast immer der Charakterton.</li>
          </ul>
        </div>
      </div>
    `,
    en: `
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
    `,
    fr: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Entendre les modes</span>
        <h2>Sept couleurs à partir des mêmes sept notes</h2>
        <p class="article-lead">
          Joue uniquement les touches blanches d’un piano – une fois de do à do, une fois de ré à ré. Ce sont exactement les mêmes notes, et pourtant l’une sonne comme une comptine et l’autre comme <em>« Oye Como Va »</em> de Santana. La raison : quand la tonique se déplace, la « maison » se déplace avec elle, et les demi-tons tombent à d’autres endroits. C’est ce qui donne à chaque mode sa couleur.
        </p>

        <h3>L’astuce : toujours comparer avec le majeur ou le mineur</h3>
        <p>
          Personne n’apprend sept gammes par cœur à l’oreille. Les oreilles entraînées se posent plutôt deux questions : <strong>l’accord de base sonne-t-il majeur ou mineur ?</strong> Puis : <strong>quelle note unique s’écarte du majeur ou du mineur habituel ?</strong> Cette note s’appelle la <strong>note caractéristique</strong> – elle porte toute la personnalité du mode.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lydien = majeur avec ♯4</h5>
            <p>La quarte augmentée décolle le majeur du sol : flottant, émerveillé, cinématographique. Typique des musiques de film de John Williams, du générique des <em>Simpson</em> et de Joe Satriani.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Tournure caractéristique</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Balancement I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Mixolydien = majeur avec ♭7</h5>
            <p>La septième abaissée rend le majeur terreux, détendu et rock – sans la sensible qui pousse. À écouter dans <em>« Sweet Home Alabama »</em>, <em>« Norwegian Wood »</em> et d’innombrables riffs rock et folk.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Tournure caractéristique</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Balancement I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dorien = mineur avec ♮6</h5>
            <p>La sixte majeure éclaircit le mineur : cool, groovy, un peu plein d’espoir. <em>« Oye Como Va »</em>, <em>« So What »</em> de Miles Davis et <em>« Scarborough Fair »</em> en vivent.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Tournure caractéristique</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Balancement i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Phrygien = mineur avec ♭2</h5>
            <p>La seconde abaissée juste au-dessus de la tonique sonne sombre, espagnole et menaçante – le flamenco et les riffs metal l’adorent.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Tournure caractéristique</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Balancement i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Des voisins à une seule note près</h3>
        <p>La plupart des confusions se produisent entre deux modes qui ne diffèrent que d’une note. Écoute les paires l’une après l’autre, toujours à partir de do :</p>
        <p><strong>Ionien ↔ lydien :</strong> seulement la quarte (fa ou fa♯)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ Do ionien</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ Do lydien</button>
        </div>
        <p><strong>Ionien ↔ mixolydien :</strong> seulement la septième (si ou si♭)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ Do ionien</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ Do mixolydien</button>
        </div>
        <p><strong>Éolien ↔ dorien :</strong> seulement la sixte (la♭ ou la)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ Do éolien</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ Do dorien</button>
        </div>
        <p><strong>Éolien ↔ phrygien :</strong> seulement la seconde (ré ou ré♭)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ Do éolien</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ Do phrygien</button>
        </div>

        <h3>Du plus clair au plus sombre</h3>
        <p>
          Si l’on classe les sept modes selon le nombre de notes abaissées par rapport au lydien, on obtient une échelle allant du son le plus clair au plus sombre : <strong>lydien → ionien → mixolydien → dorien → éolien → phrygien → locrien</strong>. Chaque pas vers la droite abaisse exactement une note. Le locrien se trouve tout en bas : avec sa quinte diminuée, il n’a pas d’accord de base stable et n’apparaît presque que dans le metal et le jazz.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Vers la référence des modes →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Conseils pour l’entraînement aux modes</h4>
          <ul class="article-steps-list">
            <li><strong>Décide d’abord majeur ou mineur :</strong> La tierce au-dessus de la tonique divise aussitôt le choix par deux.</li>
            <li><strong>Active la nappe de tonique :</strong> Sur une tonique tenue, tu entends beaucoup plus nettement chaque frottement de la note caractéristique.</li>
            <li><strong>Fredonne la tonique :</strong> Remarque quelle note te semble « étrangère, mais belle ». C’est presque toujours la note caractéristique.</li>
          </ul>
        </div>
      </div>
    `,
    es: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Escuchar los modos</span>
        <h2>Siete colores con las mismas siete notas</h2>
        <p class="article-lead">
          Toca solo las teclas blancas del piano – una vez de Do a Do, otra de Re a Re. Son exactamente las mismas notas y, sin embargo, una suena a canción infantil y la otra a <em>«Oye Como Va»</em> de Santana. La razón: al moverse la tónica, el «hogar» se mueve con ella y los semitonos caen en otros lugares. Eso es lo que da a cada modo su color.
        </p>

        <h3>El truco: compara siempre con mayor o menor</h3>
        <p>
          Nadie se aprende siete escalas de memoria de oído. Los oídos entrenados se hacen dos preguntas: <strong>¿el acorde base suena mayor o menor?</strong> Y luego: <strong>¿qué nota se aparta del mayor o menor normal?</strong> Esa nota se llama <strong>nota característica</strong> – es toda la personalidad del modo.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lidio = mayor con ♯4</h5>
            <p>La cuarta aumentada despega al mayor del suelo: flotante, asombrado, cinematográfico. Típico de la música de cine de John Williams, la sintonía de <em>Los Simpson</em> y Joe Satriani.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Giro característico</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Vaivén I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Mixolidio = mayor con ♭7</h5>
            <p>La séptima rebajada hace al mayor terrenal, relajado y rockero – sin la sensible que empuja. Se oye en <em>«Sweet Home Alabama»</em>, <em>«Norwegian Wood»</em> e innumerables riffs de rock y folk.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Giro característico</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Vaivén I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dórico = menor con ♮6</h5>
            <p>La sexta mayor ilumina el menor: cool, con groove, algo esperanzado. <em>«Oye Como Va»</em>, <em>«So What»</em> de Miles Davis y <em>«Scarborough Fair»</em> viven de ella.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Giro característico</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Vaivén i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Frigio = menor con ♭2</h5>
            <p>La segunda rebajada justo encima de la tónica suena oscura, española y amenazante – el flamenco y los riffs de metal la adoran.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Giro característico</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Vaivén i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Vecinos con una sola diferencia</h3>
        <p>La mayoría de las confusiones ocurren entre dos modos que solo se diferencian en una nota. Escucha los pares seguidos, siempre desde Do:</p>
        <p><strong>Jónico ↔ lidio:</strong> solo la cuarta (Fa o Fa♯)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ Do jónico</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ Do lidio</button>
        </div>
        <p><strong>Jónico ↔ mixolidio:</strong> solo la séptima (Si o Si♭)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ Do jónico</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ Do mixolidio</button>
        </div>
        <p><strong>Eólico ↔ dórico:</strong> solo la sexta (La♭ o La)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ Do eólico</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ Do dórico</button>
        </div>
        <p><strong>Eólico ↔ frigio:</strong> solo la segunda (Re o Re♭)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ Do eólico</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ Do frigio</button>
        </div>

        <h3>De claro a oscuro</h3>
        <p>
          Si ordenas los siete modos según cuántas notas están rebajadas respecto al lidio, obtienes una escalera del sonido más claro al más oscuro: <strong>lidio → jónico → mixolidio → dórico → eólico → frigio → locrio</strong>. Cada paso a la derecha rebaja exactamente una nota. El locrio está abajo del todo: con su quinta disminuida no tiene un acorde base estable y aparece casi solo en el metal y el jazz.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Ir a la referencia de modos →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Consejos para el entrenamiento de modos</h4>
          <ul class="article-steps-list">
            <li><strong>Decide primero mayor o menor:</strong> La tercera sobre la tónica reduce las opciones a la mitad al instante.</li>
            <li><strong>Activa el colchón de tónica:</strong> Sobre una tónica sostenida oyes mucho mejor cada roce de la nota característica.</li>
            <li><strong>Tararea la tónica:</strong> Fíjate en qué nota se siente «extraña, pero bonita». Casi siempre es la nota característica.</li>
          </ul>
        </div>
      </div>
    `,
    it: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Ascoltare i modi</span>
        <h2>Sette colori dalle stesse sette note</h2>
        <p class="article-lead">
          Suona al pianoforte solo i tasti bianchi – una volta da Do a Do, una volta da Re a Re. Sono esattamente le stesse note, eppure una suona come una filastrocca e l’altra come <em>«Oye Como Va»</em> di Santana. Il motivo: quando si sposta la tonica, si sposta anche la «casa», e i semitoni cadono in punti diversi. È questo che dà a ogni modo il suo colore.
        </p>

        <h3>Il trucco: confronta sempre con il maggiore o il minore</h3>
        <p>
          Nessuno impara a memoria sette scale a orecchio. Le orecchie allenate si pongono invece due domande: <strong>l’accordo di base suona maggiore o minore?</strong> E poi: <strong>quale singola nota si discosta dal maggiore o minore normale?</strong> Questa nota si chiama <strong>nota caratteristica</strong> – è tutta la personalità del modo.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lidio = maggiore con ♯4</h5>
            <p>La quarta aumentata stacca il maggiore da terra: fluttuante, meravigliato, cinematografico. Tipico delle colonne sonore di John Williams, della sigla dei <em>Simpson</em> e di Joe Satriani.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Giro caratteristico</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Pendolo I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Misolidio = maggiore con ♭7</h5>
            <p>La settima abbassata rende il maggiore terroso, rilassato e rock – senza la sensibile che spinge. Lo senti in <em>«Sweet Home Alabama»</em>, <em>«Norwegian Wood»</em> e in innumerevoli riff rock e folk.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Giro caratteristico</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Pendolo I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dorico = minore con ♮6</h5>
            <p>La sesta maggiore schiarisce il minore: cool, groovy, un po’ fiducioso. <em>«Oye Como Va»</em>, <em>«So What»</em> di Miles Davis e <em>«Scarborough Fair»</em> vivono di questo.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Giro caratteristico</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Pendolo i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Frigio = minore con ♭2</h5>
            <p>La seconda abbassata subito sopra la tonica suona scura, spagnola e minacciosa – il flamenco e i riff metal la adorano.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Giro caratteristico</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Pendolo i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Vicini con una sola differenza</h3>
        <p>La maggior parte delle confusioni avviene tra due modi che differiscono per una sola nota. Ascolta le coppie una dopo l’altra, sempre partendo da Do:</p>
        <p><strong>Ionico ↔ lidio:</strong> solo la quarta (Fa o Fa♯)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ Do ionico</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ Do lidio</button>
        </div>
        <p><strong>Ionico ↔ misolidio:</strong> solo la settima (Si o Si♭)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ Do ionico</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ Do misolidio</button>
        </div>
        <p><strong>Eolio ↔ dorico:</strong> solo la sesta (La♭ o La)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ Do eolio</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ Do dorico</button>
        </div>
        <p><strong>Eolio ↔ frigio:</strong> solo la seconda (Re o Re♭)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ Do eolio</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ Do frigio</button>
        </div>

        <h3>Dal chiaro allo scuro</h3>
        <p>
          Se ordini i sette modi in base a quante note sono abbassate rispetto al lidio, ottieni una scala dal suono più chiaro al più scuro: <strong>lidio → ionico → misolidio → dorico → eolio → frigio → locrio</strong>. Ogni passo verso destra abbassa esattamente una nota. Il locrio sta in fondo: con la sua quinta diminuita non ha un accordo di base stabile e compare quasi solo nel metal e nel jazz.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Vai alla guida dei modi →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Consigli per l’allenamento sui modi</h4>
          <ul class="article-steps-list">
            <li><strong>Decidi prima maggiore o minore:</strong> La terza sopra la tonica dimezza subito le possibilità.</li>
            <li><strong>Attiva il tappeto di tonica:</strong> Su una tonica tenuta senti molto più chiaramente ogni attrito della nota caratteristica.</li>
            <li><strong>Canticchia la tonica:</strong> Nota quale suono ti sembra «estraneo, ma bello». È quasi sempre la nota caratteristica.</li>
          </ul>
        </div>
      </div>
    `,
    nl: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Modi horen</span>
        <h2>Zeven kleuren uit dezelfde zeven tonen</h2>
        <p class="article-lead">
          Speel op een piano alleen de witte toetsen – één keer van C tot C, en één keer van D tot D. Het zijn precies dezelfde tonen, en toch klinkt de ene als een kinderliedje en de andere als Santana's <em>“Oye Como Va”</em>. De reden: als de grondtoon verschuift, verhuist het thuisgevoel mee en komen de halve toonafstanden op andere plekken te liggen. Precies dat geeft elke modus zijn kleur.
        </p>

        <h3>De truc: vergelijk altijd met majeur of mineur</h3>
        <p>
          Niemand leert zeven toonladders op het gehoor uit het hoofd. Geoefende oren stellen in plaats daarvan twee vragen: <strong>Klinkt het grondakkoord als majeur of als mineur?</strong> En daarna: <strong>Welke ene toon wijkt af van normaal majeur of mineur?</strong> Die toon heet de <strong>karakteristieke toon</strong> – het is de hele persoonlijkheid van de modus.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lydisch = majeur met ♯4</h5>
            <p>De verhoogde kwart tilt majeur los van de grond: zwevend, vol verwondering, filmisch. Typerend voor de filmmuziek van John Williams, de begintune van <em>The Simpsons</em> en Joe Satriani.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Karakteristieke wending</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Vamp I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Mixolydisch = majeur met ♭7</h5>
            <p>De verlaagde septiem maakt majeur aards, ontspannen en rockachtig – zonder de dwingende leidtoon. Je hoort het in <em>“Sweet Home Alabama”</em>, <em>“Norwegian Wood”</em> en talloze rock- en folkriffs.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Karakteristieke wending</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Vamp I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dorisch = mineur met ♮6</h5>
            <p>De grote sext licht mineur op: cool, groovy, een tikje hoopvol. <em>“Oye Como Va”</em>, <em>“So What”</em> van Miles Davis en <em>“Scarborough Fair”</em> drijven erop.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Karakteristieke wending</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Vamp i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Frygisch = mineur met ♭2</h5>
            <p>De verlaagde secunde direct boven de grondtoon klinkt duister, Spaans en dreigend – flamenco en metalriffs zijn er dol op.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Karakteristieke wending</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Vamp i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Buren met maar één verschil</h3>
        <p>De meeste verwarringen ontstaan tussen twee modi die maar in één enkele toon verschillen. Luister direct na elkaar naar de paren, telkens vanaf grondtoon C:</p>
        <p><strong>Ionisch ↔ Lydisch:</strong> alleen de kwart (F of F♯)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C-ionisch</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ C-lydisch</button>
        </div>
        <p><strong>Ionisch ↔ Mixolydisch:</strong> alleen de septiem (B of B♭)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C-ionisch</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ C-mixolydisch</button>
        </div>
        <p><strong>Eolisch ↔ Dorisch:</strong> alleen de sext (A♭ of A)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C-eolisch</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ C-dorisch</button>
        </div>
        <p><strong>Eolisch ↔ Frygisch:</strong> alleen de secunde (D of D♭)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C-eolisch</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ C-frygisch</button>
        </div>

        <h3>Van helder naar donker</h3>
        <p>
          Zet je de zeven modi op volgorde van hoeveel tonen er verlaagd zijn ten opzichte van lydisch, dan ontstaat een ladder van de helderste naar de donkerste klank: <strong>Lydisch → Ionisch → Mixolydisch → Dorisch → Eolisch → Frygisch → Lokrisch</strong>. Elke stap naar rechts verlaagt precies één toon. Lokrisch staat helemaal onderaan: door de verminderde kwint heeft het geen stabiel grondakkoord en komt het bijna alleen voor in metal en jazz.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Naar het naslagwerk Modi →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Tips voor het oefenen met modi</h4>
          <ul class="article-steps-list">
            <li><strong>Kies eerst majeur of mineur:</strong> De terts boven de grondtoon halveert de keuzes meteen.</li>
            <li><strong>Zet de grondtoon-drone aan:</strong> Boven een liggende grondtoon hoor je elke wrijving van de karakteristieke toon veel duidelijker.</li>
            <li><strong>Neurie de grondtoon mee:</strong> Let op welke toon “vreemd, maar mooi” aanvoelt. Dat is bijna altijd de karakteristieke toon.</li>
          </ul>
        </div>
      </div>
    `,
    da: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Høre kirketonearter</span>
        <h2>Syv farver fra de samme syv toner</h2>
        <p class="article-lead">
          Spil på de hvide tangenter fra C til C og derefter fra D til D. Lad hver skala falde til ro på sin grundtone. Tonerne er de samme, men halvtonetrinnene ligger nu andre steder i forhold til grundtonen. I den anden skala kan du genkende den doriske klang fra Santanas <em>»Oye Como Va«</em>.
        </p>

        <h3>Tricket: Sammenlign altid med dur eller mol</h3>
        <p>
          Begynd med to spørgsmål. <strong>Har grundakkorden en stor eller en lille terts?</strong> Sammenlign derefter med dur eller ren mol. <strong>Hvilke trin lyder anderledes?</strong> En tone, der er særlig tydelig for en kirketoneart, kaldes en <strong>karaktertone</strong>. I dorisk er det den store sekst.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lydisk = dur med ♯4</h5>
            <p>Den forstørrede kvart løfter dur fra bakken: svævende, undrende, filmisk. Typisk for John Williams’ filmmusik, kendingsmelodien til <em>The Simpsons</em> og Joe Satriani.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Karaktervending</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Pendel I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Mixolydisk = dur med ♭7</h5>
            <p>Den lave septim gør dur jordnær, afslappet og rocket – uden den insisterende ledetone. Hør den i <em>»Sweet Home Alabama«</em>, <em>»Norwegian Wood«</em> og utallige rock- og folkriff.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Karaktervending</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Pendel I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dorisk = mol med ♮6</h5>
            <p>Den store sekst lyser op mol: kul, groovy, lidt håbefuld. <em>»Oye Como Va«</em>, Miles Davis’ <em>»So What«</em> og <em>»Scarborough Fair«</em> lever på den.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Karaktervending</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Pendel i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Frygisk = mol med ♭2</h5>
            <p>Den lave sekund lige over grundtonen høres mørk, spansk og truende ud – flamenco og metalriff elsker den.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Karaktervending</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Pendel i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Naboerne med kun én forskel</h3>
        <p>De fleste forvekslinger sker mellem to kirketonearter som kun skiller sig i én enkelt tone. Hør parrene lige efter hinanden, hver gang med grundtone C:</p>
        <p><strong>Jonisk ↔ Lydisk:</strong> kun kvarten (F eller Fis)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C-jonisk</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ C-lydisk</button>
        </div>
        <p><strong>Jonisk ↔ Mixolydisk:</strong> kun septimen (H eller B)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C-jonisk</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ C-mixolydisk</button>
        </div>
        <p><strong>Æolisk ↔ Dorisk:</strong> kun seksten (As eller A)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C-æolisk</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ C-dorisk</button>
        </div>
        <p><strong>Æolisk ↔ Frygisk:</strong> kun sekunden (D eller Des)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C-æolisk</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ C-frygisk</button>
        </div>

        <h3>Fra lyst til mørkt</h3>
        <p>
          Sorterer man de syv kirketonearter efter hvor mange toner som er sænket sammenlignet med lydisk, får man en stige fra den lyseste til den mørkeste klang: <strong>Lydisk → Jonisk → Mixolydisk → Dorisk → Æolisk → Frygisk → Lokrisk</strong>. Hvert trin mod højre sænker præcis én tone. Lokrisk står helt nederst: Med sin formindskede kvint har den ingen stabil grundakkord og dukker næsten kun op i metal og jazz.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Gå til opslagsværket for kirketonearter →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Tip for træning med kirketonearter</h4>
          <ul class="article-steps-list">
            <li><strong>Afgør dur eller mol først:</strong> Tertsen over grundtonen halverer udvalget umiddelbart.</li>
            <li><strong>Aktivér grundtone-drone:</strong> Over en liggende grundtone hører du hver mindste gnidning fra karaktertonen meget tydeligere.</li>
            <li><strong>Nyn grundtonen:</strong> Lyt efter den tone, der giver kirketonearten sit særlige præg. Prøv f.eks. at sammenligne den sjette tone i dorisk og naturlig mol med samme grundtone.</li>
          </ul>
        </div>
      </div>
    `,
    no: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Høre modi</span>
        <h2>Sju farger fra de samme sju tonene</h2>
        <p class="article-lead">
          Spill bare de hvite tangentene på pianoet – én gang fra C til C, én gang fra D til D. Det er nøyaktig de samme tonene, og likevel høres den ene ut som en barnesang og den andre som Santanas <em>«Oye Como Va»</em>. Grunnen: Når grunntonen flytter seg, flytter «hjemme» seg med den, og dermed havner halvtone-trinnene på andre steder. Akkurat det gir hver modus sin farge.
        </p>

        <h3>Trikset: Sammenlign alltid med dur eller moll</h3>
        <p>
          Ingen hører sju skalaer utenat. Trente ører stiller i stedet to spørsmål: <strong>Høres grunnakkorden ut som dur eller moll?</strong> Og deretter: <strong>Hvilken ene tone skiller seg fra vanlig dur eller moll?</strong> Denne tonen heter <strong>karaktertone</strong> – den er hele personligheten til modusen.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lydisk = dur med ♯4</h5>
            <p>Den forstørrede kvarten løfter dur fra bakken: svevende, undrende, filmatisk. Typisk for John Williams’ filmmusikk, kjenningsmelodien til <em>The Simpsons</em> og Joe Satriani.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Karaktervending</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Pendel I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Miksolydisk = dur med ♭7</h5>
            <p>Den lave septimen gjør dur jordnær, avslappet og rocka – uten den pågående ledetonen. Hør den i <em>«Sweet Home Alabama»</em>, <em>«Norwegian Wood»</em> og utallige rock- og folkriff.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Karaktervending</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Pendel I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dorisk = moll med ♮6</h5>
            <p>Den store seksten lyser opp moll: kul, groovy, litt håpefull. <em>«Oye Como Va»</em>, Miles Davis’ <em>«So What»</em> og <em>«Scarborough Fair»</em> lever på den.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Karaktervending</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Pendel i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Frygisk = moll med ♭2</h5>
            <p>Den lave sekunden rett over grunntonen høres mørk, spansk og truende ut – flamenco og metalriff elsker den.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Karaktervending</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Pendel i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Naboene med bare én forskjell</h3>
        <p>De fleste forvekslinger skjer mellom to modi som bare skiller seg i én enkelt tone. Hør parene rett etter hverandre, hver gang med grunntone C:</p>
        <p><strong>Jonisk ↔ Lydisk:</strong> bare kvarten (F eller Fiss)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C-jonisk</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ C-lydisk</button>
        </div>
        <p><strong>Jonisk ↔ Miksolydisk:</strong> bare septimen (H eller B)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C-jonisk</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ C-miksolydisk</button>
        </div>
        <p><strong>Eolisk ↔ Dorisk:</strong> bare seksten (Ass eller A)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C-eolisk</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ C-dorisk</button>
        </div>
        <p><strong>Eolisk ↔ Frygisk:</strong> bare sekunden (D eller Dess)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C-eolisk</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ C-frygisk</button>
        </div>

        <h3>Fra lyst til mørkt</h3>
        <p>
          Sorterer man de sju modiene etter hvor mange toner som er senket sammenlignet med lydisk, får man en stige fra den lyseste til den mørkeste klangen: <strong>Lydisk → Jonisk → Miksolydisk → Dorisk → Eolisk → Frygisk → Lokrisk</strong>. Hvert steg mot høyre senker nøyaktig én tone. Lokrisk står helt nederst: Med sin forminskede kvint har den ingen stabil grunnakkord og dukker nesten bare opp i metal og jazz.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Gå til oppslagsverket for modi →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Tips for trening med modi</h4>
          <ul class="article-steps-list">
            <li><strong>Avgjør dur eller moll først:</strong> Tersen over grunntonen halverer utvalget umiddelbart.</li>
            <li><strong>Slå på grunntone-drone:</strong> Over en liggende grunntone hører du hver minste gnissning fra karaktertonen mye tydeligere.</li>
            <li><strong>Nynn grunntonen med:</strong> Legg merke til hvilken tone som føles «fremmed, men vakker». Det er nesten alltid karaktertonen.</li>
          </ul>
        </div>
      </div>
    `,
    pl: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Słuchanie skal modalnych</span>
        <h2>Siedem barw z tych samych siedmiu dźwięków</h2>
        <p class="article-lead">
          Zagraj na fortepianie same białe klawisze – raz od C do C, raz od D do D. To dokładnie te same dźwięki, a jednak jedno brzmi jak dziecięca piosenka, a drugie jak <em>„Oye Como Va”</em> Santany. Powód: gdy przesuwa się tonika, przesuwa się też „dom”, a półtony wypadają w innych miejscach. To właśnie nadaje każdej skali jej barwę.
        </p>

        <h3>Sztuczka: zawsze porównuj z durem lub molem</h3>
        <p>
          Nikt nie uczy się na pamięć siedmiu skal ze słuchu. Wyćwiczone ucho zadaje sobie dwa pytania: <strong>czy akord podstawowy brzmi durowo, czy molowo?</strong> A potem: <strong>który jeden dźwięk odbiega od zwykłego duru lub molu?</strong> Ten dźwięk to <strong>dźwięk charakterystyczny</strong> – cała osobowość skali.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lidyjska = dur z ♯4</h5>
            <p>Zwiększona kwarta odrywa dur od ziemi: unoszący się, pełen zachwytu, filmowy. Typowa dla muzyki filmowej Johna Williamsa, czołówki <em>Simpsonów</em> i Joego Satrianiego.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Zwrot charakterystyczny</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Wahadło I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Miksolidyjska = dur z ♭7</h5>
            <p>Obniżona septyma czyni dur ziemistym, swobodnym i rockowym – bez naglącego dźwięku prowadzącego. Usłyszysz ją w <em>„Sweet Home Alabama”</em>, <em>„Norwegian Wood”</em> i niezliczonych riffach rockowych i folkowych.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Zwrot charakterystyczny</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Wahadło I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dorycka = mol z ♮6</h5>
            <p>Seksta wielka rozjaśnia mol: luzacki, groovy, trochę pełen nadziei. <em>„Oye Como Va”</em>, <em>„So What”</em> Milesa Davisa i <em>„Scarborough Fair”</em> żyją z niej.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Zwrot charakterystyczny</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Wahadło i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Frygijska = mol z ♭2</h5>
            <p>Obniżona sekunda tuż nad toniką brzmi mrocznie, hiszpańsko i groźnie – kochają ją flamenco i metalowe riffy.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Zwrot charakterystyczny</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Wahadło i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Sąsiedzi różniący się jednym dźwiękiem</h3>
        <p>Najwięcej pomyłek zdarza się między dwiema skalami, które różnią się tylko jednym dźwiękiem. Posłuchaj par jedna po drugiej, zawsze od C:</p>
        <p><strong>Jońska ↔ lidyjska:</strong> tylko kwarta (F lub Fis)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C jońska</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ C lidyjska</button>
        </div>
        <p><strong>Jońska ↔ miksolidyjska:</strong> tylko septyma (H lub B)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C jońska</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ C miksolidyjska</button>
        </div>
        <p><strong>Eolska ↔ dorycka:</strong> tylko seksta (As lub A)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C eolska</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ C dorycka</button>
        </div>
        <p><strong>Eolska ↔ frygijska:</strong> tylko sekunda (D lub Des)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C eolska</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ C frygijska</button>
        </div>

        <h3>Od jasnej do ciemnej</h3>
        <p>
          Jeśli uporządkujesz siedem skal według liczby dźwięków obniżonych względem lidyjskiej, powstanie drabina od najjaśniejszego do najciemniejszego brzmienia: <strong>lidyjska → jońska → miksolidyjska → dorycka → eolska → frygijska → lokrycka</strong>. Każdy krok w prawo obniża dokładnie jeden dźwięk. Lokrycka jest na samym dole: z kwintą zmniejszoną nie ma stabilnego akordu podstawowego i pojawia się niemal wyłącznie w metalu i jazzie.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Do przewodnika po skalach modalnych →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Wskazówki do treningu skal modalnych</h4>
          <ul class="article-steps-list">
            <li><strong>Najpierw zdecyduj: dur czy mol:</strong> Tercja nad toniką od razu dzieli wybór na pół.</li>
            <li><strong>Włącz podkład toniki:</strong> Nad trzymaną toniką znacznie wyraźniej słyszysz każde tarcie dźwięku charakterystycznego.</li>
            <li><strong>Nuć tonikę:</strong> Zwróć uwagę, który dźwięk wydaje się „obcy, ale piękny”. To prawie zawsze dźwięk charakterystyczny.</li>
          </ul>
        </div>
      </div>
    `,
    cs: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Poslouchat mody</span>
        <h2>Sedm barev ze stejných sedmi tónů</h2>
        <p class="article-lead">
          Zahraj na klavíru jen bílé klávesy – jednou od C do C, jednou od D do D. Jsou to přesně tytéž tóny, a přesto jedno zní jako dětská písnička a druhé jako <em>„Oye Como Va“</em> od Santany. Důvod: se základním tónem se posune i místo, kde je hudba doma, a půltónové kroky se tím ocitnou jinde. Právě to dává každému modu jeho barvu.
        </p>

        <h3>Trik: vždycky porovnávej s dur nebo moll</h3>
        <p>
          Nikdo neslyší sedm stupnic zpaměti. Zkušené uši si místo toho kladou dvě otázky: <strong>Zní základní akord durově, nebo mollově?</strong> A potom: <strong>Který jediný tón se liší od běžného dur nebo moll?</strong> Tento tón se jmenuje <strong>charakteristický tón</strong> – je to celá osobnost modu.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lydický = dur s ♯4</h5>
            <p>Zvýšená kvarta bere dur pevnou půdu pod nohama: vznášivý, užaslý, filmový. Typický pro filmovou hudbu Johna Williamse, znělku <em>Simpsonových</em> a Joea Satrianiho.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Charakteristický obrat</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Kývání I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Mixolydický = dur s ♭7</h5>
            <p>Malá septima dodá dur zemitost, uvolněnost a rockový zvuk – bez naléhavého citlivého tónu. Uslyšíš ho v písních <em>„Sweet Home Alabama“</em>, <em>„Norwegian Wood“</em> a v bezpočtu rockových a folkových riffů.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Charakteristický obrat</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Kývání I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dórský = moll s ♮6</h5>
            <p>Velká sexta moll prosvětlí: cool, groovy, trochu nadějně. Žijí z ní <em>„Oye Como Va“</em>, <em>„So What“</em> Milese Davise a <em>„Scarborough Fair“</em>.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Charakteristický obrat</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Kývání i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Frygický = moll s ♭2</h5>
            <p>Malá sekunda přímo nad základním tónem zní temně, španělsky a hrozivě – milují ji flamenco i metalové riffy.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Charakteristický obrat</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Kývání i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Sousedé s jediným rozdílem</h3>
        <p>Nejvíc záměn vzniká mezi dvěma mody, které se liší jen jediným tónem. Poslechni si dvojice hned po sobě, vždy od základního tónu C:</p>
        <p><strong>Jónský ↔ lydický:</strong> jen kvarta (F, nebo Fis)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C jónská</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ C lydická</button>
        </div>
        <p><strong>Jónský ↔ mixolydický:</strong> jen septima (H, nebo B)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C jónská</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ C mixolydická</button>
        </div>
        <p><strong>Aiolský ↔ dórský:</strong> jen sexta (As, nebo A)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C aiolská</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ C dórská</button>
        </div>
        <p><strong>Aiolský ↔ frygický:</strong> jen sekunda (D, nebo Des)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C aiolská</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ C frygická</button>
        </div>

        <h3>Od světlého po tmavý</h3>
        <p>
          Když sedm modů seřadíš podle toho, kolik tónů je oproti lydickému sníženo, vznikne žebříček od nejsvětlejšího zvuku k nejtmavšímu: <strong>lydický → jónský → mixolydický → dórský → aiolský → frygický → lokrický</strong>. Každý krok doprava sníží přesně jeden tón. Lokrický je úplně dole: kvůli zmenšené kvintě nemá stabilní základní akord a objevuje se skoro jen v metalu a jazzu.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Na přehled modů →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Tipy pro trénink modů</h4>
          <ul class="article-steps-list">
            <li><strong>Nejdřív rozhodni dur, nebo moll:</strong> Tercie nad základním tónem hned zmenší výběr na polovinu.</li>
            <li><strong>Zapni držený základní tón:</strong> Nad ležícím základním tónem uslyšíš každé tření charakteristického tónu mnohem zřetelněji.</li>
            <li><strong>Broukej si základní tón:</strong> Všímej si, který tón působí „cize, ale krásně“. To je skoro vždycky charakteristický tón.</li>
          </ul>
        </div>
      </div>
    `,
    tr: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Modları duymak</span>
        <h2>Aynı yedi notadan yedi renk</h2>
        <p class="article-lead">
          Piyanoda yalnızca beyaz tuşları çal – bir kez Do'dan Do'ya, bir kez Re'den Re'ye. Bunlar tamamen aynı notalar, ama biri çocuk şarkısı gibi, diğeri Santana'nın <em>„Oye Como Va”</em>sı gibi tınlar. Nedeni: ana ses kayınca „ev” de kayar ve yarım sesler başka yerlere düşer. Her moda rengini veren tam olarak budur.
        </p>

        <h3>Hile: her zaman majör ya da minörle karşılaştır</h3>
        <p>
          Kimse yedi modu kulaktan ezberlemez. Eğitimli kulaklar kendilerine iki soru sorar: <strong>temel akor majör mü yoksa minör mü tınlıyor?</strong> Sonra: <strong>hangi tek nota normal majör ya da minörden farklı?</strong> Bu nota <strong>karakteristik notadır</strong> – modun tüm kişiliği.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lidyen = ♯4'lü majör</h5>
            <p>Artık dörtlü majörü yerden kaldırır: süzülen, büyülenmiş, sinematik. John Williams'ın film müziklerinde, <em>Simpsonlar</em>'ın jeneriğinde ve Joe Satriani'de tipiktir.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Karakteristik dönüş</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Sarkaç I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Miksolidyen = ♭7'li majör</h5>
            <p>Küçük yedili majörü topraksı, rahat ve rock'çı yapar – acele eden yeden ses olmadan. <em>„Sweet Home Alabama”</em>, <em>„Norwegian Wood”</em> ve sayısız rock ve folk riffinde duyarsın.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Karakteristik dönüş</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Sarkaç I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Doryen = ♮6'lı minör</h5>
            <p>Büyük altılı minörü aydınlatır: rahat, groovy, biraz umutlu. <em>„Oye Como Va”</em>, Miles Davis'in <em>„So What”</em>ı ve <em>„Scarborough Fair”</em> onunla yaşar.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Karakteristik dönüş</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Sarkaç i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Frigyen = ♭2'li minör</h5>
            <p>Ana sesin hemen üstündeki küçük ikili karanlık, İspanyol ve tehditkâr tınlar – flamenko ve metal riffleri onu sever.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Karakteristik dönüş</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Sarkaç i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Tek nota farkla komşular</h3>
        <p>En çok karıştırma, yalnızca bir notası farklı olan iki mod arasında olur. Çiftleri art arda dinle, hep Do'dan:</p>
        <p><strong>İyonik ↔ Lidyen:</strong> yalnızca dörtlü (Fa ya da Fa diyez)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ Do İyonik</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ Do Lidyen</button>
        </div>
        <p><strong>İyonik ↔ Miksolidyen:</strong> yalnızca yedili (Si ya da Si bemol)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ Do İyonik</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ Do Miksolidyen</button>
        </div>
        <p><strong>Eolyen ↔ Doryen:</strong> yalnızca altılı (La bemol ya da La)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ Do Eolyen</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ Do Doryen</button>
        </div>
        <p><strong>Eolyen ↔ Frigyen:</strong> yalnızca ikili (Re ya da Re bemol)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ Do Eolyen</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ Do Frigyen</button>
        </div>

        <h3>Aydınlıktan karanlığa</h3>
        <p>
          Yedi modu Lidyen'e göre kaç notanın pesleştiğine göre sıralarsan, en aydınlıktan en karanlığa bir merdiven çıkar: <strong>Lidyen → İyonik → Miksolidyen → Doryen → Eolyen → Frigyen → Lokriyen</strong>. Her adım tam olarak bir notayı pesleştirir. Lokriyen en alttadır: eksik beşlisi yüzünden kararlı bir temel akoru yoktur ve neredeyse yalnızca metal ve cazda görülür.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Modlar rehberine →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Mod alıştırması için ipuçları</h4>
          <ul class="article-steps-list">
            <li><strong>Önce majör mü minör mü karar ver:</strong> Ana sesin üstündeki üçlü seçimi hemen ikiye böler.</li>
            <li><strong>Ana ses bordonunu aç:</strong> Tutulan bir ana sesin üstünde karakteristik notanın her sürtünmesini çok daha net duyarsın.</li>
            <li><strong>Ana sesi mırıldan:</strong> Hangi notanın „yabancı ama güzel” geldiğine dikkat et. Neredeyse her zaman karakteristik notadır.</li>
          </ul>
        </div>
      </div>
    `,
    uk: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Слухати лади</span>
        <h2>Сім барв із тих самих семи нот</h2>
        <p class="article-lead">
          Зіграй на фортепіано лише білі клавіші – раз від C до C, раз від D до D. Це абсолютно ті самі ноти, але одне звучить як дитяча пісенька, а друге – як <em>«Oye Como Va»</em> Сантани. Причина: коли зсувається тоніка, зсувається й «дім», а півтони потрапляють на інші місця. Саме це надає кожному ладу його барву.
        </p>

        <h3>Хитрість: завжди порівнюй із мажором чи мінором</h3>
        <p>
          Ніхто не вчить сім ладів на слух напам’ять. Тренований слух ставить собі два запитання: <strong>основний акорд звучить мажорно чи мінорно?</strong> А потім: <strong>яка одна нота відрізняється від звичайного мажору чи мінору?</strong> Ця нота – <strong>характерний звук</strong>, уся особистість ладу.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Лідійський = мажор із ♯4</h5>
            <p>Збільшена кварта відриває мажор від землі: ширяючий, зачарований, кінематографічний. Типовий для кіномузики Джона Вільямса, заставки <em>«Сімпсонів»</em> і Джо Сатріані.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Характерний зворот</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Маятник I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Міксолідійський = мажор із ♭7</h5>
            <p>Мала септима робить мажор земним, невимушеним і роковим – без нетерплячого ввідного тону. Його чути в <em>«Sweet Home Alabama»</em>, <em>«Norwegian Wood»</em> і незліченних рок- і фолк-рифах.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Характерний зворот</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Маятник I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Дорійський = мінор із ♮6</h5>
            <p>Велика секста освітлює мінор: невимушений, грувовий, трохи сповнений надії. <em>«Oye Como Va»</em>, <em>«So What»</em> Майлза Девіса й <em>«Scarborough Fair»</em> живуть ним.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Характерний зворот</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Маятник i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Фригійський = мінор із ♭2</h5>
            <p>Мала секунда одразу над тонікою звучить темно, по-іспанськи й загрозливо – її люблять фламенко й метал-рифи.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Характерний зворот</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Маятник i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Сусіди з різницею в одну ноту</h3>
        <p>Найбільше плутанини виникає між двома ладами, що відрізняються лише однією нотою. Прослухай пари поспіль, завжди від C:</p>
        <p><strong>Іонійський ↔ Лідійський:</strong> лише кварта (F або F#)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C іонійський</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ C лідійський</button>
        </div>
        <p><strong>Іонійський ↔ Міксолідійський:</strong> лише септима (B або Bb)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C іонійський</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ C міксолідійський</button>
        </div>
        <p><strong>Еолійський ↔ Дорійський:</strong> лише секста (Ab або A)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C еолійський</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ C дорійський</button>
        </div>
        <p><strong>Еолійський ↔ Фригійський:</strong> лише секунда (D або Db)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C еолійський</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ C фригійський</button>
        </div>

        <h3>Від світлого до темного</h3>
        <p>
          Якщо впорядкувати сім ладів за кількістю знижених нот порівняно з лідійським, вийде драбина від найсвітлішого до найтемнішого звучання: <strong>Лідійський → Іонійський → Міксолідійський → Дорійський → Еолійський → Фригійський → Локрійський</strong>. Кожен крок праворуч знижує рівно одну ноту. Локрійський стоїть у самому низу: через зменшену квінту він не має стійкого основного акорду й трапляється майже лише в металі та джазі.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">До путівника ладами →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Поради для тренування ладів</h4>
          <ul class="article-steps-list">
            <li><strong>Спершу виріши: мажор чи мінор:</strong> Терція над тонікою одразу ділить вибір навпіл.</li>
            <li><strong>Увімкни бурдон тоніки:</strong> Над витриманою тонікою ти значно чіткіше чуєш кожне тертя характерного звуку.</li>
            <li><strong>Наспівуй тоніку:</strong> Зверни увагу, яка нота здається «чужою, але гарною». Майже завжди це характерний звук.</li>
          </ul>
        </div>
      </div>
    `,
    ur: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">موڈز سننا</span>
        <h2>انہی سات سُروں سے سات رنگ</h2>
        <p class="article-lead">
          پیانو پر صرف سفید کیز بجائیں – ایک بار C سے C تک، ایک بار D سے D تک۔ یہ بالکل وہی سُر ہیں، پھر بھی ایک بچوں کے گیت جیسا لگتا ہے اور دوسرا سانتانا کے <em>«Oye Como Va»</em> جیسا۔ وجہ: جب ٹانک کھسکتا ہے تو «گھر» بھی کھسکتا ہے، اور آدھے سُر دوسری جگہوں پر آ جاتے ہیں۔ یہی ہر موڈ کو اس کا رنگ دیتا ہے۔
        </p>

        <h3>ترکیب: ہمیشہ میجر یا مائنر سے موازنہ کریں</h3>
        <p>
          کوئی بھی سات موڈز کو کان سے رٹتا نہیں۔ تربیت یافتہ کان خود سے دو سوال پوچھتے ہیں: <strong>بنیادی کورڈ میجر لگتا ہے یا مائنر؟</strong> پھر: <strong>کون سا ایک سُر عام میجر یا مائنر سے مختلف ہے؟</strong> یہی سُر <strong>خاص سُر</strong> ہے – موڈ کی پوری شخصیت۔
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>لِڈین = میجر مع ⁦♯4⁩</h5>
            <p>بڑھا ہوا فورتھ میجر کو زمین سے اٹھا دیتا ہے: تیرتا ہوا، مسحور، فلمی۔ جان ولیمز کی فلمی موسیقی، <em>دی سمپسنز</em> کے آغاز اور جو سیٹریانی میں عام ہے۔</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ خاص موڑ</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ جھولا I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>مکسولیڈین = میجر مع ⁦♭7⁩</h5>
            <p>چھوٹا سیونتھ میجر کو زمینی، بے فکر اور راک جیسا بناتا ہے – بے چین لیڈنگ ٹون کے بغیر۔ آپ اسے <em>«Sweet Home Alabama»</em>، <em>«Norwegian Wood»</em> اور بے شمار راک و فوک رفز میں سنتے ہیں۔</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ خاص موڑ</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ جھولا ⁦I – ♭VII⁩</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>ڈورین = مائنر مع ⁦♮6⁩</h5>
            <p>بڑا سکستھ مائنر کو روشن کرتا ہے: پُرسکون، گروووی، تھوڑا امید بھرا۔ <em>«Oye Como Va»</em>، مائلز ڈیوس کا <em>«So What»</em> اور <em>«Scarborough Fair»</em> اسی سے زندہ ہیں۔</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ خاص موڑ</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ جھولا i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>فریجین = مائنر مع ⁦♭2⁩</h5>
            <p>ٹانک کے بالکل اوپر چھوٹا سیکنڈ تاریک، ہسپانوی اور خطرناک لگتا ہے – فلامینکو اور میٹل رفز اسے پسند کرتے ہیں۔</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ خاص موڑ</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ جھولا ⁦i – ♭II⁩</button>
            </div>
          </div>
        </div>

        <h3>ایک سُر کے فرق والے پڑوسی</h3>
        <p>سب سے زیادہ الجھن ان دو موڈز میں ہوتی ہے جو صرف ایک سُر سے مختلف ہوں۔ جوڑوں کو یکے بعد دیگرے سنیں، ہمیشہ C سے:</p>
        <p><strong>آئیونین ↔ لِڈین:</strong> صرف فورتھ (F یا F#)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C آئیونین</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ C لِڈین</button>
        </div>
        <p><strong>آئیونین ↔ مکسولیڈین:</strong> صرف سیونتھ (B یا Bb)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C آئیونین</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ C مکسولیڈین</button>
        </div>
        <p><strong>ایولین ↔ ڈورین:</strong> صرف سکستھ (Ab یا A)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C ایولین</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ C ڈورین</button>
        </div>
        <p><strong>ایولین ↔ فریجین:</strong> صرف سیکنڈ (D یا Db)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C ایولین</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ C فریجین</button>
        </div>

        <h3>روشن سے تاریک تک</h3>
        <p>
          اگر آپ ساتوں موڈز کو اس ترتیب سے رکھیں کہ لِڈین کے مقابلے میں کتنے سُر نیچے کیے گئے ہیں، تو روشن ترین سے تاریک ترین آواز تک ایک سیڑھی بنتی ہے: <strong>لِڈین ← آئیونین ← مکسولیڈین ← ڈورین ← ایولین ← فریجین ← لوکرین</strong>۔ ہر قدم ٹھیک ایک سُر نیچے کرتا ہے۔ لوکرین سب سے نیچے ہے: گھٹے ہوئے ففتھ کی وجہ سے اس کا کوئی مستحکم بنیادی کورڈ نہیں، اور یہ تقریباً صرف میٹل اور جاز میں ملتا ہے۔
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">موڈز کی رہنمائی کی طرف →</button>
        </div>

        <div class="article-highlight-box">
          <h4>موڈز کی مشق کے لیے نکات</h4>
          <ul class="article-steps-list">
            <li><strong>پہلے فیصلہ کریں: میجر یا مائنر:</strong> ٹانک کے اوپر تھرڈ انتخاب کو فوراً آدھا کر دیتا ہے۔</li>
            <li><strong>ٹانک ڈرون چالو کریں:</strong> قائم ٹانک کے اوپر آپ خاص سُر کی ہر رگڑ کہیں زیادہ واضح سنتے ہیں۔</li>
            <li><strong>ٹانک گنگنائیں:</strong> دھیان دیں کہ کون سا سُر «اجنبی مگر خوبصورت» لگتا ہے۔ یہ تقریباً ہمیشہ خاص سُر ہوتا ہے۔</li>
          </ul>
        </div>
      </div>
    `,
    ar: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">الاستماع إلى الأنماط</span>
        <h2>سبعة ألوان من النغمات السبع نفسها</h2>
        <p class="article-lead">
          اعزف على البيانو المفاتيح البيضاء فقط – مرة من C إلى C، ومرة من D إلى D. إنها النغمات نفسها تماماً، ومع ذلك يبدو أحدهما كأغنية أطفال والآخر كـ<em>«Oye Como Va»</em> لسانتانا. السبب: عندما تنتقل القرار ينتقل «البيت» معه، وتقع أنصاف الدرجات في أماكن أخرى. هذا بالضبط ما يمنح كل نمط لونه.
        </p>

        <h3>الحيلة: قارن دائماً بالكبير أو الصغير</h3>
        <p>
          لا أحد يحفظ الأنماط السبعة بالأذن عن ظهر قلب. الأذن المدرّبة تطرح على نفسها سؤالين: <strong>هل يبدو الأكورد الأساسي كبيراً أم صغيراً؟</strong> ثم: <strong>ما النغمة الواحدة التي تختلف عن السلّم الكبير أو الصغير العادي؟</strong> هذه النغمة هي <strong>النغمة المميّزة</strong> – شخصية النمط بأكملها.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>الليدي = كبير مع ⁦♯4⁩</h5>
            <p>الرابعة الزائدة ترفع السلّم الكبير عن الأرض: محلّق، مسحور، سينمائي. نموذجي في موسيقى أفلام جون ويليامز، وشارة <em>عائلة سيمبسون</em>، وجو ساترياني.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ الانعطافة المميّزة</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ تأرجح I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>الميكسوليدي = كبير مع ⁦♭7⁩</h5>
            <p>السابعة الصغيرة تجعل السلّم الكبير ترابياً ومسترخياً وروكياً – بلا نغمة حسّاسة ملحّة. تسمعه في <em>«Sweet Home Alabama»</em> و<em>«Norwegian Wood»</em> وعدد لا يُحصى من مقاطع الروك والفولك.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ الانعطافة المميّزة</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ تأرجح ⁦I – ♭VII⁩</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>الدوري = صغير مع ⁦♮6⁩</h5>
            <p>السادسة الكبيرة تضيء السلّم الصغير: مسترخٍ، ذو إيقاع راقص، ومفعم ببعض الأمل. <em>«Oye Como Va»</em> و<em>«So What»</em> لمايلز ديفيس و<em>«Scarborough Fair»</em> تعيش به.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ الانعطافة المميّزة</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ تأرجح i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>الفريجي = صغير مع ⁦♭2⁩</h5>
            <p>الثانية الصغيرة فوق القرار مباشرة تبدو مظلمة وإسبانية ومهدِّدة – يحبّها الفلامنكو ومقاطع الميتال.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ الانعطافة المميّزة</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ تأرجح ⁦i – ♭II⁩</button>
            </div>
          </div>
        </div>

        <h3>جيران بفارق نغمة واحدة</h3>
        <p>يحدث معظم الخلط بين نمطين يختلفان في نغمة واحدة فقط. استمع إلى الأزواج متتالية، دائماً من C:</p>
        <p><strong>الأيوني ↔ الليدي:</strong> الرابعة فقط (F أو F#)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C أيوني</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ C ليدي</button>
        </div>
        <p><strong>الأيوني ↔ الميكسوليدي:</strong> السابعة فقط (B أو Bb)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C أيوني</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ C ميكسوليدي</button>
        </div>
        <p><strong>الإيولي ↔ الدوري:</strong> السادسة فقط (Ab أو A)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C إيولي</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ C دوري</button>
        </div>
        <p><strong>الإيولي ↔ الفريجي:</strong> الثانية فقط (D أو Db)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C إيولي</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ C فريجي</button>
        </div>

        <h3>من المشرق إلى المظلم</h3>
        <p>
          إذا رتّبت الأنماط السبعة حسب عدد النغمات المخفوضة مقارنة بالليدي، تنشأ سلّمة من أكثر الأصوات إشراقاً إلى أكثرها ظلمة: <strong>ليدي ← أيوني ← ميكسوليدي ← دوري ← إيولي ← فريجي ← لوكري</strong>. كل خطوة تخفض نغمة واحدة بالضبط. اللوكري في القاع: بسبب الخامسة الناقصة ليس له أكورد أساسي مستقر، ولا يظهر تقريباً إلا في الميتال والجاز.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">إلى دليل الأنماط →</button>
        </div>

        <div class="article-highlight-box">
          <h4>نصائح لتمرين الأنماط</h4>
          <ul class="article-steps-list">
            <li><strong>قرّر أولاً: كبير أم صغير:</strong> الثالثة فوق القرار تقسم الاختيار إلى نصفين فوراً.</li>
            <li><strong>شغّل نغمة القرار الممتدة:</strong> فوق قرار ممتد تسمع كل احتكاك للنغمة المميّزة بوضوح أكبر بكثير.</li>
            <li><strong>دندن القرار:</strong> انتبه إلى النغمة التي تبدو «غريبة لكن جميلة». إنها في الغالب النغمة المميّزة.</li>
          </ul>
        </div>
      </div>
    `,
    sv: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Hör modus</span>
        <h2>Sju färger av samma sju toner</h2>
        <p class="article-lead">
          Spela bara de vita tangenterna på pianot, en gång från C till C och en gång från D till D. Det är exakt samma toner, och ändå låter det ena som en barnvisa och det andra som Santanas <em>”Oye Como Va”</em>. Orsaken: med grundtonen flyttar hemmet, och därmed hamnar halvtonsstegen på andra ställen. Just det ger varje modus dess färg.
        </p>

        <h3>Knepet: jämför alltid med dur eller moll</h3>
        <p>
          Ingen kan höra sju skalor utantill. Tränade öron ställer i stället två frågor: <strong>Låter grundackordet som dur eller moll?</strong> Och sedan: <strong>Vilken enda ton avviker från vanlig dur eller moll?</strong> Den tonen kallas <strong>karaktärston</strong>, och den är hela personligheten i ett modus.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lydisk = dur med ♯4</h5>
            <p>Den höjda kvarten får dur att tappa markkontakten: svävande, förundrad, filmisk. Typisk för John Williams filmmusik, temat till <em>Simpsons</em> och Joe Satriani.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Karaktärsvändning</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Pendel I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Mixolydisk = dur med ♭7</h5>
            <p>Den låga septiman gör dur jordig, avslappnad och rockig, utan den pådrivande ledtonen. Du hör den i <em>”Norwegian Wood”</em> och i otaliga rock- och folkriff.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Karaktärsvändning</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Pendel I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dorisk = moll med ♮6</h5>
            <p>Den stora sexten gör moll ljusare: cool, groovig, lite hoppfull. <em>”Oye Como Va”</em>, Miles Davis <em>”So What”</em> och <em>”Scarborough Fair”</em> lever av den.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Karaktärsvändning</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Pendel i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Frygisk = moll med ♭2</h5>
            <p>Den låga sekunden precis ovanför grundtonen låter mörk, spansk och hotfull. Flamenco och metalriff älskar den.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Karaktärsvändning</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Pendel i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Grannarna med en enda skillnad</h3>
        <p>De flesta förväxlingar sker mellan två modus som bara skiljer sig i en enda ton. Hör paren direkt efter varandra, alltid från grundtonen C:</p>
        <p><strong>Jonisk ↔ lydisk:</strong> bara kvarten (F eller Fiss)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C-jonisk</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ C-lydisk</button>
        </div>
        <p><strong>Jonisk ↔ mixolydisk:</strong> bara septiman (B eller Bess)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C-jonisk</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ C-mixolydisk</button>
        </div>
        <p><strong>Eolisk ↔ dorisk:</strong> bara sexten (Ass eller A)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C-eolisk</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ C-dorisk</button>
        </div>
        <p><strong>Eolisk ↔ frygisk:</strong> bara sekunden (D eller Dess)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C-eolisk</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ C-frygisk</button>
        </div>

        <h3>Från ljust till mörkt</h3>
        <p>
          Sorterar du de sju modus efter hur många toner som är sänkta jämfört med lydisk får du en stege från den ljusaste till den mörkaste klangen: <strong>lydisk → jonisk → mixolydisk → dorisk → eolisk → frygisk → lokrisk</strong>. Varje steg åt höger sänker exakt en ton. Lokrisk ligger längst ner: med sin förminskade kvint saknar den ett stabilt grundackord och dyker nästan bara upp i metal och jazz.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Till uppslagsdelen Modus →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Tips för modusträningen</h4>
          <ul class="article-steps-list">
            <li><strong>Bestäm först dur eller moll:</strong> Tersen över grundtonen halverar genast urvalet.</li>
            <li><strong>Slå på grundtonsmattan:</strong> Över en liggande grundton hör du karaktärstonens friktion mycket tydligare.</li>
            <li><strong>Nynna med på grundtonen:</strong> Lägg märke till vilken ton som känns ”främmande men vacker”. Det är nästan alltid karaktärstonen.</li>
          </ul>
        </div>
      </div>
    `,
    el: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Ακούγοντας τρόπους</span>
        <h2>Επτά χρώματα από τις ίδιες επτά νότες</h2>
        <p class="article-lead">
          Παίξε στο πιάνο μόνο τα άσπρα πλήκτρα, μία φορά από ντο ως ντο και μία από ρε ως ρε. Είναι ακριβώς οι ίδιες νότες, κι όμως το ένα ακούγεται σαν παιδικό τραγούδι και το άλλο σαν το <em>«Oye Como Va»</em> του Santana. Ο λόγος: όταν μετακινείται η θεμέλιος, μετακινείται μαζί και το σπίτι, και τα ημιτόνια πέφτουν σε άλλα σημεία. Αυτό δίνει σε κάθε τρόπο το χρώμα του.
        </p>

        <h3>Το κόλπο: σύγκρινε πάντα με μείζονα ή ελάσσονα</h3>
        <p>
          Κανείς δεν αποστηθίζει επτά κλίμακες με το αυτί. Ένα εξασκημένο αυτί κάνει δύο ερωτήσεις: <strong>Η συγχορδία του σπιτιού ακούγεται μείζονα ή ελάσσονα;</strong> Και μετά: <strong>Ποια μία νότα διαφέρει από τη συνηθισμένη μείζονα ή ελάσσονα;</strong> Αυτή η νότα λέγεται <strong>χαρακτηριστική νότα</strong> και είναι όλη η προσωπικότητα του τρόπου.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Λύδιος = μείζονα με ♯4</h5>
            <p>Η υψωμένη τετάρτη σηκώνει τη μείζονα από το έδαφος: αιωρείται, γεμάτη θαυμασμό, κινηματογραφική. Τυπική στη μουσική ταινιών του John Williams, στο θέμα των <em>The Simpsons</em> και στον Joe Satriani.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Χαρακτηριστική στροφή</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Vamp I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Μιξολύδιος = μείζονα με ♭7</h5>
            <p>Η χαμηλωμένη εβδόμη κάνει τη μείζονα γήινη, χαλαρή και ροκ, χωρίς τον πιεστικό προσαγωγέα. Την ακούς στο <em>«Sweet Home Alabama»</em>, στο <em>«Norwegian Wood»</em> και σε αμέτρητα ριφ της ροκ και της φολκ.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Χαρακτηριστική στροφή</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Vamp I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Δώριος = ελάσσονα με ♮6</h5>
            <p>Η μεγάλη έκτη φωτίζει την ελάσσονα: κουλ, γκρουβάτη, με λίγη ελπίδα. Από αυτήν ζουν το <em>«Oye Como Va»</em>, το <em>«So What»</em> του Miles Davis και το <em>«Scarborough Fair»</em>.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Χαρακτηριστική στροφή</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Vamp i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Φρύγιος = ελάσσονα με ♭2</h5>
            <p>Η χαμηλωμένη δευτέρα ακριβώς πάνω από τη θεμέλιο ακούγεται σκοτεινή, ισπανική και απειλητική. Το φλαμένκο και τα ριφ του metal τη λατρεύουν.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Χαρακτηριστική στροφή</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Vamp i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Γείτονες με μία μόνο διαφορά</h3>
        <p>Τα περισσότερα μπερδέματα γίνονται ανάμεσα σε δύο τρόπους που διαφέρουν σε μία νότα. Άκου τα ζευγάρια το ένα μετά το άλλο, πάντα με αρχή από ντο:</p>
        <p><strong>Ιωνικός ↔ λύδιος:</strong> μόνο η τετάρτη (φα ή φα♯)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ Ντο ιωνικός</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ Ντο λύδιος</button>
        </div>
        <p><strong>Ιωνικός ↔ μιξολύδιος:</strong> μόνο η εβδόμη (σι ή σι♭)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ Ντο ιωνικός</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ Ντο μιξολύδιος</button>
        </div>
        <p><strong>Αιολικός ↔ δώριος:</strong> μόνο η έκτη (λα♭ ή λα)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ Ντο αιολικός</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ Ντο δώριος</button>
        </div>
        <p><strong>Αιολικός ↔ φρύγιος:</strong> μόνο η δευτέρα (ρε ή ρε♭)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ Ντο αιολικός</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ Ντο φρύγιος</button>
        </div>

        <h3>Από το φωτεινό στο σκοτεινό</h3>
        <p>
          Αν βάλεις τους επτά τρόπους στη σειρά με βάση το πόσες νότες είναι χαμηλωμένες σε σχέση με τον λύδιο, παίρνεις μια σκάλα από τον πιο φωτεινό στον πιο σκοτεινό ήχο: <strong>λύδιος → ιωνικός → μιξολύδιος → δώριος → αιολικός → φρύγιος → λόκριος</strong>. Κάθε βήμα προς τα δεξιά χαμηλώνει ακριβώς μία νότα. Ο λόκριος βρίσκεται στο τέλος: με την ελαττωμένη πέμπτη του δεν έχει σταθερή συγχορδία-σπίτι και εμφανίζεται σχεδόν μόνο στο metal και στην τζαζ.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Στην αναφορά για τους τρόπους →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Συμβουλές για τις ασκήσεις με τους τρόπους</h4>
          <ul class="article-steps-list">
            <li><strong>Πρώτα αποφάσισε μείζονα ή ελάσσονα:</strong> Η τρίτη πάνω από τη θεμέλιο κόβει αμέσως τις επιλογές στη μέση.</li>
            <li><strong>Βάλε το χαλί θεμέλιου:</strong> Πάνω από μια κρατημένη θεμέλιο ακούς πολύ πιο καθαρά κάθε τριβή της χαρακτηριστικής νότας.</li>
            <li><strong>Μουρμούρισε τη θεμέλιο:</strong> Πρόσεξε ποια νότα σου φαίνεται «ξένη, αλλά όμορφη». Σχεδόν πάντα είναι η χαρακτηριστική νότα.</li>
          </ul>
        </div>
      </div>
    `,
    fi: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Moodien kuuleminen</span>
        <h2>Seitsemän väriä samoista seitsemästä sävelestä</h2>
        <p class="article-lead">
          Soita pianolla vain valkoisia koskettimia – kerran C:stä C:hen, kerran D:stä D:hen. Sävelet ovat täsmälleen samat, ja silti toinen kuulostaa lastenlaululta ja toinen Santanan kappaleelta <em>”Oye Como Va”</em>. Syy: kun perussävel siirtyy, koti siirtyy sen mukana ja puolisävelaskeleet osuvat eri paikkoihin. Juuri se antaa jokaiselle moodille oman värin.
        </p>

        <h3>Niksi: vertaa aina duuriin tai molliin</h3>
        <p>
          Kukaan ei opettele seitsemää asteikkoa korvakuulolta erikseen. Harjaantunut korva kysyy sen sijaan kaksi kysymystä: <strong>Kuulostaako kotisointu duurilta vai mollilta?</strong> Ja sitten: <strong>Mikä yksi sävel eroaa tavallisesta duurista tai mollista?</strong> Sitä säveltä kutsutaan <strong>tunnussäveleksi</strong> – se on moodin koko persoona.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lyydinen = duuri, jossa on ♯4</h5>
            <p>Ylennetty neljäs aste nostaa duurin irti maasta: leijuva, ihmettelevä, elokuvallinen. Tyypillistä John Williamsin elokuvamusiikille, <em>Simpsonien</em> tunnusmusiikille ja Joe Satrianille.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Tunnusomainen käänne</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Kierto I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Miksolyydinen = duuri, jossa on ♭7</h5>
            <p>Alennettu seitsemäs aste tekee duurista maanläheisen, rennon ja rokahtavan – ilman johtosävelen painetta. Kuulet sen kappaleissa <em>”Sweet Home Alabama”</em> ja <em>”Norwegian Wood”</em> sekä lukemattomissa rock- ja folkriffeissä.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Tunnusomainen käänne</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Kierto I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Doorinen = molli, jossa on ♮6</h5>
            <p>Suuri seksti valaisee mollia: viileä, groovaava, hieman toiveikas. <em>”Oye Como Va”</em>, Miles Davisin <em>”So What”</em> ja <em>”Scarborough Fair”</em> elävät siitä.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Tunnusomainen käänne</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Kierto i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Fryyginen = molli, jossa on ♭2</h5>
            <p>Alennettu toinen aste aivan perussävelen yläpuolella kuulostaa synkältä, espanjalaiselta ja uhkaavalta – flamenco ja metalliriffit rakastavat sitä.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Tunnusomainen käänne</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Kierto i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Naapurit, joilla on vain yksi ero</h3>
        <p>Useimmat sekaannukset syntyvät kahden moodin välillä, jotka eroavat vain yhdestä sävelestä. Kuuntele parit peräkkäin, kaikki C:stä alkaen:</p>
        <p><strong>Jooninen ↔ lyydinen:</strong> vain neljäs aste (F tai Fis)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C-jooninen</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ C-lyydinen</button>
        </div>
        <p><strong>Jooninen ↔ miksolyydinen:</strong> vain seitsemäs aste (H tai B)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C-jooninen</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ C-miksolyydinen</button>
        </div>
        <p><strong>Aiolinen ↔ doorinen:</strong> vain kuudes aste (As tai A)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C-aiolinen</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ C-doorinen</button>
        </div>
        <p><strong>Aiolinen ↔ fryyginen:</strong> vain toinen aste (D tai Des)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C-aiolinen</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ C-fryyginen</button>
        </div>

        <h3>Kirkkaasta tummaan</h3>
        <p>
          Kun järjestät seitsemän moodia sen mukaan, montako säveltä niissä on alennettu lyydiseen verrattuna, saat tikapuut kirkkaimmasta tummimpaan: <strong>lyydinen → jooninen → miksolyydinen → doorinen → aiolinen → fryyginen → lokrinen</strong>. Jokainen askel oikealle alentaa täsmälleen yhden sävelen. Lokrinen on aivan alimpana: vähennetyn kvintin takia sillä ei ole vakaata kotisointua, ja sitä kuulee lähinnä metallissa ja jazzissa.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Siirry moodien tietosivulle →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Vinkkejä moodiharjoituksiin</h4>
          <ul class="article-steps-list">
            <li><strong>Päätä ensin, onko kyse duurista vai mollista:</strong> Terssi perussävelen yläpuolella puolittaa vaihtoehdot heti.</li>
            <li><strong>Kytke perussävelen borduna päälle:</strong> Pitkän perussävelen päällä kuulet tunnussävelen jokaisen hankauksen paljon selvemmin.</li>
            <li><strong>Hyräile perussäveltä mukana:</strong> Huomaa, mikä sävel tuntuu ”vieraalta mutta kauniilta”. Se on melkein aina tunnussävel.</li>
          </ul>
        </div>
      </div>
    `,
    pt: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Ouvir modos</span>
        <h2>Sete cores com as mesmas sete notas</h2>
        <p class="article-lead">
          Toque só as teclas brancas do piano: uma vez de Dó a Dó, outra de Ré a Ré. São exatamente as mesmas notas, mas uma soa como cantiga infantil e a outra como <em>“Oye Como Va”</em>, de Santana. O motivo: quando a tônica muda de lugar, a casa muda junto, e os semitons caem em outros pontos. É isso que dá a cada modo a sua cor.
        </p>

        <h3>O truque: compare sempre com maior ou menor</h3>
        <p>
          Ninguém decora sete escalas de ouvido. Ouvidos treinados fazem duas perguntas: <strong>o acorde de casa soa maior ou menor?</strong> E depois: <strong>qual única nota difere do maior ou menor comum?</strong> Essa nota se chama <strong>nota característica</strong>. Ela é toda a personalidade do modo.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lídio = maior com ♯4</h5>
            <p>A quarta elevada tira o maior do chão: flutuante, cheio de encanto, cinematográfico. Típico das trilhas de John Williams, do tema de <em>Os Simpsons</em> e de Joe Satriani.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Frase característica</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Loop I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Mixolídio = maior com ♭7</h5>
            <p>A sétima abaixada deixa o maior terroso, relaxado e roqueiro, sem a pressão da sensível. Ouça em <em>“Sweet Home Alabama”</em>, em <em>“Norwegian Wood”</em>, no baião e em inúmeros riffs de rock e folk.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Frase característica</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Loop I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dórico = menor com ♮6</h5>
            <p>A sexta maior ilumina o menor: cool, com groove, um pouco esperançoso. <em>“Oye Como Va”</em>, <em>“So What”</em>, de Miles Davis, e <em>“Scarborough Fair”</em> vivem disso.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Frase característica</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Loop i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Frígio = menor com ♭2</h5>
            <p>A segunda abaixada, logo acima da tônica, soa escura, espanhola e ameaçadora. O flamenco e os riffs de metal adoram.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Frase característica</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Loop i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Vizinhos com só uma diferença</h3>
        <p>A maioria das confusões acontece entre dois modos que diferem em uma única nota. Ouça os pares em seguida, sempre a partir de Dó:</p>
        <p><strong>Jônio ↔ lídio:</strong> só a quarta muda (Fá ou Fá♯)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ Dó jônio</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ Dó lídio</button>
        </div>
        <p><strong>Jônio ↔ mixolídio:</strong> só a sétima muda (Si ou Si♭)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ Dó jônio</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ Dó mixolídio</button>
        </div>
        <p><strong>Eólio ↔ dórico:</strong> só a sexta muda (Lá♭ ou Lá)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ Dó eólio</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ Dó dórico</button>
        </div>
        <p><strong>Eólio ↔ frígio:</strong> só a segunda muda (Ré ou Ré♭)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ Dó eólio</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ Dó frígio</button>
        </div>

        <h3>Do claro ao escuro</h3>
        <p>
          Ordene os sete modos pelo número de notas abaixadas em relação ao lídio, e você tem uma escada do som mais claro ao mais escuro: <strong>lídio → jônio → mixolídio → dórico → eólio → frígio → lócrio</strong>. Cada passo para a direita abaixa exatamente uma nota. O lócrio fica bem embaixo: com a quinta diminuta, não tem um acorde de casa estável e aparece quase só no metal e no jazz.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Ir para a referência de modos →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Dicas para os exercícios de modos</h4>
          <ul class="article-steps-list">
            <li><strong>Decida primeiro entre maior e menor:</strong> a terça acima da tônica já corta as opções pela metade.</li>
            <li><strong>Ligue a base da tônica:</strong> sobre uma tônica contínua, cada atrito da nota característica fica muito mais claro.</li>
            <li><strong>Murmure a tônica junto:</strong> observe qual nota parece “estranha, mas bonita”. Quase sempre é a nota característica.</li>
          </ul>
        </div>
      </div>
    `,
    ja: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">モードを聴く</span>
        <h2>同じ7つの音から生まれる、7つの色</h2>
        <p class="article-lead">
          ピアノの白鍵だけを、CからC、次にDからDまで弾いてみましょう。まったく同じ音なのに、片方は童謡のように、もう片方はサンタナの<em>「オエ・コモ・バ（僕のリズムを聞いとくれ）」</em>のように聞こえます。理由は、主音が動くと「家」もいっしょに動き、半音の場所が変わるからです。それがモードの色になります。
        </p>

        <h3>コツ：いつも長調か短調と比べる</h3>
        <p>
          7つの音階を耳で丸暗記する人はいません。慣れた耳は、2つの質問をします。<strong>中心のコードはメジャー、マイナー？</strong> そして、<strong>ふつうの長音階や短音階と違う音は、どれ？</strong> その音が<strong>特性音</strong>で、モードの個性そのものです。
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>リディア＝長音階＋♯4</h5>
            <p>上げた第4音が、長調を地面からふわりと浮かせます。漂うような、驚きに満ちた、映画のような響きです。ジョン・ウィリアムズの映画音楽、<em>「ザ・シンプソンズ」</em>のテーマ、ジョー・サトリアーニでおなじみです。</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ 特徴的な動き</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ ループ I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>ミクソリディア＝長音階＋♭7</h5>
            <p>下げた第7音が、長調を素朴で、ゆったりした、ロックの響きにします。せかすような導音がありません。<em>「スウィート・ホーム・アラバマ」</em>、<em>「ノルウェーの森」</em>、数えきれないロックやフォークのリフで聴けます。</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ 特徴的な動き</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ ループ I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>ドリア＝短音階＋♮6</h5>
            <p>長6度が短調を明るくします。クールで、グルーヴがあり、少し希望があります。<em>「オエ・コモ・バ」</em>、マイルス・デイヴィスの<em>「ソー・ホワット」</em>、<em>「スカボロー・フェア」</em>が、この色です。</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ 特徴的な動き</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ ループ i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>フリジア＝短音階＋♭2</h5>
            <p>主音のすぐ上の下げた第2音が、暗く、スペイン風で、迫るような響きになります。フラメンコやメタルのリフが大好きな音です。</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ 特徴的な動き</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ ループ i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>違いが1つだけの、お隣さん</h3>
        <p>間違いの多くは、1音だけ違う2つのモードの間で起こります。Cから始まる組を、続けて聴き比べましょう：</p>
        <p><strong>イオニア ↔ リディア：</strong>違いは第4音だけ（FかF♯）</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ Cイオニア</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ Cリディア</button>
        </div>
        <p><strong>イオニア ↔ ミクソリディア：</strong>違いは第7音だけ（BかB♭）</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ Cイオニア</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ Cミクソリディア</button>
        </div>
        <p><strong>エオリア ↔ ドリア：</strong>違いは第6音だけ（A♭かA）</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ Cエオリア</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ Cドリア</button>
        </div>
        <p><strong>エオリア ↔ フリジア：</strong>違いは第2音だけ（DかD♭）</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ Cエオリア</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ Cフリジア</button>
        </div>

        <h3>明るいほうから暗いほうへ</h3>
        <p>
          7つのモードを、リディアと比べて下がった音の数で並べると、いちばん明るい響きからいちばん暗い響きへのはしごができます：<strong>リディア → イオニア → ミクソリディア → ドリア → エオリア → フリジア → ロクリア</strong>。右へ1歩進むごとに、音が1つだけ下がります。いちばん下のロクリアは、減5度のせいで安定した中心のコードがなく、出てくるのはほとんどメタルとジャズだけです。
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">モードの図鑑へ →</button>
        </div>

        <div class="article-highlight-box">
          <h4>モードの練習のコツ</h4>
          <ul class="article-steps-list">
            <li><strong>まず長調系か短調系かを決める：</strong>主音の上の3度で、選択肢がすぐに半分になります。</li>
            <li><strong>主音パッドをオンに：</strong>主音が鳴り続けていると、特性音のこすれ合いがずっとはっきり聞こえます。</li>
            <li><strong>主音をいっしょにハミングする：</strong>「よそから来たのに、美しい」と感じる音に注目しましょう。それがほとんどの場合、特性音です。</li>
          </ul>
        </div>
      </div>
    `,
    ko: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">선법 듣기</span>
        <h2>같은 일곱 음에서 나오는 일곱 가지 색깔</h2>
        <p class="article-lead">
          피아노에서 흰건반만 쳐 보세요. 한 번은 C에서 C까지, 한 번은 D에서 D까지요. 음은 똑같은데 하나는 동요처럼, 다른 하나는 산타나의 <em>“Oye Como Va”</em>처럼 들려요. 으뜸음이 바뀌면 집이 옮겨 가고, 그래서 반음의 자리도 달라지기 때문이에요. 바로 그것이 선법마다 고유한 색깔을 줘요.
        </p>

        <h3>요령: 언제나 장조나 단조와 견주기</h3>
        <p>
          음계 일곱 개를 통째로 외워서 듣는 사람은 없어요. 훈련된 귀는 두 가지를 물어요. <strong>으뜸화음이 장조처럼 들리나요, 단조처럼 들리나요?</strong> 그다음 <strong>보통의 장조나 단조와 다른 음 하나는 무엇인가요?</strong> 그 음이 <strong>특징음</strong>이고, 선법의 성격을 통째로 담고 있어요.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>리디안 = 장조 + ♯4</h5>
            <p>높은 4음이 장조를 땅에서 띄워 올려요. 떠 있고, 놀랍고, 영화 같아요. 존 윌리엄스의 영화 음악, <em>심슨 가족</em> 주제곡, 조 새트리아니의 음악이 대표적이에요.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ 특징 가락</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ I – II 오가기</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>믹솔리디안 = 장조 + ♭7</h5>
            <p>낮은 7음은 장조를 흙냄새 나고 느긋하고 록답게 만들어요. 밀어붙이는 이끎음이 없어요. <em>“Sweet Home Alabama”</em>, <em>“Norwegian Wood”</em>, 수많은 록과 포크 리프에서 들을 수 있어요.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ 특징 가락</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ I – ♭VII 오가기</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>도리안 = 단조 + ♮6</h5>
            <p>장6도 음이 단조를 밝혀 줘요. 멋스럽고 그루브가 있고 조금은 희망차요. <em>“Oye Como Va”</em>, 마일스 데이비스의 <em>“So What”</em>, <em>“Scarborough Fair”</em>가 이 색으로 살아 있어요.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ 특징 가락</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ i – IV 오가기</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>프리지안 = 단조 + ♭2</h5>
            <p>으뜸음 바로 위의 낮은 2음은 어둡고 스페인 같고 위협적으로 들려요. 플라멩코와 메탈 리프가 아주 좋아해요.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ 특징 가락</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ i – ♭II 오가기</button>
            </div>
          </div>
        </div>

        <h3>한 음만 다른 이웃</h3>
        <p>가장 많이 헷갈리는 것은 딱 한 음만 다른 두 선법이에요. 으뜸음 C에서 시작하는 짝을 바로 이어서 들어 보세요:</p>
        <p><strong>아이오니안 ↔ 리디안:</strong> 4음만 달라요 (F 또는 F♯)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C 아이오니안</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ C 리디안</button>
        </div>
        <p><strong>아이오니안 ↔ 믹솔리디안:</strong> 7음만 달라요 (B 또는 B♭)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C 아이오니안</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ C 믹솔리디안</button>
        </div>
        <p><strong>에올리안 ↔ 도리안:</strong> 6음만 달라요 (A♭ 또는 A)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C 에올리안</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ C 도리안</button>
        </div>
        <p><strong>에올리안 ↔ 프리지안:</strong> 2음만 달라요 (D 또는 D♭)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C 에올리안</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ C 프리지안</button>
        </div>

        <h3>밝은 쪽에서 어두운 쪽으로</h3>
        <p>
          리디안보다 몇 음이 낮아졌는지에 따라 일곱 선법을 늘어놓으면 가장 밝은 소리에서 가장 어두운 소리까지 사다리가 생겨요: <strong>리디안 → 아이오니안 → 믹솔리디안 → 도리안 → 에올리안 → 프리지안 → 로크리안</strong>. 오른쪽으로 한 걸음 갈 때마다 꼭 한 음이 낮아져요. 로크리안은 맨 끝이에요. 감5도 때문에 안정된 으뜸화음이 없어서 거의 메탈과 재즈에서만 나와요.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">선법 자료로 가기 →</button>
        </div>

        <div class="article-highlight-box">
          <h4>선법 연습 도움말</h4>
          <ul class="article-steps-list">
            <li><strong>장조인지 단조인지 먼저 정하기:</strong> 으뜸음 위의 3음만 들어도 고를 것이 바로 절반으로 줄어요.</li>
            <li><strong>으뜸음 지속음 켜기:</strong> 계속 울리는 으뜸음 위에서는 특징음의 부딪침이 훨씬 또렷하게 들려요.</li>
            <li><strong>으뜸음을 함께 흥얼거리기:</strong> 어느 음이 ‘낯설지만 아름답게’ 느껴지는지 살펴보세요. 거의 언제나 그것이 특징음이에요.</li>
          </ul>
        </div>
      </div>
    `,
    hu: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Móduszok hallás után</span>
        <h2>Hét szín ugyanabból a hét hangból</h2>
        <p class="article-lead">
          Játssz a zongorán csak a fehér billentyűkön – egyszer C-től C-ig, egyszer D-től D-ig. Pontosan ugyanazok a hangok, az egyik mégis gyerekdalra emlékeztet, a másik pedig Santana <em>„Oye Como Va”</em> című számára. Az ok: az alaphanggal együtt az otthon is elmozdul, így a félhanglépések más helyre kerülnek. Pontosan ez adja minden módusz színét.
        </p>

        <h3>A trükk: mindig a dúrhoz vagy a mollhoz viszonyíts</h3>
        <p>
          Senki sem hét skálát hall kívülről. A gyakorlott fül inkább két kérdést tesz fel: <strong>dúrnak vagy mollnak hangzik az alapakkord?</strong> Majd: <strong>melyik az az egyetlen hang, amelyik eltér a szokásos dúrtól vagy molltól?</strong> Ennek a neve <strong>karakterhang</strong> – ez a módusz egész személyisége.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Líd = dúr ♯4-gyel</h5>
            <p>A felemelt kvart elveszi a dúr talajhoz kötöttségét: lebegő, ámuló, filmszerű. Jellemző John Williams filmzenéire, a <em>Simpson család</em> főcímdalára és Joe Satrianira.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Jellegzetes fordulat</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Akkordinga: I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Mixolíd = dúr ♭7-tel</h5>
            <p>A leszállított szeptim földszagúvá, lazává és rockossá teszi a dúrt – a sürgető vezetőhang nélkül. Hallható a <em>„Sweet Home Alabama”</em> és a <em>„Norwegian Wood”</em> című dalban, valamint számtalan rock- és folkriffben.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Jellegzetes fordulat</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Akkordinga: I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dór = moll ♮6-tal</h5>
            <p>A nagy szext megvilágítja a mollt: laza, groove-os, egy kicsit reménykedő. Az <em>„Oye Como Va”</em>, Miles Davis <em>„So What”</em> című darabja és a <em>„Scarborough Fair”</em> ebből él.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Jellegzetes fordulat</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Akkordinga: i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Fríg = moll ♭2-vel</h5>
            <p>A közvetlenül az alaphang fölötti kis szekund sötét, spanyolos és fenyegető – a flamenco és a metálriffek kedvence.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Jellegzetes fordulat</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Akkordinga: i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Szomszédok egyetlen különbséggel</h3>
        <p>A legtöbb tévesztés két olyan módusz között történik, amelyek csak egyetlen hangban különböznek. Hallgasd meg a párokat közvetlenül egymás után, mindig a C alaphangról:</p>
        <p><strong>Ión ↔ líd:</strong> csak a kvart (F vagy Fisz)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C-ión</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ C-líd</button>
        </div>
        <p><strong>Ión ↔ mixolíd:</strong> csak a szeptim (H vagy B)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C-ión</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ C-mixolíd</button>
        </div>
        <p><strong>Eol ↔ dór:</strong> csak a szext (Asz vagy A)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C-eol</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ C-dór</button>
        </div>
        <p><strong>Eol ↔ fríg:</strong> csak a szekund (D vagy Desz)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C-eol</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ C-fríg</button>
        </div>

        <h3>A világostól a sötétig</h3>
        <p>
          Ha a hét móduszt aszerint rendezzük, hány hangjuk van leszállítva a lídhez képest, létra rajzolódik ki a legvilágosabb hangzástól a legsötétebbig: <strong>líd → ión → mixolíd → dór → eol → fríg → lokriszi</strong>. Minden lépés jobbra pontosan egy hangot szállít le. A lokriszi van legalul: szűkített kvintje miatt nincs stabil alapakkordja, és szinte csak a metálban és a jazzben bukkan fel.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Tovább a móduszok segédletéhez →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Tippek a móduszok gyakorlásához</h4>
          <ul class="article-steps-list">
            <li><strong>Előbb dúr vagy moll:</strong> az alaphang fölötti terc azonnal megfelezi a választékot.</li>
            <li><strong>Kapcsold be a kitartott alaphangot:</strong> egy kitartott alaphang fölött sokkal tisztábban hallod a karakterhang minden súrlódását.</li>
            <li><strong>Dúdold az alaphangot:</strong> figyeld meg, melyik hang „idegen, de szép”. Szinte mindig az a karakterhang.</li>
          </ul>
        </div>
      </div>
    `
  }))
});
