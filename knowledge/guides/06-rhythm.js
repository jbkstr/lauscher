// Lauscher • Wissen – guides/06-rhythm
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "rhythm", {
  tagClass: "tag-sage",
  tag: text({
    "de": "Anleitung • Rhythmus",
    "en": "How It Works • Rhythm",
    "fr": "Mode d’emploi • Rythme",
    "es": "Instrucciones • Ritmo",
    "it": "Istruzioni • Ritmo",
    "pl": "Instrukcja • Rytm",
    "tr": "Rehber • Ritim",
    "uk": "Як це працює • Ритм",
    "ur": "طریقہ کار • ردھم",
    "ar": "كيف يعمل • الإيقاع"
  }),
  title: text({
    "de": "So funktioniert das Rhythmus-Training",
    "en": "How Rhythm Training Works",
    "fr": "Comment fonctionne l’entraînement rythmique",
    "es": "Cómo funciona el entrenamiento rítmico",
    "it": "Come funziona l’allenamento ritmico",
    "pl": "Jak działają ćwiczenia rytmiczne",
    "tr": "Ritim çalışması nasıl işler?",
    "uk": "Як працюють ритмічні тренування",
    "ur": "ردھم کی تربیت کیسے کام کرتی ہے",
    "ar": "كيف يعمل تدريب الإيقاع"
  }),
  lead: text({
    "de": "Trainiere Puls und Taktgefühl, Rhythmus-Diktat, Nachklopfen &amp; Vom-Blatt-Tappen sowie Groove-Timing – übersichtlich notiert im Einlinien-Notensystem und per Tempo (BPM) steuerbar.",
    "en": "Train pulse and meter, rhythmic dictation, tap-back &amp; sight-tapping, and groove feel — cleanly drawn on a single-line percussion staff and adjustable in real time by tempo (BPM).",
    "fr": "Quatre modules complémentaires travaillent chiffrage, dictée rythmique, frappe d’oreille &amp; lecture rythmique à vue, et micro-timing de groove — affichés sur une portée à une ligne et ajustables par Tempo (BPM).",
    "es": "Cuatro módulos complementarios trabajan compases, dictado rítmico, toque de oído &amp; lectura rítmica a primera vista, y microtiming de groove, mostrados en un pentagrama de una línea y ajustables por tempo (BPM).",
    "it": "Quattro moduli complementari allenano indicazioni di tempo, dettato ritmico, riproduzione a orecchio &amp; lettura ritmica a prima vista e microtiming di groove — mostrati su un rigo ritmico a una linea e regolabili per tempo (BPM).",
    "pl": "Cztery wszechstronne działy rozwijają wyczucie metrum, dyktando rytmiczne, stukanie ze słuchu i czytanie rytmów z nut oraz pocket groovu — przejrzyście zapisane na jednoliniowej pięciolinii i sterowane tempem (BPM).",
    "tr": "Dört tamamlayıcı modül ölçü birimlerini, ritim diktesini, kulaktan çalma &amp; deşifre ritim okumayı ve groove mikrozamanlamasını çalıştırır — tek çizgili ritim dizeğinde gösterilir ve tempo (BPM) ayarlanabilir.",
    "uk": "Чотири різноманітні модулі відточують метр, ритмічний диктант, повторення на слух і читання ритму з листа та відчуття ґруву — зі зручним записом на однолінійному стані та керуванням темпом (BPM).",
    "ur": "چار متنوع ماڈیولز میٹر، ردھم ڈکٹیشن، سن کر و دیکھ کر ٹیپنگ اور گروو مائیکرو ٹائمنگ کو تیز کرتے ہیں — یک سطری اسٹاف پر صاف تحریر اور ٹیمپو (BPM) کنٹرول کے ساتھ۔",
    "ar": "أربع وحدات متنوعة تشحذ الإحساس بالوزن الإيقاعي، والإملاء الإيقاعي، وإعادة النقر بالسماع ومن النوتة، والإحساس بالغروف الدقيق — مرسومة بوضوح على مدرج إيقاعي أحادي الخط وقابلة لضبط السرعة (BPM) في الزمن الحقيقي."
  }),
  sections: html({
    de: `
      <h3>Die Übungen im Überblick</h3>
      <ul class="article-steps-list">
        <li><strong>Taktart &amp; Metrum erkennen:</strong> Höre zwei Takte Percussion (mit betonter <code>1</code>) und unterscheide <code>4/4</code> &amp; <code>3/4</code> (Stufe 1), <code>2/4</code> &amp; <code>6/8</code> (Stufe 2) sowie ungerade Takte <code>5/4</code> &amp; <code>7/8</code> (Stufe 3). Unten gibt <strong>Viertel-Puls</strong> jederzeit das Grundmetrum.</li>
        <li><strong>Rhythmus-Diktat:</strong> Nach 1 Takt Vorzähler erklingt ein Rhythmus auf der Clave. Bis Stufe 4 löst du ein Muster Schlag für Schlag, von Vierteln, Achteln &amp; Pausen über Offbeats &amp; Triolen bis zu Sechzehnteln und Synkopen. Ab Stufe 5 hörst du mehrere Takte und wählst für jeden das passende Notenbild. Dabei helfen <strong>Metronom (1–4)</strong>, <strong>Schlag nochmal</strong> oder <strong>Takt nochmal</strong> und <strong>Auto-Weiter</strong>.</li>
        <li><strong>Puls und Echo:</strong> Tippe im Puls mit, bis alle Felder voll sind. Später bestimmst du dazu den Takt oder tippst zwei Takte nach.</li>
        <li><strong>Rhythmus nachklopfen:</strong> Du hörst Vorzähler und Vorgabe und klopfst den Rhythmus auf dem <strong>Tap-Pad</strong> (oder der <code>Leertaste</code>) nach. <strong>Klick: An/Aus</strong> und <strong>Vorspielen</strong> helfen dir, auf Stufe 4 (<em>Blindflug</em>) verstummt der Klick während deiner Runde.</li>
        <li><strong>Rhythmus vom Blatt tappen:</strong> Hier entfällt das Vorspielen. Du liest den Rhythmus direkt vom Notensystem ab und tippst ihn nach 1 Takt Vorzähler zum Metronom (Stufe 4: <em>Ohne Metronom</em>).</li>
        <li><strong>Zeitstrahl:</strong> Nach dem Klopfen und Tappen siehst du für jeden Schlag, ob er <code>exakt</code>, <code>knapp</code>, <code>verpasst</code> oder <code>zu viel</code> war.</li>
        <li><strong>Groove, Akzente &amp; Mikro-Timing:</strong> Stufe 1 unterscheidet <em>Groove-Stile</em> (Marsch, Backbeat, Synkope, Swing, 3 vs. 2), Stufe 2 sucht den Cowbell-<em>Offbeat-Akzent</em> (<code>1</code>–<code>4+</code>), Stufe 3 trainiert <em>Mikro-Timing (±55 ms)</em> und Stufe 4 <em>Profi-Timing (±28 ms)</em> (zu früh, exakt „In the Pocket“ oder laid-back).</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Tipps zum Üben &amp; Kategorie-Prüfung</h4>
        <p>Starte beim <strong>Tap-Pad</strong> mit eingeschaltetem <strong>Klick</strong> bei 80–95 BPM und schalte links unten bei Bedarf <strong>Auto-Weiter</strong> zu. Wenn dein innerer Puls sitzt, prüfe dich im <strong>Blindflug</strong>, beim <strong>Vom-Blatt-Tappen ohne Metronom</strong>, im <strong>Nur-Hören-Modus</strong> oder in der <strong>Kategorie-Prüfung</strong>.</p>
      </div>
    `,
    en: `
      <h3>The Exercises at a Glance</h3>
      <ul class="article-steps-list">
        <li><strong>Time Signature &amp; Meter:</strong> Listen to two bars of percussion (with an accented Beat <code>1</code>) and distinguish <code>4/4</code> &amp; <code>3/4</code> (Level 1), <code>2/4</code> &amp; <code>6/8</code> (Level 2), and odd meters <code>5/4</code> &amp; <code>7/8</code> (Level 3). Use <strong>Quarter Pulse</strong> anytime as a neutral reference.</li>
        <li><strong>Rhythm Dictation:</strong> After one count-in bar, a rhythm plays on clave. Up to level 4 you solve one pattern beat by beat, from quarters, eighths &amp; rests through offbeats &amp; triplets to 16th notes and syncopations. From level 5 you hear several bars and choose the matching notation for each one. <strong>Metronome (1–4)</strong>, <strong>Replay Beat</strong> or <strong>Replay bar</strong>, and <strong>Auto-Next</strong> help you along.</li>
        <li><strong>Pulse and echo:</strong> Tap along with the beat until all boxes are full. Later you also name the meter or echo two bars.</li>
        <li><strong>Rhythm Tap-Back:</strong> Lauscher counts in and plays the pattern, then you tap it back on the <strong>Tap Pad</strong> (or <code>Spacebar</code>). <strong>Click: On/Off</strong> and <strong>Play Pattern</strong> help you; on level 4 (<em>Blind Mode</em>) the click drops out during your turn.</li>
        <li><strong>Tap Rhythms from Notation:</strong> There is no audio demo here. Read the rhythm straight off the staff and tap it to the metronome after 1 bar of count-in (level 4: <em>No Metronome</em>).</li>
        <li><strong>Timeline:</strong> After tapping, you see for every beat whether it was <code>exact</code>, <code>close</code>, <code>missed</code>, or <code>extra</code>.</li>
        <li><strong>Groove, Accents &amp; Micro-Timing:</strong> Level 1 spots <em>Groove Styles</em> (march, backbeat, syncopation, swing, 3-against-2), Level 2 finds the <em>Offbeat Cowbell Accent</em> (<code>1</code>–<code>4+</code>), Level 3 trains <em>Micro-Timing (±55 ms)</em> and Level 4 <em>Pro Timing (±28 ms)</em> (rushing / early, in the pocket, or laid-back).</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Practice Tips &amp; Category Exam</h4>
        <p>Start <strong>Rhythm Tap-Back</strong> with the <strong>Click helper ON</strong> around 80–95 BPM and toggle <strong>Auto-Next</strong> bottom-left if desired. Once your clock feels solid, tackle <strong>Blind Mode</strong>, <strong>Tap Rhythms from Notation without a metronome</strong>, <strong>Listen Only</strong>, or the <strong>Category Exam</strong>.</p>
      </div>
    `,
    fr: `
      <h3>Les 4 modules de rythme</h3>
      <ul class="article-steps-list">
        <li><strong>1. Mesure &amp; Chiffrage (3 niveaux) :</strong> Écoutez deux mesures de percussion (Temps <code>1</code> accentué) et distinguez <code>4/4</code> &amp; <code>3/4</code> (Niveau 1), <code>2/4</code> &amp; <code>6/8</code> (Niveau 2) et les mesures impaires <code>5/4</code> &amp; <code>7/8</code> (Niveau 3). <strong>Pulsation noire</strong> donne le repère neutre à tout moment.</li>
        <li><strong>2. Dictée rythmique (4 temps, 4 niveaux) :</strong> Sur la portée à une ligne, un motif de 4 temps joue au clave après 1 mesure de décompte. Remplissez chaque temps pas à pas (noires, croches, silences, contretemps, triolets, doubles croches et syncopes) avec <strong>Métronome (1–4)</strong>, <strong>Rejouer le temps</strong> (ou appui sur une carte) et <strong>Suivant auto</strong>.</li>
        <li><strong>3. Pad : Reproduire &amp; Taper à vue (4 niveaux chacun) :</strong> En mode <strong>Reproduire au pad</strong>, écoutez décompte + démo puis tapez sur le grand <strong>Pad de frappe</strong> (ou <code>Espace</code>) — avec <strong>Clic : Oui/Non</strong>, <strong>Écoute seule</strong> et Niveau 4 <em>Mode aveugle</em>. En mode <strong>Taper des rythmes à vue</strong>, aucune démo ne précède : lisez le motif directement sur la portée et tapez avec le métronome dès la fin du décompte (Niveau 4 : <em>sans métronome</em>). Une <strong>chronologie</strong> note ensuite chaque frappe (<code>exact</code>, <code>juste ±ms</code>, <code>manqué</code>, <code>en trop</code>).</li>
        <li><strong>4. Groove, Contretemps &amp; Micro-Timing (4 niveaux) :</strong> Niveau 1 : <em>Styles de groove</em> (marche, backbeat, syncope, swing, 3 pour 2) ; Niveau 2 : <em>Accent de cloche</em> en contretemps (<code>1</code>–<code>4+</code>) ; Niveau 3 : <em>Micro-timing (±55 ms)</em> et Niveau 4 : <em>Micro-timing Pro (±28 ms)</em> (en avance, dans le pocket ou laid-back).</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Conseils &amp; Examen de catégorie</h4>
        <p>Démarrez <strong>Reproduire au pad</strong> avec le <strong>Clic activé</strong> vers 80–95 BPM et activez <strong>Suivant auto</strong> en bas à gauche si souhaité. Une fois votre pulsation solide, relevez le défi du <strong>Mode aveugle</strong>, de la <strong>lecture rythmique sans métronome</strong>, de l’<strong>Écoute seule</strong> ou de l’<strong>Examen</strong> à 4 niveaux.</p>
      </div>
    `,
    es: `
      <h3>Los 4 módulos de ritmo</h3>
      <ul class="article-steps-list">
        <li><strong>1. Compás &amp; cifrado (3 niveles):</strong> Escucha dos compases de percusión (tiempo <code>1</code> acentuado) y distingue <code>4/4</code> &amp; <code>3/4</code> (nivel 1), <code>2/4</code> &amp; <code>6/8</code> (nivel 2) y los compases irregulares <code>5/4</code> &amp; <code>7/8</code> (nivel 3). <strong>Pulso de negra</strong> da la referencia neutra en cualquier momento.</li>
        <li><strong>2. Dictado rítmico (4 tiempos, 4 niveles):</strong> En el pentagrama de una línea suena un patrón de 4 tiempos en las claves tras 1 compás de cuenta previa. Rellena cada tiempo paso a paso (negras, corcheas, silencios, contratiempos, tresillos, semicorcheas y síncopas) con <strong>Metrónomo (1–4)</strong>, <strong>Repetir el tiempo</strong> (o tocando una tarjeta) y <strong>Siguiente automático</strong>.</li>
        <li><strong>3. Pad: reproducir &amp; tocar a primera vista (4 niveles cada uno):</strong> En el modo <strong>Reproducir en el pad</strong>, escucha la cuenta previa + la demo y luego toca sobre el gran <strong>pad de toque</strong> (o <code>Espacio</code>), con <strong>Clic: sí/no</strong>, <strong>Solo escucha</strong> y, en el nivel 4, el <em>modo a ciegas</em>. En el modo <strong>Tocar ritmos a primera vista</strong> no hay demo previa: lee el patrón directamente en el pentagrama y toca con el metrónomo en cuanto termine la cuenta previa (nivel 4: <em>sin metrónomo</em>). Después, una <strong>línea de tiempo</strong> evalúa cada toque (<code>exacto</code>, <code>justo ±ms</code>, <code>fallado</code>, <code>de más</code>).</li>
        <li><strong>4. Groove, contratiempo &amp; microtiming (4 niveles):</strong> Nivel 1: <em>estilos de groove</em> (marcha, backbeat, síncopa, swing, 3 contra 2); nivel 2: <em>acento de cencerro</em> a contratiempo (<code>1</code>–<code>4+</code>); nivel 3: <em>microtiming (±55 ms)</em> y nivel 4: <em>microtiming pro (±28 ms)</em> (por delante, in the pocket o laid-back).</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Consejos &amp; examen de categoría</h4>
        <p>Empieza <strong>Reproducir en el pad</strong> con el <strong>clic activado</strong> hacia 80–95 BPM y activa <strong>Siguiente automático</strong> abajo a la izquierda si quieres. Cuando tu pulso sea sólido, acepta el reto del <strong>modo a ciegas</strong>, de la <strong>lectura rítmica sin metrónomo</strong>, de <strong>Solo escucha</strong> o del <strong>Examen</strong> de 4 niveles.</p>
      </div>
    `,
    it: `
      <h3>I 4 moduli di ritmo</h3>
      <ul class="article-steps-list">
        <li><strong>1. Metro &amp; indicazione di tempo (3 livelli):</strong> Ascolta due battute di percussione (battito <code>1</code> accentato) e distingui <code>4/4</code> &amp; <code>3/4</code> (livello 1), <code>2/4</code> &amp; <code>6/8</code> (livello 2) e i tempi irregolari <code>5/4</code> &amp; <code>7/8</code> (livello 3). <strong>Pulsazione di semiminima</strong> offre in qualsiasi momento il riferimento neutro.</li>
        <li><strong>2. Dettato ritmico (4 battiti, 4 livelli):</strong> Sul rigo a una linea suona un pattern di 4 battiti alle claves dopo 1 battuta di conteggio iniziale. Riempi ogni battito passo dopo passo (semiminime, crome, pause, levare, terzine, semicrome e sincopi) con <strong>Metronomo (1–4)</strong>, <strong>Ripeti il battito</strong> (o toccando una scheda) e <strong>Avanti automatico</strong>.</li>
        <li><strong>3. Pad: riproduzione &amp; lettura a prima vista (4 livelli ciascuno):</strong> Nella modalità <strong>Riproduci sul pad</strong>, ascolta il conteggio iniziale + la demo e poi batti sul grande <strong>tap pad</strong> (o <code>Spazio</code>), con <strong>Click: sì/no</strong>, <strong>Solo ascolto</strong> e, al livello 4, la <em>modalità alla cieca</em>. Nella modalità <strong>Suona i ritmi a prima vista</strong> non c’è alcuna demo preliminare: leggi il pattern direttamente sul rigo e batti col metronomo appena finisce il conteggio iniziale (livello 4: <em>senza metronomo</em>). Subito dopo, una <strong>linea temporale</strong> valuta ogni tocco (<code>preciso</code>, <code>al limite ±ms</code>, <code>mancato</code>, <code>di troppo</code>).</li>
        <li><strong>4. Groove, levare &amp; microtiming (4 livelli):</strong> Livello 1: <em>stili di groove</em> (marcia, backbeat, sincope, swing, 3 contro 2); livello 2: <em>accento di campanaccio</em> in levare (<code>1</code>–<code>4+</code>); livello 3: <em>microtiming (±55 ms)</em> e livello 4: <em>microtiming pro (±28 ms)</em> (in anticipo, in the pocket o laid-back).</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Consigli &amp; esame di categoria</h4>
        <p>Inizia <strong>Riproduci sul pad</strong> con il <strong>click attivo</strong> intorno a 80–95 BPM e attiva <strong>Avanti automatico</strong> in basso a sinistra se preferisci. Quando la tua pulsazione è salda, accetta la sfida della <strong>modalità alla cieca</strong>, della <strong>lettura ritmica senza metronomo</strong>, di <strong>Solo ascolto</strong> o dell’<strong>Esame</strong> su 4 livelli.</p>
      </div>
    `,
    pl: `
      <h3>4 moduły rytmiczne</h3>
      <ul class="article-steps-list">
        <li><strong>1. Metrum i takt (3 poziomy):</strong> Posłuchaj dwóch taktów perkusji (akcent na <code>1</code>) i rozróżniaj <code>4/4</code> &amp; <code>3/4</code> (Poziom 1), <code>2/4</code> &amp; <code>6/8</code> (Poziom 2) oraz metra nieparzyste <code>5/4</code> &amp; <code>7/8</code> (Poziom 3). <strong>Puls ćwierćnutowy</strong> daje czysty punkt odniesienia.</li>
        <li><strong>2. Dyktando rytmiczne (4 miary, 4 poziomy):</strong> Na jednoliniowej pięciolinii po 1 takcie odliczania clave wybija wzór na 4 miary. Uzupełniaj kolejno pola (od ćwierćnut, ósemek i pauz przez offbeaty i triole po szesnastki i synkopy) używając <strong>Metronom (1–4)</strong>, <strong>Powtórz miarę</strong> (lub klikając karty) i <strong>Autonastępne</strong>.</li>
        <li><strong>3. Pad rytmiczny: Stukanie ze słuchu i z nut (po 4 poziomy):</strong> W trybie <strong>Stukanie rytmu</strong> słuchasz odliczania i wzoru, po czym grasz na dużym <strong>Padzie rytmicznym</strong> (lub <code>Spacją</code>) — z przełącznikiem <strong>Klik: Wł./Wył.</strong>, podglądem <strong>Tylko słuchaj</strong> i Poziomem 4 <em>Tryb ślepy</em>. W trybie <strong>Wystukaj rytmy z nut</strong> brak pokazu audio: czytasz zapis bezpośrednio z pięciolinii i stukasz z metronomem po takcie odliczania (Poziom 4: <em>bez metronomu</em>). Na koniec <strong>oś czasu</strong> pokazuje trafienia <code>dokładnie</code>, <code>blisko (±ms)</code>, <code>pominięto</code> i <code>za dużo</code>.</li>
        <li><strong>4. Groove, offbeaty i mikrotiming (4 poziomy):</strong> Poziom 1 to <em>Style groovu</em> (marsz, backbeat, synkopa, swing, 3 na 2), Poziom 2 szuka akcentu cowbella na słabych częściach (<code>1</code>–<code>4+</code>), Poziom 3 ćwiczy <em>Mikrotiming (±55 ms)</em>, a Poziom 4 <em>Pro (±28 ms)</em> (przed klikiem, w punkt lub za klikiem).</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Wskazówka treningowa i Egzamin</h4>
        <p>Rozpocznij <strong>Stukanie rytmu</strong> z włączonym <strong>klikiem</strong> przy 80–95 BPM i w razie potrzeby włącz <strong>Autonastępne</strong> w lewym dolnym rogu. Gdy puls okrzepnie, zmierz się z <strong>Trybem ślepym</strong>, czytaniem <strong>z nut bez metronomu</strong>, trybem <strong>Tylko słuchaj</strong> lub 4-poziomowym <strong>Egzaminem kategorii</strong>.</p>
      </div>
    `,
    tr: `
      <h3>4 ritim modülü</h3>
      <ul class="article-steps-list">
        <li><strong>1. Ölçü &amp; ölçü birimi (3 seviye):</strong> İki ölçülük vurmalı kalıp dinle (<code>1.</code> vuruş vurgulu) ve <code>4/4</code> &amp; <code>3/4</code> (seviye 1), <code>2/4</code> &amp; <code>6/8</code> (seviye 2) ile aksak <code>5/4</code> &amp; <code>7/8</code> (seviye 3) ölçülerini ayırt et. <strong>Dörtlük vuruş</strong> istediğin an nötr referans sunar.</li>
        <li><strong>2. Ritim diktesi (4 vuruş, 4 seviye):</strong> Tek çizgili dizekte 1 ölçülük ön sayımdan sonra klavesle 4 vuruşluk bir kalıp çalar. Her vuruşu adım adım doldur (dörtlük, sekizlik, sus, aksak vuruş, üçleme, onaltılık ve senkop) — <strong>Metronom (1–4)</strong>, <strong>Vuruşu tekrarla</strong> (veya karta dokunarak) ve <strong>Otomatik İleri</strong> ile.</li>
        <li><strong>3. Pad: kulaktan çalma &amp; deşifre (her biri 4 seviye):</strong> <strong>Pad'de çal</strong> modunda ön sayım + demoyu dinle, sonra büyük <strong>vuruş pad'ine</strong> (veya <code>Boşluk</code> tuşuna) vur — <strong>Tık: açık/kapalı</strong>, <strong>Yalnızca Dinle</strong> ve 4. seviyede <em>kör mod</em> ile. <strong>Ritimleri deşifre çal</strong> modunda önceden demo yoktur: kalıbı doğrudan dizekten oku ve ön sayım biter bitmez metronomla vur (seviye 4: <em>metronomsuz</em>). Hemen ardından <strong>zaman çizelgesi</strong> her vuruşunu değerlendirir (<code>tam isabet</code>, <code>sınırda ±ms</code>, <code>kaçırıldı</code>, <code>fazla</code>).</li>
        <li><strong>4. Groove, aksak vuruş &amp; mikrozamanlama (4 seviye):</strong> Seviye 1: <em>groove stilleri</em> (marş, backbeat, senkop, swing, 3'e karşı 2); seviye 2: aksak vuruşta <em>çan vurgusu</em> (<code>1</code>–<code>4+</code>); seviye 3: <em>mikrozamanlama (±55 ms)</em> ve seviye 4: <em>pro mikrozamanlama (±28 ms)</em> (erken, tam vuruşta veya geriden / laid-back).</li>
      </ul>

      <div class="article-highlight-box">
        <h4>İpuçları &amp; kategori sınavı</h4>
        <p><strong>Pad'de çal</strong> moduna 80–95 BPM civarında <strong>tık açık</strong> başla ve istersen sol alttan <strong>Otomatik İleri</strong>'yi aç. Nabzın oturduğunda <strong>kör mod</strong>, <strong>metronomsuz ritim deşifresi</strong>, <strong>Yalnızca Dinle</strong> veya 4 seviyeli <strong>Sınav</strong> meydan okumasını dene.</p>
      </div>
    `,
    uk: `
      <h3>4 ритмічні модулі</h3>
      <ul class="article-steps-list">
        <li><strong>1. Музичний розмір і метр (3 рівні):</strong> Слухай два такти перкусії (з акцентом на <code>1</code>) і розрізняй <code>4/4</code> &amp; <code>3/4</code> (Рівень 1), <code>2/4</code> &amp; <code>6/8</code> (Рівень 2) і непарні розміри <code>5/4</code> &amp; <code>7/8</code> (Рівень 3). <strong>Чвертний пульс</strong> завжди дає базовий метр.</li>
        <li><strong>2. Ритмічний диктант (4 долі, 4 рівні):</strong> На однолінійному нотному стані після 1 такту відліку клавес відбиває малюнок на 4 долі. Заповнюй поля крок за кроком (від чвертей, восьмих і пауз через офбіти й тріолі до шістнадцятих і синкоп) за допомогою <strong>Метроном (1–4)</strong>, <strong>Повторити долю</strong> (або тапу по долях) та <strong>Авто-переходу</strong>.</li>
        <li><strong>3. Тап-пед: Повтор на слух і Читання з нот (по 4 рівні):</strong> У режимі <strong>Ритм-тап</strong> ти слухаєш відлік + демо та граєш на <strong>Тап-педі</strong> (або <code>Пробілом</code>) — з перемикачем <strong>Клік: Увімк./Вимк.</strong>, попереднім прослуховуванням <strong>Лише слухати</strong> та Рівнем 4 <em>Сліпий режим</em>. У режимі <strong>Вистукуй ритми з нот</strong> показу немає: читаєш запис зі стану й тапаєш під метроном після відліку (Рівень 4: <em>без метронома</em>). Наприкінці <strong>часова шкала</strong> оцінює удари: <code>точно</code>, <code>майже (±ms)</code>, <code>пропуск</code>, <code>зайве</code>.</li>
        <li><strong>4. Ґрув, офбіти й мікротаймінг (4 рівні):</strong> Рівень 1 — <em>Стилі ґруву</em> (марш, бекбіт, синкопа, свінг, 3 проти 2); Рівень 2 — <em>Акцент ковбела</em> на слабкій долі (<code>1</code>–<code>4+</code>); Рівень 3 — <em>Мікротаймінг (±55 мс)</em> і Рівень 4 — <em>Профі (±28 мс)</em> (поспіх, точно «в кишеню» або відтяжка).</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Порада та Іспит категорії</h4>
        <p>Починай <strong>Ритм-тап</strong> з увімкненим <strong>кліком</strong> близько 80–95 BPM і за бажанням увімкни <strong>Авто-перехід</strong> ліворуч знизу. Коли відчуєш впевнений пульс, переходь у <strong>Сліпий режим</strong>, <strong>читання з нот без метронома</strong>, режим <strong>Лише слухати</strong> або 4-рівневий <strong>Іспит категорії</strong>.</p>
      </div>
    `,
    ur: `
      <h3>4 ردھم ماڈیولز</h3>
      <ul class="article-steps-list">
        <li><strong>1. ٹائم سگنیچر اور تال (3 سطحیں):</strong> دو بار پرکشن سنیں (پہلی بیٹ <code>1</code> پر توجہ) اور <code>4/4</code> و <code>3/4</code> (لیول 1)، <code>2/4</code> و <code>6/8</code> (لیول 2) نیز طاق تال <code>5/4</code> و <code>7/8</code> (لیول 3) پہچانیں۔ <strong>کوارٹر نبض</strong> صاف حوالہ دیتا ہے۔</li>
        <li><strong>2. ردھم ڈکٹیشن (4 بیٹس، 4 سطحیں):</strong> یک سطری اسٹاف پر گنتی کے بعد کلاوے پیٹرن بجاتا ہے۔ ہر سوالیہ خانہ مرحلہ وار (چوتھائی، آٹھواں، وقفہ، آف بیٹ، ٹرپلٹ، سولہواں اور سنکوپیشن) حل کریں — <strong>میٹرونوم (1–4)</strong>، <strong>بیٹ دوبارہ سنیں</strong> اور <strong>خودکار اگلا</strong> کے ساتھ۔</li>
        <li><strong>3. ٹیپ پیڈ: نقل اور نوٹیشن سے ٹیپ (ہر ایک 4 سطحیں):</strong> <strong>ردھم ٹیپ</strong> میں گنتی و ڈیمو سن کر <strong>ٹیپ پیڈ</strong> (یا <code>Spacebar</code>) پر بجائیں — مع <strong>کلک: آن/آف</strong>، <strong>صرف سنیں</strong> اور لیول 4 <em>بلائنڈ موڈ</em>۔ <strong>نوٹیشن سے ردھم ٹیپ کریں</strong> میں کوئی ڈیمو نہیں: اسٹاف سے پڑھ کر گنتی کے بعد میٹرونوم پر بجائیں (لیول 4: <em>بغیر میٹرونوم</em>)۔ آخر میں <strong>ٹائم لائن</strong> ہر ضرب دکھاتی ہے (<code>درست</code>، <code>قریب ±ms</code>، <code>چھوٹا</code>، <code>زائد</code>)۔</li>
        <li><strong>4. گروو، آف بیٹس اور مائیکرو ٹائمنگ (4 سطحیں):</strong> لیول 1 <em>گروو انداز</em> (مارچ، بیک بیٹ، سنکوپیشن، سوئنگ، 3 بمقابلہ 2)، لیول 2 <em>کاؤ بیل آف بیٹ</em> (<code>1</code>–<code>4+</code>)، لیول 3 <em>مائیکرو ٹائمنگ (±55 ms)</em> اور لیول 4 <em>پرو (±28 ms)</em>۔</li>
      </ul>

      <div class="article-highlight-box">
        <h4>مشق کا مشورہ اور امتحان</h4>
        <p><strong>ردھم ٹیپ</strong> کو 80–95 BPM پر <strong>کلک آن</strong> رکھ کر شروع کریں۔ ہاتھ جمنے پر <strong>بلائنڈ موڈ</strong>، <strong>بغیر میٹرونوم اسٹاف ٹیپ</strong>، <strong>صرف سنیں</strong> یا 4 سطحی <strong>زمرہ امتحان</strong> آزمائیں۔</p>
      </div>
    `,
    ar: `
      <h3>وحدات الإيقاع الأربع</h3>
      <ul class="article-steps-list">
        <li><strong>1. الوزن الإيقاعي (3 مستويات):</strong> استمع لمازورتين من الإيقاع (مع نبضة <code>1</code> مُبرزة) وميّز بين <code>4/4</code> و <code>3/4</code> (المستوى 1)، و<code>2/4</code> و <code>6/8</code> (المستوى 2)، والأوزان الفردية <code>5/4</code> و <code>7/8</code> (المستوى 3). استخدم <strong>نبض الأرباع</strong> في أي وقت كمرجع محايد.</li>
        <li><strong>2. الإملاء الإيقاعي (4 نبضات، 4 مستويات):</strong> بعد مازورة عدّ واحدة، يُعزف نمط من أربع نبضات على الكلاف فوق المدرج أحادي الخط. املأ النبضات الأربع خطوةً بخطوة (من الأرباع والسكتات مروراً بالأنصاف المعاكسة والثلاثيات حتى أسداس العشر والسنكوب المنقوط) باستخدام <strong>المترونوم (1–4)</strong> و<strong>إعادة النبضة</strong> (أو النقر على نبضة) و<strong>التالي تلقائياً</strong>.</li>
        <li><strong>3. النقر الإيقاعي: إعادة النقر والنقر من النوتة (4 مستويات لكل منهما):</strong> في <strong>إعادة النقر</strong>، يعدّ Lauscher تمهيداً ثم يعرض مازورة واحدة ويسلّمك الدور مباشرةً على <strong>لوحة النقر</strong> (أو مفتاح <code>المسافة</code>) — مع <strong>النقرة: تشغيل/إيقاف</strong> ومعاينة <strong>الاستماع فقط</strong> والمستوى 4 <em>الوضع الأعمى</em>. وفي <strong>النقر من النوتة</strong> لا يوجد عرض صوتي: اقرأ النمط مباشرةً من المدرج وانقر مع المترونوم بعد مازورة عدّ (المستوى 4: <em>بلا مترونوم</em>). وبعدها يقيّم <strong>خط زمني بصري</strong> كل ضربة كـ <code>دقيقة</code> أو <code>قريبة (±ms)</code> أو <code>فائتة</code> أو <code>زائدة</code>.</li>
        <li><strong>4. الغروف، النبضات المعاكسة والتوقيت الدقيق (4 مستويات):</strong> يميّز المستوى 1 <em>أنماط الغروف</em> (مارش، باكبيت، سنكوب، سوينغ، 3 ضد 2)، ويجد المستوى 2 <em>نبرة الجرس المعاكسة</em> (<code>1</code>–<code>4+</code>)، ويدرّب المستوى 3 <em>التوقيت الدقيق (±55 ms)</em> والمستوى 4 <em>التوقيت الاحترافي (±28 ms)</em> (متعجّل، في قلب النبضة، أم متأخر قليلاً).</li>
      </ul>

      <div class="article-highlight-box">
        <h4>نصائح التمرين واختبار الفئة</h4>
        <p>ابدأ <strong>النقر الإيقاعي</strong> مع تشغيل <strong>مساعد النقرة</strong> حول 80–95 BPM وفعّل <strong>التالي تلقائياً</strong> إذا رغبت. وما إن يرسخ إحساسك بالزمن، انتقل إلى <strong>الوضع الأعمى</strong> أو <strong>النقر من النوتة بلا مترونوم</strong> أو <strong>الاستماع فقط</strong> أو <strong>اختبار الفئة</strong> ذي الـ 4 مستويات.</p>
      </div>
    `
  })
});
