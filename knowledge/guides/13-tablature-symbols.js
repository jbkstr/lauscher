// Lauscher • Wissen – guides/13-tablature-symbols
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "tablature-symbols", {
  tagClass: "tag-lilac",
  tag: text({
    "de": "Anleitung • Tabulatur",
    "en": "How It Works • Tablature",
    "fr": "Mode d’emploi • Tablature",
    "es": "Instrucciones • Tablatura",
    "it": "Istruzioni • Tablatura",
    "nl": "Handleiding • Tabulatuur",
    "da": "Vejledning • Tabulatur",
    "no": "Veiledning • Tabulatur",
    "pl": "Instrukcja • Tabulatura",
    "cs": "Návod • Tabulatura",
    "tr": "Rehber • Tablatür",
    "uk": "Як це працює • Табулатура",
    "ur": "طریقہ کار • ٹیبلیچر",
    "ar": "كيف يعمل • التابلاتشر",
    sv: "Guide • Tabulatur",
    el: "Οδηγός • Ταμπλατούρα",
    fi: "Näin se toimii: Tabulatuuri",
    pt: "Como funciona • Tablatura",
    ja: "仕組み • タブ譜",
    ko: "안내 • 타브 악보",
    hu: "Útmutató • Tabulatúra"
  }),
  title: text({
    "de": "So funktionieren „Spielzeichen“",
    "en": "How “Playing Symbols” works",
    "fr": "Comment fonctionnent les « Signes de jeu »",
    "es": "Cómo funcionan los «Signos de ejecución»",
    "it": "Come funzionano i «Segni di esecuzione»",
    "nl": "Zo werkt “Speeltekens”",
    "da": "Sådan fungerer »Spilletegn«",
    "no": "Slik fungerer «Spilletegn»",
    "pl": "Jak działają „Znaki wykonawcze”",
    "cs": "Jak fungují „Značky technik“",
    "tr": "“Çalış İşaretleri” nasıl işler?",
    "uk": "Як працюють «Знаки виконання»",
    "ur": "«بجانے کی علامتیں» کیسے کام کرتی ہیں",
    "ar": "كيف يعمل تمرين «علامات العزف»",
    sv: "Så fungerar ”Speltecken”",
    el: "Πώς λειτουργούν τα «Σύμβολα παιξίματος»",
    fi: "Näin ”Soittomerkit” toimii",
    pt: "Como funciona “Sinais da tablatura”",
    ja: "「奏法記号」の仕組み",
    ko: "‘타브 기호’는 이렇게 해요",
    hu: "Így működnek a „Játékjelek”"
  }),
  lead: text({
    "de": "Zahlen sagen, wo du greifst. Zeichen sagen, wie der Ton gespielt wird. Hier lernst du beide Formen: gedruckt und so, wie sie in Internet-Tabs stehen.",
    "en": "Numbers tell you where to put your fingers. Signs tell you how to play the note. Here you learn both forms: in print and the way they look in internet tabs.",
    "fr": "Les chiffres disent où poser les doigts. Les signes disent comment jouer la note. Ici, tu apprends les deux formes : imprimée et telle qu’on la trouve sur Internet.",
    "es": "Los números dicen dónde pisar. Los signos dicen cómo se toca la nota. Aquí aprendes las dos formas: impresa y tal como aparece en las tablaturas de internet.",
    "it": "I numeri dicono dove premere. I segni dicono come si suona la nota. Qui impari entrambe le forme: stampata e come appare nelle tablature in internet.",
    "nl": "Cijfers vertellen waar je je vingers zet. Tekens vertellen hoe de noot wordt gespeeld. Hier leer je beide vormen: gedrukt en zoals ze in tabs van internet staan.",
    "da": "Tal fortæller hvor du tager greb. Tegn fortæller hvordan tonen spilles. Her lærer du begge former: trykte noder og sådan de ser ud i internet-tabs.",
    "no": "Tall forteller hvor du tar grep. Tegn forteller hvordan tonen spilles. Her lærer du begge formene: trykte noter og slik de ser ut i internett-tabs.",
    "pl": "Liczby mówią, gdzie przycisnąć strunę. Znaki mówią, jak zagrać dźwięk. Tutaj poznasz obie formy: drukowaną i taką, jaką widać w tabulaturach internetowych.",
    "cs": "Čísla říkají, kam sáhnout. Značky říkají, jak se tón hraje. Tady se naučíš obě podoby: tištěnou i tu, která se používá v internetových tabulaturách.",
    "tr": "Sayılar nereye basacağını söyler. İşaretler sesin nasıl çalınacağını söyler. Burada iki biçimi de öğrenirsin: basılı olanı ve internet tablarındaki yazımı.",
    "uk": "Цифри кажуть, де притискати струну. Знаки кажуть, як зіграти звук. Тут ти вивчиш обидві форми: друковану й таку, як в інтернет-табулатурах.",
    "ur": "اعداد بتاتے ہیں کہ تار کہاں دبانا ہے۔ علامتیں بتاتی ہیں کہ سُر کیسے بجایا جائے۔ یہاں آپ دونوں شکلیں سیکھتے ہیں: چھپی ہوئی، اور وہ جو انٹرنیٹ ٹیب میں ہوتی ہے۔",
    "ar": "تخبرك الأرقام أين تضغط. وتخبرك العلامات كيف تُعزف النغمة. هنا تتعلّم الشكلين: المطبوع، وكما يظهر في تابلاتشر الإنترنت.",
    sv: "Siffror talar om var du ska sätta fingrarna. Tecken talar om hur du spelar tonen. Här lär du dig båda formerna: i tryck och som de ser ut i tabbar på nätet.",
    el: "Οι αριθμοί δείχνουν πού πιάνεις. Τα σύμβολα δείχνουν πώς παίζεις τη νότα. Εδώ μαθαίνεις και τις δύο μορφές: την έντυπη και αυτή του διαδικτύου.",
    fi: "Luvut kertovat, mihin asetat sormesi. Merkit kertovat, miten soitat sävelen. Täällä opit molemmat muodot: painetun ja sen, miltä merkit näyttävät nettitabulatuureissa.",
    pt: "Os números dizem onde tocar. Os sinais dizem como tocar a nota. Aqui você aprende as duas formas: a impressa e a das tablaturas da internet.",
    ja: "数字は押さえる場所を、記号は弾き方を示します。ここでは、印刷譜の形と、ネットのタブ譜での形の両方を覚えます。",
    ko: "숫자는 어디를 짚는지, 기호는 어떻게 연주하는지 알려 줘요. 여기서는 인쇄된 모양과 인터넷 타브의 모양을 모두 배워요.",
    hu: "A számok megmondják, hol fogj le. A jelek megmondják, hogyan szólaltasd meg a hangot. Itt mindkét formájukat megtanulod: a nyomtatottat és azt, ahogy az internetes tabokban állnak."
  }),
  sections: html({
    de: `
      <h3>So läuft eine Runde</h3>
      <ul class="article-steps-list">
        <li><strong>1. Lesen:</strong> Mal siehst du ein Zeichen und suchst die Bedeutung, mal ist es umgekehrt. <strong>Hinweis</strong> gibt dir einen Tipp.</li>
        <li><strong>2. Antworten:</strong> Danach steht der Name des Zeichens auf der Bühne, und du hörst, wie es klingt. Vorher würde beides die Lösung verraten.</li>
        <li><strong>3. Fehler:</strong> Du erfährst, zu welchem Zeichen deine Wahl gehört, und kannst es noch einmal versuchen. Beide kommen später wieder.</li>
      </ul>

      <h3>Stufe 1: Grundzeichen</h3>
      <ul class="article-steps-list">
        <li><strong>Leersaite</strong> <code>0</code>: Du spielst die Saite, ohne sie zu greifen.</li>
        <li><strong>Abgedämpfter Ton</strong> <code>x</code>: Die Greifhand berührt die Saite nur. Es klickt, ohne klaren Ton.</li>
        <li><strong>Zahlen übereinander:</strong> Alle Töne werden gleichzeitig angeschlagen.</li>
        <li><strong>Hammer-on</strong> <code>5h7</code>: Du schlägst nur den ersten Ton an. Für den zweiten schlägt ein Greiffinger auf die Saite.</li>
        <li><strong>Pull-off</strong> <code>7p5</code>: Du ziehst den Finger ab, und der tiefere Ton klingt.</li>
        <li><strong>Slide</strong> <code>5/7</code> und <code>7&#92;5</code>: Der Finger rutscht auf der Saite zur nächsten Zahl, hinauf oder hinunter.</li>
        <li><strong>Bending</strong> <code>7b8</code>: Du ziehst die Saite zur Seite, bis der Ton steigt.</li>
        <li><strong>Vibrato</strong> <code>7~</code>: Der Greiffinger bewegt die Saite leicht, der Ton bebt.</li>
      </ul>

      <h3>Stufe 2: Weitere Zeichen</h3>
      <ul class="article-steps-list">
        <li><strong>Halbton-Bending</strong> <code>7b8</code>: Der Pfeil trägt ½. Du ziehst einen Halbton hoch, so weit wie ein Bund.</li>
        <li><strong>Ganzton-Bending</strong> <code>7b9</code>: Der Pfeil trägt „full“. Du ziehst einen Ganzton hoch, so weit wie zwei Bünde.</li>
        <li><strong>Bending mit Release</strong> <code>7b9r7</code>: Du ziehst hoch und lässt die Saite wieder zurück.</li>
        <li><strong>Palm Mute</strong> <code>PM---</code>: Der Handballen liegt am Steg leicht auf den Saiten. Es klingt kurz und dumpf. Die Strichlinie zeigt, wie lange.</li>
        <li><strong>Let ring</strong> <code>let ring---</code>: Die Töne klingen weiter und überlappen sich.</li>
        <li><strong>Flageolett</strong> <code>&lt;12&gt;</code>: Du berührst die Saite genau über dem Bundstäbchen und drückst sie nicht herunter. Der Ton klingt hell wie eine Glocke.</li>
        <li><strong>Tapping</strong> <code>12t</code>: Ein Finger der Anschlagshand schlägt auf den Bund.</li>
        <li><strong>Triller</strong> <code>5tr7</code>: Du wechselst schnell zwischen zwei Tönen.</li>
        <li><strong>Abschlag</strong> <code>d</code>: Du schlägst nach unten an, zum Boden hin. Gedruckt ist das Zeichen eckig und unten offen.</li>
        <li><strong>Aufschlag</strong> <code>u</code>: Du schlägst nach oben an. Gedruckt sieht das Zeichen aus wie ein V.</li>
        <li><strong>Zahl in Klammern</strong> <code>(5)</code>: Der Ton klingt nur weiter, oder du spielst ihn leise. Was gemeint ist, steht in der Legende.</li>
      </ul>

      <h3>Stufe 3: Nach Gehör</h3>
      <ul class="article-steps-list">
        <li><strong>Hören:</strong> Alle Antworten beginnen auf demselben Bund. Hör genau hin und wähle das passende Zeichen.</li>
        <li><strong>Aufwärts:</strong> Beim Hammer-on springt der zweite Ton ohne Anschlag hoch, beim Slide rutscht er Bund für Bund, beim Bending steigt er ohne Stufen.</li>
        <li><strong>Abwärts:</strong> Hörst du ein zweites Zupfen? Dann sind es zwei Anschläge. Beim Pull-off springt der Ton direkt nach unten. Beim Slide hörst du kurz den Bund dazwischen.</li>
        <li><strong>Ein Ton:</strong> Bleibt er stehen, bebt er, oder steigt er um einen oder zwei Bünde?</li>
        <li><strong>Vergleichen:</strong> Nach einem Fehler spielst du mit <strong>Deine Wahl</strong> und <strong>Gesucht</strong> beide Klänge ab.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Keine feste Norm</h4>
        <p>Tabs sind nicht einheitlich. Dasselbe Zeichen kann anders aussehen oder etwas anderes heißen. Oft steht am Anfang oder Ende eine Legende, und die gilt.</p>
      </div>
    `,
    en: `
      <h3>How a round works</h3>
      <ul class="article-steps-list">
        <li><strong>1. Read:</strong> Sometimes you see a sign and look for its meaning, sometimes it is the other way round. <strong>Hint</strong> gives you a tip.</li>
        <li><strong>2. Answer:</strong> The stage then shows the name of the sign, and you hear what it sounds like. Before that, both would give the answer away.</li>
        <li><strong>3. Mistakes:</strong> You find out which sign your pick belongs to and can try again. Both come back later.</li>
      </ul>

      <h3>Level 1: Basic symbols</h3>
      <ul class="article-steps-list">
        <li><strong>Open string</strong> <code>0</code>: You play the string without fretting it.</li>
        <li><strong>Muted note</strong> <code>x</code>: The fretting hand only touches the string. You hear a click, not a clear note.</li>
        <li><strong>Stacked numbers:</strong> You pluck all the notes at the same time.</li>
        <li><strong>Hammer-on</strong> <code>5h7</code>: You pluck only the first note. For the second, a fretting finger strikes the string.</li>
        <li><strong>Pull-off</strong> <code>7p5</code>: You pull the finger off, and the lower note sounds.</li>
        <li><strong>Slide</strong> <code>5/7</code> and <code>7&#92;5</code>: The finger slides along the string to the next number, up or down.</li>
        <li><strong>Bend</strong> <code>7b8</code>: You push the string sideways until the pitch rises.</li>
        <li><strong>Vibrato</strong> <code>7~</code>: The fretting finger moves the string slightly, and the note wavers.</li>
      </ul>

      <h3>Level 2: More symbols</h3>
      <ul class="article-steps-list">
        <li><strong>Half-step bend</strong> <code>7b8</code>: The arrow says ½. You bend up by a half step, as far as one fret.</li>
        <li><strong>Whole-step bend</strong> <code>7b9</code>: The arrow says “full”. You bend up by a whole step, as far as two frets.</li>
        <li><strong>Bend and release</strong> <code>7b9r7</code>: You bend up and let the string back down.</li>
        <li><strong>Palm mute</strong> <code>PM---</code>: The side of your picking hand rests lightly on the strings at the bridge. The sound is short and muffled. The dashed line shows for how long.</li>
        <li><strong>Let ring</strong> <code>let ring---</code>: The notes keep sounding and overlap.</li>
        <li><strong>Natural harmonic</strong> <code>&lt;12&gt;</code>: You touch the string right above the fret wire without pressing it down. The note is bright, like a bell.</li>
        <li><strong>Tapping</strong> <code>12t</code>: A finger of the picking hand strikes the fret.</li>
        <li><strong>Trill</strong> <code>5tr7</code>: You switch quickly between two notes.</li>
        <li><strong>Downstroke</strong> <code>d</code>: You strike downwards, towards the floor. In print the sign is square and open at the bottom.</li>
        <li><strong>Upstroke</strong> <code>u</code>: You strike upwards. In print the sign looks like a V.</li>
        <li><strong>Number in brackets</strong> <code>(5)</code>: The note just keeps ringing, or you play it softly. The key in the tab tells you which.</li>
      </ul>

      <h3>Level 3: By ear</h3>
      <ul class="article-steps-list">
        <li><strong>Listen:</strong> All answers start on the same fret. Listen closely and choose the matching symbol.</li>
        <li><strong>Going up:</strong> With a hammer-on the second note jumps up without a pluck, with a slide it moves fret by fret, and with a bend it rises without steps.</li>
        <li><strong>Going down:</strong> Do you hear a second pluck? Then both notes are plucked. With a pull-off, the pitch drops straight down. With a slide, you briefly hear the fret in between.</li>
        <li><strong>One note:</strong> Does it stay, does it waver, or does it rise by one fret or two?</li>
        <li><strong>Compare:</strong> After a mistake, <strong>Your pick</strong> and <strong>Target</strong> play both sounds.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>No fixed standard</h4>
        <p>Tabs are not consistent. The same sign can look different or mean something else. There is often a key at the beginning or end, and that is what counts.</p>
      </div>
    `,
    fr: `
      <h3>Déroulement d’une série</h3>
      <ul class="article-steps-list">
        <li><strong>1. Lis :</strong> Tantôt tu vois un signe et tu cherches sa signification, tantôt c’est l’inverse. <strong>Indice</strong> te donne un conseil.</li>
        <li><strong>2. Réponds :</strong> Le nom du signe apparaît ensuite sur la scène et tu entends comment il sonne. Avant, les deux trahiraient la réponse.</li>
        <li><strong>3. Erreurs :</strong> Tu apprends à quel signe correspond ton choix et tu peux réessayer. Les deux reviennent plus tard.</li>
      </ul>

      <h3>Niveau 1 : signes de base</h3>
      <ul class="article-steps-list">
        <li><strong>Corde à vide</strong> <code>0</code> : Tu joues la corde sans appuyer dessus.</li>
        <li><strong>Note étouffée</strong> <code>x</code> : La main du manche ne fait qu’effleurer la corde. On entend un clic, sans note claire.</li>
        <li><strong>Chiffres superposés :</strong> Toutes les notes se jouent en même temps.</li>
        <li><strong>Hammer-on</strong> <code>5h7</code> : Tu ne joues que la première note. Pour la seconde, un doigt de la main du manche frappe la corde.</li>
        <li><strong>Pull-off</strong> <code>7p5</code> : Tu retires le doigt, et la note plus grave sonne.</li>
        <li><strong>Slide</strong> <code>5/7</code> et <code>7&#92;5</code> : Le doigt glisse sur la corde jusqu’au chiffre suivant, vers le haut ou vers le bas.</li>
        <li><strong>Bend</strong> <code>7b8</code> : Tu pousses la corde sur le côté jusqu’à ce que la note monte.</li>
        <li><strong>Vibrato</strong> <code>7~</code> : Le doigt qui appuie bouge légèrement la corde, la note ondule.</li>
      </ul>

      <h3>Niveau 2 : autres signes</h3>
      <ul class="article-steps-list">
        <li><strong>Bend d’un demi-ton</strong> <code>7b8</code> : La flèche porte ½. Tu montes d’un demi-ton, soit une case.</li>
        <li><strong>Bend d’un ton</strong> <code>7b9</code> : La flèche porte « full ». Tu montes d’un ton entier, soit deux cases.</li>
        <li><strong>Bend et release</strong> <code>7b9r7</code> : Tu pousses la corde, puis tu la laisses revenir.</li>
        <li><strong>Palm mute</strong> <code>PM---</code> : Le tranchant de la main repose légèrement sur les cordes, près du chevalet. Le son est court et mat. Les tirets montrent combien de temps.</li>
        <li><strong>Let ring</strong> <code>let ring---</code> : Les notes continuent de sonner et se chevauchent.</li>
        <li><strong>Harmonique naturelle</strong> <code>&lt;12&gt;</code> : Tu effleures la corde juste au-dessus de la frette, sans l’enfoncer. La note est claire comme une cloche.</li>
        <li><strong>Tapping</strong> <code>12t</code> : Un doigt de la main qui joue frappe la case.</li>
        <li><strong>Trille</strong> <code>5tr7</code> : Tu alternes rapidement entre deux notes.</li>
        <li><strong>Coup vers le bas</strong> <code>d</code> : Tu attaques la corde vers le bas, en direction du sol. Imprimé, le signe est carré et ouvert en bas.</li>
        <li><strong>Coup vers le haut</strong> <code>u</code> : Tu attaques la corde vers le haut. Imprimé, le signe ressemble à un V.</li>
        <li><strong>Chiffre entre parenthèses</strong> <code>(5)</code> : La note continue seulement de sonner, ou tu la joues doucement. La légende te dit ce qui s’applique.</li>
      </ul>

      <h3>Niveau 3 : à l’oreille</h3>
      <ul class="article-steps-list">
        <li><strong>Écoute :</strong> Toutes les réponses partent de la même frette. Écoute bien et choisis le signe qui convient.</li>
        <li><strong>En montant :</strong> Avec le hammer-on, la seconde note monte d’un coup sans nouvelle attaque. Avec le slide, elle glisse de frette en frette. Avec le bend, elle monte sans paliers.</li>
        <li><strong>En descendant :</strong> Tu entends une seconde attaque ? Les deux notes sont alors pincées. Avec le pull-off, la note descend d’un coup. Avec le slide, tu entends brièvement la note de la frette intermédiaire.</li>
        <li><strong>Une note :</strong> Reste-t-elle stable, ondule-t-elle, ou monte-t-elle d’une ou de deux cases ?</li>
        <li><strong>Compare :</strong> Après une erreur, <strong>Ton choix</strong> et <strong>Recherché</strong> jouent les deux sons.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Pas de norme fixe</h4>
        <p>Les tablatures ne sont pas uniformes. Le même signe peut avoir un autre aspect ou un autre sens. On trouve souvent une légende au début ou à la fin, et c’est elle qui compte.</p>
      </div>
    `,
    es: `
      <h3>Cómo es una ronda</h3>
      <ul class="article-steps-list">
        <li><strong>1. Lee:</strong> Unas veces ves un signo y buscas su significado; otras, al revés. <strong>Pista</strong> te da una ayuda.</li>
        <li><strong>2. Responde:</strong> Después aparece el nombre del signo en el escenario y oyes cómo suena. Antes, ambas cosas delatarían la solución.</li>
        <li><strong>3. Errores:</strong> Descubres a qué signo corresponde tu elección y puedes intentarlo otra vez. Los dos vuelven más tarde.</li>
      </ul>

      <h3>Nivel 1: signos básicos</h3>
      <ul class="article-steps-list">
        <li><strong>Cuerda al aire</strong> <code>0</code>: Tocas la cuerda sin pisarla.</li>
        <li><strong>Nota apagada</strong> <code>x</code>: La mano del mástil solo roza la cuerda. Se oye un clic, sin nota clara.</li>
        <li><strong>Números superpuestos:</strong> Todas las notas se tocan a la vez.</li>
        <li><strong>Hammer-on</strong> <code>5h7</code>: Solo pulsas la primera nota. Para la segunda, un dedo de la mano del mástil golpea la cuerda.</li>
        <li><strong>Pull-off</strong> <code>7p5</code>: Retiras el dedo y suena la nota más grave.</li>
        <li><strong>Slide</strong> <code>5/7</code> y <code>7&#92;5</code>: El dedo se desliza por la cuerda hasta el número siguiente, hacia arriba o hacia abajo.</li>
        <li><strong>Bend</strong> <code>7b8</code>: Empujas la cuerda hacia un lado hasta que la nota sube.</li>
        <li><strong>Vibrato</strong> <code>7~</code>: El dedo que pisa mueve ligeramente la cuerda y la nota ondula.</li>
      </ul>

      <h3>Nivel 2: más signos</h3>
      <ul class="article-steps-list">
        <li><strong>Bend de medio tono</strong> <code>7b8</code>: La flecha lleva ½. Subes un semitono, lo mismo que un traste.</li>
        <li><strong>Bend de un tono</strong> <code>7b9</code>: La flecha lleva «full». Subes un tono entero, lo mismo que dos trastes.</li>
        <li><strong>Bend y release</strong> <code>7b9r7</code>: Subes la cuerda y la dejas volver.</li>
        <li><strong>Palm mute</strong> <code>PM---</code>: El canto de la mano descansa suavemente sobre las cuerdas, junto al puente. Suena corto y apagado. La línea discontinua muestra cuánto dura.</li>
        <li><strong>Let ring</strong> <code>let ring---</code>: Las notas siguen sonando y se superponen.</li>
        <li><strong>Armónico natural</strong> <code>&lt;12&gt;</code>: Rozas la cuerda justo encima de la barra del traste, sin presionarla. La nota suena clara como una campana.</li>
        <li><strong>Tapping</strong> <code>12t</code>: Un dedo de la mano que pulsa golpea el traste.</li>
        <li><strong>Trino</strong> <code>5tr7</code>: Alternas rápido entre dos notas.</li>
        <li><strong>Púa hacia abajo</strong> <code>d</code>: Atacas la cuerda hacia abajo, hacia el suelo. Impreso, el signo es cuadrado y está abierto por abajo.</li>
        <li><strong>Púa hacia arriba</strong> <code>u</code>: Atacas la cuerda hacia arriba. Impreso, el signo parece una V.</li>
        <li><strong>Número entre paréntesis</strong> <code>(5)</code>: La nota solo sigue sonando, o la tocas suave. La leyenda te dice cuál de las dos vale.</li>
      </ul>

      <h3>Nivel 3: de oído</h3>
      <ul class="article-steps-list">
        <li><strong>Escucha:</strong> Todas las opciones empiezan en el mismo traste. Escucha con atención y elige el signo que encaja.</li>
        <li><strong>Al subir:</strong> En el hammer-on, la segunda nota sube de golpe sin otra pulsación. En el slide se desliza traste a traste. En el bend sube sin escalones.</li>
        <li><strong>Al bajar:</strong> ¿Oyes una segunda pulsación? Entonces se pulsan las dos notas. En el pull-off, la nota baja de golpe. En el slide oyes un instante la nota del traste intermedio.</li>
        <li><strong>Una nota:</strong> ¿Se mantiene, ondula o sube uno o dos trastes?</li>
        <li><strong>Compara:</strong> Después de un error, <strong>Tu elección</strong> y <strong>Buscada</strong> reproducen los dos sonidos.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Sin norma fija</h4>
        <p>Las tablaturas no son uniformes. El mismo signo puede verse distinto o significar otra cosa. A menudo hay una leyenda al principio o al final, y es la que vale.</p>
      </div>
    `,
    it: `
      <h3>Come si svolge un turno</h3>
      <ul class="article-steps-list">
        <li><strong>1. Leggi:</strong> A volte vedi un segno e cerchi il significato, a volte è il contrario. <strong>Indizio</strong> ti dà un suggerimento.</li>
        <li><strong>2. Rispondi:</strong> Poi il nome del segno appare sul palco e senti come suona. Prima, entrambi rivelerebbero la soluzione.</li>
        <li><strong>3. Errori:</strong> Scopri a quale segno appartiene la tua scelta e puoi riprovare. Entrambi ritornano più avanti.</li>
      </ul>

      <h3>Livello 1: segni di base</h3>
      <ul class="article-steps-list">
        <li><strong>Corda a vuoto</strong> <code>0</code>: Suoni la corda senza premerla.</li>
        <li><strong>Nota stoppata</strong> <code>x</code>: La mano sul manico sfiora soltanto la corda. Senti un clic, senza una nota chiara.</li>
        <li><strong>Numeri sovrapposti:</strong> Tutte le note si suonano insieme.</li>
        <li><strong>Hammer-on</strong> <code>5h7</code>: Pizzichi solo la prima nota. Per la seconda, un dito della mano sul manico batte sulla corda.</li>
        <li><strong>Pull-off</strong> <code>7p5</code>: Togli il dito e suona la nota più grave.</li>
        <li><strong>Slide</strong> <code>5/7</code> e <code>7&#92;5</code>: Il dito scivola sulla corda fino al numero successivo, verso l’alto o verso il basso.</li>
        <li><strong>Bend</strong> <code>7b8</code>: Spingi la corda di lato finché la nota sale.</li>
        <li><strong>Vibrato</strong> <code>7~</code>: Il dito che preme muove leggermente la corda e la nota oscilla.</li>
      </ul>

      <h3>Livello 2: altri segni</h3>
      <ul class="article-steps-list">
        <li><strong>Bend di un semitono</strong> <code>7b8</code>: La freccia porta ½. Sali di un semitono, quanto un tasto.</li>
        <li><strong>Bend di un tono</strong> <code>7b9</code>: La freccia porta «full». Sali di un tono intero, quanto due tasti.</li>
        <li><strong>Bend e release</strong> <code>7b9r7</code>: Tiri la corda e poi la lasci tornare.</li>
        <li><strong>Palm mute</strong> <code>PM---</code>: Il taglio della mano poggia leggermente sulle corde vicino al ponte. Il suono è breve e smorzato. La linea tratteggiata mostra per quanto tempo.</li>
        <li><strong>Let ring</strong> <code>let ring---</code>: Le note continuano a suonare e si sovrappongono.</li>
        <li><strong>Armonico naturale</strong> <code>&lt;12&gt;</code>: Sfiori la corda proprio sopra la barretta del tasto, senza premerla. La nota è limpida come una campana.</li>
        <li><strong>Tapping</strong> <code>12t</code>: Un dito della mano che plettra batte sul tasto.</li>
        <li><strong>Trillo</strong> <code>5tr7</code>: Alterni velocemente due note.</li>
        <li><strong>Pennata in giù</strong> <code>d</code>: Colpisci la corda verso il basso, verso il pavimento. Stampato, il segno è squadrato e aperto in basso.</li>
        <li><strong>Pennata in su</strong> <code>u</code>: Colpisci la corda verso l’alto. Stampato, il segno sembra una V.</li>
        <li><strong>Numero tra parentesi</strong> <code>(5)</code>: La nota continua soltanto a suonare, oppure la suoni piano. La legenda ti dice quale delle due vale.</li>
      </ul>

      <h3>Livello 3: a orecchio</h3>
      <ul class="article-steps-list">
        <li><strong>Ascolta:</strong> Tutte le risposte partono dallo stesso tasto. Ascolta bene e scegli il segno giusto.</li>
        <li><strong>In salita:</strong> Con l’hammer-on la seconda nota sale di colpo senza un nuovo pizzico. Con lo slide scivola tasto dopo tasto. Con il bend sale senza gradini.</li>
        <li><strong>In discesa:</strong> Senti un secondo pizzico? Allora entrambe le note sono pizzicate. Con il pull-off la nota scende di colpo. Con lo slide senti per un attimo la nota del tasto intermedio.</li>
        <li><strong>Una nota:</strong> Resta ferma, oscilla o sale di uno o due tasti?</li>
        <li><strong>Confronta:</strong> Dopo un errore, <strong>La tua scelta</strong> e <strong>Cercato</strong> riproducono i due suoni.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Nessuna norma fissa</h4>
        <p>Le tablature non sono uniformi. Lo stesso segno può avere un altro aspetto o un altro significato. Spesso all’inizio o alla fine c’è una legenda, ed è quella che vale.</p>
      </div>
    `,
    nl: `
      <h3>Zo verloopt een ronde</h3>
      <ul class="article-steps-list">
        <li><strong>1. Lezen:</strong> Soms zie je een teken en zoek je de betekenis, soms is het andersom. <strong>Hint</strong> geeft je een tip.</li>
        <li><strong>2. Antwoorden:</strong> Het podium toont dan de naam van het teken en je hoort hoe het klinkt. Vooraf zou dat allebei de oplossing verraden.</li>
        <li><strong>3. Fouten:</strong> Je krijgt te zien bij welk teken jouw keuze hoort en kunt het opnieuw proberen. Beide komen later terug.</li>
      </ul>

      <h3>Niveau 1: Basistekens</h3>
      <ul class="article-steps-list">
        <li><strong>Losse snaar</strong> <code>0</code>: Je speelt de snaar zonder deze in te drukken.</li>
        <li><strong>Gedempte toon</strong> <code>x</code>: De greephand raakt de snaar alleen maar aan. Je hoort een klik, geen duidelijke toon.</li>
        <li><strong>Cijfers boven elkaar:</strong> Je slaat alle tonen tegelijkertijd aan.</li>
        <li><strong>Hammer-on</strong> <code>5h7</code>: Je slaat alleen de eerste toon aan. Voor de tweede hamert een vinger op de hals op de snaar.</li>
        <li><strong>Pull-off</strong> <code>7p5</code>: Je trekt de vinger weg en de lagere toon klinkt.</li>
        <li><strong>Slide</strong> <code>5/7</code> en <code>7&#92;5</code>: De vinger glijdt over de snaar naar het volgende cijfer, omhoog of omlaag.</li>
        <li><strong>Bend</strong> <code>7b8</code>: Je drukt de snaar opzij totdat de toonhoogte stijgt.</li>
        <li><strong>Vibrato</strong> <code>7~</code>: De vinger op de toets beweegt de snaar lichtjes en de toon trilt.</li>
      </ul>

      <h3>Niveau 2: Meer tekens</h3>
      <ul class="article-steps-list">
        <li><strong>Halvetoons-bend</strong> <code>7b8</code>: Bij de pijl staat ½. Je drukt een halve toon omhoog, net zo ver als één fret.</li>
        <li><strong>Heletoons-bend</strong> <code>7b9</code>: Bij de pijl staat “full”. Je drukt een hele toon omhoog, net zo ver als twee frets.</li>
        <li><strong>Bend en release</strong> <code>7b9r7</code>: Je drukt omhoog en laat de snaar weer terugzakken.</li>
        <li><strong>Palm mute</strong> <code>PM---</code>: De zijkant van je aanslaghand rust lichtjes op de snaren bij de brug. De klank is kort en gedempt. De stippellijn geeft aan hoe lang.</li>
        <li><strong>Let ring</strong> <code>let ring---</code>: De tonen blijven doorklinken en overlappen elkaar.</li>
        <li><strong>Flageolet</strong> <code>&lt;12&gt;</code>: Je raakt de snaar precies boven het fretdraadje aan zonder deze in te drukken. De toon klinkt helder als een belletje.</li>
        <li><strong>Tapping</strong> <code>12t</code>: Een vinger van de aanslaghand tikt op de fret.</li>
        <li><strong>Triller</strong> <code>5tr7</code>: Je wisselt snel tussen twee tonen.</li>
        <li><strong>Neerslag</strong> <code>d</code>: Je slaat omlaag aan, richting de vloer. In drukwerk is het teken hoekig en aan de onderkant open.</li>
        <li><strong>Opslag</strong> <code>u</code>: Je slaat omhoog aan. In drukwerk ziet het teken eruit als een V.</li>
        <li><strong>Cijfer tussen haakjes</strong> <code>(5)</code>: De toon klinkt alleen maar door, of je speelt hem zacht. De legenda in de tab vertelt wat er bedoeld wordt.</li>
      </ul>

      <h3>Niveau 3: Op gehoor</h3>
      <ul class="article-steps-list">
        <li><strong>Luisteren:</strong> Alle antwoorden beginnen op dezelfde fret. Luister goed en kies het bijpassende teken.</li>
        <li><strong>Omhoog:</strong> Bij een hammer-on springt de tweede toon zonder aanslag omhoog, bij een slide glijdt hij fret voor fret en bij een bend stijgt hij traploos.</li>
        <li><strong>Omlaag:</strong> Hoor je een tweede aanslag? Dan zijn beide tonen aangeslagen. Bij een pull-off springt de toon meteen omlaag. Bij een slide hoor je even de toon van de fret ertussen.</li>
        <li><strong>Eén toon:</strong> Blijft hij stabiel, trilt hij, of stijgt hij één of twee frets?</li>
        <li><strong>Vergelijken:</strong> Na een fout speel je met <strong>Jouw keuze</strong> en <strong>Gezocht</strong> beide klanken af.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Geen vaste norm</h4>
        <p>Tabs zijn niet uniform. Hetzelfde teken kan er anders uitzien of iets anders betekenen. Vaak staat er aan het begin of einde een legenda, en die is bepalend.</p>
      </div>
    `,
    da: `
      <h3>Sådan går en runde</h3>
      <ul class="article-steps-list">
        <li><strong>1. Læse:</strong> Nogle gange ser du et tegn og leder efter betydningen, anden gange er det omvendt. <strong>Hint</strong> giver dig et tip.</li>
        <li><strong>2. Svare:</strong> Bagefter står navnet på tegnet på scenen, og du hører hvordan det lyder. På forhånd ville begge dele afsløret løsningen.</li>
        <li><strong>3. Fejl:</strong> Du får vide hvilket tegn dit valg hører til, og kan prøve én gang til. Begge kommer tilbage senere.</li>
      </ul>

      <h3>Niveau 1: Grundtegn</h3>
      <ul class="article-steps-list">
        <li><strong>Åben streng</strong> <code>0</code>: Du spiller strengen uden at trykke den ned.</li>
        <li><strong>Dæmpet tone</strong> <code>x</code>: Gribehånden kun berører strengen. Det klikker, uden klar tone.</li>
        <li><strong>Tal oven på hinanden:</strong> Alle toner slås an samtidig.</li>
        <li><strong>Hammer-on</strong> <code>5h7</code>: Du slår kun an den første tone. For den anden slår en gribefinger ned på strengen.</li>
        <li><strong>Pull-off</strong> <code>7p5</code>: Du trækker fingeren af, og den dybere tone klinger.</li>
        <li><strong>Slide</strong> <code>5/7</code> og <code>7&#92;5</code>: Fingeren glider langs strengen til næste tal, op eller ned.</li>
        <li><strong>Bending</strong> <code>7b8</code>: Du trækker strengen til siden til tonen stiger.</li>
        <li><strong>Vibrato</strong> <code>7~</code>: Gribefingeren bevæger strengen let, så tonen dirrer.</li>
      </ul>

      <h3>Niveau 2: Flere tegn</h3>
      <ul class="article-steps-list">
        <li><strong>Halvtone-bend</strong> <code>7b8</code>: Pilen bærer ½. Du bender én halvtone op, så langt som ét bånd.</li>
        <li><strong>Heltone-bend</strong> <code>7b9</code>: Pilen bærer »fuld«. Du bender én heltone op, så langt som to bånd.</li>
        <li><strong>Bend med release</strong> <code>7b9r7</code>: Du bender op og slipper strengen tilbage igen.</li>
        <li><strong>Palm mute</strong> <code>PM---</code>: Håndryggen ligger let på strengene ved stolen. Det lyder kort og dæmpet. Den stiplede linje viser hvor længe.</li>
        <li><strong>Let ring</strong> <code>let ring---</code>: Tonerne klinger videre og overlapper hinanden.</li>
        <li><strong>Flageolet</strong> <code>&lt;12&gt;</code>: Du berører strengen lige over båndstaven uden at trykke den ned. Tonen klinger lyst som en klokke.</li>
        <li><strong>Tapping</strong> <code>12t</code>: En finger på anslagshånden slår ned på båndet.</li>
        <li><strong>Trille</strong> <code>5tr7</code>: Du veksler hurtigt mellem to toner.</li>
        <li><strong>Nedslag</strong> <code>d</code>: Du slår an nedad, mod gulvet. På tryk er tegnet kantede og åbent nederst.</li>
        <li><strong>Opslag</strong> <code>u</code>: Du slår an opad. På tryk ser tegnet ud som en V.</li>
        <li><strong>Tal i parentes</strong> <code>(5)</code>: Tonen klinger kun videre, eller du spiller den svagt. Hvad der menes, står i tegnforklaringen.</li>
      </ul>

      <h3>Niveau 3: Efter gehør</h3>
      <ul class="article-steps-list">
        <li><strong>Lyt:</strong> Alle svar begynder på samme bånd. Lyt nøje og vælg tegnet som passer.</li>
        <li><strong>Opad:</strong> Ved hammer-on hopper den anden tone op uden nyt anslag, ved slide glider den bånd for bånd, og ved bend stiger den trinløst.</li>
        <li><strong>Nedad:</strong> Hører du et nyt anslag? Så er begge toner slået an. Ved pull-off hopper tonen lige ned. Ved slide hører du kort tonen på båndet imellem.</li>
        <li><strong>Én tone:</strong> Bliver den stående, dirrer den, eller stiger den med ét eller to bånd?</li>
        <li><strong>Sammenligne:</strong> Efter en fejl spiller du af begge lydene med <strong>Dit valg</strong> og <strong>Facit</strong>.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Ingen fast norm</h4>
        <p>Tabs er ikke ensartede. Det samme tegn kan se anderledes ud eller betyde noget andet. Ofte står der en tegnforklaring i starten eller slutningen, og den gælder.</p>
      </div>
    `,
    no: `
      <h3>Slik går en runde</h3>
      <ul class="article-steps-list">
        <li><strong>1. Lese:</strong> Noen ganger ser du et tegn og leter etter betydningen, andre ganger er det omvendt. <strong>Hint</strong> gir deg et tips.</li>
        <li><strong>2. Svare:</strong> Etterpå står navnet på tegnet på scenen, og du hører hvordan det låter. På forhånd ville begge deler røpet løsningen.</li>
        <li><strong>3. Feil:</strong> Du får vite hvilket tegn valget ditt hører til, og kan prøve én gang til. Begge kommer tilbake senere.</li>
      </ul>

      <h3>Nivå 1: Grunntegn</h3>
      <ul class="article-steps-list">
        <li><strong>Åpen streng</strong> <code>0</code>: Du spiller strengen uten å trykke den ned.</li>
        <li><strong>Dempet tone</strong> <code>x</code>: Grepshånden bare berører strengen. Det klikker, uten klar tone.</li>
        <li><strong>Tall oppå hverandre:</strong> Alle toner slås an samtidig.</li>
        <li><strong>Hammer-on</strong> <code>5h7</code>: Du slår bare an den første tonen. For den andre slår en grepsfinger ned på strengen.</li>
        <li><strong>Pull-off</strong> <code>7p5</code>: Du trekker fingeren av, og den dypere tonen klinger.</li>
        <li><strong>Slide</strong> <code>5/7</code> og <code>7&#92;5</code>: Fingeren glir langs strengen til neste tall, opp eller ned.</li>
        <li><strong>Bending</strong> <code>7b8</code>: Du drar strengen til siden til tonen stiger.</li>
        <li><strong>Vibrato</strong> <code>7~</code>: Grepsfingeren beveger strengen lett, så tonen dirrer.</li>
      </ul>

      <h3>Nivå 2: Flere tegn</h3>
      <ul class="article-steps-list">
        <li><strong>Halvtone-bend</strong> <code>7b8</code>: Pilen bærer ½. Du bender én halvtone opp, så langt som ett bånd.</li>
        <li><strong>Heltone-bend</strong> <code>7b9</code>: Pilen bærer «full». Du bender én heltone opp, så langt som to bånd.</li>
        <li><strong>Bend med release</strong> <code>7b9r7</code>: Du bender opp og slipper strengen tilbake igjen.</li>
        <li><strong>Palm mute</strong> <code>PM---</code>: Håndbaken ligger lett på strengene ved stolen. Det låter kort og dempet. Den stiplede linjen viser hvor lenge.</li>
        <li><strong>Let ring</strong> <code>let ring---</code>: Tonene klinger videre og overlapper hverandre.</li>
        <li><strong>Flageolett</strong> <code>&lt;12&gt;</code>: Du berører strengen rett over båndstaven uten å trykke den ned. Tonen klinger lyst som en klokke.</li>
        <li><strong>Tapping</strong> <code>12t</code>: En finger på anslagshånden slår ned på båndet.</li>
        <li><strong>Trille</strong> <code>5tr7</code>: Du veksler raskt mellom to toner.</li>
        <li><strong>Nedslag</strong> <code>d</code>: Du slår an nedover, mot gulvet. På trykk er tegnet kantete og åpent nederst.</li>
        <li><strong>Oppslag</strong> <code>u</code>: Du slår an oppover. På trykk ser tegnet ut som en V.</li>
        <li><strong>Tall i parentes</strong> <code>(5)</code>: Tonen klinger bare videre, eller du spiller den svakt. Hva som menes, står i tegnforklaringen.</li>
      </ul>

      <h3>Nivå 3: Etter gehør</h3>
      <ul class="article-steps-list">
        <li><strong>Lytt:</strong> Alle svar begynner på samme bånd. Lytt nøye og velg tegnet som passer.</li>
        <li><strong>Oppover:</strong> Ved hammer-on hopper den andre tonen opp uten nytt anslag, ved slide glir den bånd for bånd, og ved bend stiger den trinnløst.</li>
        <li><strong>Nedover:</strong> Hører du et nytt anslag? Da er begge tonene slått an. Ved pull-off hopper tonen rett ned. Ved slide hører du kort tonen på båndet imellom.</li>
        <li><strong>Én tone:</strong> Blir den stående, dirrer den, eller stiger den med ett eller to bånd?</li>
        <li><strong>Sammenligne:</strong> Etter en feil spiller du av begge lydene med <strong>Ditt valg</strong> og <strong>Fasit</strong>.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Ingen fast norm</h4>
        <p>Tabs er ikke ensartede. Det samme tegnet kan se annerledes ut eller bety noe annet. Ofte står det en tegnforklaring i starten eller slutten, og den gjelder.</p>
      </div>
    `,
    pl: `
      <h3>Jak przebiega runda</h3>
      <ul class="article-steps-list">
        <li><strong>1. Przeczytaj:</strong> Raz widzisz znak i szukasz jego znaczenia, innym razem jest odwrotnie. <strong>Podpowiedź</strong> daje ci wskazówkę.</li>
        <li><strong>2. Odpowiedz:</strong> Potem na scenie pojawia się nazwa znaku i słyszysz, jak on brzmi. Wcześniej jedno i drugie zdradziłoby rozwiązanie.</li>
        <li><strong>3. Błędy:</strong> Dowiadujesz się, do którego znaku należy twój wybór, i możesz spróbować jeszcze raz. Oba wrócą później.</li>
      </ul>

      <h3>Poziom 1: znaki podstawowe</h3>
      <ul class="article-steps-list">
        <li><strong>Pusta struna</strong> <code>0</code>: Grasz strunę bez przyciskania.</li>
        <li><strong>Stłumiony dźwięk</strong> <code>x</code>: Dłoń na gryfie tylko dotyka struny. Słychać kliknięcie, bez wyraźnego dźwięku.</li>
        <li><strong>Liczby jedna nad drugą:</strong> Wszystkie dźwięki grasz jednocześnie.</li>
        <li><strong>Hammer-on</strong> <code>5h7</code>: Uderzasz tylko pierwszy dźwięk. Drugi powstaje, gdy palec na gryfie uderza w strunę.</li>
        <li><strong>Pull-off</strong> <code>7p5</code>: Odrywasz palec i brzmi niższy dźwięk.</li>
        <li><strong>Slide</strong> <code>5/7</code> i <code>7&#92;5</code>: Palec ślizga się po strunie do następnej liczby, w górę albo w dół.</li>
        <li><strong>Bend</strong> <code>7b8</code>: Podciągasz strunę w bok, aż dźwięk się podniesie.</li>
        <li><strong>Vibrato</strong> <code>7~</code>: Palec na gryfie lekko porusza struną i dźwięk faluje.</li>
      </ul>

      <h3>Poziom 2: kolejne znaki</h3>
      <ul class="article-steps-list">
        <li><strong>Bend o półton</strong> <code>7b8</code>: Przy strzałce stoi ½. Podciągasz o półton, czyli tyle, co jeden próg.</li>
        <li><strong>Bend o cały ton</strong> <code>7b9</code>: Przy strzałce stoi „full”. Podciągasz o cały ton, czyli tyle, co dwa progi.</li>
        <li><strong>Bend i release</strong> <code>7b9r7</code>: Podciągasz strunę i puszczasz ją z powrotem.</li>
        <li><strong>Palm mute</strong> <code>PM---</code>: Krawędź dłoni leży lekko na strunach przy mostku. Brzmi to krótko i głucho. Linia przerywana pokazuje, jak długo.</li>
        <li><strong>Let ring</strong> <code>let ring---</code>: Dźwięki brzmią dalej i nakładają się na siebie.</li>
        <li><strong>Flażolet naturalny</strong> <code>&lt;12&gt;</code>: Dotykasz struny dokładnie nad progiem i nie dociskasz jej. Dźwięk jest jasny jak dzwonek.</li>
        <li><strong>Tapping</strong> <code>12t</code>: Palec dłoni uderzającej struny stuka w próg.</li>
        <li><strong>Tryl</strong> <code>5tr7</code>: Szybko zmieniasz dwa dźwięki.</li>
        <li><strong>Uderzenie w dół</strong> <code>d</code>: Uderzasz strunę w dół, w stronę podłogi. W druku znak jest kanciasty i otwarty u dołu.</li>
        <li><strong>Uderzenie w górę</strong> <code>u</code>: Uderzasz strunę w górę. W druku znak wygląda jak V.</li>
        <li><strong>Liczba w nawiasie</strong> <code>(5)</code>: Dźwięk tylko brzmi dalej albo grasz go cicho. Co z tego obowiązuje, mówi legenda.</li>
      </ul>

      <h3>Poziom 3: ze słuchu</h3>
      <ul class="article-steps-list">
        <li><strong>Słuchaj:</strong> Wszystkie odpowiedzi zaczynają się na tym samym progu. Posłuchaj uważnie i wybierz pasujący znak.</li>
        <li><strong>W górę:</strong> Przy hammer-on drugi dźwięk przeskakuje w górę bez ponownego szarpnięcia struny. Przy slide przesuwa się próg po progu, a przy bendzie wznosi się płynnie.</li>
        <li><strong>W dół:</strong> Słyszysz drugie szarpnięcie? W takim razie struna została szarpnięta dwa razy. Przy pull-off dźwięk od razu przeskakuje w dół. Przy slide przez chwilę słychać dźwięk z pośredniego progu.</li>
        <li><strong>Jeden dźwięk:</strong> Stoi w miejscu, faluje, czy podnosi się o jeden albo dwa progi?</li>
        <li><strong>Porównaj:</strong> Po błędzie <strong>Twój wybór</strong> i <strong>Szukane</strong> odtwarzają oba brzmienia.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Brak stałej normy</h4>
        <p>Tabulatury nie są jednolite. Ten sam znak może wyglądać inaczej albo znaczyć coś innego. Na początku lub na końcu często jest legenda i to ona obowiązuje.</p>
      </div>
    `,
    cs: `
      <h3>Jak probíhá kolo</h3>
      <ul class="article-steps-list">
        <li><strong>1. Čti:</strong> Jednou vidíš značku a hledáš význam, jindy je to naopak. <strong>Nápověda</strong> ti poradí.</li>
        <li><strong>2. Odpověz:</strong> Potom se na obrazovce ukáže název značky a uslyšíš, jak zní. Předem by obojí prozradilo řešení.</li>
        <li><strong>3. Chyba:</strong> Dozvíš se, ke které značce tvá volba patří, a můžeš to zkusit ještě jednou. Obě se později vrátí.</li>
      </ul>

      <h3>Úroveň 1: Základní značky</h3>
      <ul class="article-steps-list">
        <li><strong>Prázdná struna</strong> <code>0</code>: Zahraješ strunu bez hmatu.</li>
        <li><strong>Zatlumený tón</strong> <code>x</code>: Levá ruka se struny jen dotýká. Ozve se cvaknutí bez jasného tónu.</li>
        <li><strong>Čísla nad sebou:</strong> Všechny tóny zahraješ současně.</li>
        <li><strong>Hammer-on</strong> <code>5h7</code>: Brnkneš jen první tón. Druhý zazní, když prst levé ruky udeří na strunu.</li>
        <li><strong>Pull-off</strong> <code>7p5</code>: Odtáhneš prst a zazní nižší tón.</li>
        <li><strong>Slide</strong> <code>5/7</code> a <code>7&#92;5</code>: Prst klouže po struně na další číslo, nahoru nebo dolů.</li>
        <li><strong>Bending</strong> <code>7b8</code>: Vytahuješ strunu do strany, dokud tón nestoupne.</li>
        <li><strong>Vibrato</strong> <code>7~</code>: Prst levé ruky strunou lehce pohybuje, tón se chvěje.</li>
      </ul>

      <h3>Úroveň 2: Další značky</h3>
      <ul class="article-steps-list">
        <li><strong>Půltónový bending</strong> <code>7b8</code>: U šipky je ½. Vytáhneš strunu o půltón, tedy o jeden pražec.</li>
        <li><strong>Celotónový bending</strong> <code>7b9</code>: U šipky je „full“. Vytáhneš strunu o celý tón, tedy o dva pražce.</li>
        <li><strong>Bending s návratem (release)</strong> <code>7b9r7</code>: Vytáhneš strunu nahoru a zase ji vrátíš.</li>
        <li><strong>Palm mute</strong> <code>PM---</code>: Hrana dlaně leží u kobylky lehce na strunách. Zní to krátce a tlumeně. Čárkovaná čára ukazuje, jak dlouho.</li>
        <li><strong>Let ring</strong> <code>let ring---</code>: Tóny znějí dál a překrývají se.</li>
        <li><strong>Flažolet</strong> <code>&lt;12&gt;</code>: Dotkneš se struny přesně nad pražcem a netiskneš ji dolů. Tón zní jasně jako zvonek.</li>
        <li><strong>Tapping</strong> <code>12t</code>: Na pražec udeří prst pravé ruky.</li>
        <li><strong>Trylek</strong> <code>5tr7</code>: Rychle střídáš dva tóny.</li>
        <li><strong>Úder dolů</strong> <code>d</code>: Hraješ směrem dolů, k zemi. Tištěná značka je hranatá a dole otevřená.</li>
        <li><strong>Úder nahoru</strong> <code>u</code>: Hraješ směrem nahoru. Tištěná značka vypadá jako V.</li>
        <li><strong>Číslo v závorce</strong> <code>(5)</code>: Tón jen doznívá, nebo ho zahraješ slabě. Co přesně to znamená, stojí v legendě.</li>
      </ul>

      <h3>Úroveň 3: Podle sluchu</h3>
      <ul class="article-steps-list">
        <li><strong>Poslouchej:</strong> Všechny odpovědi začínají na stejném pražci. Poslouchej pozorně a zvol správnou značku.</li>
        <li><strong>Nahoru:</strong> U hammer-onu druhý tón vyskočí bez brnknutí, u slidu klouže pražec po pražci, u bendingu stoupá bez stupňů.</li>
        <li><strong>Dolů:</strong> Slyšíš druhé brnknutí? Potom jsou to dva úhozy. U pull-offu skočí tón přímo dolů. U slidu krátce uslyšíš pražec mezi tím.</li>
        <li><strong>Jeden tón:</strong> Zůstává stát, chvěje se, nebo stoupne o jeden či dva pražce?</li>
        <li><strong>Porovnej:</strong> Po chybě si přes <strong>Tvoje volba</strong> a <strong>Hledá se</strong> přehraješ oba zvuky.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Žádná pevná norma</h4>
        <p>Tabulatury nejsou jednotné. Stejná značka může vypadat jinak nebo znamenat něco jiného. Na začátku nebo na konci bývá legenda, a ta platí.</p>
      </div>
    `,
    tr: `
      <h3>Bir tur nasıl ilerler?</h3>
      <ul class="article-steps-list">
        <li><strong>1. Oku:</strong> Bazen bir işaret görür ve anlamını ararsın, bazen de tam tersi olur. <strong>İpucu</strong> sana yardımcı olur.</li>
        <li><strong>2. Cevapla:</strong> Ardından işaretin adı sahnede görünür ve nasıl duyulduğunu işitirsin. Daha önce ikisi de cevabı ele verirdi.</li>
        <li><strong>3. Hatalar:</strong> Seçiminin hangi işarete ait olduğunu öğrenirsin ve yeniden deneyebilirsin. İkisi de daha sonra yeniden gelir.</li>
      </ul>

      <h3>Seviye 1: Temel işaretler</h3>
      <ul class="article-steps-list">
        <li><strong>Boş tel</strong> <code>0</code>: Teli, üzerine basmadan çalarsın.</li>
        <li><strong>Susturulmuş ses</strong> <code>x</code>: Saptaki el tele yalnızca dokunur. Net bir ses değil, tık sesi duyulur.</li>
        <li><strong>Üst üste sayılar:</strong> Bütün sesler aynı anda çalınır.</li>
        <li><strong>Hammer-on</strong> <code>5h7</code>: Yalnızca ilk sesi çalarsın. İkincisi için saptaki elin bir parmağı tele vurur.</li>
        <li><strong>Pull-off</strong> <code>7p5</code>: Parmağını çekip kaldırırsın ve daha pes ses tınlar.</li>
        <li><strong>Slide</strong> <code>5/7</code> ve <code>7&#92;5</code>: Parmak tel üzerinde sonraki sayıya kayar, yukarı ya da aşağı.</li>
        <li><strong>Bend</strong> <code>7b8</code>: Ses tizleşene kadar teli yana doğru itersin.</li>
        <li><strong>Vibrato</strong> <code>7~</code>: Basan parmak teli hafifçe oynatır, ses dalgalanır.</li>
      </ul>

      <h3>Seviye 2: Diğer işaretler</h3>
      <ul class="article-steps-list">
        <li><strong>Yarım ses bend</strong> <code>7b8</code>: Okun üstünde ½ yazar. Yarım ses yukarı itersin, yani bir perde kadar.</li>
        <li><strong>Tam ses bend</strong> <code>7b9</code>: Okun üstünde “full” yazar. Tam ses yukarı itersin, yani iki perde kadar.</li>
        <li><strong>Bend ve release</strong> <code>7b9r7</code>: Teli iter ve yeniden geri bırakırsın.</li>
        <li><strong>Palm mute</strong> <code>PM---</code>: Elinin kenarı köprünün yanında tellere hafifçe dayanır. Ses kısa ve boğuk çıkar. Kesik çizgi ne kadar sürdüğünü gösterir.</li>
        <li><strong>Let ring</strong> <code>let ring---</code>: Sesler tınlamaya devam eder ve üst üste biner.</li>
        <li><strong>Doğal flajöle</strong> <code>&lt;12&gt;</code>: Tele tam perde telinin üstünde dokunur, aşağı bastırmazsın. Ses çan gibi parlak çıkar.</li>
        <li><strong>Tapping</strong> <code>12t</code>: Vuran elin bir parmağı perdeye vurur.</li>
        <li><strong>Tril</strong> <code>5tr7</code>: İki ses arasında hızla gidip gelirsin.</li>
        <li><strong>Aşağı vuruş</strong> <code>d</code>: Tele aşağı, yere doğru vurursun. Basılı işaret köşelidir ve altı açıktır.</li>
        <li><strong>Yukarı vuruş</strong> <code>u</code>: Tele yukarı doğru vurursun. Basılı işaret V harfine benzer.</li>
        <li><strong>Parantez içinde sayı</strong> <code>(5)</code>: Ses yalnızca tınlamaya devam eder ya da onu hafif çalarsın. Hangisinin geçerli olduğunu işaret açıklaması söyler.</li>
      </ul>

      <h3>Seviye 3: Kulaktan</h3>
      <ul class="article-steps-list">
        <li><strong>Dinle:</strong> Tüm seçenekler aynı perdede başlar. Dikkatle dinle ve uygun işareti seç.</li>
        <li><strong>Çıkarken:</strong> Hammer-on’da ikinci ses yeni bir vuruş olmadan yukarı sıçrar. Slide’da perde perde kayar. Bend’de kesintisiz yükselir.</li>
        <li><strong>İnerken:</strong> İkinci bir vuruş duyuyor musun? O zaman iki ses için de tele ayrı ayrı vuruluyor. Pull-off’ta ses doğrudan aşağı sıçrar. Slide’da aradaki perdenin sesini kısa süre duyarsın.</li>
        <li><strong>Tek ses:</strong> Sabit mi kalıyor, dalgalanıyor mu, yoksa bir ya da iki perde yükseliyor mu?</li>
        <li><strong>Karşılaştır:</strong> Bir hatadan sonra <strong>Seçimin</strong> ve <strong>Aranan</strong> iki sesi de çalar.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Kesin bir kural yok</h4>
        <p>Tablar tek tip değildir. Aynı işaret farklı görünebilir ya da başka bir anlama gelebilir. Çoğu zaman başta ya da sonda bir işaret açıklaması bulunur ve geçerli olan odur.</p>
      </div>
    `,
    uk: `
      <h3>Як проходить раунд</h3>
      <ul class="article-steps-list">
        <li><strong>1. Читай:</strong> Іноді ти бачиш знак і шукаєш його значення, а іноді навпаки. <strong>Підказка</strong> дає пораду.</li>
        <li><strong>2. Відповідай:</strong> Після цього на сцені з’являється назва знака, і ти чуєш, як він звучить. Раніше і те, і те видало б відповідь.</li>
        <li><strong>3. Помилки:</strong> Ти дізнаєшся, якому знаку відповідає твій вибір, і можеш спробувати ще раз. Обидва повернуться пізніше.</li>
      </ul>

      <h3>Рівень 1: основні знаки</h3>
      <ul class="article-steps-list">
        <li><strong>Відкрита струна</strong> <code>0</code>: Ти граєш струну, не притискаючи її.</li>
        <li><strong>Приглушений звук</strong> <code>x</code>: Рука на грифі лише торкається струни. Чути клацання без чіткого звуку.</li>
        <li><strong>Цифри одна над одною:</strong> Усі звуки граються одночасно.</li>
        <li><strong>Hammer-on</strong> <code>5h7</code>: Ти щипаєш лише перший звук. Для другого палець на грифі вдаряє по струні.</li>
        <li><strong>Pull-off</strong> <code>7p5</code>: Ти зриваєш палець, і звучить нижчий звук.</li>
        <li><strong>Slide</strong> <code>5/7</code> і <code>7&#92;5</code>: Палець ковзає струною до наступної цифри, вгору або вниз.</li>
        <li><strong>Бенд</strong> <code>7b8</code>: Ти відтягуєш струну вбік, доки звук не стане вищим.</li>
        <li><strong>Вібрато</strong> <code>7~</code>: Палець на грифі злегка рухає струну, і звук коливається.</li>
      </ul>

      <h3>Рівень 2: інші знаки</h3>
      <ul class="article-steps-list">
        <li><strong>Бенд на півтон</strong> <code>7b8</code>: Біля стрілки стоїть ½. Ти підтягуєш на півтон, тобто на один лад.</li>
        <li><strong>Бенд на цілий тон</strong> <code>7b9</code>: Біля стрілки стоїть «full». Ти підтягуєш на цілий тон, тобто на два лади.</li>
        <li><strong>Бенд із release</strong> <code>7b9r7</code>: Ти підтягуєш струну й відпускаєш її назад.</li>
        <li><strong>Palm mute</strong> <code>PM---</code>: Ребро долоні злегка лежить на струнах біля підставки. Звук короткий і глухий. Пунктир показує, як довго.</li>
        <li><strong>Let ring</strong> <code>let ring---</code>: Звуки тривають далі й накладаються один на одного.</li>
        <li><strong>Натуральний флажолет</strong> <code>&lt;12&gt;</code>: Ти торкаєшся струни точно над порожком і не притискаєш її. Звук ясний, наче дзвіночок.</li>
        <li><strong>Теппінг</strong> <code>12t</code>: Палець руки, що б’є по струнах, ударяє по ладу.</li>
        <li><strong>Трель</strong> <code>5tr7</code>: Ти швидко чергуєш два звуки.</li>
        <li><strong>Удар униз</strong> <code>d</code>: Ти вдаряєш по струні вниз, у бік підлоги. У друці знак квадратний і відкритий знизу.</li>
        <li><strong>Удар угору</strong> <code>u</code>: Ти вдаряєш по струні вгору. У друці знак схожий на V.</li>
        <li><strong>Цифра в дужках</strong> <code>(5)</code>: Звук лише триває далі, або ти граєш його тихо. Що саме мається на увазі, каже пояснення знаків.</li>
      </ul>

      <h3>Рівень 3: на слух</h3>
      <ul class="article-steps-list">
        <li><strong>Слухай:</strong> Усі варіанти починаються на тому самому ладу. Уважно послухай і вибери відповідний знак.</li>
        <li><strong>Угору:</strong> Під час hammer-on другий звук стрибає вгору без нового щипка. Під час слайду він ковзає лад за ладом, а під час бенду підвищується плавно, без сходинок.</li>
        <li><strong>Униз:</strong> Чуєш другий щипок? Отже, струну защипнули двічі. Під час pull-off звук одразу стрибає вниз. Під час слайду на мить чути звук проміжного ладу.</li>
        <li><strong>Один звук:</strong> Він стоїть на місці, коливається чи підвищується на один або два лади?</li>
        <li><strong>Порівнюй:</strong> Після помилки <strong>Твій вибір</strong> і <strong>Шукаємо</strong> відтворюють обидва звучання.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Єдиного стандарту немає</h4>
        <p>Табулатури не мають єдиного стандарту. Той самий знак може виглядати інакше або означати щось інше. На початку або в кінці часто є пояснення знаків, і діє саме воно.</p>
      </div>
    `,
    ur: `
      <h3>ایک راؤنڈ کیسے چلتا ہے</h3>
      <ul class="article-steps-list">
        <li><strong>1. پڑھیں:</strong> کبھی آپ علامت دیکھ کر اس کا مطلب ڈھونڈتے ہیں، کبھی اس کے برعکس۔ <strong>اشارہ</strong> آپ کو مدد دیتا ہے۔</li>
        <li><strong>2. جواب دیں:</strong> اس کے بعد علامت کا نام اسٹیج پر آتا ہے اور آپ سنتے ہیں کہ وہ کیسی سنائی دیتی ہے۔ پہلے دونوں سے جواب ظاہر ہو جاتا۔</li>
        <li><strong>3. غلطیاں:</strong> آپ کو معلوم ہوتا ہے کہ آپ کا انتخاب کس علامت کا ہے، اور آپ دوبارہ کوشش کر سکتے ہیں۔ دونوں بعد میں پھر آتی ہیں۔</li>
      </ul>

      <h3>لیول 1: بنیادی علامتیں</h3>
      <ul class="article-steps-list">
        <li><strong>کھلا تار</strong> <code>0</code>: آپ تار کو دبائے بغیر بجاتے ہیں۔</li>
        <li><strong>دبا ہوا سُر</strong> <code>x</code>: گردن والا ہاتھ تار کو صرف چھوتا ہے۔ صاف سُر کے بجائے ٹک کی آواز آتی ہے۔</li>
        <li><strong>اوپر تلے اعداد:</strong> سب سُر ایک ساتھ بجائے جاتے ہیں۔</li>
        <li><strong>Hammer-on</strong> <code>5h7</code>: آپ صرف پہلا سُر چھیڑتے ہیں۔ دوسرے کے لیے گردن والے ہاتھ کی انگلی تار پر ضرب لگاتی ہے۔</li>
        <li><strong>Pull-off</strong> <code>7p5</code>: آپ انگلی کھینچ کر ہٹاتے ہیں تو نیچا سُر بجتا ہے۔</li>
        <li><strong>Slide</strong> <code>5/7</code> اور <code>7&#92;5</code>: انگلی تار پر پھسل کر اگلے عدد تک جاتی ہے، اوپر یا نیچے۔</li>
        <li><strong>Bend</strong> <code>7b8</code>: آپ تار کو ایک طرف دھکیلتے ہیں یہاں تک کہ سُر اونچا ہو جائے۔</li>
        <li><strong>وائبریٹو</strong> <code>7~</code>: دبانے والی انگلی تار کو ہلکا سا ہلاتی ہے اور سُر لہراتا ہے۔</li>
      </ul>

      <h3>لیول 2: مزید علامتیں</h3>
      <ul class="article-steps-list">
        <li><strong>آدھے سُر کا bend</strong> <code>7b8</code>: تیر پر ½ لکھا ہوتا ہے۔ آپ سُر کو ایک سیمی ٹون اونچا کرتے ہیں، یعنی ایک فریٹ جتنا۔</li>
        <li><strong>پورے سُر کا bend</strong> <code>7b9</code>: تیر پر «full» لکھا ہوتا ہے۔ آپ سُر کو ایک پورا ٹون اونچا کرتے ہیں، یعنی دو فریٹ جتنا۔</li>
        <li><strong>Bend اور release</strong> <code>7b9r7</code>: آپ تار کو دھکیلتے ہیں اور پھر واپس چھوڑ دیتے ہیں۔</li>
        <li><strong>Palm mute</strong> <code>PM---</code>: ہتھیلی کا کنارہ برج کے پاس تاروں پر ہلکا سا ٹکا ہوتا ہے۔ آواز مختصر اور دبی ہوئی آتی ہے۔ ٹوٹی ہوئی لکیر بتاتی ہے کہ کب تک۔</li>
        <li><strong>Let ring</strong> <code>let ring---</code>: سُر بجتے رہتے ہیں اور ایک دوسرے میں گھل جاتے ہیں۔</li>
        <li><strong>قدرتی ہارمونک</strong> <code>&lt;12&gt;</code>: آپ تار کو عین فریٹ کی پتری کے اوپر چھوتے ہیں اور نیچے نہیں دباتے۔ سُر گھنٹی کی طرح صاف بجتا ہے۔</li>
        <li><strong>Tapping</strong> <code>12t</code>: چھیڑنے والے ہاتھ کی انگلی فریٹ پر ضرب لگاتی ہے۔</li>
        <li><strong>ٹرل</strong> <code>5tr7</code>: آپ دو سُروں کے بیچ تیزی سے بدلتے ہیں۔</li>
        <li><strong>نیچے کی ضرب</strong> <code>d</code>: آپ تار پر نیچے، یعنی فرش کی طرف ضرب لگاتے ہیں۔ چھپی ہوئی علامت چوکور اور نیچے سے کھلی ہوتی ہے۔</li>
        <li><strong>اوپر کی ضرب</strong> <code>u</code>: آپ تار پر اوپر کی طرف ضرب لگاتے ہیں۔ چھپی ہوئی علامت V جیسی دکھتی ہے۔</li>
        <li><strong>قوسین میں عدد</strong> <code>(5)</code>: سُر صرف بجتا رہتا ہے، یا آپ اسے ہلکا بجاتے ہیں۔ کیا مراد ہے، یہ علامتوں کی وضاحت میں لکھا ہوتا ہے۔</li>
      </ul>

      <h3>لیول 3: سُن کر</h3>
      <ul class="article-steps-list">
        <li><strong>سنیں:</strong> سبھی جواب ایک ہی فریٹ سے شروع ہوتے ہیں۔ غور سے سنیں اور درست علامت چنیں۔</li>
        <li><strong>اوپر جاتے وقت:</strong> Hammer-on میں تار دوبارہ چھیڑے بغیر دوسرا سُر یک دم اوپر جاتا ہے۔ Slide میں سُر ایک ایک فریٹ سے گزرتا ہے اور bend میں ہموار انداز میں بلند ہوتا ہے۔</li>
        <li><strong>نیچے آتے وقت:</strong> کیا تار دوبارہ چھیڑنے کی آواز آئی؟ تو دونوں سُر الگ الگ چھیڑے گئے ہیں۔ Pull-off میں سُر یک دم نیچے آتا ہے۔ Slide میں بیچ کے فریٹ کا سُر ایک لمحے کے لیے سنائی دیتا ہے۔</li>
        <li><strong>ایک سُر:</strong> کیا وہ ٹھہرا رہتا ہے، لہراتا ہے، یا ایک یا دو فریٹ اونچا ہوتا ہے؟</li>
        <li><strong>موازنہ کریں:</strong> غلطی کے بعد <strong>آپ کا انتخاب</strong> اور <strong>مطلوبہ</strong> دونوں آوازیں بجاتے ہیں۔</li>
      </ul>

      <div class="article-highlight-box">
        <h4>کوئی مقررہ معیار نہیں</h4>
        <p>ٹیب یکساں نہیں ہوتے۔ ایک ہی علامت مختلف دکھ سکتی ہے یا اس کا مطلب کچھ اور ہو سکتا ہے۔ شروع یا آخر میں اکثر علامتوں کی وضاحت ہوتی ہے، اور وہی معتبر ہے۔</p>
      </div>
    `,
    ar: `
      <h3>كيف تسير الجولة</h3>
      <ul class="article-steps-list">
        <li><strong>1. اقرأ:</strong> أحيانًا ترى علامة وتبحث عن معناها، وأحيانًا يكون العكس. <strong>تلميح</strong> يعطيك إرشادًا.</li>
        <li><strong>2. أجب:</strong> بعد ذلك يظهر اسم العلامة على المنصة وتسمع صوتها. ولو حدث ذلك من قبل لانكشف الحل.</li>
        <li><strong>3. الأخطاء:</strong> تعرف إلى أي علامة ينتمي اختيارك، ويمكنك المحاولة مرة أخرى. وستعود العلامتان لاحقًا.</li>
      </ul>

      <h3>المستوى 1: العلامات الأساسية</h3>
      <ul class="article-steps-list">
        <li><strong>وتر مطلق</strong> <code>0</code>: تعزف الوتر دون الضغط عليه.</li>
        <li><strong>نغمة مكتومة</strong> <code>x</code>: تلمس اليد التي على الرقبة الوتر فقط. تسمع نقرة دون نغمة واضحة.</li>
        <li><strong>أرقام فوق بعضها:</strong> تُعزف كل النغمات في وقت واحد.</li>
        <li><strong>Hammer-on</strong> <code>5h7</code>: تنقر النغمة الأولى فقط. وللثانية يطرق إصبع من اليد التي على الرقبة الوتر.</li>
        <li><strong>Pull-off</strong> <code>7p5</code>: تسحب الإصبع عن الوتر فترنّ النغمة الأغلظ.</li>
        <li><strong>Slide</strong> <code>5/7</code> و <code>7&#92;5</code>: ينزلق الإصبع على الوتر إلى الرقم التالي، صعودًا أو هبوطًا.</li>
        <li><strong>Bend</strong> <code>7b8</code>: تدفع الوتر جانبًا حتى ترتفع النغمة.</li>
        <li><strong>فيبراتو</strong> <code>7~</code>: يحرّك الإصبع الضاغط الوتر قليلًا فتتموّج النغمة.</li>
      </ul>

      <h3>المستوى 2: علامات أخرى</h3>
      <ul class="article-steps-list">
        <li><strong>Bend بنصف بُعد</strong> <code>7b8</code>: يحمل السهم ½. ترفع النغمة بنصف بُعد، أي بقدر حاجز واحد.</li>
        <li><strong>Bend ببُعد كامل</strong> <code>7b9</code>: يحمل السهم «full». ترفع النغمة ببُعد كامل، أي بقدر حاجزين.</li>
        <li><strong>Bend ثم release</strong> <code>7b9r7</code>: تدفع الوتر ثم تتركه يعود.</li>
        <li><strong>Palm mute</strong> <code>PM---</code>: تستند حافة الكف بخفة على الأوتار قرب الجسر. يأتي الصوت قصيرًا ومكتومًا. ويبيّن الخط المتقطّع المدة.</li>
        <li><strong>Let ring</strong> <code>let ring---</code>: تستمر النغمات في الرنين وتتداخل.</li>
        <li><strong>هارمونيك طبيعي</strong> <code>&lt;12&gt;</code>: تلمس الوتر فوق الحاجز مباشرة دون أن تضغطه. تأتي النغمة صافية كالجرس.</li>
        <li><strong>Tapping</strong> <code>12t</code>: يطرق إصبع من يد النقر على الحاجز.</li>
        <li><strong>ترِلّ</strong> <code>5tr7</code>: تبدّل بسرعة بين نغمتين.</li>
        <li><strong>ضربة إلى الأسفل</strong> <code>d</code>: تضرب الوتر نحو الأسفل، باتجاه الأرض. العلامة المطبوعة مربّعة ومفتوحة من الأسفل.</li>
        <li><strong>ضربة إلى الأعلى</strong> <code>u</code>: تضرب الوتر نحو الأعلى. تشبه العلامة المطبوعة حرف V.</li>
        <li><strong>رقم بين قوسين</strong> <code>(5)</code>: تستمر النغمة في الرنين فقط، أو تعزفها بخفوت. شرح العلامات يخبرك أيّهما المقصود.</li>
      </ul>

      <h3>المستوى 3: بالسمع</h3>
      <ul class="article-steps-list">
        <li><strong>استمع:</strong> تبدأ كل الإجابات من العتبة نفسها. استمع جيدًا واختر العلامة المناسبة.</li>
        <li><strong>صعودًا:</strong> في تقنية hammer-on تقفز النغمة الثانية إلى الأعلى من دون نقرة جديدة. وفي تقنية slide تنزلق من عتبة إلى أخرى، أما في تقنية bend فترتفع بسلاسة من دون درجات.</li>
        <li><strong>هبوطًا:</strong> هل تسمع نقرة ثانية؟ إذن نُقرت كل نغمة على حدة. في تقنية pull-off تهبط النغمة مباشرة، وفي تقنية slide تسمع للحظة نغمة العتبة الواقعة بينهما.</li>
        <li><strong>نغمة واحدة:</strong> هل تثبت أم تتموّج أم ترتفع بمقدار حاجز أو حاجزين؟</li>
        <li><strong>قارن:</strong> بعد الخطأ يشغّل الزران <strong>اختيارك</strong> و<strong>مطلوب</strong> الصوتين.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>لا معيار ثابت</h4>
        <p>التابلاتشر غير موحّد. قد تبدو العلامة نفسها مختلفة أو تعني شيئًا آخر. كثيرًا ما تجد شرحًا للعلامات في البداية أو النهاية، وهو المرجع.</p>
      </div>
    `,
    sv: `
      <h3>Så går en omgång till</h3>
      <ul class="article-steps-list">
        <li><strong>1. Läs:</strong> Ibland ser du ett tecken och söker betydelsen, ibland är det tvärtom. <strong>Ledtråd</strong> ger dig ett tips.</li>
        <li><strong>2. Svara:</strong> Sedan visas tecknets namn och du får höra hur det låter. Innan dess skulle båda avslöja lösningen.</li>
        <li><strong>3. Fel:</strong> Du får veta vilket tecken ditt val hör till och kan försöka igen. Båda kommer tillbaka senare.</li>
      </ul>

      <h3>Nivå 1: grundtecken</h3>
      <ul class="article-steps-list">
        <li><strong>Lös sträng</strong> <code>0</code>: Du spelar strängen utan att trycka ner den.</li>
        <li><strong>Dämpad ton</strong> <code>x</code>: Greppfingrarna rör bara vid strängen. Det klickar till, utan klar ton.</li>
        <li><strong>Siffror ovanpå varandra:</strong> Alla toner slås an samtidigt.</li>
        <li><strong>Hammer-on</strong> <code>5h7</code>: Du slår bara an den första tonen. För den andra slår ett greppfinger ner på strängen.</li>
        <li><strong>Pull-off</strong> <code>7p5</code>: Du drar av fingret, och den lägre tonen klingar.</li>
        <li><strong>Slide</strong> <code>5/7</code> och <code>7&#92;5</code>: Fingret glider på strängen till nästa siffra, uppåt eller nedåt.</li>
        <li><strong>Bending</strong> <code>7b8</code>: Du drar strängen åt sidan tills tonen stiger.</li>
        <li><strong>Vibrato</strong> <code>7~</code>: Greppfingret rör strängen lite fram och tillbaka, så att tonen darrar.</li>
      </ul>

      <h3>Nivå 2: fler tecken</h3>
      <ul class="article-steps-list">
        <li><strong>Halvtonsbending</strong> <code>7b8</code>: Pilen är märkt ½. Du drar upp en halvton, lika mycket som ett band.</li>
        <li><strong>Heltonsbending</strong> <code>7b9</code>: Pilen är märkt ”full”. Du drar upp en helton, lika mycket som två band.</li>
        <li><strong>Bending med release</strong> <code>7b9r7</code>: Du drar upp och släpper tillbaka strängen igen.</li>
        <li><strong>Palm mute</strong> <code>PM---</code>: Handflatans kant vilar lätt på strängarna vid stallet. Det låter kort och dovt. Den streckade linjen visar hur länge.</li>
        <li><strong>Let ring</strong> <code>let ring---</code>: Tonerna får klinga ut och överlappar varandra.</li>
        <li><strong>Flageolett</strong> <code>&lt;12&gt;</code>: Du rör vid strängen precis ovanför bandstaven utan att trycka ner den. Tonen klingar ljust som en klocka.</li>
        <li><strong>Tapping</strong> <code>12t</code>: Ett finger på anslagshanden slår ner på bandet.</li>
        <li><strong>Drill</strong> <code>5tr7</code>: Du växlar snabbt mellan två toner.</li>
        <li><strong>Nedslag</strong> <code>d</code>: Du slår an nedåt, mot golvet. I tryck är tecknet kantigt och öppet nedtill.</li>
        <li><strong>Uppslag</strong> <code>u</code>: Du slår an uppåt. I tryck ser tecknet ut som ett V.</li>
        <li><strong>Siffra inom parentes</strong> <code>(5)</code>: Tonen klingar bara vidare, eller så spelar du den svagt. Vad som menas står i teckenförklaringen.</li>
      </ul>

      <h3>Nivå 3: på gehör</h3>
      <ul class="article-steps-list">
        <li><strong>Lyssna:</strong> Alla svar börjar på samma band. Lyssna noga och välj det tecken som passar.</li>
        <li><strong>Uppåt:</strong> Vid hammer-on hoppar den andra tonen upp utan nytt anslag, vid slide glider den band för band och vid bending stiger den steglöst.</li>
        <li><strong>Nedåt:</strong> Hör du ett andra anslag? Då slås båda tonerna an. Vid pull-off hoppar tonen direkt ner. Vid slide hör du tonen på bandet emellan en kort stund.</li>
        <li><strong>En ton:</strong> Ligger den still, darrar den eller stiger den ett eller två band?</li>
        <li><strong>Jämför:</strong> Efter ett fel spelar du upp båda klangerna med <strong>Ditt val</strong> och <strong>Rätt svar</strong>.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Ingen fast standard</h4>
        <p>Tabbar är inte enhetliga. Samma tecken kan se olika ut eller betyda något annat. Ofta finns en teckenförklaring i början eller slutet, och då är det den som gäller.</p>
      </div>
    `,
    el: `
      <h3>Πώς λειτουργεί ένας γύρος</h3>
      <ul class="article-steps-list">
        <li><strong>1. Διάβασε:</strong> Άλλοτε βλέπεις ένα σύμβολο και ψάχνεις τη σημασία του, άλλοτε το αντίστροφο. Η <strong>Υπόδειξη</strong> σου δίνει ένα στοιχείο.</li>
        <li><strong>2. Απάντησε:</strong> Μετά η σκηνή δείχνει το όνομα του συμβόλου και ακούς πώς ηχεί. Πιο πριν και τα δύο θα πρόδιδαν τη λύση.</li>
        <li><strong>3. Λάθη:</strong> Μαθαίνεις σε ποιο σύμβολο ανήκει η επιλογή σου και δοκιμάζεις ξανά. Και τα δύο επιστρέφουν αργότερα.</li>
      </ul>

      <h3>Επίπεδο 1: Βασικά σύμβολα</h3>
      <ul class="article-steps-list">
        <li><strong>Ανοιχτή χορδή</strong> <code>0</code>: Παίζεις τη χορδή χωρίς να πατάς τάστο.</li>
        <li><strong>Βουβή νότα</strong> <code>x</code>: Το αριστερό χέρι ακουμπά μόνο τη χορδή. Ακούς ένα κλικ και όχι καθαρή νότα.</li>
        <li><strong>Αριθμοί ο ένας πάνω από τον άλλο:</strong> Παίζεις όλες τις νότες μαζί.</li>
        <li><strong>Hammer-on</strong> <code>5h7</code>: Χτυπάς με την πένα μόνο την πρώτη νότα. Για τη δεύτερη πέφτει στη χορδή ένα δάχτυλο του αριστερού χεριού.</li>
        <li><strong>Pull-off</strong> <code>7p5</code>: Τραβάς το δάχτυλο από τη χορδή και ηχεί η χαμηλότερη νότα.</li>
        <li><strong>Slide</strong> <code>5/7</code> και <code>7&#92;5</code>: Το δάχτυλο γλιστρά πάνω στη χορδή ως τον επόμενο αριθμό, προς τα πάνω ή προς τα κάτω.</li>
        <li><strong>Bend</strong> <code>7b8</code>: Σπρώχνεις τη χορδή στο πλάι, μέχρι να ανέβει το ύψος.</li>
        <li><strong>Βιμπράτο</strong> <code>7~</code>: Το δάχτυλο κουνά ελαφρά τη χορδή και η νότα κυματίζει.</li>
      </ul>

      <h3>Επίπεδο 2: Περισσότερα σύμβολα</h3>
      <ul class="article-steps-list">
        <li><strong>Bend κατά ημιτόνιο</strong> <code>7b8</code>: Στο βέλος γράφει ½. Τραβάς τη χορδή ένα ημιτόνιο πιο πάνω, όσο ένα τάστο.</li>
        <li><strong>Bend κατά τόνο</strong> <code>7b9</code>: Στο βέλος γράφει «full». Τραβάς τη χορδή έναν τόνο πιο πάνω, όσο δύο τάστα.</li>
        <li><strong>Bend με release</strong> <code>7b9r7</code>: Τραβάς τη χορδή και την αφήνεις πάλι πίσω.</li>
        <li><strong>Palm mute</strong> <code>PM---</code>: Το πλάι του χεριού με την πένα ακουμπά ελαφρά στις χορδές, στον καβαλάρη. Ο ήχος είναι κοντός και πνιχτός. Η διακεκομμένη γραμμή δείχνει για πόσο.</li>
        <li><strong>Let ring</strong> <code>let ring---</code>: Οι νότες συνεχίζουν να ηχούν και μπλέκονται.</li>
        <li><strong>Φυσική αρμονική</strong> <code>&lt;12&gt;</code>: Αγγίζεις τη χορδή ακριβώς πάνω από το σύρμα του τάστου, χωρίς να την πιέζεις. Η νότα είναι φωτεινή σαν καμπανάκι.</li>
        <li><strong>Tapping</strong> <code>12t</code>: Ένα δάχτυλο του χεριού με την πένα χτυπά το τάστο.</li>
        <li><strong>Τρίλια</strong> <code>5tr7</code>: Εναλλάσσεις γρήγορα δύο νότες.</li>
        <li><strong>Πενιά κάτω</strong> <code>d</code>: Χτυπάς προς τα κάτω, προς το πάτωμα. Στα τυπωμένα το σύμβολο είναι τετράγωνο και ανοιχτό κάτω.</li>
        <li><strong>Πενιά πάνω</strong> <code>u</code>: Χτυπάς προς τα πάνω. Στα τυπωμένα το σύμβολο μοιάζει με V.</li>
        <li><strong>Αριθμός σε παρένθεση</strong> <code>(5)</code>: Η νότα απλώς συνεχίζει να ηχεί ή την παίζεις σιγά. Τι από τα δύο ισχύει γράφεται στο υπόμνημα.</li>
      </ul>

      <h3>Επίπεδο 3: Με το αυτί</h3>
      <ul class="article-steps-list">
        <li><strong>Άκου:</strong> Όλες οι απαντήσεις ξεκινούν από το ίδιο τάστο. Άκου προσεκτικά και διάλεξε το σύμβολο που ταιριάζει.</li>
        <li><strong>Ανεβαίνοντας:</strong> Στο hammer-on η δεύτερη νότα ανεβαίνει απότομα χωρίς νέα πενιά. Στο slide ανεβαίνει τάστο τάστο και στο bend ανεβαίνει ομαλά, χωρίς ενδιάμεσα βήματα.</li>
        <li><strong>Κατεβαίνοντας:</strong> Ακούς δεύτερη πενιά; Τότε και οι δύο νότες παίζονται με ξεχωριστή πενιά. Στο pull-off η νότα κατεβαίνει απότομα. Στο slide ακούς για λίγο τη νότα στο ενδιάμεσο τάστο.</li>
        <li><strong>Μία νότα:</strong> Μένει, κυματίζει ή ανεβαίνει ένα ή δύο τάστα;</li>
        <li><strong>Σύγκρινε:</strong> Μετά από λάθος η <strong>Επιλογή σου</strong> και ο <strong>Στόχος</strong> παίζουν και τους δύο ήχους.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Δεν υπάρχει σταθερός κανόνας</h4>
        <p>Οι ταμπλατούρες δεν γράφονται όλες ίδια. Το ίδιο σύμβολο μπορεί να μοιάζει διαφορετικό ή να σημαίνει κάτι άλλο. Συχνά υπάρχει στην αρχή ή στο τέλος ένα υπόμνημα και αυτό ισχύει.</p>
      </div>
    `,
    fi: `
      <h3>Näin kierros etenee</h3>
      <ul class="article-steps-list">
        <li><strong>1. Lue:</strong> Joskus näet merkin ja etsit sen merkitystä, joskus päinvastoin. <strong>Vihje</strong> auttaa eteenpäin.</li>
        <li><strong>2. Vastaa:</strong> Sen jälkeen näyttämöllä näkyy merkin nimi, ja kuulet, miltä se kuulostaa. Ennen vastausta kumpikin paljastaisi ratkaisun.</li>
        <li><strong>3. Virheet:</strong> Saat tietää, mihin merkkiin valintasi kuuluu, ja voit yrittää uudelleen. Molemmat tulevat myöhemmin uudelleen.</li>
      </ul>

      <h3>Taso 1: Perusmerkit</h3>
      <ul class="article-steps-list">
        <li><strong>Vapaa kieli</strong> <code>0</code>: Soitat kieltä painamatta sitä.</li>
        <li><strong>Sammutettu sävel</strong> <code>x</code>: Otekäsi vain koskettaa kieltä. Kuulet naksahduksen, et selkeää säveltä.</li>
        <li><strong>Luvut päällekkäin:</strong> Näppäät kaikki sävelet yhtä aikaa.</li>
        <li><strong>Hammer-on</strong> <code>5h7</code>: Näppäät vain ensimmäisen sävelen. Toinen syntyy, kun otekäden sormi iskee kielelle.</li>
        <li><strong>Pull-off</strong> <code>7p5</code>: Vedät sormen pois, ja alempi sävel soi.</li>
        <li><strong>Slide</strong> <code>5/7</code> ja <code>7&#92;5</code>: Sormi liukuu kieltä pitkin seuraavaan numeroon, ylös tai alas.</li>
        <li><strong>Venytys (bend)</strong> <code>7b8</code>: Työnnät kieltä sivulle, kunnes sävel nousee.</li>
        <li><strong>Vibrato</strong> <code>7 </code>: Otekäden sormi liikuttaa kieltä kevyesti, ja sävel värisee.</li>
      </ul>

      <h3>Taso 2: Lisää merkkejä</h3>
      <ul class="article-steps-list">
        <li><strong>Puoliaskeleen venytys</strong> <code>7b8</code>: Nuolen vieressä on ½. Venytät puolisävelaskelen ylöspäin eli yhden nauhan verran.</li>
        <li><strong>Kokoaskeleen venytys</strong> <code>7b9</code>: Nuolen vieressä on ”full”. Venytät kokosävelaskelen ylöspäin eli kahden nauhan verran.</li>
        <li><strong>Venytys ja palautus</strong> <code>7b9r7</code>: Venytät ylös ja päästät kielen takaisin.</li>
        <li><strong>Palm mute</strong> <code>PM---</code>: Plektrakäden syrjä lepää kevyesti kielillä tallan kohdalla. Ääni on lyhyt ja vaimea. Katkoviiva näyttää, kuinka pitkään.</li>
        <li><strong>Let ring</strong> <code>let ring---</code>: Sävelet soivat edelleen toistensa päälle.</li>
        <li><strong>Huiluääni</strong> <code>&lt;12&gt;</code>: Kosketat kieltä täsmälleen nauhan kohdalta painamatta sitä alas. Sävel on kirkas kuin kello.</li>
        <li><strong>Tapping</strong> <code>12t</code>: Plektrakäden sormi iskee nauhalle.</li>
        <li><strong>Trilli</strong> <code>5tr7</code>: Vaihtelet nopeasti kahden sävelen välillä.</li>
        <li><strong>Alaslyönti</strong> <code>d</code>: Lyöt alaspäin, lattiaa kohti. Painettu merkki on kulmikas ja alhaalta avoin.</li>
        <li><strong>Ylöslyönti</strong> <code>u</code>: Lyöt ylöspäin. Painettu merkki näyttää V:ltä.</li>
        <li><strong>Luku suluissa</strong> <code>(5)</code>: Sävel vain soi edelleen, tai soitat sen hiljaa. Kumpi pätee, selviää tabulatuurin merkkien selityksestä.</li>
      </ul>

      <h3>Taso 3: Korvakuulolta</h3>
      <ul class="article-steps-list">
        <li><strong>Kuuntele:</strong> Kaikki vastaukset alkavat samalta nauhalta. Kuuntele tarkasti ja valitse sopiva merkki.</li>
        <li><strong>Ylöspäin:</strong> Hammer-onissa toinen sävel hyppää ylös ilman uutta näppäystä, slidessa se liukuu nauha kerrallaan ja venytyksessä se nousee portaattomasti.</li>
        <li><strong>Alaspäin:</strong> Kuuletko toisen näppäyksen? Silloin molemmat sävelet näpätään. Pull-offissa sävel putoaa suoraan alas. Slidessa kuulet hetken välissä olevan nauhan.</li>
        <li><strong>Yksi sävel:</strong> Pysyykö se paikallaan, väriseekö se vai nouseeko se yhden tai kahden nauhan verran?</li>
        <li><strong>Vertaa:</strong> Virheen jälkeen <strong>Valintasi</strong> ja <strong>Haettu</strong> soittavat molemmat äänet.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Ei yhtä vakiintunutta käytäntöä</h4>
        <p>Tabulatuurit eivät ole yhtenäisiä. Sama merkki voi näyttää erilaiselta tai tarkoittaa jotain muuta. Alussa tai lopussa on usein merkkien selitys, ja se ratkaisee.</p>
      </div>
    `,
    pt: `
      <h3>Como funciona uma rodada</h3>
      <ul class="article-steps-list">
        <li><strong>1. Leia:</strong> às vezes você vê um sinal e procura o significado; às vezes é o contrário. <strong>Dica</strong> ajuda você.</li>
        <li><strong>2. Responda:</strong> depois, o palco mostra o nome do sinal, e você ouve como ele soa. Antes disso, os dois revelariam a resposta.</li>
        <li><strong>3. Erros:</strong> você descobre a que sinal pertence a sua escolha e pode tentar de novo. Os dois voltam mais tarde.</li>
      </ul>

      <h3>Nível 1: Sinais básicos</h3>
      <ul class="article-steps-list">
        <li><strong>Corda solta</strong> <code>0</code>: você toca a corda sem pressioná-la.</li>
        <li><strong>Nota abafada</strong> <code>x</code>: a mão do braço só encosta na corda. Você ouve um clique, não uma nota clara.</li>
        <li><strong>Números um sobre o outro:</strong> você toca todas as notas ao mesmo tempo.</li>
        <li><strong>Hammer-on</strong> <code>5h7</code>: você toca só a primeira nota. Para a segunda, um dedo da mão do braço bate na corda.</li>
        <li><strong>Pull-off</strong> <code>7p5</code>: você puxa o dedo da corda, e a nota mais grave soa.</li>
        <li><strong>Slide</strong> <code>5/7</code> e <code>7&#92;5</code>: o dedo desliza pela corda até o próximo número, para cima ou para baixo.</li>
        <li><strong>Bend</strong> <code>7b8</code>: você empurra a corda para o lado até a nota subir.</li>
        <li><strong>Vibrato</strong> <code>7 </code>: o dedo que pressiona balança um pouco a corda, e a nota ondula.</li>
      </ul>

      <h3>Nível 2: Mais sinais</h3>
      <ul class="article-steps-list">
        <li><strong>Bend de semitom</strong> <code>7b8</code>: a seta indica ½. Você sobe um semitom, a distância de uma casa.</li>
        <li><strong>Bend de um tom</strong> <code>7b9</code>: a seta indica “full”. Você sobe um tom inteiro, a distância de duas casas.</li>
        <li><strong>Bend e release</strong> <code>7b9r7</code>: você sobe e deixa a corda voltar.</li>
        <li><strong>Palm mute</strong> <code>PM---</code>: o lado da mão que toca descansa de leve sobre as cordas, junto ao cavalete. O som fica curto e abafado. A linha tracejada mostra por quanto tempo.</li>
        <li><strong>Let ring</strong> <code>let ring---</code>: as notas continuam soando e se sobrepõem.</li>
        <li><strong>Harmônico natural</strong> <code>&lt;12&gt;</code>: você encosta na corda exatamente em cima do traste, sem pressionar. A nota soa clara, como um sino.</li>
        <li><strong>Tapping</strong> <code>12t</code>: um dedo da mão que toca bate na casa.</li>
        <li><strong>Trinado</strong> <code>5tr7</code>: você alterna rapidamente entre duas notas.</li>
        <li><strong>Palhetada para baixo</strong> <code>d</code>: você toca para baixo, em direção ao chão. No papel, o sinal é quadrado e aberto embaixo.</li>
        <li><strong>Palhetada para cima</strong> <code>u</code>: você toca para cima. No papel, o sinal parece um V.</li>
        <li><strong>Número entre parênteses</strong> <code>(5)</code>: a nota só continua soando, ou você a toca baixinho. A legenda da tablatura diz qual dos dois.</li>
      </ul>

      <h3>Nível 3: De ouvido</h3>
      <ul class="article-steps-list">
        <li><strong>Ouça:</strong> todas as respostas começam na mesma casa. Ouça com atenção e escolha o sinal certo.</li>
        <li><strong>Para cima:</strong> no hammer-on, a segunda nota salta para cima sem novo toque; no slide, ela anda casa por casa; e no bend, sobe sem degraus.</li>
        <li><strong>Para baixo:</strong> você ouve um segundo toque? Então as duas notas são tocadas. No pull-off, a altura cai direto. No slide, você ouve por um instante a casa do meio.</li>
        <li><strong>Uma nota:</strong> ela fica parada, ondula ou sobe uma ou duas casas?</li>
        <li><strong>Compare:</strong> depois de um erro, <strong>Sua escolha</strong> e <strong>Solução</strong> tocam os dois sons.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Sem padrão fixo</h4>
        <p>As tablaturas não seguem um padrão único. O mesmo sinal pode ter outra aparência ou outro significado. Muitas vezes há uma legenda no começo ou no fim, e é ela que vale.</p>
      </div>
    `,
    ja: `
      <h3>1回の流れ</h3>
      <ul class="article-steps-list">
        <li><strong>1. 読む：</strong>記号を見て意味を選ぶ問題と、その逆の問題があります。迷ったら<strong>ヒント</strong>を使いましょう。</li>
        <li><strong>2. 答える：</strong>答えると、記号の名前が表示され、その響きが鳴ります。先に出すと答えがわかってしまうからです。</li>
        <li><strong>3. 間違えたとき：</strong>選んだ答えがどの記号のものかがわかり、もう一度答えられます。どちらの記号も、あとでまた出てきます。</li>
      </ul>

      <h3>レベル1：基本の記号</h3>
      <ul class="article-steps-list">
        <li><strong>開放弦</strong><code>0</code>：弦を押さえずに弾きます。</li>
        <li><strong>ミュート音</strong><code>x</code>：押さえるほうの手で弦に触れるだけです。はっきりした音ではなく、「カツッ」という音がします。</li>
        <li><strong>縦に重なった数字：</strong>すべての音を同時に弾きます。</li>
        <li><strong>ハンマリング・オン</strong><code>5h7</code>：弾くのは最初の音だけです。2つ目の音は、押さえるほうの指で弦を叩いて鳴らします。</li>
        <li><strong>プリング・オフ</strong><code>7p5</code>：指を弦から離し、低いほうの音を鳴らします。</li>
        <li><strong>スライド</strong><code>5/7</code>と<code>7&#92;5</code>：指を弦の上で、次の数字まで上か下へ滑らせます。</li>
        <li><strong>チョーキング（ベンド）</strong><code>7b8</code>：弦を横に押して、音を高くします。</li>
        <li><strong>ヴィブラート</strong><code>7~</code>：押さえている指で弦を軽く動かし、音を揺らします。</li>
      </ul>

      <h3>レベル2：そのほかの記号</h3>
      <ul class="article-steps-list">
        <li><strong>半音チョーキング</strong><code>7b8</code>：矢印に½と書かれています。半音、つまり1フレット分押し上げます。</li>
        <li><strong>1音チョーキング</strong><code>7b9</code>：矢印に「full」と書かれています。全音、つまり2フレット分押し上げます。</li>
        <li><strong>チョーキングとリリース</strong><code>7b9r7</code>：押し上げてから、弦を元に戻します。</li>
        <li><strong>ブリッジミュート</strong><code>PM---</code>：弾くほうの手の側面を、ブリッジのところで弦に軽くのせます。短く、こもった音になります。破線は、どこまで続くかを示します。</li>
        <li><strong>レット・リング</strong><code>let ring---</code>：音を止めずに、重ねて響かせます。</li>
        <li><strong>ナチュラル・ハーモニクス</strong><code>&lt;12&gt;</code>：フレットの真上で、押さえずに弦に触れます。鐘のように明るい音がします。</li>
        <li><strong>タッピング</strong><code>12t</code>：弾くほうの手の指で、フレットを叩きます。</li>
        <li><strong>トリル</strong><code>5tr7</code>：2つの音をすばやく行き来します。</li>
        <li><strong>ダウン・ピッキング</strong><code>d</code>：床のほうへ、下向きに弾きます。印刷譜の記号は四角く、下が開いています。</li>
        <li><strong>アップ・ピッキング</strong><code>u</code>：上向きに弾きます。印刷譜の記号はVの形です。</li>
        <li><strong>かっこ付きの数字</strong><code>(5)</code>：音がそのまま響き続けているか、弱く弾くかのどちらかです。どちらなのかは、タブ譜の凡例でわかります。</li>
      </ul>

      <h3>レベル3：耳で</h3>
      <ul class="article-steps-list">
        <li><strong>聴く：</strong>どの答えも、同じフレットから始まります。よく聴いて、合う記号を選びましょう。</li>
        <li><strong>上がるとき：</strong>ハンマリングでは、2つ目の音が弾き直さずに跳び上がります。スライドではフレットごとに進み、チョーキングでは段差なく上がります。</li>
        <li><strong>下がるとき：</strong>弾き直しが聞こえますか？ それなら、両方の音を弾いています。プリングでは音がすぐに下がり、スライドでは間のフレットの音が一瞬聞こえます。</li>
        <li><strong>1つの音：</strong>そのままですか、揺れますか、1フレット分または2フレット分上がりますか？</li>
        <li><strong>聴き比べる：</strong>間違えたときは、<strong>自分の答え</strong>と<strong>正解</strong>で両方の響きを聴けます。</li>
      </ul>

      <div class="article-highlight-box">
        <h4>決まった標準はない</h4>
        <p>タブ譜の書き方はまちまちです。同じ記号でも、形や意味が違うことがあります。始めか終わりに凡例があることが多く、それが決め手になります。</p>
      </div>
    `,
    ko: `
      <h3>한 번의 연습은 이렇게 진행돼요</h3>
      <ul class="article-steps-list">
        <li><strong>1. 읽기:</strong> 기호를 보고 뜻을 찾을 때도, 그 반대일 때도 있어요. <strong>힌트</strong>를 누르면 도움말이 나와요.</li>
        <li><strong>2. 답하기:</strong> 그러면 기호의 이름이 화면에 나오고 소리도 들려요. 미리 보여 주면 둘 다 정답이 드러나거든요.</li>
        <li><strong>3. 틀렸을 때:</strong> 고른 답이 어느 기호의 것인지 알려 주고, 한 번 더 해 볼 수 있어요. 둘 다 나중에 다시 나와요.</li>
      </ul>

      <h3>레벨 1: 기본 기호</h3>
      <ul class="article-steps-list">
        <li><strong>개방현</strong> <code>0</code>: 줄을 누르지 않고 연주해요.</li>
        <li><strong>뮤트</strong> <code>x</code>: 왼손을 줄에 대기만 해요. 뚜렷한 음 없이 틱 소리가 나요.</li>
        <li><strong>위아래로 쌓인 숫자:</strong> 모든 음을 동시에 쳐요.</li>
        <li><strong>해머링 온</strong> <code>5h7</code>: 첫 음만 쳐요. 둘째 음은 왼손 손가락으로 줄을 때려서 내요.</li>
        <li><strong>풀링 오프</strong> <code>7p5</code>: 손가락을 떼면서 당기면 낮은 음이 울려요.</li>
        <li><strong>슬라이드</strong> <code>5/7</code>, <code>7&#92;5</code>: 손가락이 줄 위에서 다음 숫자로 위나 아래로 미끄러져요.</li>
        <li><strong>벤딩</strong> <code>7b8</code>: 음이 올라갈 때까지 줄을 옆으로 밀어요.</li>
        <li><strong>비브라토</strong> <code>7~</code>: 왼손 손가락이 줄을 살짝 흔들어서 음이 떨려요.</li>
      </ul>

      <h3>레벨 2: 더 많은 기호</h3>
      <ul class="article-steps-list">
        <li><strong>반음 벤딩</strong> <code>7b8</code>: 화살표에 ½이 있어요. 프렛 하나만큼, 반음 올려요.</li>
        <li><strong>온음 벤딩</strong> <code>7b9</code>: 화살표에 ‘full’이 있어요. 프렛 두 개만큼, 온음 올려요.</li>
        <li><strong>벤딩과 릴리스</strong> <code>7b9r7</code>: 밀어 올렸다가 줄을 다시 되돌려요.</li>
        <li><strong>팜 뮤트</strong> <code>PM---</code>: 손날을 브리지 쪽 줄에 가볍게 대요. 짧고 먹먹한 소리가 나요. 점선은 얼마나 오래 하는지 보여 줘요.</li>
        <li><strong>렛 링</strong> <code>let ring---</code>: 음을 계속 울리게 두어 서로 겹쳐요.</li>
        <li><strong>하모닉스</strong> <code>&lt;12&gt;</code>: 프렛 쇠막대 바로 위에서 줄에 손을 대기만 하고 누르지 않아요. 종처럼 맑은 소리가 나요.</li>
        <li><strong>태핑</strong> <code>12t</code>: 오른손 손가락으로 프렛을 때려요.</li>
        <li><strong>트릴</strong> <code>5tr7</code>: 두 음을 빠르게 번갈아 내요.</li>
        <li><strong>다운 스트로크</strong> <code>d</code>: 아래로, 바닥 쪽으로 쳐요. 인쇄된 기호는 네모나고 아래가 열려 있어요.</li>
        <li><strong>업 스트로크</strong> <code>u</code>: 위로 쳐요. 인쇄된 기호는 V처럼 생겼어요.</li>
        <li><strong>괄호 속 숫자</strong> <code>(5)</code>: 음이 계속 울리기만 하거나 여리게 연주해요. 어느 쪽인지는 기호 설명에 적혀 있어요.</li>
      </ul>

      <h3>레벨 3: 귀로 듣기</h3>
      <ul class="article-steps-list">
        <li><strong>듣기:</strong> 답은 모두 같은 프렛에서 시작해요. 잘 듣고 맞는 기호를 고르세요.</li>
        <li><strong>위로:</strong> 해머링 온에서는 둘째 음이 다시 치지 않고 뛰어오르고, 슬라이드에서는 프렛을 하나씩 미끄러지고, 벤딩에서는 계단 없이 올라가요.</li>
        <li><strong>아래로:</strong> 두 번째로 뜯는 소리가 들리나요? 그러면 두 번 친 거예요. 풀링 오프에서는 음이 바로 아래로 뛰어요. 슬라이드에서는 사이의 프렛이 잠깐 들려요.</li>
        <li><strong>한 음:</strong> 그대로 머무나요, 떨리나요, 아니면 프렛 한두 개만큼 올라가나요?</li>
        <li><strong>비교하기:</strong> 틀린 다음에는 <strong>고른 답</strong>과 <strong>문제</strong>로 두 소리를 재생해요.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>정해진 표준은 없어요</h4>
        <p>타브는 통일되어 있지 않아요. 같은 기호가 다르게 생겼거나 다른 뜻일 수 있어요. 맨 앞이나 끝에 기호 설명이 있을 때가 많고, 그 설명을 따르면 돼요.</p>
      </div>
    `,
    hu: `
      <h3>Így zajlik egy kör</h3>
      <ul class="article-steps-list">
        <li><strong>1. Olvasd el:</strong> hol egy jelet látsz, és a jelentését keresed, hol fordítva. A <strong>Tipp</strong> gomb segítséget ad.</li>
        <li><strong>2. Válaszolj:</strong> utána a jel neve megjelenik a feladatmezőben, és hallod, hogyan szól. Előbb mindkettő elárulná a megoldást.</li>
        <li><strong>3. Hiba:</strong> megtudod, melyik jelhez tartozik a választásod, és újra megpróbálhatod. Később mindkettő visszatér.</li>
      </ul>

      <h3>1. szint: alapjelek</h3>
      <ul class="article-steps-list">
        <li><strong>Üres húr</strong> <code>0</code>: megszólaltatod a húrt lefogás nélkül.</li>
        <li><strong>Tompított hang</strong> <code>x</code>: a fogó kéz csak érinti a húrt. Kattan, tiszta hang nélkül.</li>
        <li><strong>Számok egymás fölött:</strong> minden hangot egyszerre pengetsz meg.</li>
        <li><strong>Ráütés (hammer-on)</strong> <code>5h7</code>: csak az első hangot pengeted meg. A másodikhoz egy fogó ujj rácsap a húrra.</li>
        <li><strong>Visszapengetés (pull-off)</strong> <code>7p5</code>: elhúzod az ujjad, és a mélyebb hang szól.</li>
        <li><strong>Csúszás (slide)</strong> <code>5/7</code> és <code>7&#92;5</code>: az ujj a húron a következő számra csúszik, felfelé vagy lefelé.</li>
        <li><strong>Nyújtás (bend)</strong> <code>7b8</code>: oldalra húzod a húrt, amíg a hang meg nem emelkedik.</li>
        <li><strong>Vibrató</strong> <code>7~</code>: a fogó ujj enyhén mozgatja a húrt, a hang remeg.</li>
      </ul>

      <h3>2. szint: további jelek</h3>
      <ul class="article-steps-list">
        <li><strong>Félhangos nyújtás</strong> <code>7b8</code>: a nyílon ½ áll. Egy félhanggal húzod feljebb, annyival, mint egy bund.</li>
        <li><strong>Egészhangos nyújtás</strong> <code>7b9</code>: a nyílon „full” áll. Egy egészhanggal húzod feljebb, annyival, mint két bund.</li>
        <li><strong>Nyújtás és visszaengedés</strong> <code>7b9r7</code>: felhúzod, aztán visszaengeded a húrt.</li>
        <li><strong>Palm mute</strong> <code>PM---</code>: a kézél a húrlábnál lazán a húrokon fekszik. A hang rövid és tompa. A szaggatott vonal mutatja, meddig tart.</li>
        <li><strong>Let ring</strong> <code>let ring---</code>: a hangok tovább szólnak és átfedik egymást.</li>
        <li><strong>Üveghang</strong> <code>&lt;12&gt;</code>: pontosan a bundpálca fölött érinted meg a húrt, és nem nyomod le. A hang világos, mint egy harang.</li>
        <li><strong>Tapping</strong> <code>12t</code>: a pengető kéz egyik ujja a bundra csap.</li>
        <li><strong>Trilla</strong> <code>5tr7</code>: gyorsan váltogatsz két hang között.</li>
        <li><strong>Lefelé pengetés</strong> <code>d</code>: lefelé, a föld felé pengetsz. Nyomtatásban a jel szögletes és alul nyitott.</li>
        <li><strong>Felfelé pengetés</strong> <code>u</code>: felfelé pengetsz. Nyomtatásban a jel olyan, mint egy V.</li>
        <li><strong>Szám zárójelben</strong> <code>(5)</code>: a hang csak tovább szól, vagy halkan játszod. Hogy melyik érvényes, az a jelmagyarázatban áll.</li>
      </ul>

      <h3>3. szint: hallás után</h3>
      <ul class="article-steps-list">
        <li><strong>Hallgatás:</strong> minden válasz ugyanazon a bundon kezdődik. Figyelj jól, és válaszd ki a megfelelő jelet.</li>
        <li><strong>Felfelé:</strong> ráütésnél a második hang pengetés nélkül ugrik fel, csúszásnál bundról bundra siklik, nyújtásnál fokozatok nélkül emelkedik.</li>
        <li><strong>Lefelé:</strong> hallasz egy második pengetést? Akkor két külön megszólaltatásról van szó. Visszapengetésnél a hang közvetlenül leugrik. Csúszásnál röviden hallod a közbülső bundot is.</li>
        <li><strong>Egyetlen hang:</strong> mozdulatlan marad, remeg, vagy egy-két bundnyit emelkedik?</li>
        <li><strong>Összehasonlítás:</strong> hiba után <strong>A te választásod</strong> és a <strong>Keresett</strong> gombbal mindkét hangzást lejátszhatod.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Nincs kötelező szabvány</h4>
        <p>A tabok nem egységesek. Ugyanaz a jel másként is kinézhet, vagy mást is jelenthet. Az elején vagy a végén gyakran van jelmagyarázat, és az érvényes.</p>
      </div>
    `
  })
});
