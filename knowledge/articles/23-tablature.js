// Lauscher • Wissen – articles/23-tablature
// Bilder (data-tab-figure) und Klänge (data-play-tab) stehen in TABLATURE_EXAMPLES (knowledge.js)
"use strict";

registerArticle({
  id: "art-check-tabs",
  icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h18M3 10h18M3 15h6M3 20h6"/><path d="m12.5 17.5 3 3 5.5-6"/></svg>',
  badgeClass: "badge-peach",
  title: text({
    "de": "Stimmt dieser Tab?",
    "en": "Is This Tab Right?",
    "fr": "Cette tablature est-elle juste ?",
    "es": "¿Es correcta esta tablatura?",
    "it": "Questa tablatura è giusta?",
    "nl": "Klopt deze tab?",
    "da": "Passer tabulaturen?",
    "no": "Stemmer denne taben?",
    "pl": "Czy ta tabulatura się zgadza?",
    "cs": "Je tahle tabulatura správně?",
    "tr": "Bu Tab Doğru mu?",
    "uk": "Чи правильна ця табулатура?",
    "ur": "کیا یہ ٹیب درست ہے؟",
    "ar": "هل هذا التابلاتشر صحيح؟",
    sv: "Stämmer den här tabben?",
    el: "Είναι σωστή αυτή η ταμπλατούρα;",
    fi: "Onko tämä tabulatuuri oikein?",
    pt: "Esta tablatura está certa?",
    ja: "このタブ譜、合っている？",
    ko: "이 타브, 맞을까요?",
    hu: "Jó ez a tab?"
  }),
  subtitle: text({
    "de": "In fünf Schritten mit den Ohren prüfen, ob die Zahlen richtig sind",
    "en": "Five steps to check by ear whether the numbers are right",
    "fr": "Cinq étapes pour vérifier à l’oreille si les chiffres sont justes",
    "es": "Cinco pasos para comprobar de oído si los números son correctos",
    "it": "Cinque passi per controllare a orecchio se i numeri sono giusti",
    "nl": "In vijf stappen op het gehoor controleren of de cijfers kloppen",
    "da": "Fem trin for at tjekke med ørerne om tallene er rigtige",
    "no": "Fem steg for å sjekke med ørene om tallene er riktige",
    "pl": "Pięć kroków, by sprawdzić ze słuchu, czy liczby są poprawne",
    "cs": "V pěti krocích sluchem ověřit, jestli čísla sedí",
    "tr": "Sayıların doğru olup olmadığını kulakla kontrol etmek için beş adım",
    "uk": "П’ять кроків, щоб перевірити на слух, чи правильні цифри",
    "ur": "سن کر جانچنے کے پانچ قدم کہ اعداد درست ہیں یا نہیں",
    "ar": "خمس خطوات لتتحقق بأذنك من صحة الأرقام",
    sv: "Fem steg för att kontrollera med örat om siffrorna är rätt",
    el: "Πέντε βήματα για να ελέγχεις με το αυτί αν οι αριθμοί είναι σωστοί",
    fi: "Viisi askelta, joilla tarkistat luvut korvakuulolta",
    pt: "Cinco passos para conferir de ouvido se os números estão certos",
    ja: "数字が正しいかを耳で確かめる、5つのステップ",
    ko: "숫자가 맞는지 다섯 단계로 귀로 확인하기",
    hu: "Öt lépésben ellenőrizd füllel, helyesek-e a számok"
  }),
  tag: text({
    "de": "Praxis",
    "en": "Practice",
    "fr": "Pratique",
    "es": "Práctica",
    "it": "Pratica",
    "nl": "Praktijk",
    "da": "Praksis",
    "no": "Praksis",
    "pl": "Praktyka",
    "cs": "Praxe",
    "tr": "Pratik",
    "uk": "Практика",
    "ur": "مشق",
    "ar": "تطبيق",
    sv: "Praktik",
    el: "Πράξη",
    fi: "Käytäntö",
    pt: "Prática",
    ja: "実践",
    ko: "실전",
    hu: "Gyakorlat"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praxis</span>
        <h2>Stimmt dieser Tab?</h2>
        <p class="article-lead">Tabs aus dem Internet schreiben oft Fans nach Gehör. Manche sind sehr genau, in anderen stehen falsche Zahlen. Mit fünf Schritten findest du heraus, ob du einem Tab trauen kannst.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Unser Beispiel</h4>
          <p>So steht das Riff im Tab. Gespielt klingt es an einer Stelle anders. Findest du sie, bevor du weiterliest?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Wie im Tab</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Gespielt</span></button>
          </div>
        </div>

        <h3>1. Stimmung und Kapo klären</h3>
        <p>Schau zuerst an den Anfang des Tabs. Dort stehen meist die Stimmung und der Bund des Kapodasters. Klingt bei dir <strong>alles gleich weit</strong> zu hoch oder zu tief, sind die Zahlen vermutlich richtig und nur Kapo oder Stimmung fehlen.</p>
        <div class="article-highlight-box tab-example">
          <h4>Gleiche Griffe, mit und ohne Kapo</h4>
          <p>Mit Kapo im 2. Bund klingt das ganze Riff einen Ganzton höher.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Ohne Kapo</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Kapo im 2. Bund</span></button>
          </div>
        </div>

        <h3>2. Startton vergleichen</h3>
        <p>Spiel nur den ersten Ton und sing ihn nach. Dann hör den Anfang der Aufnahme. Ist es derselbe Ton? Erst wenn der Start stimmt, lohnt sich der Rest.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Startton</span></button>
        </div>

        <h3>3. Verlauf mithören</h3>
        <p>Summ die Melodie und fahr mit dem Finger über den Tab. Geht dein Finger zu einer höheren Saite oder einem höheren Bund, geht die Melodie meist nach oben. Achtung beim Saitenwechsel: Der 5. Bund der A-Saite klingt genauso wie die leere D-Saite.</p>

        <h3>4. Rhythmus nachklopfen</h3>
        <p>In vielen Internet-Tabs fehlt der Rhythmus. Klopf ihn zur Aufnahme mit und sprich die Zahlen dazu. So merkst du, welche Töne kurz sind.</p>
        <div class="article-highlight-box tab-example">
          <h4>Gleiche Zahlen, anderer Rhythmus</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Unser Riff</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Anderer Rhythmus</span></button>
          </div>
        </div>

        <h3>5. Verdächtige Stellen einzeln prüfen</h3>
        <p>Klingt etwas schief, spiel nur diesen Ton und den davor. Probier dann einen Bund höher und einen tiefer. Oft ist es nur ein Bund oder die Nachbarsaite.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>Auflösung</h4>
          <p>Der dritte Ton war falsch: Im Tab stand der 2. Bund der A-Saite, gespielt wird der 3. Bund.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Wie im Tab</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Gespielt</span></button>
          </div>
        </div>

        <h3>Auch dein Griff darf anders sein</h3>
        <p>Denselben Ton gibt es oft an mehreren Stellen. Greift jemand im Video woanders als im Tab, können trotzdem beide recht haben. Entscheidend ist, was du hörst.</p>

        <div class="article-highlight-box">
          <h4>Tabs sind älter, als du denkst</h4>
          <p>Schon vor über 500 Jahren schrieben Lautenspieler in Tabulatur. 1507 erschienen in Venedig die ersten gedruckten Lautenbücher, von Francesco Spinacino. In Italien stand die höchste Saite damals meist <strong>unten</strong>. In Frankreich nahm man <strong>Buchstaben</strong> statt Zahlen: a für die leere Saite, b für den 1. Bund. Der Spanier Luis de Milán schrieb 1536 Zahlen und setzte die höchste Saite nach oben, so wie heute.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Wissen: Tabulatur →</button>
        </div>
      </div>
    `,
    en: `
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
    `,
    fr: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Pratique</span>
        <h2>Cette tablature est-elle juste ?</h2>
        <p class="article-lead">Les tablatures sur Internet sont souvent écrites à l’oreille par des fans. Certaines sont très précises, d’autres contiennent des chiffres faux. En cinq étapes, tu sauras si tu peux te fier à une tablature.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Notre exemple</h4>
          <p>Voici le riff tel qu’il est écrit. Une fois joué, il sonne autrement à un endroit. Le trouves-tu avant de lire la suite ?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Écrit</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Joué</span></button>
          </div>
        </div>

        <h3>1. Vérifier l’accordage et le capo</h3>
        <p>Regarde d’abord le début de la tablature. L’accordage et la case du capodastre y sont en général indiqués. Si <strong>tout sonne trop haut ou trop bas du même écart</strong>, les chiffres sont sans doute justes et il manque seulement le capo ou l’accordage.</p>
        <div class="article-highlight-box tab-example">
          <h4>Mêmes positions, avec et sans capo</h4>
          <p>Avec le capo à la case 2, tout le riff sonne un ton plus haut.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Sans capo</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Capo à la case 2</span></button>
          </div>
        </div>

        <h3>2. Comparer la première note</h3>
        <p>Joue seulement la première note et chante-la. Écoute ensuite le début de l’enregistrement. Est-ce la même note ? Le reste ne vaut la peine d’être vérifié que si le départ est juste.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Première note</span></button>
        </div>

        <h3>3. Suivre la mélodie</h3>
        <p>Fredonne la mélodie et suis la tablature du doigt. Si ton doigt passe à une corde plus aiguë ou à une case plus haute, la mélodie monte en général. Attention quand tu changes de corde : la case 5 de la corde A sonne exactement comme la corde D à vide.</p>

        <h3>4. Taper le rythme</h3>
        <p>Beaucoup de tablatures sur Internet n’indiquent pas le rythme. Tape-le avec l’enregistrement en disant les chiffres. Tu remarqueras ainsi quelles notes sont courtes.</p>
        <div class="article-highlight-box tab-example">
          <h4>Mêmes chiffres, autre rythme</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Notre riff</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Autre rythme</span></button>
          </div>
        </div>

        <h3>5. Vérifier les passages douteux un par un</h3>
        <p>Si quelque chose sonne faux, joue seulement cette note et la précédente. Essaie ensuite une case plus haut et une case plus bas. Souvent, l’erreur n’est que d’une case ou d’une corde.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>La réponse</h4>
          <p>La troisième note était fausse : la tablature indiquait la case 2 de la corde A, mais on joue la case 3.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Écrit</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Joué</span></button>
          </div>
        </div>

        <h3>Tes doigts peuvent aussi être ailleurs</h3>
        <p>La même note se trouve souvent à plusieurs endroits. Si quelqu’un joue ailleurs que la tablature dans une vidéo, les deux peuvent avoir raison. Ce qui compte, c’est ce que tu entends.</p>

        <div class="article-highlight-box">
          <h4>Les tablatures sont plus anciennes que tu ne le crois</h4>
          <p>Il y a plus de 500 ans, les luthistes écrivaient déjà en tablature. En 1507 parurent à Venise les premiers livres de luth imprimés, de Francesco Spinacino. En Italie, la corde la plus aiguë était alors le plus souvent <strong>en bas</strong>. En France, on utilisait des <strong>lettres</strong> au lieu de chiffres : a pour la corde à vide, b pour la case 1. En 1536, l’Espagnol Luis de Milán écrivit des chiffres et plaça la corde la plus aiguë en haut, comme aujourd’hui.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Théorie : Tablature →</button>
        </div>
      </div>
    `,
    es: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Práctica</span>
        <h2>¿Es correcta esta tablatura?</h2>
        <p class="article-lead">Las tablaturas de internet suelen escribirlas aficionados de oído. Algunas son muy precisas, otras tienen números equivocados. Con cinco pasos sabrás si puedes fiarte de una tablatura.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Nuestro ejemplo</h4>
          <p>Así aparece el riff en la tablatura. Al tocarlo, suena distinto en un punto. ¿Lo encuentras antes de seguir leyendo?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Escrito</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Tocado</span></button>
          </div>
        </div>

        <h3>1. Aclarar la afinación y la cejilla</h3>
        <p>Mira primero el principio de la tablatura. Allí suelen indicarse la afinación y el traste de la cejilla. Si <strong>todo suena igual de alto o igual de bajo de más</strong>, los números seguramente son correctos y solo falta la cejilla o la afinación.</p>
        <div class="article-highlight-box tab-example">
          <h4>Las mismas posiciones, con y sin cejilla</h4>
          <p>Con la cejilla en el traste 2, todo el riff suena un tono más agudo.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Sin cejilla</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Cejilla en el traste 2</span></button>
          </div>
        </div>

        <h3>2. Comparar la primera nota</h3>
        <p>Toca solo la primera nota y cántala. Luego escucha el principio de la grabación. ¿Es la misma nota? Solo vale la pena revisar el resto si el comienzo es correcto.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Primera nota</span></button>
        </div>

        <h3>3. Seguir la melodía</h3>
        <p>Tararea la melodía y recorre la tablatura con el dedo. Si tu dedo pasa a una cuerda más aguda o a un traste más alto, la melodía suele subir. Cuidado al cambiar de cuerda: el traste 5 de la cuerda A suena igual que la cuerda D al aire.</p>

        <h3>4. Marcar el ritmo</h3>
        <p>En muchas tablaturas de internet falta el ritmo. Márcalo con golpecitos junto a la grabación y di los números en voz alta. Así notas qué notas son cortas.</p>
        <div class="article-highlight-box tab-example">
          <h4>Los mismos números, otro ritmo</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Nuestro riff</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Otro ritmo</span></button>
          </div>
        </div>

        <h3>5. Revisar uno a uno los puntos dudosos</h3>
        <p>Si algo suena mal, toca solo esa nota y la anterior. Después prueba un traste más arriba y uno más abajo. A menudo es solo un traste o la cuerda de al lado.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>La solución</h4>
          <p>La tercera nota era incorrecta: la tablatura indicaba el traste 2 de la cuerda A, pero se toca el traste 3.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Escrito</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Tocado</span></button>
          </div>
        </div>

        <h3>Tu posición también puede ser distinta</h3>
        <p>La misma nota suele estar en varios lugares. Si alguien en un vídeo toca en otro sitio que la tablatura, ambos pueden tener razón. Lo que cuenta es lo que oyes.</p>

        <div class="article-highlight-box">
          <h4>Las tablaturas son más antiguas de lo que crees</h4>
          <p>Hace más de 500 años, los laudistas ya escribían en tablatura. En 1507 se publicaron en Venecia los primeros libros de laúd impresos, de Francesco Spinacino. En Italia, la cuerda más aguda solía estar entonces <strong>abajo</strong>. En Francia se usaban <strong>letras</strong> en lugar de números: a para la cuerda al aire, b para el traste 1. En 1536, el español Luis de Milán escribió números y puso la cuerda más aguda arriba, como hoy.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Teoría: Tablatura →</button>
        </div>
      </div>
    `,
    it: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Pratica</span>
        <h2>Questa tablatura è giusta?</h2>
        <p class="article-lead">Le tablature su internet sono spesso scritte a orecchio da appassionati. Alcune sono molto precise, altre contengono numeri sbagliati. Con cinque passi scopri se puoi fidarti di una tablatura.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Il nostro esempio</h4>
          <p>Così è scritto il riff nella tablatura. Quando viene suonato, in un punto è diverso. Riesci a trovarlo prima di continuare a leggere?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Scritto</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Suonato</span></button>
          </div>
        </div>

        <h3>1. Chiarire accordatura e capotasto</h3>
        <p>Guarda prima l’inizio della tablatura. Di solito lì trovi l’accordatura e il tasto del capotasto. Se <strong>tutto suona troppo alto o troppo basso della stessa distanza</strong>, i numeri sono probabilmente giusti e mancano solo il capotasto o l’accordatura.</p>
        <div class="article-highlight-box tab-example">
          <h4>Stesse posizioni, con e senza capotasto</h4>
          <p>Con il capotasto al tasto 2 tutto il riff suona un tono più in alto.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Senza capotasto</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Capotasto al tasto 2</span></button>
          </div>
        </div>

        <h3>2. Confrontare la prima nota</h3>
        <p>Suona solo la prima nota e cantala. Poi ascolta l’inizio della registrazione. È la stessa nota? Solo se l’inizio è giusto vale la pena controllare il resto.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Prima nota</span></button>
        </div>

        <h3>3. Seguire la melodia</h3>
        <p>Canticchia la melodia e segui la tablatura con il dito. Se il dito passa a una corda più acuta o a un tasto più alto, di solito la melodia sale. Attenzione al cambio di corda: il tasto 5 della corda A suona esattamente come la corda D a vuoto.</p>

        <h3>4. Battere il ritmo</h3>
        <p>In molte tablature su internet manca il ritmo. Battilo insieme alla registrazione e di’ i numeri ad alta voce. Così capisci quali note sono brevi.</p>
        <div class="article-highlight-box tab-example">
          <h4>Stessi numeri, altro ritmo</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Il nostro riff</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Altro ritmo</span></button>
          </div>
        </div>

        <h3>5. Controllare uno per uno i punti sospetti</h3>
        <p>Se qualcosa suona male, suona solo quella nota e la precedente. Poi prova un tasto più in alto e uno più in basso. Spesso si tratta solo di un tasto o della corda vicina.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>La soluzione</h4>
          <p>La terza nota era sbagliata: la tablatura indicava il tasto 2 della corda A, ma si suona il tasto 3.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Scritto</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Suonato</span></button>
          </div>
        </div>

        <h3>Anche la tua posizione può essere diversa</h3>
        <p>La stessa nota si trova spesso in più punti. Se in un video qualcuno suona in un punto diverso dalla tablatura, possono avere ragione entrambi. Conta quello che senti.</p>

        <div class="article-highlight-box">
          <h4>Le tablature sono più antiche di quanto pensi</h4>
          <p>Già più di 500 anni fa i liutisti scrivevano in tablatura. Nel 1507 uscirono a Venezia i primi libri per liuto a stampa, di Francesco Spinacino. In Italia la corda più acuta stava allora di solito <strong>in basso</strong>. In Francia si usavano <strong>lettere</strong> al posto dei numeri: a per la corda a vuoto, b per il tasto 1. Nel 1536 lo spagnolo Luis de Milán scrisse numeri e mise la corda più acuta in alto, come oggi.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Teoria: Tablatura →</button>
        </div>
      </div>
    `,
    nl: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praktijk</span>
        <h2>Klopt deze tab?</h2>
        <p class="article-lead">Tabs op internet worden vaak door fans op het gehoor uitgeschreven. Sommige zijn heel nauwkeurig, in andere staan verkeerde cijfers. Met vijf stappen ontdek je of je op een tab kunt vertrouwen.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Ons voorbeeld</h4>
          <p>Zo staat de riff in de tab. Gespeeld klinkt één plek anders. Vind je die voordat je verder leest?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Zoals in de tab</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Gespeeld</span></button>
          </div>
        </div>

        <h3>1. Stemming en capo controleren</h3>
        <p>Kijk eerst bovenaan de tab. Daar staan meestal de stemming en de fret van de capodaster. Klinkt bij jou <strong>alles evenveel</strong> te hoog of te laag, dan kloppen de cijfers waarschijnlijk wel en ontbreekt alleen de capo of stemming.</p>
        <div class="article-highlight-box tab-example">
          <h4>Zelfde grepen, met en zonder capo</h4>
          <p>Met een capo op fret 2 klinkt de hele riff een hele toon hoger.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Zonder capo</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Capo op fret 2</span></button>
          </div>
        </div>

        <h3>2. Eerste noot vergelijken</h3>
        <p>Speel alleen de eerste noot en zing hem na. Luister daarna naar het begin van de opname. Is het dezelfde noot? Pas als het begin klopt, heeft de rest zin.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Eerste noot</span></button>
        </div>

        <h3>3. De melodie volgen</h3>
        <p>Neurie de melodie en volg de tab met je vinger. Gaat je vinger naar een hogere snaar of een hogere fret, dan gaat de melodie meestal omhoog. Let op bij een snaarwissel: fret 5 op de A-snaar klinkt precies hetzelfde als de open D-snaar.</p>

        <h3>4. Ritme meetikken</h3>
        <p>In veel tabs op internet ontbreekt het ritme. Tik mee met de opname en zeg de cijfers erbij. Zo merk je welke noten kort zijn.</p>
        <div class="article-highlight-box tab-example">
          <h4>Zelfde cijfers, ander ritme</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Onze riff</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Ander ritme</span></button>
          </div>
        </div>

        <h3>5. Verdachte plekken één voor één controleren</h3>
        <p>Klinkt iets vals, speel dan alleen die noot en de noot ervoor. Probeer daarna een fret hoger en een fret lager. Vaak is het maar één fret of de snaar ernaast.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>De oplossing</h4>
          <p>De derde noot klopte niet: in de tab stond fret 2 op de A-snaar, maar er wordt fret 3 gespeeld.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Zoals in de tab</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Gespeeld</span></button>
          </div>
        </div>

        <h3>Ook jouw vingerzetting mag anders zijn</h3>
        <p>Dezelfde noot kun je vaak op meerdere plekken spelen. Pakt iemand in een video een andere plek dan in de tab staat, dan kunnen beide alsnog kloppen. Wat je hoort geeft de doorslag.</p>

        <div class="article-highlight-box">
          <h4>Tabs zijn ouder dan je denkt</h4>
          <p>Al meer dan 500 jaar geleden schreven luitspelers in tabulatuur. In 1507 verschenen in Venetië de eerste gedrukte luitboeken, van Francesco Spinacino. In Italië stond de hoogste snaar toen meestal <strong>onderaan</strong>. In Frankrijk gebruikte men <strong>letters</strong> in plaats van cijfers: a voor de open snaar, b voor fret 1. De Spanjaard Luis de Milán schreef in 1536 cijfers en zette de hoogste snaar bovenaan, net als nu.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Theorie: Tabulatuur →</button>
        </div>
      </div>
    `,
    da: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praksis</span>
        <h2>Passer tabulaturen?</h2>
        <p class="article-lead">Mange tabulaturer på nettet er skrevet af folk, der har lyttet sig frem til tonerne. Nogle rammer præcist, andre indeholder fejl. Her får du fem trin til selv at tjekke en tabulatur.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Vores eksempel</h4>
          <p>Sådan står riffet i tabulaturen. Når det spilles, klinger det anderledes på ét sted. Finder du det før du læser videre?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Som skrevet</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Spillet</span></button>
          </div>
        </div>

        <h3>1. Afklar stemning og capo</h3>
        <p>Se først på starten af tabulaturen. Der står almindeligvis stemningen og hvilket bånd capoen sidder på. Klinger <strong>alt lige langt</strong> for lyst eller for mørkt hos dig, er tallene trolig rigtige og kun capo eller stemning mangler.</p>
        <div class="article-highlight-box tab-example">
          <h4>Samme greb, med og uden capo</h4>
          <p>Med capo i 2. bånd klinger hele riffet én heltone lysere.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Uden capo</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Capo i 2. bånd</span></button>
          </div>
        </div>

        <h3>2. Sammenlign starttonen</h3>
        <p>Spil kun den første tone og syng den. Lyt så til starten af indspillingen. Er det samme tone? Først når starten stemmer, lønner det sig at tjekke resten.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Starttone</span></button>
        </div>

        <h3>3. Lyt med på forløbet</h3>
        <p>Nyn melodien og følg tabulaturen med fingeren. Flytter fingeren sig til en lysere streng eller et højere bånd, går melodien som regel opad. Pas på ved strengeskifte: 5. bånd på A-strengen klinger præcis ens som den løse D-streng.</p>

        <h3>4. Klap rytmen</h3>
        <p>I mange internet-tabs mangler rytmen. Klap den med til indspillingen og sig tallene højt samtidig. Sådan mærker du hvilke toner som er korte.</p>
        <div class="article-highlight-box tab-example">
          <h4>Samme tal, anden rytme</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Vores riff</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Anden rytme</span></button>
          </div>
        </div>

        <h3>5. Tjek mistenkelige steder enkeltvis</h3>
        <p>Klinger noget surt, spil kun denne tone og den lige før. Prøv derefter ét bånd højere og ét bånd lavere. Ofte drejer det sig ofte kun om ét bånd fejl eller nabostrengen.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>Løsningen</h4>
          <p>Den tredje tone var forkert. I tabulaturen står der 2. bånd på A-strengen, men du hørte en tone spillet på 3. bånd.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Som skrevet</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Spillet</span></button>
          </div>
        </div>

        <h3>Dit greb kan også være anderledes</h3>
        <p>Du kan ofte spille den samme tone flere steder på gribebrættet. Hvis en guitarist i en video bruger et andet greb end det, der står i tabulaturen, kan begge dele være rigtige. Lyt efter, om tonehøjden passer.</p>

        <div class="article-highlight-box">
          <h4>Tabs er ældre end du tror</h4>
          <p>Lutspillere brugte tabulatur for mere end 500 år siden. I 1507 udkom Francesco Spinacinos lutbøger i Venedig. I italiensk tabulatur stod den lyseste streng dengang som regel <strong>nederst</strong>. I Frankrig brugte man <strong>bogstaver</strong> i stedet for tal. Et a betød en løs streng, et b første bånd. I 1536 skrev spanieren Luis de Milán med tal og satte den lyseste streng øverst, som vi gør i dag.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Viden: Tabulatur →</button>
        </div>
      </div>
    `,
    no: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praksis</span>
        <h2>Stemmer denne taben?</h2>
        <p class="article-lead">Tabs på internett er ofte skrevet ned av fans etter øret. Noen er svært nøyaktige, mens andre har feil tall. Med fem steg finner du ut om du kan stole på en tab.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Vårt eksempel</h4>
          <p>Slik står riffet i taben. Når det spilles, klinger det annerledes på ett sted. Finner du det før du leser videre?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Som i taben</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Spilt</span></button>
          </div>
        </div>

        <h3>1. Avklar stemming og kapo</h3>
        <p>Se først på starten av taben. Der står vanligvis stemmingen og hvilket bånd kapoen sitter på. Klinger <strong>alt like langt</strong> for lyst eller for mørkt hos deg, er tallene trolig riktige og bare kapo eller stemming mangler.</p>
        <div class="article-highlight-box tab-example">
          <h4>Samme grep, med og uten kapo</h4>
          <p>Med kapo i 2. bånd klinger hele riffet én heltone lysere.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Uten kapo</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Kapo i 2. bånd</span></button>
          </div>
        </div>

        <h3>2. Sammenlign starttonen</h3>
        <p>Spill bare den første tonen og syng den etter. Lytt så til starten av innspillingen. Er det samme tone? Først når starten stemmer, lønner det seg å sjekke resten.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Starttone</span></button>
        </div>

        <h3>3. Lytt med på forløpet</h3>
        <p>Nynn melodien og følg taben med fingeren. Flytter fingeren seg til en lysere streng eller et høyere bånd, går melodien som regel oppover. Pass på ved strengeskifte: 5. bånd på A-strengen klinger nøyaktig likt som den åpne D-strengen.</p>

        <h3>4. Klapp rytmen</h3>
        <p>I mange internett-tabs mangler rytmen. Klapp den med til innspillingen og si tallene høyt samtidig. Slik merker du hvilke toner som er korte.</p>
        <div class="article-highlight-box tab-example">
          <h4>Samme tall, annen rytme</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Vårt riff</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Annen rytme</span></button>
          </div>
        </div>

        <h3>5. Sjekk mistenkelige steder enkeltvis</h3>
        <p>Klinger noe surt, spill bare denne tonen og den rett før. Prøv deretter ett bånd høyere og ett bånd lavere. Ofte er det bare snakk om ett bånd feil eller nabostrengen.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>Løsningen</h4>
          <p>Den tredje tonen var feil: I taben sto 2. bånd på A-strengen, men det er 3. bånd som spilles.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Som i taben</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Spilt</span></button>
          </div>
        </div>

        <h3>Grepet ditt kan også være annerledes</h3>
        <p>Den samme tonen finnes ofte flere steder. Tar noen et annet grep i en video enn det som står i taben, kan begge likevel ha rett. Det avgjørende er hva du hører.</p>

        <div class="article-highlight-box">
          <h4>Tabs er eldre enn du tror</h4>
          <p>Allerede for over 500 år siden skrev luttspillere i tabulatur. I 1507 kom de første trykte luttbøkene ut i Venezia, laget av Francesco Spinacino. I Italia sto den lyseste strengen den gang vanligvis <strong>nederst</strong>. I Frankrike brukte man <strong>bokstaver</strong> i stedet for tall: a for den åpne strengen, b for 1. bånd. Spanjolen Luis de Milán skrev tall i 1536 og satte den lyseste strengen øverst, slik vi gjør i dag.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Kunnskap: Tabulatur →</button>
        </div>
      </div>
    `,
    pl: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praktyka</span>
        <h2>Czy ta tabulatura się zgadza?</h2>
        <p class="article-lead">Tabulatury w internecie często zapisują fani ze słuchu. Niektóre są bardzo dokładne, w innych są błędne liczby. W pięciu krokach sprawdzisz, czy możesz zaufać tabulaturze.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Nasz przykład</h4>
          <p>Tak riff wygląda w tabulaturze. Zagrany brzmi w jednym miejscu inaczej. Znajdziesz je, zanim przeczytasz dalej?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Zapisane</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Zagrane</span></button>
          </div>
        </div>

        <h3>1. Ustal strój i kapodaster</h3>
        <p>Najpierw spójrz na początek tabulatury. Zwykle podany jest tam strój i próg kapodastra. Jeśli <strong>wszystko brzmi za wysoko lub za nisko o tyle samo</strong>, liczby są pewnie poprawne, a brakuje tylko kapodastra lub stroju.</p>
        <div class="article-highlight-box tab-example">
          <h4>Te same chwyty, z kapodastrem i bez</h4>
          <p>Z kapodastrem na 2. progu cały riff brzmi o cały ton wyżej.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Bez kapodastra</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Kapodaster na 2. progu</span></button>
          </div>
        </div>

        <h3>2. Porównaj pierwszy dźwięk</h3>
        <p>Zagraj tylko pierwszy dźwięk i zaśpiewaj go. Potem posłuchaj początku nagrania. Czy to ten sam dźwięk? Resztę warto sprawdzać dopiero wtedy, gdy początek się zgadza.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Pierwszy dźwięk</span></button>
        </div>

        <h3>3. Śledź melodię</h3>
        <p>Nuć melodię i przesuwaj palcem po tabulaturze. Gdy palec przechodzi na wyższą strunę lub wyższy próg, melodia zwykle idzie w górę. Uważaj przy zmianie struny: 5. próg struny A brzmi tak samo jak pusta struna D.</p>

        <h3>4. Wystukaj rytm</h3>
        <p>W wielu tabulaturach z internetu brakuje rytmu. Wystukuj go razem z nagraniem i wymawiaj przy tym liczby. Tak zauważysz, które dźwięki są krótkie.</p>
        <div class="article-highlight-box tab-example">
          <h4>Te same liczby, inny rytm</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Nasz riff</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Inny rytm</span></button>
          </div>
        </div>

        <h3>5. Sprawdź podejrzane miejsca po kolei</h3>
        <p>Jeśli coś brzmi źle, zagraj tylko ten dźwięk i poprzedni. Potem spróbuj jeden próg wyżej i jeden niżej. Często chodzi tylko o jeden próg albo sąsiednią strunę.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>Rozwiązanie</h4>
          <p>Trzeci dźwięk był błędny: w tabulaturze był 2. próg struny A, a gra się 3. próg.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Zapisane</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Zagrane</span></button>
          </div>
        </div>

        <h3>Twój chwyt też może być inny</h3>
        <p>Ten sam dźwięk często można zagrać w kilku miejscach. Jeśli ktoś na filmie gra gdzie indziej niż w tabulaturze, oba sposoby mogą być dobre. Liczy się to, co słyszysz.</p>

        <div class="article-highlight-box">
          <h4>Tabulatury są starsze, niż myślisz</h4>
          <p>Lutniści pisali tabulatury już ponad 500 lat temu. W 1507 roku ukazały się w Wenecji pierwsze drukowane księgi lutniowe autorstwa Francesca Spinacina. We Włoszech najwyższa struna była wtedy zwykle <strong>na dole</strong>. We Francji zamiast liczb używano <strong>liter</strong>: a oznaczało pustą strunę, b 1. próg. Hiszpan Luis de Milán w 1536 roku zapisywał liczby i umieścił najwyższą strunę na górze, tak jak dziś.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Teoria: Tabulatura →</button>
        </div>
      </div>
    `,
    cs: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praxe</span>
        <h2>Je tahle tabulatura správně?</h2>
        <p class="article-lead">Tabulatury na internetu často píšou fanoušci podle sluchu. Některé jsou velmi přesné, v jiných jsou špatná čísla. V pěti krocích zjistíš, jestli se na tabulaturu dá spolehnout.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Náš příklad</h4>
          <p>Takto je riff v tabulatuře. Zahraný ale zní na jednom místě jinak. Najdeš ho, než budeš číst dál?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Podle tabulatury</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Zahráno</span></button>
          </div>
        </div>

        <h3>1. Vyjasni ladění a kapo</h3>
        <p>Podívej se nejdřív na začátek tabulatury. Většinou tam stojí ladění a pražec kapodastru. Když ti zní <strong>všechno stejně</strong> vysoko nebo nízko vedle, jsou čísla asi správně a chybí jen kapo nebo ladění.</p>
        <div class="article-highlight-box tab-example">
          <h4>Stejné hmaty, s kapem a bez něj</h4>
          <p>S kapem na 2. pražci zní celý riff o celý tón výš.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Bez kapa</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Kapo na 2. pražci</span></button>
          </div>
        </div>

        <h3>2. Porovnej počáteční tón</h3>
        <p>Zahraj jen první tón a zazpívej ho. Potom si poslechni začátek nahrávky. Je to stejný tón? Teprve když sedí začátek, má smysl zkoušet zbytek.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Počáteční tón</span></button>
        </div>

        <h3>3. Sleduj průběh sluchem</h3>
        <p>Broukej si melodii a jeď prstem po tabulatuře. Když se prst přesune na vyšší strunu nebo vyšší pražec, jde melodie většinou nahoru. Pozor při změně struny: 5. pražec struny A zní stejně jako prázdná struna D.</p>

        <h3>4. Vyťukej rytmus</h3>
        <p>V mnoha internetových tabulaturách chybí rytmus. Ťukej ho s nahrávkou a říkej k tomu čísla. Tak poznáš, které tóny jsou krátké.</p>
        <div class="article-highlight-box tab-example">
          <h4>Stejná čísla, jiný rytmus</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Náš riff</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Jiný rytmus</span></button>
          </div>
        </div>

        <h3>5. Podezřelá místa zkontroluj zvlášť</h3>
        <p>Když něco zní falešně, zahraj jen tento tón a ten před ním. Potom zkus o pražec výš a o pražec níž. Často jde jen o jeden pražec nebo o sousední strunu.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>Řešení</h4>
          <p>Špatně byl třetí tón: v tabulatuře stál 2. pražec struny A, hraje se 3. pražec.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Podle tabulatury</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Zahráno</span></button>
          </div>
        </div>

        <h3>I tvůj hmat může být jiný</h3>
        <p>Tentýž tón bývá na několika místech. Když někdo ve videu hmatá jinde, než stojí v tabulatuře, můžou mít pravdu oba. Rozhoduje, co slyšíš.</p>

        <div class="article-highlight-box">
          <h4>Tabulatury jsou starší, než si myslíš</h4>
          <p>Loutnisté zapisovali hudbu do tabulatur už před více než 500 lety. V roce 1507 vyšly v Benátkách první tištěné loutnové knihy, jejich autorem byl Francesco Spinacino. V Itálii byla tehdy nejvyšší struna většinou <strong>dole</strong>. Ve Francii se místo čísel používala <strong>písmena</strong>: a pro prázdnou strunu, b pro 1. pražec. Španěl Luis de Milán psal roku 1536 čísla a nejvyšší strunu umístil nahoru, stejně jako dnes.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Znalosti: Tabulatura →</button>
        </div>
      </div>
    `,
    tr: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Pratik</span>
        <h2>Bu Tab Doğru mu?</h2>
        <p class="article-lead">İnternetteki tabları çoğu zaman hayranlar kulaktan yazar. Bazıları çok doğrudur, bazılarında yanlış sayılar vardır. Beş adımda bir taba güvenip güvenemeyeceğini anlarsın.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Örneğimiz</h4>
          <p>Riff tabda böyle yazıyor. Çalındığında bir yerde farklı tınlıyor. Okumaya devam etmeden önce orayı bulabilir misin?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Yazılan</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Çalınan</span></button>
          </div>
        </div>

        <h3>1. Akordu ve kapoyu kontrol et</h3>
        <p>Önce tabın başına bak. Akort ve kapo perdesi genellikle orada yazar. <strong>Her şey aynı ölçüde</strong> fazla tiz ya da fazla pes tınlıyorsa sayılar büyük olasılıkla doğrudur, yalnızca kapo ya da akort bilgisi eksiktir.</p>
        <div class="article-highlight-box tab-example">
          <h4>Aynı basışlar, kapolu ve kaposuz</h4>
          <p>Kapo 2. perdedeyken riffin tamamı bir tam ses daha tiz tınlar.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Kaposuz</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Kapo 2. perdede</span></button>
          </div>
        </div>

        <h3>2. İlk sesi karşılaştır</h3>
        <p>Yalnızca ilk sesi çal ve sesinle tekrarla. Sonra kaydın başını dinle. Aynı ses mi? Geri kalanını kontrol etmek ancak başlangıç doğruysa işe yarar.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">İlk ses</span></button>
        </div>

        <h3>3. Ezgiyi takip et</h3>
        <p>Ezgiyi mırıldan ve parmağınla tabı izle. Parmağın daha tiz bir tele ya da daha yüksek bir perdeye geçiyorsa ezgi genellikle yükselir. Tel değişirken dikkat et: A telinin 5. perdesi, boş D teliyle aynı tınlar.</p>

        <h3>4. Ritmi vur</h3>
        <p>İnternetteki birçok tabda ritim yazmaz. Kayıtla birlikte ritmi vur ve sayıları söyle. Böylece hangi seslerin kısa olduğunu fark edersin.</p>
        <div class="article-highlight-box tab-example">
          <h4>Aynı sayılar, farklı ritim</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Bizim riff</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Farklı ritim</span></button>
          </div>
        </div>

        <h3>5. Şüpheli yerleri tek tek kontrol et</h3>
        <p>Bir şey yanlış tınlıyorsa yalnızca o sesi ve bir öncekini çal. Sonra bir perde yukarısını ve bir perde aşağısını dene. Çoğu zaman fark yalnızca bir perde ya da komşu teldir.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>Cevap</h4>
          <p>Üçüncü ses yanlıştı: Tabda A telinin 2. perdesi yazıyordu, çalınan ise 3. perde.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Yazılan</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Çalınan</span></button>
          </div>
        </div>

        <h3>Senin basışın da farklı olabilir</h3>
        <p>Aynı ses çoğu zaman birkaç yerde bulunur. Videodaki kişi tabdan farklı bir yerde çalıyorsa ikisi de doğru olabilir. Önemli olan ne duyduğundur.</p>

        <div class="article-highlight-box">
          <h4>Tablar sandığından daha eski</h4>
          <p>Lavtacılar 500 yıldan uzun süre önce de tablatür yazıyordu. 1507’de Venedik’te ilk basılı lavta kitapları yayımlandı; bunlar Francesco Spinacino’nundu. İtalya’da en tiz tel o zamanlar genellikle <strong>alttaydı</strong>. Fransa’da sayı yerine <strong>harf</strong> kullanılırdı: a boş tel, b 1. perde demekti. İspanyol Luis de Milán 1536’da sayılarla yazdı ve en tiz teli bugünkü gibi en üste koydu.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Teori: Tablatür →</button>
        </div>
      </div>
    `,
    uk: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Практика</span>
        <h2>Чи правильна ця табулатура?</h2>
        <p class="article-lead">Табулатури в інтернеті часто записують фанати на слух. Деякі дуже точні, а в інших є неправильні цифри. За п’ять кроків ти дізнаєшся, чи можна довіряти табулатурі.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Наш приклад</h4>
          <p>Так риф записано в табулатурі. Коли його грають, в одному місці він звучить інакше. Чи знайдеш його, перш ніж читати далі?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Записано</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Зіграно</span></button>
          </div>
        </div>

        <h3>1. З’ясуй стрій і каподастр</h3>
        <p>Спершу подивися на початок табулатури. Там зазвичай вказано стрій і лад каподастра. Якщо <strong>все звучить однаково зависоко або занизько</strong>, цифри, мабуть, правильні, а бракує лише каподастра або строю.</p>
        <div class="article-highlight-box tab-example">
          <h4>Ті самі позиції, з каподастром і без</h4>
          <p>З каподастром на 2-му ладу весь риф звучить на цілий тон вище.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Без каподастра</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Каподастр на 2-му ладу</span></button>
          </div>
        </div>

        <h3>2. Порівняй перший звук</h3>
        <p>Зіграй лише перший звук і проспівай його. Потім послухай початок запису. Це той самий звук? Решту варто перевіряти лише тоді, коли початок правильний.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Перший звук</span></button>
        </div>

        <h3>3. Стеж за мелодією</h3>
        <p>Наспівуй мелодію й веди пальцем по табулатурі. Коли палець переходить на вищу струну або вищий лад, мелодія зазвичай іде вгору. Увага, коли змінюється струна: 5-й лад струни A звучить так само, як відкрита струна D.</p>

        <h3>4. Простукай ритм</h3>
        <p>У багатьох табулатурах з інтернету немає ритму. Простукуй його разом із записом і промовляй цифри. Так ти помітиш, які звуки короткі.</p>
        <div class="article-highlight-box tab-example">
          <h4>Ті самі цифри, інший ритм</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Наш риф</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Інший ритм</span></button>
          </div>
        </div>

        <h3>5. Перевір підозрілі місця по одному</h3>
        <p>Якщо щось звучить не так, зіграй лише цей звук і попередній. Потім спробуй на один лад вище й на один нижче. Часто йдеться лише про один лад або сусідню струну.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>Відповідь</h4>
          <p>Третій звук був неправильний: у табулатурі стояв 2-й лад струни A, а грають 3-й лад.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Записано</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Зіграно</span></button>
          </div>
        </div>

        <h3>Твоя позиція теж може бути іншою</h3>
        <p>Той самий звук часто можна зіграти в кількох місцях. Якщо хтось у відео грає не там, де вказано в табулатурі, обидва варіанти можуть бути правильними. Головне — те, що ти чуєш.</p>

        <div class="article-highlight-box">
          <h4>Табулатури давніші, ніж ти думаєш</h4>
          <p>Лютністи писали табулатурою ще понад 500 років тому. У 1507 році у Венеції вийшли перші друковані лютневі книги Франческо Спіначіно. В Італії найвища струна тоді зазвичай була <strong>внизу</strong>. У Франції замість цифр писали <strong>літери</strong>: a — відкрита струна, b — 1-й лад. Іспанець Луїс де Мілан у 1536 році писав цифри й розмістив найвищу струну вгорі, як сьогодні.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Теорія: Табулатура →</button>
        </div>
      </div>
    `,
    ur: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">مشق</span>
        <h2>کیا یہ ٹیب درست ہے؟</h2>
        <p class="article-lead">انٹرنیٹ پر ٹیب اکثر شائقین سن کر لکھتے ہیں۔ کچھ بہت درست ہوتے ہیں، کچھ میں غلط اعداد ہوتے ہیں۔ پانچ قدموں میں آپ جان لیں گے کہ کسی ٹیب پر بھروسا کیا جا سکتا ہے یا نہیں۔</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>ہماری مثال</h4>
          <p>ٹیب میں رِف یوں لکھا ہے۔ بجانے پر یہ ایک جگہ مختلف سنائی دیتا ہے۔ کیا آپ آگے پڑھنے سے پہلے وہ جگہ ڈھونڈ سکتے ہیں؟</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">لکھا ہوا</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">بجایا ہوا</span></button>
          </div>
        </div>

        <h3>1. ٹیوننگ اور کیپو دیکھیں</h3>
        <p>پہلے ٹیب کا شروع دیکھیں۔ وہاں عموماً ٹیوننگ اور کیپو کا فریٹ لکھا ہوتا ہے۔ اگر <strong>سب کچھ ایک جتنا</strong> زیادہ اونچا یا زیادہ نیچا سنائی دے تو اعداد غالباً درست ہیں، صرف کیپو یا ٹیوننگ کی معلومات نہیں ہیں۔</p>
        <div class="article-highlight-box tab-example">
          <h4>وہی پوزیشنیں، کیپو کے ساتھ اور بغیر</h4>
          <p>کیپو فریٹ 2 پر ہو تو پورا رِف ایک پورا سُر اونچا بجتا ہے۔</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">کیپو کے بغیر</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">کیپو فریٹ 2 پر</span></button>
          </div>
        </div>

        <h3>2. پہلے سُر کا موازنہ کریں</h3>
        <p>صرف پہلا سُر بجائیں اور اسے گائیں۔ پھر ریکارڈنگ کا شروع سنیں۔ کیا یہ وہی سُر ہے؟ باقی حصہ جانچنے کا فائدہ تب ہی ہے جب شروع درست ہو۔</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">پہلا سُر</span></button>
        </div>

        <h3>3. دھن کے ساتھ چلیں</h3>
        <p>دھن گنگنائیں اور ٹیب پر انگلی پھیریں۔ جب انگلی کسی اونچے تار یا اونچے فریٹ پر جائے تو دھن عموماً اوپر جاتی ہے۔ تار بدلتے وقت دھیان رکھیں: A تار کا فریٹ 5 بالکل کھلے D تار جیسا بجتا ہے۔</p>

        <h3>4. تال تھپتھپائیں</h3>
        <p>انٹرنیٹ کے بہت سے ٹیبز میں تال نہیں لکھی ہوتی۔ ریکارڈنگ کے ساتھ تال تھپتھپائیں اور اعداد بولتے جائیں۔ یوں پتا چلتا ہے کہ کون سے سُر چھوٹے ہیں۔</p>
        <div class="article-highlight-box tab-example">
          <h4>وہی اعداد، مختلف تال</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">ہمارا رِف</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">مختلف تال</span></button>
          </div>
        </div>

        <h3>5. مشکوک جگہیں ایک ایک کر کے جانچیں</h3>
        <p>اگر کچھ غلط سنائی دے تو صرف وہ سُر اور اس سے پہلے والا بجائیں۔ پھر ایک فریٹ اوپر اور ایک فریٹ نیچے آزمائیں۔ اکثر فرق صرف ایک فریٹ یا ساتھ والے تار کا ہوتا ہے۔</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>جواب</h4>
          <p>تیسرا سُر غلط تھا: ٹیب میں A تار کا فریٹ 2 لکھا تھا، جبکہ فریٹ 3 بجایا جاتا ہے۔</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">لکھا ہوا</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">بجایا ہوا</span></button>
          </div>
        </div>

        <h3>آپ کی پوزیشن بھی مختلف ہو سکتی ہے</h3>
        <p>ایک ہی سُر اکثر کئی جگہوں پر ملتا ہے۔ اگر ویڈیو میں کوئی ٹیب سے مختلف جگہ بجائے تو دونوں درست ہو سکتے ہیں۔ اصل بات وہ ہے جو آپ سنتے ہیں۔</p>

        <div class="article-highlight-box">
          <h4>ٹیب آپ کی سوچ سے زیادہ پرانے ہیں</h4>
          <p>لیوٹ بجانے والے 500 سال سے بھی پہلے ٹیبلیچر لکھتے تھے۔ 1507 میں وینس میں لیوٹ کی پہلی چھپی ہوئی کتابیں شائع ہوئیں، جو فرانچیسکو اسپیناچینو کی تھیں۔ اٹلی میں اُس وقت سب سے اونچا تار عموماً <strong>نیچے</strong> لکھا جاتا تھا۔ فرانس میں اعداد کی جگہ <strong>حروف</strong> استعمال ہوتے تھے: a کھلے تار کے لیے، b فریٹ 1 کے لیے۔ ہسپانوی لوئس دے میلان نے 1536 میں اعداد لکھے اور سب سے اونچا تار اوپر رکھا، جیسا آج ہوتا ہے۔</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">تھیوری: ٹیبلیچر →</button>
        </div>
      </div>
    `,
    ar: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">تطبيق</span>
        <h2>هل هذا التابلاتشر صحيح؟</h2>
        <p class="article-lead">كثيرًا ما يكتب المعجبون التابلاتشر المنشور على الإنترنت اعتمادًا على السمع. بعضه دقيق جدًا، وفي بعضه أرقام خاطئة. بخمس خطوات تعرف هل يمكنك الوثوق به.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>مثالنا</h4>
          <p>هكذا كُتب اللحن في التابلاتشر. عند عزفه يختلف الصوت في موضع واحد. هل تجده قبل أن تكمل القراءة؟</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">المكتوب</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">المعزوف</span></button>
          </div>
        </div>

        <h3>1. تحقق من الدوزان والكابو</h3>
        <p>انظر أولًا إلى بداية التابلاتشر. هناك يُكتب عادةً الدوزان وحاجز الكابو. إذا كان <strong>كل شيء أعلى أو أخفض بالمقدار نفسه</strong>، فالأرقام صحيحة على الأرجح، وما ينقص هو الكابو أو الدوزان فقط.</p>
        <div class="article-highlight-box tab-example">
          <h4>المسكات نفسها، مع الكابو وبدونه</h4>
          <p>مع الكابو عند الحاجز 2 يرنّ اللحن كله أعلى ببُعد كامل.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">بدون كابو</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">الكابو عند الحاجز 2</span></button>
          </div>
        </div>

        <h3>2. قارن النغمة الأولى</h3>
        <p>اعزف النغمة الأولى فقط وغنّها. ثم استمع إلى بداية التسجيل. هل هي النغمة نفسها؟ لا فائدة من فحص الباقي إلا إذا كانت البداية صحيحة.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">النغمة الأولى</span></button>
        </div>

        <h3>3. تابع اللحن</h3>
        <p>دندن اللحن ومرّر إصبعك على التابلاتشر. إذا انتقل إصبعك إلى وتر أحدّ أو حاجز أعلى، فاللحن يصعد عادةً. انتبه عند تغيير الوتر: الحاجز 5 على وتر A يعطي صوت وتر D المفتوح نفسه.</p>

        <h3>4. انقر الإيقاع</h3>
        <p>كثير من التابلاتشر على الإنترنت يخلو من الإيقاع. انقره مع التسجيل وانطق الأرقام. هكذا تلاحظ أي النغمات قصيرة.</p>
        <div class="article-highlight-box tab-example">
          <h4>الأرقام نفسها، إيقاع مختلف</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">لحننا</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">إيقاع مختلف</span></button>
          </div>
        </div>

        <h3>5. افحص المواضع المشكوك فيها واحدًا واحدًا</h3>
        <p>إذا بدا شيء غير صحيح، فاعزف تلك النغمة والتي قبلها فقط. ثم جرّب حاجزًا أعلى وحاجزًا أخفض. غالبًا ما يكون الفرق حاجزًا واحدًا أو الوتر المجاور.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>الحل</h4>
          <p>النغمة الثالثة كانت خاطئة: كُتب في التابلاتشر الحاجز 2 على وتر A، بينما يُعزف الحاجز 3.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">المكتوب</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">المعزوف</span></button>
          </div>
        </div>

        <h3>قد يختلف موضع أصابعك أيضًا</h3>
        <p>كثيرًا ما توجد النغمة نفسها في أكثر من موضع. إذا عزف شخص في مقطع مصوّر في موضع غير المكتوب، فقد يكون كلاهما صحيحًا. المهم هو ما تسمعه.</p>

        <div class="article-highlight-box">
          <h4>التابلاتشر أقدم مما تظن</h4>
          <p>كان عازفو العود الأوروبي (اللوت) يكتبون بالتابلاتشر قبل أكثر من 500 عام. في عام 1507 صدرت في البندقية أول كتب مطبوعة لهذه الآلة، وهي لفرانشيسكو سبيناتشينو. في إيطاليا كان الوتر الأحدّ يُكتب آنذاك غالبًا <strong>في الأسفل</strong>. وفي فرنسا استُخدمت <strong>الحروف</strong> بدل الأرقام: a للوتر المفتوح، وb للحاجز 1. أما الإسباني لويس دي ميلان فكتب الأرقام عام 1536 ووضع الوتر الأحدّ في الأعلى، كما هو اليوم.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">النظرية: التابلاتشر →</button>
        </div>
      </div>
    `,
    sv: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praktik</span>
        <h2>Stämmer den här tabben?</h2>
        <p class="article-lead">Tabbar på nätet skrivs ofta av fans på gehör. En del är väldigt exakta, i andra står det fel siffror. Med fem steg tar du reda på om du kan lita på en tabb.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Vårt exempel</h4>
          <p>Så står riffet i tabben. När det spelas låter det annorlunda på ett ställe. Hittar du det innan du läser vidare?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Som i tabben</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Spelat</span></button>
          </div>
        </div>

        <h3>1. Ta reda på stämning och capo</h3>
        <p>Titta först i början av tabben. Där står oftast stämningen och på vilket band capot sitter. Låter allt hos dig <strong>lika mycket</strong> för högt eller för lågt är siffrorna troligen rätt, och det är bara capo eller stämning som saknas.</p>
        <div class="article-highlight-box tab-example">
          <h4>Samma grepp, med och utan capo</h4>
          <p>Med capo på band 2 låter hela riffet en helton högre.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Utan capo</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Capo på band 2</span></button>
          </div>
        </div>

        <h3>2. Jämför första tonen</h3>
        <p>Spela bara den första tonen och sjung efter. Lyssna sedan på början av inspelningen. Är det samma ton? Först när starten stämmer är det värt att gå vidare.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Första tonen</span></button>
        </div>

        <h3>3. Följ melodins väg</h3>
        <p>Nynna melodin och följ tabben med fingret. Går fingret till en ljusare sträng eller ett högre band går melodin oftast uppåt. Se upp vid strängbyten: band 5 på A-strängen låter precis som den lösa D-strängen.</p>

        <h3>4. Klappa med i rytmen</h3>
        <p>I många tabbar på nätet saknas rytmen. Klappa den till inspelningen och säg siffrorna samtidigt. Då märker du vilka toner som är korta.</p>
        <div class="article-highlight-box tab-example">
          <h4>Samma siffror, annan rytm</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Vårt riff</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Annan rytm</span></button>
          </div>
        </div>

        <h3>5. Kontrollera misstänkta ställen ett i taget</h3>
        <p>Låter något skevt, spela bara den tonen och den före. Prova sedan ett band högre och ett lägre. Ofta är det bara ett band fel eller strängen bredvid.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>Lösning</h4>
          <p>Den tredje tonen var fel: i tabben stod band 2 på A-strängen, men det är band 3 som spelas.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Som i tabben</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Spelat</span></button>
          </div>
        </div>

        <h3>Även ditt grepp får vara annorlunda</h3>
        <p>Samma ton finns ofta på flera ställen. Greppar någon i en video på ett annat ställe än i tabben kan ändå båda ha rätt. Det avgörande är vad du hör.</p>

        <div class="article-highlight-box">
          <h4>Tabbar är äldre än du tror</h4>
          <p>Redan för över 500 år sedan skrev lutspelare i tabulatur. 1507 kom de första tryckta lutböckerna ut i Venedig, av Francesco Spinacino. I Italien låg den ljusaste strängen då oftast <strong>underst</strong>. I Frankrike använde man <strong>bokstäver</strong> i stället för siffror: a för lös sträng, b för band 1. Spanjoren Luis de Milán skrev siffror 1536 och satte den ljusaste strängen överst, precis som i dag.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Kunskap: Tabulatur →</button>
        </div>
      </div>
    `,
    el: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Πράξη</span>
        <h2>Είναι σωστή αυτή η ταμπλατούρα;</h2>
        <p class="article-lead">Τις ταμπλατούρες του διαδικτύου τις γράφουν συχνά οι θαυμαστές, με το αυτί. Μερικές είναι πολύ ακριβείς, άλλες έχουν λάθος αριθμούς. Με αυτά τα πέντε βήματα βλέπεις αν μπορείς να εμπιστευτείς μια ταμπλατούρα.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Το παράδειγμά μας</h4>
          <p>Έτσι γράφει το ριφ η ταμπλατούρα. Στο παίξιμο ένα σημείο ακούγεται διαφορετικό. Το βρίσκεις πριν συνεχίσεις;</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Όπως γράφει</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Όπως παίχτηκε</span></button>
          </div>
        </div>

        <h3>1. Έλεγξε κούρδισμα και καποτάστο</h3>
        <p>Κοίτα πρώτα στην κορυφή της ταμπλατούρας. Εκεί γράφεται συνήθως το κούρδισμα και το τάστο του καποτάστο. Αν <strong>όλα ακούγονται το ίδιο πολύ ψηλά ή χαμηλά</strong>, οι αριθμοί μάλλον είναι σωστοί και λείπει μόνο το καποτάστο ή το κούρδισμα.</p>
        <div class="article-highlight-box tab-example">
          <h4>Ίδια σχήματα, με και χωρίς καποτάστο</h4>
          <p>Με καποτάστο στο τάστο 2 όλο το ριφ ακούγεται έναν τόνο πιο ψηλά.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Χωρίς καποτάστο</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Καποτάστο στο τάστο 2</span></button>
          </div>
        </div>

        <h3>2. Σύγκρινε την πρώτη νότα</h3>
        <p>Παίξε μόνο την πρώτη νότα και τραγούδησέ τη. Μετά άκου την αρχή της ηχογράφησης. Είναι η ίδια νότα; Μόνο αν ταιριάζει η αρχή, αξίζει να ελέγξεις τα υπόλοιπα.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Πρώτη νότα</span></button>
        </div>

        <h3>3. Ακολούθησε τη μελωδία</h3>
        <p>Μουρμούρισε τη μελωδία και ακολούθησε την ταμπλατούρα με το δάχτυλο. Όταν το δάχτυλο πηγαίνει σε πιο ψηλή χορδή ή σε πιο ψηλό τάστο, η μελωδία συνήθως ανεβαίνει. Προσοχή όταν αλλάζει η χορδή: το τάστο 5 στη χορδή λα ακούγεται ακριβώς όπως η ανοιχτή χορδή ρε.</p>

        <h3>4. Χτύπα τον ρυθμό</h3>
        <p>Σε πολλές ταμπλατούρες του διαδικτύου λείπει ο ρυθμός. Χτύπα μαζί με την ηχογράφηση και λέγε τους αριθμούς. Έτσι καταλαβαίνεις ποιες νότες είναι κοντές.</p>
        <div class="article-highlight-box tab-example">
          <h4>Ίδιοι αριθμοί, άλλος ρυθμός</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Το ριφ μας</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Άλλος ρυθμός</span></button>
          </div>
        </div>

        <h3>5. Έλεγξε ένα ένα τα ύποπτα σημεία</h3>
        <p>Αν κάτι ακούγεται στραβά, παίξε μόνο αυτή τη νότα και την προηγούμενη. Μετά δοκίμασε ένα τάστο πιο ψηλά και ένα πιο χαμηλά. Συχνά φταίει ένα μόνο τάστο ή η διπλανή χορδή.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>Η λύση</h4>
          <p>Λάθος ήταν η τρίτη νότα: στην ταμπλατούρα γράφει τάστο 2 στη χορδή λα, αλλά παίζεται το τάστο 3.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Όπως γράφει</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Όπως παίχτηκε</span></button>
          </div>
        </div>

        <h3>Και η δακτυλοθεσία σου μπορεί να διαφέρει</h3>
        <p>Η ίδια νότα παίζεται συχνά σε πολλά σημεία. Αν κάποιος σε ένα βίντεο πατά αλλού από ό,τι γράφει η ταμπλατούρα, μπορεί να είναι σωστά και τα δύο. Μετρά αυτό που ακούς.</p>

        <div class="article-highlight-box">
          <h4>Οι ταμπλατούρες είναι πιο παλιές από όσο νομίζεις</h4>
          <p>Όσοι έπαιζαν λαούτο έγραφαν ταμπλατούρα ήδη πριν από περισσότερα από 500 χρόνια. Το 1507 εκδόθηκαν στη Βενετία τα πρώτα τυπωμένα βιβλία για λαούτο, του Francesco Spinacino. Στην Ιταλία η πιο ψηλή χορδή ήταν τότε συνήθως <strong>κάτω</strong>. Στη Γαλλία έγραφαν <strong>γράμματα</strong> αντί για αριθμούς: a για την ανοιχτή χορδή, b για το τάστο 1. Το 1536 ο Ισπανός Luis de Milán έγραψε αριθμούς και έβαλε την πιο ψηλή χορδή επάνω, όπως σήμερα.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Γνώσεις: Ταμπλατούρα →</button>
        </div>
      </div>
    `,
    fi: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Käytäntö</span>
        <h2>Pitääkö tämä tabulatuuri paikkansa?</h2>
        <p class="article-lead">Internetin tabulatuurit ovat usein harrastajien korvakuulolta kirjoittamia. Jotkut ovat hyvin tarkkoja, toisissa on vääriä numeroita. Näillä viidellä askeleella selvität, voiko tabulatuuriin luottaa.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Esimerkkimme</h4>
          <p>Tällainen riffi on tabulatuurin mukaan. Soitettuna yksi kohta kuulostaa erilaiselta. Löydätkö sen, ennen kuin luet eteenpäin?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Tabulatuurin mukaan</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Soitettuna</span></button>
          </div>
        </div>

        <h3>1. Tarkista viritys ja capo</h3>
        <p>Katso ensin tabulatuurin yläreunaan. Viritys ja capon nauha löytyvät yleensä sieltä. Jos <strong>kaikki kuulostaa yhtä paljon liian korkealta tai matalalta</strong>, numerot ovat luultavasti oikein ja vain capo tai viritys puuttuu.</p>
        <div class="article-highlight-box tab-example">
          <h4>Samat otteet capolla ja ilman</h4>
          <p>Kun capo on 2. nauhalla, koko riffi soi kokosävelaskelen korkeammalta.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Ilman capoa</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Capo 2. nauhalla</span></button>
          </div>
        </div>

        <h3>2. Vertaa ensimmäistä säveltä</h3>
        <p>Soita vain ensimmäinen sävel ja laula se perässä. Kuuntele sitten äänitteen alku. Onko sävel sama? Loput kannattaa tarkistaa vasta, kun alku on oikein.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Ensimmäinen sävel</span></button>
        </div>

        <h3>3. Seuraa melodiaa</h3>
        <p>Hyräile melodiaa ja kulje sormella tabulatuuria pitkin. Kun sormesi siirtyy korkeammalle kielelle tai korkeammalle nauhalle, melodia yleensä nousee. Ole tarkkana, kun kieli vaihtuu: A-kielen 5. nauha kuulostaa täsmälleen samalta kuin vapaa D-kieli.</p>

        <h3>4. Taputa rytmi</h3>
        <p>Monista internetin tabulatuureista puuttuu rytmi. Taputa äänitteen mukana ja sano numerot samalla ääneen. Näin huomaat, mitkä sävelet ovat lyhyitä.</p>
        <div class="article-highlight-box tab-example">
          <h4>Samat numerot, eri rytmi</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Meidän riffimme</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Eri rytmi</span></button>
          </div>
        </div>

        <h3>5. Tarkista epäilyttävät kohdat yksitellen</h3>
        <p>Jos jokin kuulostaa väärältä, soita vain se sävel ja sitä edeltävä. Kokeile sitten yhtä nauhaa ylempää ja yhtä nauhaa alempaa. Usein kyse on vain yhdestä nauhasta tai viereisestä kielestä.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>Ratkaisu</h4>
          <p>Kolmas sävel oli väärin: tabulatuurissa oli A-kielen 2. nauha, mutta oikeasti soitetaan 3. nauhaa.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Tabulatuurin mukaan</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Soitettuna</span></button>
          </div>
        </div>

        <h3>Myös sormitus voi olla eri</h3>
        <p>Saman sävelen voi usein soittaa monessa paikassa. Jos videolla käytetään eri paikkaa kuin tabulatuurissa, molemmat voivat silti olla oikein. Ratkaisevaa on, mitä kuulet.</p>

        <div class="article-highlight-box">
          <h4>Tabulatuurit ovat vanhempia kuin luulet</h4>
          <p>Luutunsoittajat kirjoittivat tabulatuureja jo yli 500 vuotta sitten. Vuonna 1507 Venetsiassa ilmestyivät ensimmäiset painetut luuttukirjat, tekijänä Francesco Spinacino. Italiassa korkein kieli oli tuolloin yleensä <strong>alimpana</strong>. Ranskassa käytettiin numeroiden sijaan <strong>kirjaimia</strong>: a tarkoitti vapaata kieltä, b 1. nauhaa. Vuonna 1536 espanjalainen Luis de Milán kirjoitti numeroita ja sijoitti korkeimman kielen ylimmäksi, aivan kuten nykyään.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Teoria: Tabulatuuri →</button>
        </div>
      </div>
    `,
    pt: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Prática</span>
        <h2>Esta tablatura está certa?</h2>
        <p class="article-lead">As tablaturas da internet muitas vezes são escritas por fãs, de ouvido. Algumas são muito precisas; outras têm números errados. Estes cinco passos mostram se dá para confiar em uma tablatura.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Nosso exemplo</h4>
          <p>Este é o riff como está na tablatura. Quando ele é tocado, um ponto soa diferente. Você encontra antes de continuar lendo?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Como está escrito</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Como é tocado</span></button>
          </div>
        </div>

        <h3>1. Confira afinação e capotraste</h3>
        <p>Olhe primeiro o alto da tablatura. É ali que costumam estar a afinação e a casa do capotraste. Se <strong>tudo soa grave ou agudo demais na mesma medida</strong>, os números provavelmente estão certos, e só falta o capotraste ou a afinação.</p>
        <div class="article-highlight-box tab-example">
          <h4>Mesmas posições, com e sem capotraste</h4>
          <p>Com capotraste na casa 2, o riff inteiro soa um tom acima.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Sem capotraste</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Capotraste na casa 2</span></button>
          </div>
        </div>

        <h3>2. Compare a primeira nota</h3>
        <p>Toque só a primeira nota e repita cantando. Depois, ouça o começo da gravação. É a mesma nota? Só vale a pena conferir o resto quando o começo está certo.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Primeira nota</span></button>
        </div>

        <h3>3. Siga a melodia</h3>
        <p>Murmure a melodia e acompanhe a tablatura com o dedo. Quando o dedo vai para uma corda mais aguda ou uma casa mais alta, a melodia costuma subir. Cuidado na troca de corda: a casa 5 da corda Lá soa exatamente como a corda Ré solta.</p>

        <h3>4. Bata o ritmo</h3>
        <p>Muitas tablaturas da internet não mostram o ritmo. Bata junto com a gravação e fale os números. Assim você percebe quais notas são curtas.</p>
        <div class="article-highlight-box tab-example">
          <h4>Mesmos números, outro ritmo</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Nosso riff</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Outro ritmo</span></button>
          </div>
        </div>

        <h3>5. Confira os pontos suspeitos um por um</h3>
        <p>Se algo soar torto, toque só essa nota e a anterior. Depois experimente uma casa acima e uma casa abaixo. Muitas vezes é só uma casa ou a corda vizinha.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>A solução</h4>
          <p>A terceira nota estava errada: a tablatura mostra a casa 2 na corda Lá, mas toca-se a casa 3.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Como está escrito</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Como é tocado</span></button>
          </div>
        </div>

        <h3>Sua digitação também pode ser outra</h3>
        <p>Muitas vezes, dá para tocar a mesma nota em vários lugares. Se alguém em um vídeo usa um lugar diferente do da tablatura, os dois podem estar certos. O que conta é o que você ouve.</p>

        <div class="article-highlight-box">
          <h4>A tablatura é mais antiga do que parece</h4>
          <p>Alaudistas já escreviam tablaturas há mais de 500 anos. Em 1507, saíram em Veneza os primeiros livros impressos para alaúde, de Francesco Spinacino. Na Itália, a corda mais aguda costumava ficar <strong>embaixo</strong>. Na França, usavam-se <strong>letras</strong> em vez de números: a para a corda solta, b para a casa 1. Em 1536, o espanhol Luis de Milán escreveu números e pôs a corda mais aguda em cima, como hoje.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Teoria: Tablatura →</button>
        </div>
      </div>
    `,
    ja: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">実践</span>
        <h2>このタブ譜、合っている？</h2>
        <p class="article-lead">インターネットのタブ譜の多くは、ファンが耳で書いたものです。とても正確なものも、間違った数字があるものもあります。この5つのステップで、信用できるタブ譜かどうかがわかります。</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>ここで使う例</h4>
          <p>タブ譜に書かれたリフです。実際の演奏では、1か所だけ違って聞こえます。読み進める前に、見つけられますか？</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">書かれたとおり</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">弾かれたとおり</span></button>
          </div>
        </div>

        <h3>1. チューニングとカポを確かめる</h3>
        <p>まず、タブ譜のいちばん上を見ましょう。多くの場合、そこにチューニングとカポの位置が書かれています。<strong>全体が同じだけ高い、または低い</strong>なら、数字はおそらく正しく、カポかチューニングが抜けているだけです。</p>
        <div class="article-highlight-box tab-example">
          <h4>同じ形、カポありとカポなし</h4>
          <p>2フレットにカポを付けると、リフ全体が全音1つ高くなります。</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">カポなし</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">2フレットにカポ</span></button>
          </div>
        </div>

        <h3>2. 最初の音を比べる</h3>
        <p>最初の音だけを弾いて、声に出して歌ってみましょう。次に、録音の始まりを聴きます。同じ音ですか？ 始まりが合ってから、続きを確かめましょう。</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">最初の音</span></button>
        </div>

        <h3>3. メロディを追う</h3>
        <p>メロディをハミングしながら、タブ譜を指でなぞりましょう。指が高い弦や大きいフレットへ動くとき、メロディはふつう上がります。弦が変わるところは注意が必要です。A弦の5フレットは、開放のD弦とまったく同じ音です。</p>

        <h3>4. リズムを叩く</h3>
        <p>インターネットのタブ譜には、リズムが書かれていないことがよくあります。録音に合わせて手で叩きながら、数字を声に出しましょう。どの音が短いかがわかります。</p>
        <div class="article-highlight-box tab-example">
          <h4>同じ数字、違うリズム</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">ここのリフ</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">違うリズム</span></button>
          </div>
        </div>

        <h3>5. あやしいところを1つずつ確かめる</h3>
        <p>違って聞こえるところは、その音と、1つ前の音だけを弾きます。次に、1フレット上と1フレット下を試しましょう。1フレット違うだけか、隣の弦だった、ということがよくあります。</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>答え</h4>
          <p>3つ目の音が間違いでした。タブ譜ではA弦の2フレットですが、実際には3フレットを弾いています。</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">書かれたとおり</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">弾かれたとおり</span></button>
          </div>
        </div>

        <h3>押さえる場所が違ってもよい</h3>
        <p>同じ音を、いくつかの場所で弾けることがよくあります。動画の人がタブ譜と違う場所を使っていても、どちらも正しいことがあります。決め手は、聞こえる音です。</p>

        <div class="article-highlight-box">
          <h4>タブ譜は、思ったより古い</h4>
          <p>リュート奏者は、500年以上前からタブ譜を書いていました。1507年、ヴェネツィアで、フランチェスコ・スピナチーノによる最初の印刷されたリュート曲集が出版されました。当時のイタリアでは、多くの場合、いちばん高い弦が<strong>いちばん下</strong>でした。フランスでは、数字の代わりに<strong>文字</strong>を使いました。開放弦がa、1フレットがbです。1536年には、スペインのルイス・デ・ミランが、今と同じように、数字で書き、いちばん高い弦をいちばん上に置きました。日本の箏や三味線にも、弦や場所を示す独自の楽譜（文化譜など）があります。</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">理論：タブ譜 →</button>
        </div>
      </div>
    `,
    ko: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">실전</span>
        <h2>이 타브, 맞을까요?</h2>
        <p class="article-lead">인터넷의 타브는 팬이 귀로 따서 적은 것이 많아요. 아주 정확한 것도 있고, 숫자가 틀린 것도 있어요. 다섯 단계로 타브를 믿어도 되는지 알아낼 수 있어요.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>우리의 예</h4>
          <p>타브에는 리프가 이렇게 적혀 있어요. 실제 연주는 한 군데가 달라요. 더 읽기 전에 찾아낼 수 있나요?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">타브대로</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">실제 연주</span></button>
          </div>
        </div>

        <h3>1. 조율과 카포 확인하기</h3>
        <p>먼저 타브의 맨 앞을 보세요. 대개 거기에 조율과 카포 위치가 적혀 있어요. 내 소리가 <strong>전부 똑같은 만큼</strong> 높거나 낮다면 숫자는 아마 맞고, 카포나 조율만 빠진 거예요.</p>
        <div class="article-highlight-box tab-example">
          <h4>같은 운지, 카포가 있을 때와 없을 때</h4>
          <p>2프렛에 카포를 끼우면 리프 전체가 온음 높게 울려요.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">카포 없이</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">2프렛에 카포</span></button>
          </div>
        </div>

        <h3>2. 첫 음 비교하기</h3>
        <p>첫 음만 연주하고 따라 불러 보세요. 그다음 음원의 처음을 들어 보세요. 같은 음인가요? 시작이 맞아야 나머지도 살펴볼 만해요.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">첫 음</span></button>
        </div>

        <h3>3. 멜로디의 움직임 따라가기</h3>
        <p>멜로디를 흥얼거리면서 손가락으로 타브를 따라가 보세요. 손가락이 더 높은 줄이나 더 높은 프렛으로 가면 멜로디도 대개 올라가요. 줄이 바뀔 때는 조심하세요. A줄 5프렛은 개방현 D와 똑같은 소리예요.</p>

        <h3>4. 리듬 두드려 보기</h3>
        <p>인터넷 타브에는 리듬이 빠져 있을 때가 많아요. 음원에 맞춰 리듬을 두드리면서 숫자를 말해 보세요. 그러면 어느 음이 짧은지 알 수 있어요.</p>
        <div class="article-highlight-box tab-example">
          <h4>같은 숫자, 다른 리듬</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">우리 리프</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">다른 리듬</span></button>
          </div>
        </div>

        <h3>5. 수상한 곳만 따로 확인하기</h3>
        <p>어딘가 이상하게 들리면 그 음과 바로 앞 음만 연주해 보세요. 그다음 한 프렛 위와 한 프렛 아래를 시험해 보세요. 프렛 하나나 옆 줄 차이일 때가 많아요.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>정답</h4>
          <p>세 번째 음이 틀렸어요. 타브에는 A줄 2프렛이라고 적혀 있지만 실제로는 3프렛을 연주해요.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">타브대로</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">실제 연주</span></button>
          </div>
        </div>

        <h3>운지는 달라도 괜찮아요</h3>
        <p>같은 음을 여러 자리에서 낼 수 있을 때가 많아요. 영상에서 타브와 다른 자리를 잡아도 둘 다 맞을 수 있어요. 결정하는 것은 귀에 들리는 소리예요.</p>

        <div class="article-highlight-box">
          <h4>타브는 생각보다 오래됐어요</h4>
          <p>500년도 더 전에 류트 연주자들이 벌써 타블라투라(타브)로 음악을 적었어요. 1507년 베네치아에서 프란체스코 스피나치노의 류트 책이 처음으로 인쇄됐어요. 그때 이탈리아에서는 가장 높은 줄이 대개 <strong>맨 아래</strong>에 있었어요. 프랑스에서는 숫자 대신 <strong>글자</strong>를 써서 a는 개방현, b는 1프렛이었어요. 스페인의 루이스 데 밀란은 1536년에 숫자를 쓰고 가장 높은 줄을 위에 두었어요. 지금과 똑같아요.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">지식: 타브 악보 →</button>
        </div>
      </div>
    `,
    hu: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Gyakorlat</span>
        <h2>Jó ez a tab?</h2>
        <p class="article-lead">Az internetes tabokat gyakran rajongók írják le hallás után. Némelyik nagyon pontos, másokban hibás számok állnak. Öt lépésben kiderítheted, megbízhatsz-e egy tabban.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>A példánk</h4>
          <p>Így áll a riff a tabban. Eljátszva egy helyen másként szól. Megtalálod, mielőtt továbbolvasnál?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Ahogy a tabban áll</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Eljátszva</span></button>
          </div>
        </div>

        <h3>1. Tisztázd a hangolást és a kápót</h3>
        <p>Nézd meg először a tab elejét. Ott szerepel többnyire a hangolás és a kápó bundja. Ha nálad <strong>minden egyformán</strong> túl magas vagy túl mély, a számok valószínűleg helyesek, és csak a kápó vagy a hangolás hiányzik.</p>
        <div class="article-highlight-box tab-example">
          <h4>Ugyanazok a fogások, kápóval és kápó nélkül</h4>
          <p>A 2. bundra tett kápóval az egész riff egy egészhanggal magasabban szól.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Kápó nélkül</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Kápó a 2. bundon</span></button>
          </div>
        </div>

        <h3>2. Hasonlítsd össze a kezdőhangot</h3>
        <p>Játszd el csak az első hangot, és énekeld utána. Aztán hallgasd meg a felvétel elejét. Ugyanaz a hang? Csak akkor érdemes továbbmenni, ha a kezdés stimmel.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Kezdőhang</span></button>
        </div>

        <h3>3. Kövesd füllel a dallam irányát</h3>
        <p>Dúdold a dallamot, és húzd végig az ujjad a tabon. Ha az ujjad magasabb húrra vagy magasabb bundra lép, a dallam többnyire felfelé megy. Vigyázz a húrváltásnál: az A-húr 5. bundja ugyanúgy szól, mint az üres D-húr.</p>

        <h3>4. Kopogd el a ritmust</h3>
        <p>Sok internetes tabból hiányzik a ritmus. Kopogd együtt a felvétellel, és mondd hozzá a számokat. Így észreveszed, melyik hangok rövidek.</p>
        <div class="article-highlight-box tab-example">
          <h4>Ugyanazok a számok, más ritmus</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">A mi riffünk</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Más ritmussal</span></button>
          </div>
        </div>

        <h3>5. Vizsgáld meg külön a gyanús helyeket</h3>
        <p>Ha valami hamisan szól, játszd el csak azt a hangot és az előtte állót. Aztán próbáld ki egy bunddal feljebb és eggyel lejjebb. Gyakran csak egy bundról vagy a szomszédos húrról van szó.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>Megoldás</h4>
          <p>A harmadik hang volt hibás: a tabban az A-húr 2. bundja állt, valójában a 3. bund szól.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Ahogy a tabban áll</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Eljátszva</span></button>
          </div>
        </div>

        <h3>A te fogásod is lehet más</h3>
        <p>Ugyanaz a hang gyakran több helyen is megtalálható. Ha valaki a videóban máshol fogja le, mint a tabban, attól még mindkettő helyes lehet. Az a döntő, amit hallasz.</p>

        <div class="article-highlight-box">
          <h4>A tab régebbi, mint gondolnád</h4>
          <p>A lantjátékosok már több mint 500 éve tabulatúrát írtak. 1507-ben jelentek meg Velencében az első nyomtatott lantkönyvek, Francesco Spinacino művei. Itáliában akkoriban többnyire <strong>alul</strong> volt a legmagasabb húr. Franciaországban számok helyett <strong>betűket</strong> használtak: az a az üres húrt, a b az 1. bundot jelölte. A spanyol Luis de Milán 1536-ban számokat írt, és felülre tette a legmagasabb húrt, ahogyan ma szokás.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Tudástár: tabulatúra →</button>
        </div>
      </div>
    `
  }))
});
