// Lauscher • Wissen – guides/05-solfege
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "solfege", {
  tagClass: "tag-sage",
  tag: text({
    "de": "Anleitung • Solfège",
    "en": "How It Works • Solfège",
    "fr": "Mode d’emploi • Solfège",
    "es": "Instrucciones • Solfeo",
    "it": "Istruzioni • Solfeggio",
    "nl": "Hoe het werkt • Solfège",
    "da": "Vejledning • Solfège",
    "no": "Veiledning • Solfège",
    "pl": "Instrukcja • Solfeż",
    "cs": "Návod • Solmizace",
    "tr": "Rehber • Solfej",
    "uk": "Як це працює • Сольфеджіо",
    "ur": "طریقہ کار • سولفیج (سرگم)",
    "ar": "كيف يعمل • الصولفيج",
    sv: "Guide • Solfège",
    el: "Οδηγός • Σολφέζ",
    fi: "Näin se toimii: Solmisaatio",
    pt: "Como funciona • Solfejo",
    ja: "仕組み • 階名",
    ko: "안내 • 계이름",
    hu: "Útmutató • Szolmizáció"
  }),
  title: text({
    "de": "So funktioniert das Solfège-Training",
    "en": "How Functional Solfège Works",
    "fr": "Comment fonctionne le solfège relatif (Do mobile)",
    "es": "Cómo funciona el solfeo relativo (Do móvil)",
    "it": "Come funziona il solfeggio relativo (Do mobile)",
    "nl": "Zo werkt functionele solfège",
    "da": "Sådan fungerer solfège-træningen",
    "no": "Slik fungerer solfège-treningen",
    "pl": "Jak działa solfeż funkcyjny",
    "cs": "Jak funguje trénink solmizace",
    "tr": "Göreceli solfej (Hareketli Do) nasıl işler?",
    "uk": "Як працює функціональне сольфеджіо",
    "ur": "عملی سولفیج کیسے کام کرتا ہے",
    "ar": "كيف يعمل الصولفيج الوظيفي",
    sv: "Så fungerar solfègeträningen",
    el: "Πώς λειτουργεί το λειτουργικό σολφέζ",
    fi: "Näin funktionaalinen solmisaatio toimii",
    pt: "Como funciona o solfejo relativo",
    ja: "階名の練習の仕組み",
    ko: "계이름 연습은 이렇게 해요",
    hu: "Így működik a szolmizációs gyakorlat"
  }),
  lead: text({
    "de": "Solfège schult das relative Gehör in Dur und Moll: Du lernst, jede Tonstufe (Do–Ti bzw. Do–Re–Me–Fa–Sol–Le–Te oder Stufenzahlen) an ihrer typischen Spannung und ihrem Auflösungsdrang innerhalb einer Tonart zu erkennen.",
    "en": "Movable-Do Solfège builds relative pitch in both Major and Minor: you learn to recognize each scale degree (Do–Ti, Do–Re–Me–Fa–Sol–Le–Te, or scale numbers) by its signature tension and pull inside a key.",
    "fr": "Le solfège relatif (Movable-Do) forge l’oreille relative en majeur comme en mineur : tu apprends à reconnaître chaque degré (Do–Ti, Do–Re–Me–Fa–Sol–Le–Te ou chiffres) grâce à sa tension caractéristique au sein de la tonalité.",
    "es": "El solfeo relativo (Do móvil) forja el oído relativo en mayor y en menor: aprendes a reconocer cada grado (Do–Ti, Do–Re–Me–Fa–Sol–Le–Te o números) por su tensión característica dentro de la tonalidad.",
    "it": "Il solfeggio relativo (Do mobile) costruisce l’orecchio relativo in maggiore e in minore: impari a riconoscere ogni grado (Do–Ti, Do–Re–Me–Fa–Sol–Le–Te o numeri) dalla sua tensione caratteristica dentro la tonalità.",
    "nl": "Solfège met verplaatsbare Do traint je relatieve gehoor in majeur en mineur: je leert elke toonladdertrap (Do–Ti, Do–Re–Me–Fa–Sol–Le–Te of trapcijfers) te herkennen aan zijn kenmerkende spanning en oplossingsdrang binnen een toonsoort.",
    "da": "Solfège træner det relative gehør i dur og mol: Du lærer at genkende hvert skalatrin (Do–Ti eller Do–Re–Me–Fa–Sol–Le–Te eller trintal) på sin typiske spænding og opløsningstrang indenfor en toneart.",
    "no": "Solfège trener det relative gehøret i dur og moll: Du lærer å gjenkjenne hvert skalatrinn (Do–Ti eller Do–Re–Me–Fa–Sol–Le–Te eller trinntall) på sin typiske spenning og oppløsningstrang innenfor en toneart.",
    "pl": "Solfeż relatywny (ruchome Do) wyrabia prawdziwy słuch względny w dur i moll: uczysz się rozpoznawać każdy stopień gamy (Do–Ti, Do–Re–Me–Fa–Sol–Le–Te lub cyfry) po jego charakterystycznym ciążeniu w tonacji.",
    "cs": "Solmizace školí relativní sluch v dur i moll: učíš se poznat každý stupeň (Do–Ti, případně Do–Re–Me–Fa–Sol–Le–Te nebo čísla stupňů) podle jeho typického napětí a tahu k rozvodu v dané tónině.",
    "tr": "Göreceli solfej (Hareketli Do), majör ve minörde göreceli kulağı inşa eder: her dereceyi (Do–Ti, Do–Re–Me–Fa–Sol–Le–Te veya rakamlar) ton içindeki karakteristik geriliminden tanımayı öğrenirsin.",
    "uk": "Релятивне сольфеджіо (рухоме Do) формує відносний слух у мажорі та мінорі: ти вчишся впізнавати кожен ступінь ладу (Do–Ti, Do–Re–Me–Fa–Sol–Le–Te або цифри) за його унікальним тяжінням у тональності.",
    "ur": "Movable-Do سولفیج میجر اور مائنر دونوں میں نسبتی سماعت تعمیر کرتا ہے: آپ کلید کے اندر ہر درجے (Do–Ti، Do–Re–Me–Fa–Sol–Le–Te یا نمبرز) کو اس کے مخصوص کھنچاؤ سے پہچاننا سیکھتے ہیں۔",
    "ar": "يبني الصولفيج المتحرك (Movable-Do) الأذن النسبية في كلٍّ من الكبير والصغير: تتعلّم تمييز كل درجة في السلم (Do–Ti، أو Do–Re–Me–Fa–Sol–Le–Te، أو أرقام الدرجات) من توترها الخاص وجاذبيتها داخل السلم.",
    sv: "Rörligt do bygger upp ditt relativa gehör i både dur och moll: du lär dig känna igen varje skalsteg (Do–Ti, Do–Re–Me–Fa–Sol–Le–Te eller siffror) på dess egen spänning och dragning i tonarten.",
    el: "Το σχετικό σολφέζ (κινητό Do) χτίζει τη σχετική σου ακοή σε μείζονα και ελάσσονα: μαθαίνεις να αναγνωρίζεις κάθε βαθμίδα (Do–Ti, Do–Re–Me–Fa–Sol–Le–Te ή αριθμούς) από τη χαρακτηριστική της ένταση και έλξη μέσα στην τονικότητα.",
    fi: "Liikkuvan do:n solmisaatio rakentaa suhteellista sävelkorvaa duurissa ja mollissa: opit tunnistamaan jokaisen sävelasteen (Do–Ti, Do–Re–Me–Fa–Sol–Le–Te tai asteiden numerot) sille ominaisesta jännitteestä ja vedosta sävellajissa.",
    pt: "O solfejo relativo (dó móvel) desenvolve o ouvido relativo em maior e menor: você aprende a reconhecer cada grau da escala (Do–Ti, Do–Re–Me–Fa–Sol–Le–Te ou números) pela tensão e pela atração próprias dele dentro da tonalidade.",
    ja: "移動ドの階名は、長調でも短調でも、相対的な音感を育てます。調の中のそれぞれの音（長調はド〜シ、短調はラ〜ソ、または音階の番号）を、その音ならではの緊張と引力で聴き分けられるようになります。",
    ko: "계이름(이동도법)은 장조와 단조의 상대음감을 길러 줘요. 조 안에서 음마다 지닌 긴장과 돌아가려는 힘으로 그 음을 알아듣는 법을 배워요. 장조는 도~시, 단조는 라~솔이에요. 음도 숫자로 바꿔도 돼요.",
    hu: "A szolmizáció a relatív hallást fejleszti dúrban és mollban: megtanulod minden hangfokot (dúrban dó–ti, mollban lá–szó, vagy fokszámok) a hangnemen belüli jellegzetes feszültségéről és oldási vágyáról felismerni."
  }),
  sections: html({
    de: `
      <h3>Ablauf jeder einzelnen Aufgabe</h3>
      <ul class="article-steps-list">
        <li><strong>1. Kontext-Kadenz:</strong> Zu Beginn erklingt im gewählten Tempo eine Referenzkadenz – in Dur <code>I – vi – IV – V</code>, in Moll <code>i – VI – iv – V</code> –, damit sich dein Gehör sicher in der Tonart einrichtet.</li>
        <li><strong>2. Gesuchter Einzelton:</strong> Nach einer deutlichen Pause hörst du genau eine Stufe aus dem aktiven Tonraum.</li>
        <li><strong>3. Antwort auf der Klaviatur:</strong> Nur die aktiven Töne der jeweiligen Übung tragen ihre Beschriftung (Dur: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, Moll: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em> oder wahlweise <em>Stufenzahlen</em>), eingerahmt von je einer Randtaste; inaktive Tasten sind abgedunkelt.</li>
        <li><strong>4. Rückmeldung &amp; Auflösung:</strong> Eine falsche Taste wird stumm als falsch markiert, damit deine Tonvorstellung stabil bleibt. Bei der richtigen Taste leuchtet sie auf und spielt automatisch die Auflösung zurück zur Tonika (<code>Do–Fa</code> abwärts, <code>Sol–Ti/Te</code> aufwärts).</li>
      </ul>

      <h3>Stufen treffen</h3>
      <p>Hier singst du selbst: Nach der Kadenz erscheint eine Stufe, und du triffst sie mit der Stimme. Lauscher hört über das Mikrofon zu.</p>

      <h3>Dur, Moll &amp; Eigene Tonart (Stufen-Aufbau)</h3>
      <ul class="article-steps-list">
        <li><strong>Stufe 1 &amp; 2 – Tonleiter-Hälften (je 4 Töne):</strong> Sanfter Einstieg mit nur 4 aktiven Tasten: zuerst die untere Hälfte <code>Do–Fa</code>, dann die obere Hälfte <code>Sol–Do</code> in fester Grundtonart (<code>C-Dur</code> bzw. <code>c-Moll</code>).</li>
        <li><strong>Stufe 3 &amp; 4 – Ganze Tonleiter (1 Oktave):</strong> Alle 7 Stufen in <code>C-Dur</code> / <code>c-Moll</code> (Stufe 3) bzw. in einer zufällig festgelegten anderen Tonart für die gesamte Sitzung (Stufe 4).</li>
        <li><strong>Stufe 5 &amp; 6 – Mehrere Oktaven:</strong> Der Zielton springt auch in tiefere oder höhere Oktaven – fest in <code>C-Dur</code> / <code>c-Moll</code> (Stufe 5) bzw. in einer festen Zufallstonart (Stufe 6).</li>
        <li><strong>Stufe 7 &amp; 8 – Tonartwechsel:</strong> Nach jeder richtigen Antwort wechselt die Tonart neu – erst innerhalb einer Oktave (Stufe 7), dann über mehrere Oktaven (Stufe 8).</li>
        <li><strong>Komplett in Dur &amp; Moll:</strong> Alle Stufen stehen spiegelbildlich für Dur und Natürlich Moll bereit.</li>
        <li><strong>Eigene Tonart (Dur &amp; Moll):</strong> Wähle Tongeschlecht (Dur/Moll), beliebige Tonart (alle 12 oder Zufall), Tonraum (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>Ganze Tonart</code>) und Oktavlage frei – vor dem Start oder jederzeit direkt über das klickbare Badge oben rechts in der Übung.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Hilfen, Mitsingen, Schreibweise &amp; Prüfung</h4>
        <p>Oben lädt <strong>Mitsingen</strong> (optional mit Summ-Pause) zum Nachsingen zurück zum Do ein; rechts daneben passt du das <strong>Tempo (BPM)</strong> an. Über der Klaviatur stehen der <strong>Tonarten-Button</strong> (spielt den Dur- oder Moll-Tonika-Akkord an), <strong>Tonika (Do)</strong> und <strong>Ton nochmal</strong> bereit. Unten wiederholt der <strong>Loop-Button</strong> den Zielton alle 3 Sekunden, <strong>Nur hören</strong> löst automatisch mit Auflösung auf. Zwischen <strong>Silben</strong> und <strong>Stufenzahlen</strong> (<code>1–7</code> bzw. <code>♭3, ♭6, ♭7</code>) sowie <strong>Auto-Weiter</strong> wechselst du in den <strong>App-Einstellungen</strong> – und die <strong>Kategorie-Prüfung</strong> testet Dur, Moll, Hälften, Dur &amp; Moll im Wechsel sowie deine Eigene Tonart.</p>
      </div>
    `,
    en: `
      <h3>How Every Round Works</h3>
      <ul class="article-steps-list">
        <li><strong>1. Context Cadence:</strong> A short reference progression tunes your ear cleanly into the key — <code>I – vi – IV – V</code> in Major or <code>i – VI – iv – V</code> in Minor.</li>
        <li><strong>2. Target Degree:</strong> After a brief pause, you hear one isolated degree from the active scale range.</li>
        <li><strong>3. Play It on the Keyboard:</strong> Only active notes carry labels (Major: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, Minor: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em>, or optional <em>Scale Numbers</em>), framed neatly with one border key on each side; inactive keys stay dimmed.</li>
        <li><strong>4. Silent Misses &amp; Natural Resolution:</strong> Wrong keys are marked silently so your tonal memory stays clean. The right key lights up and plays its functional resolution back home (<code>Do–Fa</code> downward, <code>Sol–Ti/Te</code> upward).</li>
      </ul>

      <h3>Sing Degrees</h3>
      <p>Here you sing yourself: after the cadence a scale degree appears, and you hit it with your voice. Lauscher listens through the microphone.</p>

      <h3>Major, Minor &amp; Custom Key (Level Progression)</h3>
      <ul class="article-steps-list">
        <li><strong>Levels 1 &amp; 2 – Scale Halves (4 Notes Each):</strong> Gentle starter stages with just 4 active keys — first the lower half <code>Do–Fa</code>, then the upper half <code>Sol–Do</code> in fixed <code>C Major</code> or <code>C Minor</code>.</li>
        <li><strong>Levels 3 &amp; 4 – Full Scale (1 Octave):</strong> All 7 degrees in fixed <code>C Major</code> / <code>C Minor</code> (Level 3) or a steady random key for the whole session (Level 4).</li>
        <li><strong>Levels 5 &amp; 6 – Multi-Octave:</strong> Target degrees jump into lower or higher octaves — in fixed <code>C Major</code> / <code>C Minor</code> (Level 5) or a fixed random key (Level 6).</li>
        <li><strong>Levels 7 &amp; 8 – Key Modulations:</strong> Every solved question modulates into a brand-new key — first within 1 octave (Level 7), then across multiple octaves (Level 8).</li>
        <li><strong>Full Major &amp; Minor Parity:</strong> All levels are available symmetrically for both Major and Natural Minor.</li>
        <li><strong>Custom Key (Major &amp; Minor):</strong> Freely choose Major or Minor, any of the 12 keys (or Random), scale range (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>Full Scale</code>), and octave register — either before starting or anytime via the clickable badge in the top right of the exercise.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Helpers, Sing Along, Labels &amp; Exam</h4>
        <p>At the top, the <strong>Sing along</strong> chip (with optional hum pause) invites you to sing back to Do / 1, while <strong>BPM</strong> sits right beside it. Above the keyboard sit the <strong>Key Badge</strong> (tap for the Major or Minor tonic triad), <strong>Tonic (Do)</strong>, and <strong>Replay Tone</strong>. Below, the <strong>Loop button</strong> repeats the target note every 3 seconds, and <strong>Listen Only</strong> reveals and resolves automatically. Switch between <strong>Syllables</strong> and <strong>Numbers</strong> (<code>1–7</code> / <code>♭3, ♭6, ♭7</code>) or <strong>Auto-Next</strong> anytime in <strong>App Settings</strong> — and take the <strong>Category Exam</strong> across Major, Minor, Halves, Major &amp; Minor mixed, or your Custom Key.</p>
      </div>
    `,
    fr: `
      <h3>Déroulement de chaque question</h3>
      <ul class="article-steps-list">
        <li><strong>1. Cadence de contexte :</strong> Une courte progression accorde proprement ton oreille sur le centre tonal — <code>I – vi – IV – V</code> en majeur ou <code>i – VI – iv – V</code> en mineur.</li>
        <li><strong>2. Note cible :</strong> Après un instant, tu entends un seul degré isolé issu de l’étendue active.</li>
        <li><strong>3. Répondre au clavier :</strong> Seules les touches actives affichent leur repère (majeur : <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, mineur : <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em> ou les <em>chiffres</em> en option), encadrées d’une touche de marge ; les autres touches restent atténuées.</li>
        <li><strong>4. Erreurs silencieuses &amp; Résolution naturelle :</strong> Une mauvaise touche clignote discrètement, sans son, afin de préserver ta mémoire tonale. La bonne touche s’illumine et joue sa résolution vers la tonique (<code>Do–Fa</code> vers le bas, <code>Sol–Ti/Te</code> vers le haut).</li>
      </ul>

      <h3>Chanter les degrés</h3>
      <p>Ici, c’est toi qui chantes : après la cadence, un degré s’affiche et tu le chantes. Lauscher écoute par le micro.</p>

      <h3>Majeur, Mineur &amp; Tonalité libre (progression)</h3>
      <ul class="article-steps-list">
        <li><strong>Niveaux 1 &amp; 2 – Moitiés de gamme (4 notes) :</strong> Démarrage en douceur sur 4 touches actives : moitié basse <code>Do–Fa</code> puis moitié haute <code>Sol–Do</code> en <code>Do majeur</code> ou <code>Do mineur</code> fixe.</li>
        <li><strong>Niveaux 3 &amp; 4 – Gamme complète (1 octave) :</strong> Les 7 degrés en <code>Do majeur</code> / <code>Do mineur</code> (Niveau 3) ou dans une tonalité aléatoire fixe pour la session (Niveau 4).</li>
        <li><strong>Niveaux 5 &amp; 6 – Multi-octaves :</strong> Les degrés sautent dans les octaves graves ou aiguës — en <code>Do majeur</code> / <code>Do mineur</code> fixe (Niveau 5) ou dans une tonalité aléatoire fixe (Niveau 6).</li>
        <li><strong>Niveaux 7 &amp; 8 – Modulations :</strong> Chaque bonne réponse change de tonalité — d’abord sur 1 octave (Niveau 7), puis sur plusieurs octaves (Niveau 8).</li>
        <li><strong>Majeur &amp; Mineur en miroir :</strong> Tous les niveaux existent à l’identique en majeur et en mineur naturel.</li>
        <li><strong>Tonalité libre (Majeur &amp; Mineur) :</strong> Choisis mode (majeur/mineur), tonalité (les 12 ou aléatoire), étendue (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>Gamme complète</code>) et octave — avant de lancer ou à tout moment via le badge cliquable en haut à droite de l’exercice.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Aides, Chanter, Étiquettes &amp; Examen</h4>
        <p>En haut, <strong>Chanter</strong> (avec <em>Pause fredonnée</em> en option) t’invite à chanter jusqu’au Do / 1, à côté du réglage <strong>Tempo (BPM)</strong>. Au-dessus du clavier se trouvent le <strong>badge de tonalité</strong> (joue l’accord tonique majeur ou mineur), <strong>Tonique (Do)</strong> et <strong>Réécouter</strong>. En bas, le bouton <strong>Boucle</strong> répète la note toutes les 3 secondes, et <strong>Écoute seule</strong> résout automatiquement. Bascule entre <strong>Syllabes</strong> et <strong>Chiffres</strong> (<code>1–7</code> / <code>♭3, ♭6, ♭7</code>) ou <strong>Suivant auto</strong> dans les <strong>Paramètres</strong> — et passe l’<strong>Examen de la catégorie</strong> (Majeur, Mineur, Moitiés, Majeur &amp; Mineur alternés ou Tonalité libre).</p>
      </div>
    `,
    es: `
      <h3>Cómo funciona cada ronda</h3>
      <ul class="article-steps-list">
        <li><strong>1. Cadencia de contexto:</strong> Una breve progresión afina tu oído sobre el centro tonal: <code>I – vi – IV – V</code> en mayor o <code>i – VI – iv – V</code> en menor.</li>
        <li><strong>2. Nota objetivo:</strong> Tras un instante, oyes un único grado aislado del rango activo.</li>
        <li><strong>3. Responder en el teclado:</strong> Solo las teclas activas muestran su referencia (mayor: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, menor: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em> o <em>números</em> en opción), rodeadas de una tecla de margen; el resto queda atenuado.</li>
        <li><strong>4. Errores silenciosos &amp; resolución natural:</strong> Una tecla equivocada parpadea sin sonido para preservar tu memoria tonal. La tecla correcta se ilumina y toca su resolución hacia la tónica (<code>Do–Fa</code> hacia abajo, <code>Sol–Ti/Te</code> hacia arriba).</li>
      </ul>

      <h3>Cantar grados</h3>
      <p>Aquí cantas tú: después de la cadencia aparece un grado y lo cantas. Lauscher escucha por el micrófono.</p>

      <h3>Mayor, Menor &amp; Tonalidad libre (progresión)</h3>
      <ul class="article-steps-list">
        <li><strong>Niveles 1 &amp; 2 – Mitades de escala (4 notas):</strong> Entrada gradual con solo 4 teclas activas: primero la mitad inferior <code>Do–Fa</code> y luego la superior <code>Sol–Do</code> en <code>Do mayor</code> o <code>Do menor</code> fijo.</li>
        <li><strong>Niveles 3 &amp; 4 – Escala completa (1 octava):</strong> Los 7 grados en <code>Do mayor</code> / <code>Do menor</code> (nivel 3) o en una tonalidad aleatoria fija para toda la sesión (nivel 4).</li>
        <li><strong>Niveles 5 &amp; 6 – Varias octavas:</strong> Los grados saltan a octavas graves o agudas en <code>Do mayor</code> / <code>Do menor</code> fijo (nivel 5) o en una tonalidad aleatoria fija (nivel 6).</li>
        <li><strong>Niveles 7 &amp; 8 – Modulaciones:</strong> Cada respuesta correcta cambia de tonalidad: primero en 1 octava (nivel 7) y luego en varias octavas (nivel 8).</li>
        <li><strong>Mayor y Menor completos:</strong> Todos los niveles existen de forma simétrica para mayor y menor natural.</li>
        <li><strong>Tonalidad libre (Mayor y Menor):</strong> Elige modo (mayor/menor), cualquiera de las 12 tonalidades (o aleatorio), rango (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>Escala completa</code>) y octava antes de empezar o en cualquier momento desde la insignia superior derecha del ejercicio.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Ayudas, cantar, etiquetas &amp; examen</h4>
        <p>Arriba, <strong>Cantar</strong> (con <em>pausa para tararear</em> opcional) te invita a cantar hasta el Do / 1, junto al ajuste de <strong>Tempo (BPM)</strong>. Encima del teclado están la <strong>insignia de tonalidad</strong> (toca el acorde de tónica mayor o menor), <strong>Tónica (Do)</strong> y <strong>Repetir</strong>. Abajo, el botón <strong>Bucle</strong> repite la nota cada 3 segundos y <strong>Solo escucha</strong> resuelve automáticamente. Alterna entre <strong>Sílabas</strong> y <strong>Números</strong> (<code>1–7</code> / <code>♭3, ♭6, ♭7</code>) o <strong>Siguiente automático</strong> en los <strong>Ajustes</strong>, y realiza el <strong>Examen de categoría</strong> (Mayor, Menor, Mitades, Mayor y Menor alternados o Tonalidad libre).</p>
      </div>
    `,
    it: `
      <h3>Come funziona ogni domanda</h3>
      <ul class="article-steps-list">
        <li><strong>1. Cadenza di contesto:</strong> Una breve progressione sintonizza l’orecchio sul centro tonale: <code>I – vi – IV – V</code> in maggiore o <code>i – VI – iv – V</code> in minore.</li>
        <li><strong>2. Nota target:</strong> Dopo un istante, ascolti un singolo grado isolato dall’ambito attivo.</li>
        <li><strong>3. Rispondere sulla tastiera:</strong> Solo i tasti attivi mostrano il proprio riferimento (maggiore: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, minore: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em> oppure <em>numeri</em> in opzione), circondati da un tasto di margine; il resto rimane attenuato.</li>
        <li><strong>4. Errori silenziosi &amp; risoluzione naturale:</strong> Un tasto sbagliato lampeggia senza suono per preservare la tua memoria tonale. Il tasto corretto si illumina e suona la sua risoluzione verso la tonica (<code>Do–Fa</code> verso il basso, <code>Sol–Ti/Te</code> verso l’alto).</li>
      </ul>

      <h3>Cantare i gradi</h3>
      <p>Qui canti tu: dopo la cadenza compare un grado e lo canti. Lauscher ascolta dal microfono.</p>

      <h3>Maggiore, Minore &amp; Tonalità libera (progressione)</h3>
      <ul class="article-steps-list">
        <li><strong>Livelli 1 &amp; 2 – Metà di scala (4 note):</strong> Ingresso graduale con soli 4 tasti attivi: prima la metà inferiore <code>Do–Fa</code> e poi la superiore <code>Sol–Do</code> in <code>Do maggiore</code> o <code>Do minore</code> fisso.</li>
        <li><strong>Livelli 3 &amp; 4 – Scala completa (1 ottava):</strong> Tutti e 7 i gradi in <code>Do maggiore</code> / <code>Do minore</code> (livello 3) o in una tonalità casuale fissa per tutta la sessione (livello 4).</li>
        <li><strong>Livelli 5 &amp; 6 – Più ottave:</strong> I gradi saltano in ottave gravi o acute in <code>Do maggiore</code> / <code>Do minore</code> fisso (livello 5) o in una tonalità casuale fissa (livello 6).</li>
        <li><strong>Livelli 7 &amp; 8 – Modulazioni:</strong> Ogni risposta corretta cambia tonalità: prima in 1 ottava (livello 7) e poi su più ottave (livello 8).</li>
        <li><strong>Maggiore e Minore completi:</strong> Tutti i livelli esistono in modo simmetrico per maggiore e minore naturale.</li>
        <li><strong>Tonalità libera (Maggiore e Minore):</strong> Scegli modo (maggiore/minore), una qualsiasi delle 12 tonalità (o casuale), ambito (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>Scala completa</code>) e ottava prima di iniziare o in qualsiasi momento dal badge in alto a destra dell’esercizio.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Aiuti, cantare, etichette &amp; esame</h4>
        <p>In alto, <strong>Canta</strong> (con <em>pausa per canticchiare</em> opzionale) ti invita a cantare fino al Do / 1, accanto alla regolazione del <strong>Tempo (BPM)</strong>. Sopra la tastiera trovi il <strong>badge della tonalità</strong> (suona l’accordo di tonica maggiore o minore), <strong>Tonica (Do)</strong> e <strong>Ripeti</strong>. Sotto, il pulsante <strong>Loop</strong> ripete la nota ogni 3 secondi e <strong>Solo ascolto</strong> risolve automaticamente. Alterna tra <strong>Sillabe</strong> e <strong>Numeri</strong> (<code>1–7</code> / <code>♭3, ♭6, ♭7</code>) o <strong>Avanti automatico</strong> nelle <strong>Impostazioni</strong>, e affronta l’<strong>Esame di categoria</strong> (Maggiore, Minore, Metà, Maggiore e Minore alternati o Tonalità libera).</p>
      </div>
    `,
    nl: `
      <h3>Hoe elke ronde werkt</h3>
      <ul class="article-steps-list">
        <li><strong>1. Contextcadens:</strong> Een korte referentiecadens stemt je gehoor zuiver af op de toonsoort — <code>I – vi – IV – V</code> in majeur of <code>i – VI – iv – V</code> in mineur.</li>
        <li><strong>2. Doeltrap:</strong> Na een korte pauze hoor je één losse toonladdertrap uit het actieve toonbereik.</li>
        <li><strong>3. Speel het op het klavier:</strong> Alleen actieve tonen hebben een label (majeur: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, mineur: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em>, of optioneel <em>trapnummers</em>), netjes omlijst door één randtoets aan elke kant; inactieve toetsen blijven gedimd.</li>
        <li><strong>4. Stille fouten &amp; natuurlijke oplossing:</strong> Verkeerde toetsen worden stil gemarkeerd zodat je toongeheugen zuiver blijft. De juiste toets licht op en speelt automatisch de oplossing terug naar de tonica (<code>Do–Fa</code> omlaag, <code>Sol–Ti/Te</code> omhoog).</li>
      </ul>

      <h3>Trappen zingen</h3>
      <p>Hier zing je zelf: na de cadens verschijnt er een toonladdertrap en die zing je met je stem. Lauscher luistert mee via de microfoon.</p>

      <h3>Majeur, mineur &amp; eigen toonsoort (niveau-opbouw)</h3>
      <ul class="article-steps-list">
        <li><strong>Niveau 1 &amp; 2 – Toonladderhelften (elk 4 tonen):</strong> Een rustige start met slechts 4 actieve toetsen — eerst de onderste helft <code>Do–Fa</code> en daarna de bovenste helft <code>Sol–Do</code> in een vaste toonsoort <code>C Major</code> of <code>C Minor</code>.</li>
        <li><strong>Niveau 3 &amp; 4 – Volledige toonladder (1 octaaf):</strong> Alle 7 trappen in vast <code>C Major</code> / <code>C Minor</code> (niveau 3) of in een vaste willekeurige toonsoort voor de hele sessie (niveau 4).</li>
        <li><strong>Niveau 5 &amp; 6 – Meerdere octaven:</strong> De doeltonen springen naar lagere of hogere octaven — in vast <code>C Major</code> / <code>C Minor</code> (niveau 5) of in een vaste willekeurige toonsoort (niveau 6).</li>
        <li><strong>Niveau 7 &amp; 8 – Toonsoortwisselingen:</strong> Na elk goed antwoord moduleert de oefening naar een gloednieuwe toonsoort — eerst binnen 1 octaaf (niveau 7) en daarna over meerdere octaven (niveau 8).</li>
        <li><strong>Volledig in majeur &amp; mineur:</strong> Alle niveaus zijn spiegelbeeldig beschikbaar voor zowel majeur als natuurlijk mineur.</li>
        <li><strong>Eigen toonsoort (majeur &amp; mineur):</strong> Kies vrij voor majeur of mineur, een van de 12 toonsoorten (of willekeurig), het toonbereik (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>Full Scale</code>) en het octaafregister — voor de start of op elk moment via de klikbare badge rechtsboven in de oefening.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Hulpmiddelen, meezingen, notatie &amp; examen</h4>
        <p>Bovenaan nodigt de knop <strong>Meezingen</strong> (optioneel met neuriepauze) je uit om terug te zingen naar Do / 1, met <strong>BPM</strong> er direct naast. Boven het klavier staan de <strong>toonsoort-badge</strong> (tik voor de majeur- of mineurdrieklank op de tonica), <strong>Tonica (Do)</strong> en <strong>Toon herhalen</strong>. Onderaan herhaalt de <strong>Loop-knop</strong> de doeltoon elke 3 seconden, en <strong>Alleen luisteren</strong> onthult en lost de toon automatisch op. Wissel op elk moment tussen <strong>Lettergrepen</strong> en <strong>Cijfers</strong> (<code>1–7</code> / <code>♭3, ♭6, ♭7</code>) of <strong>Automatisch volgende</strong> in de <strong>App-instellingen</strong> — en doe het <strong>Categorie-examen</strong> voor majeur, mineur, helften, majeur &amp; mineur gemengd, of je eigen toonsoort.</p>
      </div>
    `,
    da: `
      <h3>Forløbet i hver enkelt opgave</h3>
      <ul class="article-steps-list">
        <li><strong>1. Kontekstkadence:</strong> Til at begynde med klinger en referencekadence i valgt tempo – i dur <code>I – vi – IV – V</code>, i mol <code>i – VI – iv – V</code> – så dit øre stiller sig trygt ind på tonearten.</li>
        <li><strong>2. Søgt enkelttone:</strong> Efter en tydelig pause hører du præcis ét trin fra det aktive toneområde.</li>
        <li><strong>3. Svar på klaviaturet:</strong> Kun de aktive toner i den aktuelle øvelse har markering (dur: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, mol: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em> eller valgfrit <em>trintal</em>), rammet ind af én kanttangent på hver side; inaktive tangenter er nedtonet.</li>
        <li><strong>4. Tilbagemelding og opløsning:</strong> En fejl tangent markeres stille som fejl, så din indre forestilling om tonen holder sig stabil. Ved den rigtige tangent lyser den op og spiller automatisk opløsningen tilbage til tonika (<code>Do–Fa</code> nedad, <code>Sol–Ti/Te</code> opad).</li>
      </ul>

      <h3>Syng trin</h3>
      <p>Her synger du selv: Efter kadencen vises et skalatrin, og du rammer det med stemmen. Lauscher lytter via mikrofonen.</p>

      <h3>Dur, mol og egen toneart (niveauopbygning)</h3>
      <ul class="article-steps-list">
        <li><strong>Niveau 1 og 2 – Skalahalvdele (4 toner hver):</strong> Blød start med kun 4 aktive tangenter: først den nedre halvdel <code>Do–Fa</code>, så den øvre halvdel <code>Sol–Do</code> i fast grundtoneart (<code>c-dur</code> eller <code>c-mol</code>).</li>
        <li><strong>Niveau 3 og 4 – Hel skala (1 oktav):</strong> Alle 7 trin i <code>c-dur</code> / <code>c-mol</code> (niveau 3) eller i en tilfældig valgt anden toneart for hele øvepasset (niveau 4).</li>
        <li><strong>Niveau 5 og 6 – Flere oktaver:</strong> Måltonen hopper også til dybere eller højere oktaver – fast i <code>c-dur</code> / <code>c-mol</code> (niveau 5) eller i en fast tilfældig toneart (niveau 6).</li>
        <li><strong>Niveau 7 og 8 – Toneartsskifte:</strong> Efter hvert rigtigt svar skifter tonearten igen – først indenfor én oktav (niveau 7), så over flere oktaver (niveau 8).</li>
        <li><strong>Komplet i dur og mol:</strong> Alle niveauer står spejlvendt klare for både dur og naturlig mol.</li>
        <li><strong>Egen toneart (dur og mol):</strong> Vælg tonekøn (dur/mol), valgfri toneart (alle 12 eller tilfældig), toneområde (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>Hel toneart</code>) og oktavleje frit – før start eller når som helst direkte via det klikbare mærke øverst til højre i øvelsen.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Hjælpemidler, synge med, skrivemåde og prøve</h4>
        <p>Øverst inviterer <strong>Syng med</strong> (valgfrit med nynnepause) til at synge efter tilbage til Do; lige ved siden af justerer du <strong>Tempo (BPM)</strong>. Over klaviaturet ligger <strong>toneartsknappen</strong> (spiller dur- eller mol-tonikaakkorden), <strong>Tonika (Do)</strong> og <strong>Tone igen</strong> klare. Nedenfor gentager <strong>Løkke-knappen</strong> måltonen hvert 3. sekund, og <strong>Lyt kun</strong> løser automatisk med opløsning. Mellem <strong>stavelser</strong> og <strong>trintal</strong> (<code>1–7</code> eller <code>♭3, ♭6, ♭7</code>) samt <strong>Auto-næste</strong> veksler du i <strong>App-indstillinger</strong> – og <strong>kategoriprøven</strong> tester dur, mol, halvdele, dur og mol vekselvis samt din egen toneart.</p>
      </div>
    `,
    no: `
      <h3>Forløpet i hver enkelt oppgave</h3>
      <ul class="article-steps-list">
        <li><strong>1. Kontekstkadens:</strong> Til å begynne med klinger en referansekadens i valgt tempo – i dur <code>I – vi – IV – V</code>, i moll <code>i – VI – iv – V</code> – slik at øret ditt stiller seg trygt inn på tonearten.</li>
        <li><strong>2. Søkt enkelttone:</strong> Etter en tydelig pause hører du nøyaktig ett trinn fra det aktive toneområdet.</li>
        <li><strong>3. Svar på klaviaturet:</strong> Bare de aktive tonene i den aktuelle øvelsen har merking (dur: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, moll: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em> eller valgfritt <em>trinntall</em>), rammet inn av én kanttangent på hver side; inaktive tangenter er nedtonet.</li>
        <li><strong>4. Tilbakemelding og oppløsning:</strong> En feil tangent markeres stille som feil, slik at toneforestillingen din holder seg stabil. Ved riktig tangent lyser den opp og spiller automatisk oppløsningen tilbake til tonika (<code>Do–Fa</code> nedover, <code>Sol–Ti/Te</code> oppover).</li>
      </ul>

      <h3>Syng trinn</h3>
      <p>Her synger du selv: Etter kadensen vises et skalatrinn, og du treffer det med stemmen. Lauscher lytter via mikrofonen.</p>

      <h3>Dur, moll og egen toneart (nivåoppbygging)</h3>
      <ul class="article-steps-list">
        <li><strong>Nivå 1 og 2 – Skalahalvdeler (4 toner hver):</strong> Myk start med bare 4 aktive tangenter: først den nedre halvdelen <code>Do–Fa</code>, så den øvre halvdelen <code>Sol–Do</code> i fast grunntoneart (<code>C-dur</code> eller <code>c-moll</code>).</li>
        <li><strong>Nivå 3 og 4 – Hel skala (1 oktav):</strong> Alle 7 trinnene i <code>C-dur</code> / <code>c-moll</code> (nivå 3) eller i en tilfeldig valgt annen toneart for hele økten (nivå 4).</li>
        <li><strong>Nivå 5 og 6 – Flere oktaver:</strong> Måltonen hopper også til dypere eller høyere oktaver – fast i <code>C-dur</code> / <code>c-moll</code> (nivå 5) eller i en fast tilfeldig toneart (nivå 6).</li>
        <li><strong>Nivå 7 og 8 – Toneartsskifte:</strong> Etter hvert riktig svar skifter tonearten på nytt – først innenfor én oktav (nivå 7), så over flere oktaver (nivå 8).</li>
        <li><strong>Komplett i dur og moll:</strong> Alle nivåer står speilvendt klare for både dur og naturlig moll.</li>
        <li><strong>Egen toneart (dur og moll):</strong> Velg tonekjønn (dur/moll), valgfri toneart (alle 12 eller tilfeldig), toneområde (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>Hel toneart</code>) og oktavleie fritt – før start eller når som helst direkte via det klikkbare merket øverst til høyre i øvelsen.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Hjelpemidler, synge med, skrivemåte og prøve</h4>
        <p>Øverst inviterer <strong>Syng med</strong> (valgfritt med nynnepause) til å synge etter tilbake til Do; rett ved siden av justerer du <strong>Tempo (BPM)</strong>. Over klaviaturet ligger <strong>toneartsknappen</strong> (spiller dur- eller moll-tonikaakkorden), <strong>Tonika (Do)</strong> og <strong>Tone på nytt</strong> klare. Nedenfor gjentar <strong>Sløyfe-knappen</strong> måltonen hvert 3. sekund, og <strong>Bare lytt</strong> løser automatisk med oppløsning. Mellom <strong>stavelser</strong> og <strong>trinntall</strong> (<code>1–7</code> eller <code>♭3, ♭6, ♭7</code>) samt <strong>Auto-neste</strong> veksler du i <strong>App-innstillinger</strong> – og <strong>kategoriprøven</strong> tester dur, moll, halvdeler, dur og moll vekselvis samt din egen toneart.</p>
      </div>
    `,
    pl: `
      <h3>Przebieg każdej rundy</h3>
      <ul class="article-steps-list">
        <li><strong>1. Kadencja kontekstowa:</strong> Krótki przebieg zakotwicza tonację — <code>I – vi – IV – V</code> w dur lub <code>i – VI – iv – V</code> w moll.</li>
        <li><strong>2. Szukany dźwięk:</strong> Po chwili ciszy wybrzmiewa jedna izolowana nuta z aktywnego zakresu.</li>
        <li><strong>3. Wybór na klawiaturze:</strong> Oznaczenia (dur: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, moll: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em> lub opcjonalnie <em>cyfry stopni</em>) mają tylko aktywne klawisze w czytelnej ramce; pozostałe są wygaszone.</li>
        <li><strong>4. Ciche błędy i naturalne rozwiązanie:</strong> Błędny klawisz zostaje oznaczony jako błąd bez dźwięku, by nie zaburzać pamięci tonacji. Trafiony klawisz się podświetla i gra rozwiązanie do toniki (<code>Do–Fa</code> w dół, <code>Sol–Ti/Te</code> w górę).</li>
      </ul>

      <h3>Trafiaj stopnie</h3>
      <p>Tutaj śpiewasz: po kadencji pojawia się stopień, a Ty trafiasz w niego głosem. Lauscher słucha przez mikrofon.</p>

      <h3>Dur, Moll i Własna tonacja (układ poziomów)</h3>
      <ul class="article-steps-list">
        <li><strong>Poziomy 1 i 2 – Połówki gamy (po 4 dźwięki):</strong> Łagodny start na 4 aktywnych klawiszach: najpierw dolna połowa <code>Do–Fa</code>, potem górna połowa <code>Sol–Do</code> w stałym <code>C-dur</code> lub <code>c-moll</code>.</li>
        <li><strong>Poziomy 3 i 4 – Cała gama (1 oktawa):</strong> Wszystkie 7 stopni w <code>C-dur</code> / <code>c-moll</code> (poziom 3) albo w jednej losowej tonacji na całą sesję (poziom 4).</li>
        <li><strong>Poziomy 5 i 6 – Wiele oktaw:</strong> Dźwięki przeskakują w niższe lub wyższe oktawy — w stałym <code>C-dur</code> / <code>c-moll</code> (poziom 5) lub w losowej stałej tonacji (poziom 6).</li>
        <li><strong>Poziomy 7 i 8 – Modulacje:</strong> Po każdej trafnej odpowiedzi ucho przechodzi do nowej tonacji — w 1 oktawie (poziom 7) i w wielu oktawach (poziom 8).</li>
        <li><strong>Pełna symetria Dur i Moll:</strong> Wszystkie poziomy są dostępne identycznie dla dur i moll naturalnego.</li>
        <li><strong>Własna tonacja (Dur i Moll):</strong> Swobodnie wybierz tryb (dur/moll), jedną z 12 tonacji (lub losowo), zakres (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>Cała gama</code>) oraz oktawę — przed startem albo w każdej chwili przez klikalną plakietkę u góry po prawej stronie ćwiczenia.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Pomoce, Śpiewanie, Etykiety i Egzamin</h4>
        <p>U góry <strong>Śpiewaj</strong> (opcjonalnie z <em>Pauzą na nucenie</em>) zachęca do zaśpiewania powrotu do Do / 1, tuż obok regulacji <strong>Tempo (BPM)</strong>. Nad klawiaturą znajdziesz <strong>plakietkę tonacji</strong> (gra akord toniki dur lub moll), <strong>Tonika (Do)</strong> oraz <strong>Powtórz dźwięk</strong>. <strong>Pętla</strong> powtarza szukaną nutę co 3 sekundy, a <strong>Tylko słuchaj</strong> rozwiązuje automatycznie. Przełączaj <strong>Sylaby</strong> vs. <strong>Cyfry</strong> (<code>1–7</code> / <code>♭3, ♭6, ♭7</code>) i <strong>Autonastępne</strong> w <strong>Ustawieniach</strong> — a <strong>Egzamin kategorii</strong> sprawdza Dur, Moll, Połówki, Dur i Moll naprzemiennie oraz Własną tonację.</p>
      </div>
    `,
    cs: `
      <h3>Průběh každé úlohy</h3>
      <ul class="article-steps-list">
        <li><strong>1. Kadence pro kontext:</strong> Na začátku zazní ve zvoleném tempu referenční kadence – v dur <code>I – vi – IV – V</code>, v moll <code>i – VI – iv – V</code> –, aby se tvůj sluch v tónině jistě usadil.</li>
        <li><strong>2. Hledaný tón:</strong> Po zřetelné pauze uslyšíš přesně jeden stupeň z aktivního tónového prostoru.</li>
        <li><strong>3. Odpověď na klaviatuře:</strong> Popisky mají jen aktivní tóny daného cvičení (dur: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, moll: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em> nebo volitelně <em>čísla stupňů</em>), na každém kraji je jedna okrajová klávesa; neaktivní klávesy jsou ztmavené.</li>
        <li><strong>4. Zpětná vazba a rozvod:</strong> Nesprávná klávesa se potichu označí jako chybná, aby tvá představa tónu zůstala stabilní. Správná klávesa se rozsvítí a automaticky zahraje rozvod zpátky do tóniky (<code>Do–Fa</code> dolů, <code>Sol–Ti/Te</code> nahoru).</li>
      </ul>

      <h3>Zpívání stupňů</h3>
      <p>Tady zpíváš ty: po kadenci se objeví stupeň a ty ho trefíš hlasem. Lauscher poslouchá přes mikrofon.</p>

      <h3>Dur, moll a vlastní tónina (stavba úrovní)</h3>
      <ul class="article-steps-list">
        <li><strong>Úrovně 1 a 2 – Poloviny stupnice (po 4 tónech):</strong> Pozvolný začátek jen se 4 aktivními klávesami: nejdřív spodní polovina <code>Do–Fa</code>, potom horní polovina <code>Sol–Do</code> v pevné základní tónině (<code>C dur</code> nebo <code>c moll</code>).</li>
        <li><strong>Úrovně 3 a 4 – Celá stupnice (1 oktáva):</strong> Všech 7 stupňů v <code>C dur</code> / <code>c moll</code> (úroveň 3) nebo v jiné, náhodně určené tónině pro celé cvičení (úroveň 4).</li>
        <li><strong>Úrovně 5 a 6 – Více oktáv:</strong> Cílový tón skáče i do nižších nebo vyšších oktáv – pevně v <code>C dur</code> / <code>c moll</code> (úroveň 5) nebo v jedné pevné náhodné tónině (úroveň 6).</li>
        <li><strong>Úrovně 7 a 8 – Změna tóniny:</strong> Po každé správné odpovědi se tónina změní – nejdřív v rámci jedné oktávy (úroveň 7), potom přes více oktáv (úroveň 8).</li>
        <li><strong>Kompletně v dur i moll:</strong> Všechny úrovně jsou k dispozici zrcadlově pro dur i přirozenou moll.</li>
        <li><strong>Vlastní tónina (dur a moll):</strong> Tónorod (dur/moll), libovolnou tóninu (všech 12 nebo náhodně), tónový prostor (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>Celá tónina</code>) i polohu oktávy zvolíš volně – před začátkem nebo kdykoli přímo přes štítek vpravo nahoře ve cvičení.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Pomůcky, zpěv, zápis a zkouška</h4>
        <p>Nahoře tě <strong>Zpívat si k tomu</strong> (volitelně s pauzou na broukání) zve k dozpívání zpátky na Do; vpravo vedle upravíš <strong>tempo (BPM)</strong>. Nad klaviaturou je <strong>tlačítko tóniny</strong> (zahraje durový nebo mollový akord tóniky), <strong>Tónika (Do)</strong> a <strong>Tón znovu</strong>. Dole opakuje <strong>tlačítko Smyčka</strong> cílový tón každé 3 sekundy, <strong>Jen poslech</strong> úlohu automaticky vyřeší i s rozvodem. Mezi <strong>slabikami</strong> a <strong>čísly stupňů</strong> (<code>1–7</code>, případně <code>♭3, ♭6, ♭7</code>) a také <strong>Automaticky dál</strong> přepínáš v <strong>nastavení aplikace</strong> – a <strong>zkouška kategorie</strong> prověří dur, moll, poloviny, střídání dur a moll i tvou vlastní tóninu.</p>
      </div>
    `,
    tr: `
      <h3>Her turun akışı</h3>
      <ul class="article-steps-list">
        <li><strong>1. Bağlam kadansı:</strong> Kısa bir yürüyüş kulağını ton merkezine ayarlar: majörde <code>I – vi – IV – V</code> veya minörde <code>i – VI – iv – V</code>.</li>
        <li><strong>2. Hedef nota:</strong> Kısa bir an sonra aktif aralıktan tek bir derece yalıtılmış olarak çalar.</li>
        <li><strong>3. Klavyede yanıtlama:</strong> Yalnızca aktif tuşlar etiketini gösterir (majör: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, minör: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em> veya isteğe bağlı <em>rakamlar</em>), kenarlarda birer pay tuşu bırakılır; geri kalanı soluk kalır.</li>
        <li><strong>4. Sessiz hatalar &amp; doğal çözüm:</strong> Yanlış tuş tonal hafızanı bozmamak için sessizce yanıp söner. Doğru tuş aydınlanır ve toniğe doğal çözümünü çalar (<code>Do–Fa</code> aşağı, <code>Sol–Ti/Te</code> yukarı).</li>
      </ul>

      <h3>Dereceleri tuttur</h3>
      <p>Burada sen söylersin: kadanstan sonra bir derece görünür ve onu sesinle tutturursun. Lauscher mikrofondan dinler.</p>

      <h3>Majör, Minör &amp; Serbest Ton (ilerleme)</h3>
      <ul class="article-steps-list">
        <li><strong>Seviye 1 &amp; 2 – Dizi yarıları (4 nota):</strong> Yalnızca 4 aktif tuşla yumuşak başlangıç: sabit <code>Do majör</code> veya <code>Do minör</code> içinde önce alt yarı <code>Do–Fa</code>, sonra üst yarı <code>Sol–Do</code>.</li>
        <li><strong>Seviye 3 &amp; 4 – Tam dizi (1 oktav):</strong> Sabit <code>Do majör</code> / <code>Do minör</code> (seviye 3) veya oturum boyunca sabit rastgele bir tonda (seviye 4) 7 derecenin tamamı.</li>
        <li><strong>Seviye 5 &amp; 6 – Çoklu oktav:</strong> Dereceler sabit <code>Do majör</code> / <code>Do minör</code> (seviye 5) veya sabit rastgele bir tonda (seviye 6) pes ya da tiz oktavlara atlar.</li>
        <li><strong>Seviye 7 &amp; 8 – Modülasyonlar:</strong> Her doğru cevapta ton değişir: önce 1 oktavda (seviye 7), ardından çoklu oktavda (seviye 8).</li>
        <li><strong>Tam Majör ve Minör:</strong> Tüm seviyeler hem majör hem doğal minör için simetrik olarak mevcuttur.</li>
        <li><strong>Serbest Ton (Majör &amp; Minör):</strong> Başlamadan önce veya alıştırma sırasında sağ üst rozetten modu (majör/minör), 12 tondan herhangi birini (veya rastgele), kapsamı (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>Tam dizi</code>) ve oktavı seç.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Yardımcılar, söyleme, etiketler &amp; sınav</h4>
        <p>Üstte <strong>Tempo (BPM)</strong> ayarının yanında <strong>Söyle</strong> (isteğe bağlı <em>mırıldanma arasıyla</em>) seni Do / 1'e kadar söylemeye davet eder. Klavyenin üstünde <strong>ton rozeti</strong> (majör veya minör tonik akorunu çalar), <strong>Tonik (Do)</strong> ve <strong>Tekrarla</strong> bulunur. Altta <strong>Döngü</strong> düğmesi notayı her 3 saniyede bir tekrarlar ve <strong>Yalnızca Dinle</strong> otomatik çözer. <strong>Ayarlar</strong>'dan <strong>Heceler</strong> ile <strong>Rakamlar</strong> (<code>1–7</code> / <code>♭3, ♭6, ♭7</code>) veya <strong>Otomatik İleri</strong> arasında geçiş yap ve <strong>Kategori Sınavı</strong>'na gir.</p>
      </div>
    `,
    uk: `
      <h3>Як проходить кожен раунд</h3>
      <ul class="article-steps-list">
        <li><strong>1. Контекстний каданс:</strong> Коротка послідовність надійно фіксує тональний центр — <code>I – vi – IV – V</code> у мажорі або <code>i – VI – iv – V</code> у мінорі.</li>
        <li><strong>2. Цільовий ступінь:</strong> Після паузи звучить одна ізольована нота з активного діапазону.</li>
        <li><strong>3. Натисни на клавіатурі:</strong> Підписані (мажор: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, мінор: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em> або опціонально <em>цифри ступенів</em>) лише активні клавіші в зручній рамці; інші приглушено.</li>
        <li><strong>4. Тихі помилки й природне розв’язання:</strong> Помилкове натискання позначається як помилка без звуку, щоб не збивати ладову пам’ять. Правильна клавіша загоряється і програє розв’язання до тоніки (<code>Do–Fa</code> униз, <code>Sol–Ti/Te</code> угору).</li>
      </ul>

      <h3>Влучай у ступені</h3>
      <p>Тут співаєш ти: після кадансу з’являється ступінь, і ти влучаєш у нього голосом. Lauscher слухає через мікрофон.</p>

      <h3>Мажор, Мінор і Власна тональність (рівні)</h3>
      <ul class="article-steps-list">
        <li><strong>Рівні 1 і 2 – Половини гами (по 4 ноти):</strong> М’який старт лише з 4 активними клавішами: нижня половина <code>Do–Fa</code>, потім верхня <code>Sol–Do</code> у фіксованому <code>до мажорі</code> чи <code>до мінорі</code>.</li>
        <li><strong>Рівні 3 і 4 – Повна гама (1 октава):</strong> Усі 7 ступенів у <code>до мажорі</code> / <code>до мінорі</code> (рівень 3) або в одній випадковій тональності на всю сесію (рівень 4).</li>
        <li><strong>Рівні 5 і 6 – Кілька октав:</strong> Цільові ноти стрибають у нижчу чи вищу октаву — у фіксованій <code>C</code> (рівень 5) або випадковій сталій тональності (рівень 6).</li>
        <li><strong>Рівні 7 і 8 – Модуляції:</strong> Кожне розгадане завдання переносить слух у нову тональність — спершу в 1 октаві (рівень 7), потім у кількох октавах (рівень 8).</li>
        <li><strong>Повний набір для Мажору й Мінору:</strong> Усі рівні симетрично доступні для мажору та натурального мінору.</li>
        <li><strong>Власна тональність (Мажор і Мінор):</strong> Обирай лад (мажор/мінор), будь-яку з 12 тональностей (або випадково), діапазон (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>Повна гама</code>) та октаву — перед стартом або будь-коли через клікабельний бейдж угорі праворуч у вправі.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Підказки, Спів, Позначення та Іспит</h4>
        <p>Угорі <strong>Співай</strong> (із <em>Паузою для наспівування</em> за бажанням) пропонує проспівати ступінь до Do / 1, поруч регулюється <strong>Темп (BPM)</strong>. Над клавіатурою розташовані <strong>бейдж тональності</strong> (грає мажорний або мінорний тонічний тризвук), <strong>Тоніка (Do)</strong> і <strong>Ще раз ноту</strong>. <strong>Повтор по колу</strong> повторює звук кожні 3 секунди, а <strong>Лише слухати</strong> розв’язує автоматично. Перемикай <strong>Склади</strong> vs. <strong>Цифри</strong> (<code>1–7</code> / <code>♭3, ♭6, ♭7</code>) та <strong>Авто-перехід</strong> у <strong>Налаштуваннях</strong> — а <strong>Іспит категорії</strong> перевіряє Мажор, Мінор, Половини, Мажор і Мінор по черзі та Власну тональність.</p>
      </div>
    `,
    ur: `
      <h3>ہر راؤنڈ کیسے چلتا ہے</h3>
      <ul class="article-steps-list">
        <li><strong>1. سیاق کیڈنس:</strong> مختصر سلسلہ کان کو کلید میں سیٹ کرتا ہے — میجر میں <code>I – vi – IV – V</code> اور مائنر میں <code>i – VI – iv – V</code>۔</li>
        <li><strong>2. مطلوبہ درجہ:</strong> مختصر وقفے کے بعد فعال دائرے کا ایک سُر اکیلا بجتا ہے۔</li>
        <li><strong>3. کی بورڈ پر بجائیں:</strong> صرف فعال کنجیوں پر نام (میجر: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>، مائنر: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em> یا <em>درجہ نمبرز</em>) لکھے ہوتے ہیں؛ غیر متعلقہ کنجیاں مدھم رہتی ہیں۔</li>
        <li><strong>4. خاموش غلطی اور فطری حل:</strong> غلط کنجی بغیر آواز کے غلط نشان زد ہوتی ہے تاکہ کان کی یادداشت خراب نہ ہو۔ صحیح کنجی روشن ہو کر ٹانک تک واپسی سناتی ہے (<code>Do–Fa</code> نیچے، <code>Sol–Ti/Te</code> اوپر)۔</li>
      </ul>

      <h3>درجے گا کر پکڑیں</h3>
      <p>یہاں آپ خود گاتے ہیں: کیڈنس کے بعد ایک درجہ نظر آتا ہے اور آپ اسے گا کر پکڑتے ہیں۔ Lauscher مائیکروفون سے سنتا ہے۔</p>

      <h3>میجر، مائنر اور اپنی کلید (سطحوں کی ترتیب)</h3>
      <ul class="article-steps-list">
        <li><strong>لیول 1 و 2 – اسکیل کے حصے (4 سُر):</strong> آسان شروعات صرف 4 فعال کنجیوں کے ساتھ: پہلے نچلا حصہ <code>Do–Fa</code> اور پھر اوپری حصہ <code>Sol–Do</code> مقررہ <code>C میجر</code> یا <code>C مائنر</code> میں۔</li>
        <li><strong>لیول 3 و 4 – مکمل اسکیل (1 آکٹیو):</strong> تمام 7 درجات <code>C میجر</code> / <code>C مائنر</code> میں (لیول 3) یا پورے سیشن کے لیے ایک بے ترتیب کلید میں (لیول 4)۔</li>
        <li><strong>لیول 5 و 6 – متعدد آکٹیو:</strong> سُر اوپری یا نچلے آکٹیو میں چھلانگ لگاتے ہیں — مقررہ <code>C</code> (لیول 5) یا مقررہ بے ترتیب کلید (لیول 6) میں۔</li>
        <li><strong>لیول 7 و 8 – کلید کی تبدیلی:</strong> ہر سوال کے بعد نئی کلید آتی ہے — 1 آکٹیو (لیول 7) پھر متعدد آکٹیو (لیول 8)۔</li>
        <li><strong>مکمل میجر اور مائنر:</strong> تمام سطحیں میجر اور نیچرل مائنر دونوں کے لیے یکساں دستیاب ہیں۔</li>
        <li><strong>اپنی کلید (میجر اور مائنر):</strong> میجر یا مائنر، تمام 12 کلیدوں (یا بے ترتیب)، دائرہ (<code>Do–Fa</code>، <code>Sol–Do</code>، <code>مکمل اسکیل</code>) اور آکٹیو اپنی مرضی سے چنیں — شروع سے پہلے یا مشق کے دوران اوپر دائیں کلک ایبل بیج سے۔</li>
      </ul>

      <div class="article-highlight-box">
        <h4>مددگار بٹن، ساتھ گانا، لیبلز اور امتحان</h4>
        <p>اوپر <strong>ساتھ گائیں</strong> (اختیاری <em>گنگنانے کا وقفہ</em>) سُر واپس Do / 1 تک گانے کی دعوت دیتا ہے اور برابر میں <strong>BPM</strong> بٹن ہے۔ کی بورڈ کے اوپر <strong>کلید بیج</strong> (میجر یا مائنر ٹانک کورڈ)، <strong>ٹانک (Do)</strong> اور <strong>سُر دوبارہ سنیں</strong> موجود ہیں۔ <strong>لوپ</strong> ہر 3 سیکنڈ بعد نوٹ دہراتا ہے اور <strong>صرف سنیں</strong> خود حل دکھاتا ہے۔ <strong>ترتیبات</strong> میں <strong>Do–Ti</strong> بمقابلہ <strong>⁦1–7 / ♭3, ♭6, ♭7⁩</strong> اور خودکار اگلا بدلیں — اور <strong>زمرہ امتحان</strong> میں میجر، مائنر، حصے، میجر و مائنر باری باری یا اپنی کلید آزمائیں۔</p>
      </div>
    `,
    ar: `
      <h3>كيف تسير كل جولة</h3>
      <ul class="article-steps-list">
        <li><strong>1. القفلة السياقية:</strong> يضبط تتابع مرجعي قصير أذنك بصفاء داخل السلم — <code>I – vi – IV – V</code> في الكبير أو <code>i – VI – iv – V</code> في الصغير.</li>
        <li><strong>2. الدرجة المستهدفة:</strong> بعد وقفة وجيزة، تسمع درجة واحدة منفردة من نطاق السلم النشط.</li>
        <li><strong>3. اعزفها على لوحة المفاتيح:</strong> تحمل المفاتيح النشطة وحدها التسميات (الكبير: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>، الصغير: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em>، أو <em>أرقام الدرجات</em> اختيارياً)، محاطة بمفتاح حدودي واحد على كل جانب؛ وتبقى المفاتيح غير النشطة خافتة.</li>
        <li><strong>4. أخطاء صامتة وحلّ طبيعي:</strong> تُميَّز المفاتيح الخاطئة بصمت حتى تبقى ذاكرتك النغمية صافية. وعند إصابة المفتاح الصحيح، يضيء ويعزف حلّه الوظيفي عائداً إلى القرار (<code>Do–Fa</code> هبوطاً، و<code>Sol–Ti/Te</code> صعوداً).</li>
      </ul>

      <h3>أصب الدرجات بصوتك</h3>
      <p>هنا تغني بنفسك: بعد القفلة تظهر درجة وتصيبها بصوتك. يستمع Lauscher عبر الميكروفون.</p>

      <h3>الكبير والصغير والسلم المخصص (تدرّج المستويات)</h3>
      <ul class="article-steps-list">
        <li><strong>المستويان 1 و 2 – أنصاف السلم (4 نغمات لكل منهما):</strong> مرحلتا بداية سلسة بـ 4 مفاتيح نشطة فقط — أولاً النصف السفلي <code>Do–Fa</code>، ثم النصف العلوي <code>Sol–Do</code> في <code>دو الكبير</code> أو <code>دو الصغير</code> الثابت.</li>
        <li><strong>المستويان 3 و 4 – السلم الكامل (أوكتاف واحد):</strong> جميع الدرجات الـ 7 في <code>دو الكبير</code> / <code>دو الصغير</code> الثابت (المستوى 3) أو سلم عشوائي ثابت طوال الجلسة (المستوى 4).</li>
        <li><strong>المستويان 5 و 6 – متعدد الأوكتافات:</strong> تقفز الدرجات المستهدفة إلى أوكتافات أدنى أو أعلى — في <code>دو الكبير</code> / <code>دو الصغير</code> الثابت (المستوى 5) أو سلم عشوائي ثابت (المستوى 6).</li>
        <li><strong>المستويان 7 و 8 – تحويلات السلم:</strong> كل سؤال محلول ينتقل إلى سلم جديد تماماً — أولاً ضمن أوكتاف واحد (المستوى 7)، ثم عبر أوكتافات متعددة (المستوى 8).</li>
        <li><strong>تكافؤ كامل بين الكبير والصغير:</strong> جميع المستويات متاحة بتماثل تام لكلٍّ من الكبير والصغير الطبيعي.</li>
        <li><strong>سلم مخصص (كبير وصغير):</strong> اختر بحرية بين الكبير والصغير، وأيّاً من السلالم الـ 12 (أو عشوائي)، ونطاق السلم (<code>Do–Fa</code>، <code>Sol–Do</code>، <code>السلم الكامل</code>)، ونطاق الأوكتاف — قبل البدء أو في أي وقت عبر الشارة القابلة للنقر أعلى التمرين.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>المساعدات، الغناء مع التمرين، التسميات والاختبار</h4>
        <p>في الأعلى تدعوك شريحة <strong>غنِّ مع التمرين</strong> (مع وقفة دندنة اختيارية) للغناء عودةً إلى Do / 1، وبجانبها مباشرةً <strong>BPM</strong>. وفوق لوحة المفاتيح تجد <strong>شارة السلم</strong> (انقرها لسماع التآلف الثلاثي الكبير أو الصغير للقرار) و<strong>القرار (Do)</strong> و<strong>إعادة النغمة</strong>. وفي الأسفل يكرر زر <strong>التكرار (Loop)</strong> النغمة المستهدفة كل 3 ثوانٍ، ويكشف <strong>الاستماع فقط</strong> الحلّ ويحلّه تلقائياً. بدّل بين <strong>المقاطع</strong> و<strong>الأرقام</strong> (<code>1–7</code> / <code>♭3, ♭6, ♭7</code>) أو <strong>التالي تلقائياً</strong> في أي وقت من <strong>إعدادات التطبيق</strong> — وخُض <strong>اختبار الفئة</strong> في الكبير والصغير والأنصاف والمختلط أو سلمك المخصص.</p>
      </div>
    `,
    sv: `
      <h3>Så går varje uppgift till</h3>
      <ul class="article-steps-list">
        <li><strong>1. Kadens som sammanhang:</strong> Först hörs en referenskadens i det valda tempot, i dur <code>I – vi – IV – V</code>, i moll <code>i – VI – iv – V</code>, så att örat landar säkert i tonarten.</li>
        <li><strong>2. Tonen du ska hitta:</strong> Efter en tydlig paus hör du exakt ett skalsteg ur det aktiva tonområdet.</li>
        <li><strong>3. Svara på klaviaturen:</strong> Bara övningens aktiva toner har etiketter (dur: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, moll: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em> eller <em>siffror</em> om du vill), inramade av en tangent på varje sida. Inaktiva tangenter är mörkare.</li>
        <li><strong>4. Återkoppling &amp; upplösning:</strong> En felaktig tangent markeras utan ljud, så att din inre tonbild håller sig stabil. Den rätta tangenten lyser upp och spelar automatiskt upplösningen tillbaka till tonikan (<code>Do–Fa</code> nedåt, <code>Sol–Ti/Te</code> uppåt).</li>
      </ul>

      <h3>Träffa skalsteg</h3>
      <p>Här sjunger du själv: efter kadensen visas ett skalsteg, och du träffar det med rösten. Lauscher lyssnar via mikrofonen.</p>

      <h3>Dur, moll &amp; egen tonart (nivåerna)</h3>
      <ul class="article-steps-list">
        <li><strong>Nivå 1 &amp; 2 – halva skalan (4 toner var):</strong> Mjuk start med bara 4 aktiva tangenter: först nedre halvan <code>Do–Fa</code>, sedan övre halvan <code>Sol–Do</code> i en fast tonart (<code>C-dur</code> eller <code>c-moll</code>).</li>
        <li><strong>Nivå 3 &amp; 4 – hela skalan (1 oktav):</strong> Alla 7 stegen i <code>C-dur</code> / <code>c-moll</code> (nivå 3) eller i en slumpad annan tonart för hela omgången (nivå 4).</li>
        <li><strong>Nivå 5 &amp; 6 – flera oktaver:</strong> Måltonen hoppar även till lägre eller högre oktaver, fast i <code>C-dur</code> / <code>c-moll</code> (nivå 5) eller i en fast slumpad tonart (nivå 6).</li>
        <li><strong>Nivå 7 &amp; 8 – tonartsbyten:</strong> Efter varje rätt svar byts tonarten, först inom en oktav (nivå 7), sedan över flera oktaver (nivå 8).</li>
        <li><strong>Komplett i dur &amp; moll:</strong> Alla nivåer finns på samma sätt för dur och naturlig moll.</li>
        <li><strong>Egen tonart (dur och moll):</strong> Välj tonkön (dur/moll), valfri tonart (alla 12 eller slump), tonområde (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>hela tonarten</code>) och oktavläge fritt, före start eller när som helst via märket uppe till höger i övningen.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Hjälpmedel, sjung med, skrivsätt &amp; prov</h4>
        <p>Högst upp bjuder <strong>Sjung med</strong> (med nynnpaus om du vill) in dig att sjunga tillbaka till Do, och till höger ändrar du <strong>tempo (BPM)</strong>. Ovanför klaviaturen finns <strong>tonartsknappen</strong> (spelar tonikaackordet i dur eller moll), <strong>Tonika (Do)</strong> och <strong>Tonen igen</strong>. Längst ner upprepar <strong>slingknappen</strong> måltonen var tredje sekund, och <strong>Bara lyssna</strong> ger lösningen automatiskt med upplösning. Mellan <strong>stavelser</strong> och <strong>skalsteg</strong> (<code>1–7</code> eller <code>♭3, ♭6, ♭7</code>) växlar du i <strong>appinställningarna</strong>, där även automatisk fortsättning finns. <strong>Kategoriprovet</strong> testar dur, moll, halvor, dur &amp; moll omväxlande och din egen tonart.</p>
      </div>
    `,
    el: `
      <h3>Πώς λειτουργεί κάθε γύρος</h3>
      <ul class="article-steps-list">
        <li><strong>1. Πτώση για προσανατολισμό:</strong> Μια σύντομη διαδοχή βάζει το αυτί σου στην τονικότητα, <code>I – vi – IV – V</code> σε μείζονα ή <code>i – VI – iv – V</code> σε ελάσσονα.</li>
        <li><strong>2. Βαθμίδα-στόχος:</strong> Μετά από μικρή παύση ακούς μία μεμονωμένη βαθμίδα από την ενεργή περιοχή της κλίμακας.</li>
        <li><strong>3. Παίξε τη στα πλήκτρα:</strong> Μόνο οι ενεργές νότες έχουν ετικέτα (μείζονα: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, ελάσσονα: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em> ή προαιρετικά <em>αριθμοί βαθμίδων</em>), με ένα πλήκτρο περιθώριο σε κάθε πλευρά. Τα ανενεργά πλήκτρα μένουν θαμπά.</li>
        <li><strong>4. Σιωπηλά λάθη και φυσική λύση:</strong> Τα λάθος πλήκτρα σημειώνονται χωρίς ήχο, ώστε να μένει καθαρή η τονική σου μνήμη. Το σωστό πλήκτρο ανάβει και παίζει τον δρόμο πίσω στο σπίτι (<code>Do–Fa</code> προς τα κάτω, <code>Sol–Ti/Te</code> προς τα πάνω).</li>
      </ul>

      <h3>Τραγούδησε βαθμίδες</h3>
      <p>Εδώ τραγουδάς εσύ: μετά την πτώση εμφανίζεται μια βαθμίδα και την πετυχαίνεις με τη φωνή σου. Ο Lauscher ακούει από το μικρόφωνο.</p>

      <h3>Μείζονα, ελάσσονα και δική σου τονικότητα (σειρά επιπέδων)</h3>
      <ul class="article-steps-list">
        <li><strong>Επίπεδα 1 και 2: Μισή κλίμακα (4 νότες):</strong> Ήρεμη αρχή με μόνο 4 ενεργά πλήκτρα, πρώτα το κάτω μισό <code>Do–Fa</code>, μετά το πάνω μισό <code>Sol–Do</code>, σταθερά σε <code>Ντο μείζονα</code> ή <code>Ντο ελάσσονα</code>.</li>
        <li><strong>Επίπεδα 3 και 4: Ολόκληρη κλίμακα (1 οκτάβα):</strong> Και οι 7 βαθμίδες, σταθερά σε <code>Ντο μείζονα</code> / <code>Ντο ελάσσονα</code> (επίπεδο 3) ή σε μία τυχαία τονικότητα για όλο τον γύρο (επίπεδο 4).</li>
        <li><strong>Επίπεδα 5 και 6: Πολλές οκτάβες:</strong> Οι βαθμίδες-στόχοι πηδούν σε πιο χαμηλές ή πιο ψηλές οκτάβες, σταθερά σε <code>Ντο μείζονα</code> / <code>Ντο ελάσσονα</code> (επίπεδο 5) ή σε μία τυχαία τονικότητα (επίπεδο 6).</li>
        <li><strong>Επίπεδα 7 και 8: Αλλαγές τονικότητας:</strong> Κάθε λυμένη ερώτηση οδηγεί σε νέα τονικότητα, πρώτα μέσα σε 1 οκτάβα (επίπεδο 7) και μετά σε πολλές (επίπεδο 8).</li>
        <li><strong>Μείζονα και ελάσσονα ισότιμα:</strong> Όλα τα επίπεδα υπάρχουν και σε μείζονα και σε φυσική ελάσσονα.</li>
        <li><strong>Δική σου τονικότητα (μείζονα και ελάσσονα):</strong> Διάλεξε ελεύθερα μείζονα ή ελάσσονα, μία από τις 12 τονικότητες (ή τυχαία), περιοχή κλίμακας (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>ολόκληρη κλίμακα</code>) και οκτάβες, πριν ξεκινήσεις ή όποτε θέλεις από το σήμα πάνω δεξιά στην άσκηση.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Βοήθειες, τραγούδι, ετικέτες και εξέταση</h4>
        <p>Επάνω το <strong>Τραγούδα μαζί</strong> (με προαιρετική παύση για μουρμούρισμα) σε καλεί να γυρίσεις με τη φωνή στο Do / 1. Δίπλα βρίσκονται τα <strong>BPM</strong>. Πάνω από τα πλήκτρα έχεις το <strong>σήμα τονικότητας</strong> (πάτησέ το για να ακούσεις την τρίφωνη της τονικής), <strong>Τονική (Do)</strong> και <strong>Η νότα ξανά</strong>. Κάτω, η <strong>Συνεχής επανάληψη</strong> παίζει τη νότα-στόχο κάθε 3 δευτερόλεπτα και το <strong>Μόνο ακρόαση</strong> αποκαλύπτει και λύνει αυτόματα. Στις <strong>Ρυθμίσεις εφαρμογής</strong> αλλάζεις όποτε θέλεις ανάμεσα σε <strong>συλλαβές</strong> και <strong>αριθμούς</strong> (<code>1–7</code> / <code>♭3, ♭6, ♭7</code>) και βάζεις το <strong>Αυτόματα επόμενο</strong>. Η <strong>εξέταση κατηγορίας</strong> υπάρχει για μείζονα, ελάσσονα, μισές κλίμακες, μείζονα και ελάσσονα ανάμεικτα ή τη δική σου τονικότητα.</p>
      </div>
    `,
    fi: `
      <h3>Näin jokainen kierros toimii</h3>
      <ul class="article-steps-list">
        <li><strong>1. Johdatteleva kadenssi:</strong> Lyhyt sointukulku virittää korvasi sävellajiin – duurissa <code>I – vi – IV – V</code>, mollissa <code>i – VI – iv – V</code>.</li>
        <li><strong>2. Haettu aste:</strong> Lyhyen tauon jälkeen kuulet yhden yksittäisen asteen valitulta asteikon alueelta.</li>
        <li><strong>3. Soita se koskettimilla:</strong> Vain käytössä olevissa koskettimissa on nimet (duuri: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, molli: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em> tai halutessasi <em>asteluvut</em>), ja kummallakin puolella on yksi reunakosketin; muut koskettimet jäävät himmeiksi.</li>
        <li><strong>4. Hiljaiset virheet ja luonteva purkaus:</strong> Väärät koskettimet merkitään äänettömästi, jotta sävelmuistisi pysyy puhtaana. Oikea kosketin syttyy ja soittaa tehtävänsä mukaisen purkauksen takaisin kotiin (<code>Do–Fa</code> alaspäin, <code>Sol–Ti/Te</code> ylöspäin).</li>
      </ul>

      <h3>Laula sävelasteita</h3>
      <p>Tässä laulat itse: kadenssin jälkeen näkyy sävelaste, johon osut äänelläsi. Lauscher kuuntelee mikrofonin kautta.</p>

      <h3>Duuri, molli ja oma sävellaji (tasojen eteneminen)</h3>
      <ul class="article-steps-list">
        <li><strong>Tasot 1 ja 2 – Asteikon puoliskot (4 säveltä):</strong> Lempeä alku vain 4 koskettimella – ensin alempi puolisko <code>Do–Fa</code>, sitten ylempi <code>Sol–Do</code>, sävellajina kiinteä <code>C-duuri</code> tai <code>c-molli</code>.</li>
        <li><strong>Tasot 3 ja 4 – Koko asteikko (1 oktaavi):</strong> Kaikki 7 astetta, sävellajina kiinteä <code>C-duuri</code> / <code>c-molli</code> (taso 3) tai arvottu sävellaji, joka pysyy samana koko harjoituksen (taso 4).</li>
        <li><strong>Tasot 5 ja 6 – Useita oktaaveja:</strong> Haettu aste hyppää matalampiin tai korkeampiin oktaaveihin – kiinteässä <code>C-duurissa</code> / <code>c-mollissa</code> (taso 5) tai samana pysyvässä arvotussa sävellajissa (taso 6).</li>
        <li><strong>Tasot 7 ja 8 – Vaihtuva sävellaji:</strong> Jokainen ratkaistu tehtävä vaihtaa uuteen sävellajiin – ensin 1 oktaavin sisällä (taso 7), sitten useissa oktaaveissa (taso 8).</li>
        <li><strong>Duuri ja molli yhtä kattavasti:</strong> Kaikki tasot ovat käytössä samalla tavalla duurissa ja luonnollisessa mollissa.</li>
        <li><strong>Oma sävellaji (duuri ja molli):</strong> Valitse vapaasti duuri tai molli, mikä tahansa 12 sävellajista (tai satunnainen), asteikon alue (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>Koko sävellaji</code>) ja oktaaviala – ennen aloitusta tai milloin tahansa harjoituksen oikean yläkulman merkistä.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Apukeinot, laula mukana, nimet ja koe</h4>
        <p>Yläosan painike <strong>Laula mukana</strong> (halutessasi hyräilytauon kanssa) kutsuu laulamaan takaisin Do:hon / 1:een, ja <strong>BPM</strong> on aivan sen vieressä. Koskettimien yläpuolella ovat <strong>sävellajimerkki</strong> (napauta, niin kuulet duuri- tai mollitoonikan kolmisoinnun), <strong>Toonika (Do)</strong> ja <strong>Sävel uudelleen</strong>. Alla <strong>Jatkuva toisto</strong> kertaa haetun sävelen 3 sekunnin välein, ja <strong>Vain kuuntelu</strong> näyttää ratkaisut ja purkaukset itsestään. Vaihda <strong>tavujen</strong> ja <strong>numeroiden</strong> (<code>1–7</code> / <code>♭3, ♭6, ♭7</code>) välillä tai kytke <strong>Siirry eteenpäin automaattisesti</strong> milloin tahansa <strong>asetuksissa</strong> – ja tee <strong>kategoriakoe</strong> duurissa, mollissa, puoliskoissa, duuri ja molli sekaisin tai omassa sävellajissasi.</p>
      </div>
    `,
    pt: `
      <h3>Como funciona cada rodada</h3>
      <ul class="article-steps-list">
        <li><strong>1. Cadência de contexto:</strong> uma progressão curta de referência firma a tonalidade no ouvido: <code>I – vi – IV – V</code> em maior ou <code>i – VI – iv – V</code> em menor.</li>
        <li><strong>2. Grau procurado:</strong> depois de uma pausa curta, você ouve um único grau da parte ativa da escala.</li>
        <li><strong>3. Tocar no teclado:</strong> só as notas ativas têm nome (maior: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, menor: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em>, ou <em>números da escala</em>), com uma tecla de borda de cada lado; as teclas inativas ficam apagadas.</li>
        <li><strong>4. Erros em silêncio &amp; resolução natural:</strong> teclas erradas são marcadas sem som, para sua memória tonal continuar limpa. A tecla certa acende e toca a resolução funcional até a tônica (<code>Do–Fa</code> descendo, <code>Sol–Ti/Te</code> subindo).</li>
      </ul>

      <h3>Cantar graus</h3>
      <p>Aqui é você quem canta: depois da cadência, aparece um grau da escala, e você o acerta com a voz. O Lauscher ouve pelo microfone.</p>

      <h3>Maior, menor &amp; tonalidade própria (progressão dos níveis)</h3>
      <ul class="article-steps-list">
        <li><strong>Níveis 1 &amp; 2 – Metades da escala (4 notas cada):</strong> começo tranquilo com só 4 teclas ativas: primeiro a metade inferior <code>Do–Fa</code>, depois a superior <code>Sol–Do</code>, sempre em <code>Dó maior</code> ou <code>Dó menor</code>.</li>
        <li><strong>Níveis 3 &amp; 4 – Escala completa (1 oitava):</strong> os 7 graus sempre em <code>Dó maior</code> / <code>Dó menor</code> (nível 3) ou em uma tonalidade sorteada que vale para a sessão inteira (nível 4).</li>
        <li><strong>Níveis 5 &amp; 6 – Várias oitavas:</strong> os graus saltam para oitavas mais graves ou mais agudas, sempre em <code>Dó maior</code> / <code>Dó menor</code> (nível 5) ou em uma tonalidade sorteada fixa (nível 6).</li>
        <li><strong>Níveis 7 &amp; 8 – Mudanças de tonalidade:</strong> cada pergunta resolvida leva a uma nova tonalidade, primeiro dentro de 1 oitava (nível 7), depois em várias oitavas (nível 8).</li>
        <li><strong>Maior &amp; menor em pé de igualdade:</strong> todos os níveis existem tanto em maior quanto em menor natural.</li>
        <li><strong>Tonalidade própria (maior &amp; menor):</strong> escolha livremente maior ou menor, qualquer uma das 12 tonalidades (ou aleatória), a parte da escala (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>escala completa</code>) e a região de oitava, antes de começar ou a qualquer momento pelo selo clicável no canto superior direito do exercício.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Ajudas, cantar junto, nomes &amp; prova</h4>
        <p>No alto, o botão <strong>Cantar junto</strong> (com pausa opcional para murmurar) convida você a cantar de volta até Do / 1, e <strong>BPM</strong> fica logo ao lado. Acima do teclado estão o <strong>selo da tonalidade</strong> (toque para ouvir a tríade da tônica maior ou menor), <strong>Tônica (Do)</strong> e <strong>Repetir a nota</strong>. Abaixo, o <strong>botão de repetição</strong> repete a nota-alvo a cada 3 segundos, e <strong>Só ouvir</strong> revela e resolve automaticamente. Alterne quando quiser entre <strong>sílabas</strong> e <strong>números</strong> (<code>1–7</code> / <code>♭3, ♭6, ♭7</code>) ou ative <strong>Avançar automaticamente</strong> nos <strong>Ajustes</strong>. E faça a <strong>prova de categoria</strong>: maior, menor, metades, maior &amp; menor misturados ou a sua tonalidade própria.</p>
      </div>
    `,
    ja: `
      <h3>1回の流れ</h3>
      <ul class="article-steps-list">
        <li><strong>1. 調を示すカデンツ：</strong>短い進行で、調が耳に定まります。長調は<code>I – vi – IV – V</code>、短調は<code>i – VI – iv – V</code>です。</li>
        <li><strong>2. 問題の音：</strong>短い間のあと、選んだ範囲の中から音が1つ鳴ります。</li>
        <li><strong>3. 鍵盤で答える：</strong>使う鍵盤にだけ名前が付いています（長調：<em>ド–レ–ミ–ファ–ソ–ラ–シ–ド</em>、短調：<em>ラ–シ–ド–レ–ミ–ファ–ソ–ラ</em>、または<em>音階の番号</em>）。両端に1つずつ余分な鍵盤があり、使わない鍵盤は薄く表示されます。</li>
        <li><strong>4. 間違えても静か、自然な解決：</strong>間違えた鍵盤は音を出さずに印が付くので、調の感覚が乱れません。正しい鍵盤は光り、主音へ自然に解決します（下半分の音、<code>ド〜ファ</code>は下へ、上半分の音、<code>ソ〜シ</code>は上へ。短調ではラ〜レが下へ、ミ〜ソが上へ）。</li>
      </ul>

      <h3>音階の音を歌う</h3>
      <p>ここでは自分で歌います。カデンツのあとに表示された音階の音を、声で合わせましょう。Lauscherがマイクで聴き取ります。</p>

      <h3>長調、短調、選んだ調（レベルの進み方）</h3>
      <ul class="article-steps-list">
        <li><strong>レベル1・2 – 音階の半分ずつ（4音）：</strong>鍵盤4つだけのやさしい始まりです。まず下半分（長調は<code>ド〜ファ</code>、短調はラ〜レ）、次に上半分（長調は<code>ソ〜ド</code>、短調はミ〜ラ）。調は<code>ハ長調</code>か<code>ハ短調</code>に固定です。</li>
        <li><strong>レベル3・4 – 音階全体（1オクターブ）：</strong>7つの音すべてを、<code>ハ長調</code>／<code>ハ短調</code>に固定して（レベル3）、または練習中ずっと同じランダムな調で（レベル4）。</li>
        <li><strong>レベル5・6 – 複数オクターブ：</strong>問題の音が、低いオクターブや高いオクターブにも移ります。<code>ハ長調</code>／<code>ハ短調</code>に固定（レベル5）、または1つのランダムな調で（レベル6）。</li>
        <li><strong>レベル7・8 – 調の変化：</strong>1問解くたびに、新しい調へ移ります。まず1オクターブの中で（レベル7）、次に複数オクターブで（レベル8）。</li>
        <li><strong>長調も短調も同じように：</strong>すべてのレベルを、長調と自然短音階の両方で練習できます。</li>
        <li><strong>調を選ぶ（長調・短調）：</strong>長調か短調、12の調のどれか（またはランダム）、音階の範囲（<code>ド〜ファ</code>、<code>ソ〜ド</code>、<code>音階全体</code>）、音域を自由に選べます。始める前にも、練習中に右上の表示をタップしても変えられます。</li>
      </ul>

      <div class="article-highlight-box">
        <h4>補助、いっしょに歌う、表示、テスト</h4>
        <p>上の<strong>いっしょに歌う</strong>（ハミングの間も選べます）は、主音まで歌って戻るための誘いです。その横で<strong>BPM</strong>を変えられます。鍵盤の上には、<strong>調の表示</strong>（タップで主和音）、<strong>主音</strong>、<strong>音をもう一度</strong>があります。下の<strong>ループ</strong>は問題の音を3秒ごとに繰り返し、<strong>聴くだけ</strong>は自動で答えを表示して解決します。<strong>階名</strong>と<strong>番号</strong>（<code>1〜7</code>／<code>♭3、♭6、♭7</code>）、<strong>自動で次へ</strong>は、<strong>設定</strong>でいつでも切り替えられます。<strong>分野テスト</strong>では、長調、短調、音階の半分、長短の混合、自分で選んだ調を確かめられます。</p>
      </div>
    `,
    ko: `
      <h3>한 문제가 진행되는 순서</h3>
      <ul class="article-steps-list">
        <li><strong>1. 조성을 알려 주는 화음 진행:</strong> 처음에 고른 빠르기로 기준 진행이 울려요. 장조는 <code>I – vi – IV – V</code>, 단조는 <code>i – VI – iv – V</code>예요. 귀가 조성에 단단히 자리 잡아요.</li>
        <li><strong>2. 문제 음 하나:</strong> 뚜렷한 쉼 다음에 연습 범위 안의 음 하나가 들려요.</li>
        <li><strong>3. 건반으로 답하기:</strong> 연습에 나오는 음에만 이름이 있어요(장조: <em>도–레–미–파–솔–라–시–도</em>, 단조: <em>라–시–도–레–미–파–솔–라</em>, 원하면 <em>음도 숫자</em>). 양옆에 건반이 하나씩 더 보이고, 쓰지 않는 건반은 어두워요.</li>
        <li><strong>4. 결과와 해결:</strong> 틀린 건반은 소리 없이 틀렸다고만 표시해서 머릿속의 음이 흔들리지 않아요. 맞는 건반은 빛나고, 으뜸음으로 돌아가는 해결을 자동으로 들려줘요(음계의 아래쪽 절반은 아래로, 위쪽 절반은 위로).</li>
      </ul>

      <h3>음도 맞혀 부르기</h3>
      <p>여기서는 직접 노래해요. 화음 진행 다음에 음도가 나오면 목소리로 맞혀요. Lauscher가 마이크로 들어요.</p>

      <h3>장조, 단조 &amp; 직접 고른 조 (레벨 구성)</h3>
      <ul class="article-steps-list">
        <li><strong>레벨 1 &amp; 2 – 음계의 절반 (음 4개씩):</strong> 건반 네 개만으로 부드럽게 시작해요. 먼저 아래 절반(장조 <code>도~파</code>, 단조 <code>라~레</code>), 그다음 위 절반(장조 <code>솔~도</code>, 단조 <code>미~라</code>)이에요. 조는 <code>다장조</code>나 <code>다단조</code>로 고정돼요.</li>
        <li><strong>레벨 3 &amp; 4 – 음계 전체 (1옥타브):</strong> <code>다장조</code> / <code>다단조</code>의 일곱 음 모두(레벨 3), 또는 연습하는 동안 바뀌지 않는 무작위 조에서(레벨 4).</li>
        <li><strong>레벨 5 &amp; 6 – 여러 옥타브:</strong> 문제 음이 더 낮거나 높은 옥타브로도 뛰어요. <code>다장조</code> / <code>다단조</code> 고정(레벨 5), 또는 고정된 무작위 조(레벨 6)예요.</li>
        <li><strong>레벨 7 &amp; 8 – 조 바꾸기:</strong> 맞힐 때마다 조가 바뀌어요. 먼저 한 옥타브 안에서(레벨 7), 그다음 여러 옥타브에서(레벨 8)예요.</li>
        <li><strong>장조 &amp; 단조 모두:</strong> 모든 레벨이 장조와 자연단음계에 똑같이 준비되어 있어요.</li>
        <li><strong>직접 고른 조 (장조 &amp; 단조):</strong> 장조/단조, 조(12개 전체나 무작위), 음 범위(<code>아래 절반</code>, <code>위 절반</code>, <code>음계 전체</code>), 옥타브를 자유롭게 고르세요. 시작하기 전에도, 연습 중에 오른쪽 위 배지를 눌러서도 바꿀 수 있어요.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>도움 기능, 따라 부르기, 표기 &amp; 테스트</h4>
        <p>위쪽의 <strong>따라 부르기</strong>(원하면 허밍할 틈도)는 으뜸음까지 따라 부르게 이끌어 줘요. 그 오른쪽에서 <strong>템포(BPM)</strong>를 조절해요. 건반 위에는 <strong>조 버튼</strong>(장조나 단조의 으뜸화음을 들려줘요), <strong>으뜸음</strong>, <strong>음 다시 듣기</strong>가 있어요. 아래쪽의 <strong>반복 재생 버튼</strong>은 문제 음을 3초마다 되풀이하고, <strong>듣기만</strong>은 해결까지 자동으로 들려줘요. <strong>계이름</strong>과 <strong>숫자</strong>(<code>1–7</code>, 단조는 <code>♭3, ♭6, ♭7</code>), <strong>자동으로 다음</strong>은 <strong>앱 설정</strong>에서 바꿔요. <strong>분야별 테스트</strong>는 장조, 단조, 절반씩, 장조와 단조 번갈아, 직접 고른 조에 있어요.</p>
      </div>
    `,
    hu: `
      <h3>Így zajlik minden egyes feladat</h3>
      <ul class="article-steps-list">
        <li><strong>1. Bevezető kadencia:</strong> az elején a választott tempóban megszólal egy viszonyító kadencia – dúrban <code>I – vi – IV – V</code>, mollban <code>i – VI – iv – V</code> –, hogy a hallásod biztosan elhelyezkedjen a hangnemben.</li>
        <li><strong>2. Keresett hang:</strong> egy világos szünet után pontosan egy fokot hallasz az aktív hangtartományból.</li>
        <li><strong>3. Válasz a klaviatúrán:</strong> csak az adott gyakorlat aktív hangjain van felirat (dúr: <em>dó–ré–mi–fá–szó–lá–ti–dó</em>, moll: <em>lá–ti–dó–ré–mi–fá–szó–lá</em> vagy tetszés szerint <em>fokszámok</em>), mindkét szélen egy-egy keretező billentyűvel; az inaktív billentyűk elsötétülnek.</li>
        <li><strong>4. Visszajelzés és oldás:</strong> a téves billentyűt hangtalanul jelöljük hibásnak, hogy a hangelképzelésed szilárd maradjon. A helyes billentyű felragyog, és magától lejátssza az oldást vissza az alaphangra (a skála alsó feléből lefelé, a felső feléből felfelé).</li>
      </ul>

      <h3>Fokok eltalálása</h3>
      <p>Itt te magad énekelsz: a kadencia után megjelenik egy fok, és a hangoddal kell eltalálnod. A Lauscher a mikrofonon át hallgat.</p>

      <h3>Dúr, moll és saját hangnem (a szintek felépítése)</h3>
      <ul class="article-steps-list">
        <li><strong>1. és 2. szint – A skála fele (4-4 hang):</strong> szelíd kezdés csak 4 aktív billentyűvel: előbb az alsó fél (dúrban <code>dó–fá</code>, mollban <code>lá–ré</code>), aztán a felső fél (dúrban <code>szó–dó</code>, mollban <code>mi–lá</code>), rögzített hangnemben (<code>C-dúr</code>, illetve <code>c-moll</code>).</li>
        <li><strong>3. és 4. szint – Teljes skála (1 oktáv):</strong> mind a 7 fok <code>C-dúrban</code> / <code>c-mollban</code> (3. szint), illetve egy véletlenszerűen kiválasztott, az egész gyakorlás alatt rögzített másik hangnemben (4. szint).</li>
        <li><strong>5. és 6. szint – Több oktáv:</strong> a célhang mélyebb vagy magasabb oktávokba is ugrik – rögzítetten <code>C-dúrban</code> / <code>c-mollban</code> (5. szint), illetve egy rögzített véletlen hangnemben (6. szint).</li>
        <li><strong>7. és 8. szint – Hangnemváltás:</strong> minden helyes válasz után új hangnem jön – előbb egy oktávon belül (7. szint), aztán több oktávon át (8. szint).</li>
        <li><strong>Teljes egészében dúrban és mollban:</strong> minden szint ugyanúgy elérhető dúrban és természetes mollban.</li>
        <li><strong>Saját hangnem (dúr és moll):</strong> válaszd meg szabadon a hangnemet (dúr/moll, mind a 12 alaphang vagy véletlen), a hangtartományt (<code>alsó fél</code>, <code>felső fél</code>, <code>teljes hangnem</code>) és az oktávfekvést – indulás előtt, vagy bármikor közvetlenül a gyakorlat jobb felső, megkoppintható jelvényén.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Segítségek, Éneklés közben, írásmód és vizsga</h4>
        <p>Felül az <strong>Éneklés közben</strong> (választható dúdolási szünettel) arra hív, hogy énekelj vissza az alaphangig; tőle jobbra állítod be a <strong>tempót (BPM)</strong>. A klaviatúra fölött vár a <strong>hangnemgomb</strong> (megszólaltatja a dúr vagy a moll tonikai akkordot), a <strong>Tonika (alaphang)</strong> és a <strong>Hang újra</strong>. Alul az <strong>Ismétlés gomb</strong> 3 másodpercenként megismétli a célhangot, a <strong>Csak hallgatás</strong> magától megoldja oldással együtt. A <strong>szolmizációs nevek</strong> és a <strong>fokszámok</strong> (<code>1–7</code>, illetve <code>♭3, ♭6, ♭7</code>) között, valamint az <strong>automatikus továbblépést</strong> az <strong>alkalmazásbeállításokban</strong> kapcsolhatod át – a <strong>kategóriavizsga</strong> pedig a dúrt, a mollt, a skála két felét, a dúr és a moll váltakozását, valamint a saját hangnemedet kérdezi.</p>
      </div>
    `
  })
});
