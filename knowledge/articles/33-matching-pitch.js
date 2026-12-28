// Lauscher • Wissen – articles/33-matching-pitch
"use strict";

registerArticle({
  id: "art-matching-pitch",
  icon: articleIcon("type-mic"),
  badgeClass: "badge-sage",
  title: text({
    "de": "Warum höre ich den Ton, treffe ihn aber beim Singen nicht?",
    "en": "Why can I hear the note but miss it when I sing?",
    "fr": "Pourquoi j’entends la note mais je n’arrive pas à la chanter juste ?",
    "es": "¿Por qué oigo la nota pero no acierto al cantarla?",
    "it": "Perché sento la nota ma non riesco a intonarla?",
    "nl": "Waarom hoor ik de toon wel, maar zing ik hem niet zuiver?",
    "da": "Hvorfor hører jeg tonen, men bommer når jeg synger?",
    "no": "Hvorfor hører jeg tonen, men bommer når jeg synger?",
    "pl": "Dlaczego słyszę dźwięk, ale nie trafiam w niego głosem?",
    "cs": "Proč tón slyším, ale při zpěvu ho netrefím?",
    "tr": "Notayı duyuyorum da söylerken neden tutturamıyorum?",
    "uk": "Чому я чую ноту, але не влучаю в неї, коли співаю?",
    "ur": "سُر سنائی تو دیتا ہے مگر گاتے وقت میرا سُر کیوں نہیں ملتا؟",
    "ar": "لماذا أسمع النغمة ولا أصيبها حين أغنّي؟",
    "sv": "Varför hör jag tonen men missar den när jag sjunger?",
    "el": "Γιατί ακούω τη νότα αλλά δεν την πετυχαίνω όταν τραγουδάω;",
    fi: "Miksi kuulen sävelen, mutta en osu siihen laulaessani?",
    pt: "Por que ouço a nota, mas não acerto ao cantar?",
    ja: "聴こえているのに、なぜ歌うとずれる？",
    ko: "들리는데 왜 부르면 그 음이 안 나올까요?",
    hu: "Miért hallom a hangot, és miért nem találom el éneklés közben?"
  }),
  subtitle: text({
    "de": "Einen Ton im Kopf behalten und nachsummen, ganz ohne Mikrofon",
    "en": "Hold a note in your mind and hum it back without a microphone",
    "fr": "Garde une note en tête et fredonne-la sans micro",
    "es": "Retén una nota en la cabeza y tararéala sin micrófono",
    "it": "Tieni a mente una nota e canticchiala senza microfono",
    "nl": "Onthoud een toon en neurie hem na zonder microfoon",
    "da": "Hold på en tone i hovedet og nyn den bagefter uden mikrofon",
    "no": "Hold på en tone i hodet og nynn den etterpå uten mikrofon",
    "pl": "Zapamiętaj dźwięk i zanuć go bez mikrofonu",
    "cs": "Udržet tón v hlavě a zabroukat ho, úplně bez mikrofonu",
    "tr": "Bir sesi aklında tut ve mikrofona gerek kalmadan mırıldan",
    "uk": "Запам’ятай звук і наспівай його без мікрофона",
    "ur": "سُر کو ذہن میں رکھیں اور مائیکروفون کے بغیر گنگنائیں",
    "ar": "احتفظ بنغمة في ذهنك ثم دندنها من دون ميكروفون",
    "sv": "Håll kvar en ton i huvudet och nynna den utan mikrofon",
    "el": "Κράτησε μια νότα στο μυαλό σου και σιγοτραγούδησέ τη χωρίς μικρόφωνο",
    fi: "Pidä sävel mielessäsi ja hyräile se perässä ilman mikrofonia",
    pt: "Guarde uma nota na mente e murmure-a sem microfone",
    ja: "音を頭の中に保って、マイクなしでハミングで返す",
    ko: "음 하나를 머릿속에 간직했다가 따라 흥얼거리기. 마이크는 전혀 필요 없어요",
    hu: "Egy hang fejben tartása és utánadúdolása, mikrofon nélkül"
  }),
  tag: text({
    "de": "Töne treffen",
    "en": "Matching pitch",
    "fr": "Chanter juste",
    "es": "Afinar al cantar",
    "it": "Intonare le note",
    "nl": "Zuiver zingen",
    "da": "Træf tonen",
    "no": "Treff tonen",
    "pl": "Trafianie w dźwięk",
    "cs": "Trefit tón",
    "tr": "Sesi tutturmak",
    "uk": "Як влучити в ноту",
    "ur": "سُر ملانا",
    "ar": "إصابة النغمة",
    "sv": "Träffa tonen",
    "el": "Πώς να πετύχεις τη νότα",
    fi: "Säveleen osuminen",
    pt: "Acertar as notas",
    ja: "音の高さを合わせる",
    ko: "음 맞추기",
    hu: "Hangok eltalálása"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Hörversuch</span>
        <h2>Hörst du den Ton noch, wenn es still ist?</h2>
        <p class="article-lead">Such dir einen Ton aus, den du bequem summen kannst. Lass ihn ausklingen. Spiel ihn in Gedanken noch einmal ab und summ ihn erst dann auf „mmm“. Für diesen Versuch brauchst du kein Mikrofon.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Tiefer Ton</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Mittlerer Ton</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Hoher Ton</button>
        </div>
        <p>Summ weiter und tipp noch einmal auf denselben Knopf. Liegt deine Stimme über dem Ton, darunter oder genau darauf? Wenn du unsicher bist, gleite beim Summen ein kleines Stück nach oben. Wird der Abstand größer, versuch es nach unten.</p>

        <div class="article-highlight-box">
          <h3>Ist der zweite Ton höher oder tiefer?</h3>
          <p>Hör erst nur zu und entscheide bei jedem Tonpaar, ob es aufwärts oder abwärts geht. Spiel dann jedes Paar noch einmal und summ jeweils nur den zweiten Ton nach.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Tonpaar A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Tonpaar B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Wohin führen die beiden Tonpaare?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Bei <strong>A</strong> geht es aufwärts, bei <strong>B</strong> abwärts. Beide landen auf demselben Ton. Summ den zweiten Ton von A weiter, während du B abspielst. Der erste Ton von B liegt über deiner Stimme. Hast du die Höhe gehalten, trifft der zweite genau deinen Summton.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Zielton zum Vergleich</button>
            </div>
          </details>
        </div>

        <h3>Warum klappt das Hören schon vor dem Singen?</h3>
        <p>Für „höher“ reicht es, zwei Töne zu <strong>vergleichen</strong>. Zum Nachsingen musst du dir die Tonhöhe auch in der Stille <strong>vorstellen</strong>. Und deine Stimme muss beim ersten „mmm“ gleich auf dieser Höhe <strong>einsetzen</strong>. Du kannst also sofort hören, dass du zu tief angefangen hast, und trotzdem einen Moment brauchen, bis du den Ton triffst.</p>
        <p>Probier es noch einmal. Summ diesmal schon mit, während dein Ton klingt. Hör kurz auf und setz in der Stille neu ein. Gelingt das, lass vor dem nächsten Einsatz einen Atemzug mehr Zeit.</p>

        <h3>Knapp daneben oder eine Oktave höher?</h3>
        <p>Beide Beispiele beginnen mit dem tiefen Ton von oben. Wie weit müsstest du deine Stimme jeweils nach oben bewegen?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Kleiner Abstand</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Eine Oktave</button>
        </div>
        <p>Im ersten Beispiel liegt der zweite Ton weniger als einen Halbton höher. Da reicht eine kleine Korrektur. Im zweiten hörst du zweimal ein <strong>D</strong>. Beim hohen D schwingt der Ton doppelt so schnell. Die beiden passen so gut zusammen, dass du beim Mitsingen leicht eine ganze Oktave höher landen kannst, ohne es gleich zu merken.</p>
        <p>Wenn dir das tiefe D zu tief ist, nimm das hohe D als Zielton. Jetzt kannst du in deiner Lage hören, ob du noch ein kleines Stück höher oder tiefer musst.</p>

        <h3>Dein Einsatz im Refrain</h3>
        <p>Spiel den Anfang eines vertrauten Refrains und halt gleich nach dem ersten Ton an. Spul ein paar Sekunden zurück. Summ den Ton leise vor, noch bevor die Stimme einsetzt. Wo landest du, wenn du es danach gleich mit dem ersten Wort versuchst?</p>
        <p>Wenn du eine Rückmeldung über das Mikrofon möchtest, probier <strong>Stufen treffen</strong> aus.</p>
      </div>`,
    en: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Listening experiment</span>
        <h2>Can you still hear the note when it goes quiet?</h2>
        <p class="article-lead">Pick a note you can hum comfortably. Let it fade away. Play it again in your head, then hum it on “mmm.” You won’t need a microphone for this experiment.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Low note</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Middle note</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ High note</button>
        </div>
        <p>Keep humming and tap the same button again. Is your voice above the note, below it, or right on it? If you’re unsure, slide up a little as you hum. If the gap gets wider, try sliding down.</p>

        <div class="article-highlight-box">
          <h3>Is the second note higher or lower?</h3>
          <p>Listen to both pairs and decide which way each one goes. Just listen for now. Then play each pair again and hum back only the second note.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Note pair A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Note pair B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Where do the two pairs end up?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Pair <strong>A</strong> goes up and pair <strong>B</strong> goes down. Both land on the same note. Keep humming the second note of A while you play B. The first note will sound above your voice. If you’ve held the pitch, the second will match it.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Check the target note</button>
            </div>
          </details>
        </div>

        <h3>Why can you hear it before you can sing it?</h3>
        <p>To say “higher,” all you have to do is <strong>compare</strong> two notes. To sing one back, you also need to <strong>imagine</strong> the pitch in the silence. Then your voice has to <strong>start</strong> right on that pitch from the very first “mmm.” You can hear right away that you started too low and still need a moment to find the note.</p>
        <p>Try again. This time, hum along while your note is still playing. Stop humming for a moment and come back in during the silence. Once that feels easy, wait an extra breath before you start.</p>

        <h3>A little sharp or a whole octave up?</h3>
        <p>Both examples start on the low note from earlier. How far would you have to move your voice up in each one?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Small difference</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ One octave</button>
        </div>
        <p>In the first example, the second note is less than a semitone higher. A small adjustment will do. In the second, both notes are <strong>D</strong>. The higher D vibrates twice as fast. The two notes blend so well that you might sing along a whole octave higher without noticing at first.</p>
        <p>If the low D feels too low, pick the high D as your target. Now you can listen for small adjustments up or down in a range that feels comfortable.</p>

        <h3>Coming in on the chorus</h3>
        <p>Play the start of a familiar chorus and pause just after the first note. Go back a few seconds. Hum the note softly before the singer comes in. Where do you land when you try it again, this time singing the first word straight away?</p>
        <p>If you’d like feedback through your microphone, try <strong>Sing Degrees</strong>.</p>
      </div>`,
    fr: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Expérience d’écoute</span>
        <h2>Entends-tu encore la note quand le silence revient ?</h2>
        <p class="article-lead">Choisis une note que tu peux fredonner sans effort. Laisse le son s’éteindre. Rejoue la note dans ta tête, puis fredonne-la sur « mmm ». Pas besoin de micro pour cette expérience.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Note grave</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Note médium</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Note aiguë</button>
        </div>
        <p>Continue à fredonner et appuie de nouveau sur le même bouton. Ta voix est-elle au-dessus de la note, en dessous ou juste dessus ? Si tu hésites, fais glisser ta voix un peu vers le haut. Si l’écart se creuse, essaie de descendre.</p>

        <div class="article-highlight-box">
          <h3>La deuxième note est-elle plus aiguë ou plus grave ?</h3>
          <p>Écoute les deux paires de notes. Pour chacune, demande-toi si ça monte ou si ça descend. Écoute ensuite chaque paire à nouveau et fredonne seulement la deuxième note.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Paire A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Paire B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Où arrivent les deux paires de notes ?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Dans la paire <strong>A</strong>, ça monte. Dans la paire <strong>B</strong>, ça descend. Les deux arrivent sur la même note. Continue à fredonner la deuxième note de A pendant que tu écoutes B. La première note de B est plus aiguë que ta voix. Si tu as gardé la même hauteur, la seconde rejoint ta voix.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Réécouter la note à chanter</button>
            </div>
          </details>
        </div>

        <h3>Pourquoi l’oreille y arrive-t-elle avant la voix ?</h3>
        <p>Pour dire « plus aigu », il suffit de <strong>comparer</strong> deux notes. Pour en chanter une, il faut aussi <strong>imaginer</strong> sa hauteur dans le silence. Ta voix doit ensuite <strong>démarrer</strong> à cette hauteur dès le premier « mmm ». Tu peux entendre tout de suite que tu as commencé trop bas et avoir besoin d’un instant pour trouver la note.</p>
        <p>Réessaie. Cette fois, fredonne en même temps que la note. Arrête-toi un instant, puis reprends dans le silence. Quand tu y arrives facilement, laisse passer une respiration de plus avant de reprendre.</p>

        <h3>Un peu trop haut ou une octave au-dessus ?</h3>
        <p>Les deux exemples commencent sur la note grave de tout à l’heure. De combien faudrait-il monter la voix dans chaque cas ?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Petit écart</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Une octave</button>
        </div>
        <p>Dans le premier exemple, la deuxième note est plus aiguë de moins d’un demi-ton. Une petite correction suffit. Dans le second, tu entends deux <strong>Ré</strong>. Le Ré aigu vibre deux fois plus vite. Les deux notes se marient si bien que tu peux chanter une octave au-dessus sans t’en rendre compte tout de suite.</p>
        <p>Si le Ré grave est trop bas pour toi, prends le Ré aigu comme modèle. Dans cette zone confortable pour ta voix, écoute si tu dois encore monter ou descendre un peu.</p>

        <h3>Ton entrée sur le refrain</h3>
        <p>Écoute le début d’un refrain que tu connais bien et mets sur pause juste après la première note. Reviens quelques secondes en arrière. Fredonne doucement la note avant l’entrée de la voix. Sur quelle note arrives-tu si tu recommences en chantant directement le premier mot ?</p>
        <p>Pour avoir un retour avec le micro, essaie l’exercice « <strong>Chanter les degrés</strong> ».</p>
      </div>`,
    es: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Experimento de escucha</span>
        <h2>¿Sigues oyendo la nota cuando se hace el silencio?</h2>
        <p class="article-lead">Elige una nota que puedas tararear con facilidad. Deja que se apague. Vuelve a escucharla en tu cabeza y solo entonces tararéala con un «mmm». Para este experimento no necesitas micrófono.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Nota grave</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Nota media</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Nota aguda</button>
        </div>
        <p>Sigue tarareando y vuelve a pulsar el mismo botón. ¿Tu voz suena por encima de la nota, por debajo o justo a la misma altura? Si dudas, desliza la voz un poco hacia arriba. Si la distancia aumenta, prueba a bajar.</p>

        <div class="article-highlight-box">
          <h3>¿La segunda nota es más aguda o más grave?</h3>
          <p>Escucha los dos pares de notas y decide si en cada uno se sube o se baja. De momento, solo escucha. Luego vuelve a reproducir cada par y tararea solo la segunda nota.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Par A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Par B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>¿En qué nota termina cada par?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>En el par <strong>A</strong> se sube y en el <strong>B</strong> se baja. Los dos terminan en la misma nota. Sigue tarareando la segunda nota de A mientras escuchas B. La primera nota de B suena por encima de tu voz. Si has mantenido la altura, la segunda coincide con tu voz.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Comparar con la nota de referencia</button>
            </div>
          </details>
        </div>

        <h3>¿Por qué te resulta más fácil oír la nota que cantarla?</h3>
        <p>Para decir «más aguda» basta con <strong>comparar</strong> dos notas. Para cantar una de ellas también tienes que <strong>imaginar</strong> su altura en el silencio. Y tu voz tiene que <strong>entrar</strong> justo a esa altura desde el primer «mmm». Puedes oír enseguida que has empezado demasiado grave y aun así tardar un momento en encontrar la nota.</p>
        <p>Inténtalo otra vez. Ahora empieza a tararear mientras suena la nota. Para un momento y vuelve a entrar en el silencio. Cuando te resulte fácil, deja pasar una respiración más antes de entrar.</p>

        <h3>¿Un poco más aguda o una octava por encima?</h3>
        <p>Ambos ejemplos empiezan con la nota grave de antes. ¿Cuánto tendrías que subir la voz en cada caso?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Distancia pequeña</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Una octava</button>
        </div>
        <p>En el primer ejemplo, la segunda nota está menos de un semitono por encima de la primera. Basta con un pequeño ajuste. En el segundo oyes dos veces la nota <strong>Re</strong>. El Re agudo vibra el doble de rápido. Las dos notas se funden tan bien que puedes cantar una octava por encima sin darte cuenta al principio.</p>
        <p>Si el Re grave te queda demasiado bajo, toma el Re agudo como referencia. Así, en una zona cómoda para tu voz, podrás oír si necesitas subir o bajar un poco.</p>

        <h3>Tu entrada en el estribillo</h3>
        <p>Pon el principio de un estribillo que conozcas bien y haz una pausa justo después de la primera nota. Retrocede unos segundos. Tararea la nota suavemente antes de que entre la voz. ¿En qué nota caes si vuelves a intentarlo cantando directamente la primera palabra?</p>
        <p>Si quieres saber cómo has afinado con ayuda del micrófono, prueba «<strong>Cantar grados</strong>».</p>
      </div>`,
    it: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Prova d’ascolto</span>
        <h2>Senti ancora la nota quando torna il silenzio?</h2>
        <p class="article-lead">Scegli una nota che riesci a canticchiare senza sforzo. Lascia che il suono si spenga. Ripeti la nota nella mente e solo allora cantala a bocca chiusa, facendo «mmm». Per questa prova non serve il microfono.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Nota grave</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Nota media</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Nota acuta</button>
        </div>
        <p>Continua a canticchiare e tocca di nuovo lo stesso pulsante. La tua voce è sopra la nota, sotto o proprio alla stessa altezza? Se hai dubbi, fai scivolare la voce un po’ verso l’alto. Se la distanza aumenta, prova a scendere.</p>

        <div class="article-highlight-box">
          <h3>La seconda nota è più acuta o più grave?</h3>
          <p>Ascolta le due coppie di note e decidi per ciascuna se si sale o si scende. Per ora limitati ad ascoltare. Poi riascolta ogni coppia e canticchia solo la seconda nota.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Coppia A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Coppia B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Dove arrivano le due coppie di note?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Nella coppia <strong>A</strong> si sale, nella coppia <strong>B</strong> si scende. Entrambe arrivano sulla stessa nota. Continua a canticchiare la seconda nota di A mentre ascolti B. La prima nota di B è più acuta della tua voce. Se hai mantenuto l’altezza, la seconda coincide con la tua voce.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Riascolta la nota di riferimento</button>
            </div>
          </details>
        </div>

        <h3>Perché l’orecchio ci riesce prima della voce?</h3>
        <p>Per dire «più acuta» basta <strong>confrontare</strong> due note. Per cantarne una devi anche <strong>immaginarne</strong> l’altezza nel silenzio. Poi la voce deve <strong>attaccare</strong> proprio a quell’altezza fin dal primo «mmm». Puoi sentire subito che hai iniziato troppo in basso e avere comunque bisogno di un istante per trovare la nota.</p>
        <p>Riprova. Stavolta comincia a canticchiare mentre la nota risuona ancora. Fermati un attimo e riparti nel silenzio. Quando ti viene facile, aspetta un respiro in più prima di ricominciare.</p>

        <h3>Un po’ più in alto o un’ottava sopra?</h3>
        <p>Entrambi gli esempi iniziano con la nota grave di prima. Di quanto dovresti salire con la voce in ciascun caso?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Piccola distanza</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Un’ottava</button>
        </div>
        <p>Nel primo esempio la seconda nota è più alta di meno di un semitono. Basta una piccola correzione. Nel secondo senti due <strong>Re</strong>. Il Re acuto vibra a velocità doppia. Le due note si fondono così bene che potresti cantare un’ottava sopra senza accorgertene subito.</p>
        <p>Se il Re grave è troppo basso per te, prendi come riferimento il Re acuto. Ora che la voce è in una zona comoda, ascolta se devi salire o scendere ancora un po’.</p>

        <h3>Il tuo attacco nel ritornello</h3>
        <p>Ascolta l’inizio di un ritornello che conosci bene e metti in pausa subito dopo la prima nota. Torna indietro di qualche secondo. Canticchia piano la nota prima che entri la voce. Su che nota arrivi se riprovi cantando subito la prima parola?</p>
        <p>Se vuoi un riscontro tramite il microfono, prova «<strong>Cantare i gradi</strong>».</p>
      </div>`,
    nl: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Luisterproef</span>
        <h2>Hoor je de toon nog als het stil wordt?</h2>
        <p class="article-lead">Kies een toon die je makkelijk kunt neuriën. Laat hem uitklinken. Speel hem in gedachten nog eens af en neurie hem dan pas op ‘mmm’. Voor deze proef heb je geen microfoon nodig.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Lage toon</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Middelste toon</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Hoge toon</button>
        </div>
        <p>Blijf neuriën en tik nog eens op dezelfde knop. Klinkt je stem hoger dan de toon, lager of precies even hoog? Twijfel je, glijd dan met je stem een beetje omhoog. Wordt het verschil groter, probeer het dan omlaag.</p>

        <div class="article-highlight-box">
          <h3>Is de tweede toon hoger of lager?</h3>
          <p>Luister naar beide paren en bepaal voor elk paar of het omhoog of omlaag gaat. Luister eerst alleen. Speel dan elk paar nog eens af en neurie alleen de tweede toon na.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Toonpaar A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Toonpaar B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Waar komen de twee toonparen uit?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Paar <strong>A</strong> gaat omhoog en paar <strong>B</strong> gaat omlaag. Ze komen allebei op dezelfde toon uit. Blijf de tweede toon van A neuriën terwijl je B afspeelt. De eerste toon van B klinkt hoger dan je stem. Heb je de toonhoogte vastgehouden, dan valt de tweede toon samen met je stem.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Vergelijk met de doeltoon</button>
            </div>
          </details>
        </div>

        <h3>Waarom lukt horen eerder dan zingen?</h3>
        <p>Om ‘hoger’ te zeggen hoef je alleen maar twee tonen te <strong>vergelijken</strong>. Om een toon na te zingen moet je je de toonhoogte ook in de stilte kunnen <strong>voorstellen</strong>. En je stem moet vanaf de eerste ‘mmm’ precies op die hoogte <strong>inzetten</strong>. Je kunt meteen horen dat je te laag begon en toch even nodig hebben om de toon te vinden.</p>
        <p>Probeer het nog eens. Neurie dit keer al mee terwijl de toon klinkt. Stop even en zet opnieuw in als het stil is. Gaat dat makkelijk, wacht dan een ademhaling langer voordat je inzet.</p>

        <h3>Een beetje te hoog of een heel octaaf hoger?</h3>
        <p>Beide voorbeelden beginnen met de lage toon van daarnet. Hoe ver zou je met je stem telkens omhoog moeten?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Klein verschil</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Een octaaf</button>
        </div>
        <p>In het eerste voorbeeld is de tweede toon minder dan een halve toon hoger. Een kleine correctie is genoeg. In het tweede hoor je twee keer een <strong>D</strong>. De hoge D trilt twee keer zo snel. De tonen passen zo goed bij elkaar dat je zomaar een octaaf hoger kunt meezingen zonder het meteen te merken.</p>
        <p>Is de lage D te laag voor je, kies dan de hoge D als doeltoon. Nu zing je op een prettige hoogte en kun je horen of je nog iets omhoog of omlaag moet.</p>

        <h3>Inzetten bij het refrein</h3>
        <p>Speel het begin van een vertrouwd refrein af en pauzeer meteen na de eerste toon. Spoel een paar seconden terug. Neurie de toon zachtjes voordat de zang begint. Waar kom je uit als je het nog eens probeert en meteen het eerste woord zingt?</p>
        <p>Wil je feedback via de microfoon? Probeer dan ‘<strong>Trappen zingen</strong>’.</p>
      </div>`,
    da: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Lytteforsøg</span>
        <h2>Hører du stadig tonen når det bliver stille?</h2>
        <p class="article-lead">Vælg en tone som er behagelig at nynne. Lad den klinge ud. Spil den en gang til i hovedet før du nynner den på »mmm«. Du behøver ingen mikrofon til dette forsøg.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Lav tone</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Midterste tone</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Høj tone</button>
        </div>
        <p>Bliv ved med at nynne, og tryk på den samme knap igen. Ligger din stemme over eller under tonen, eller rammer du den præcist? Er du i tvivl, så lad stemmen glide lidt opad. Bliver afstanden større, så prøv nedad i stedet.</p>

        <div class="article-highlight-box">
          <h3>Er den anden tone højere eller lavere?</h3>
          <p>Lyt til begge tonepar og afgør om det går op eller ned i hvert par. Kun lyt i første omgang. Spil så hvert par igen og nyn kun den anden tone.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Tonepar A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Tonepar B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Hvor ender de to tonepar?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>I par <strong>A</strong> går det opad, og i par <strong>B</strong> går det nedad. Begge ender på samme tone. Fortsæt med at nynne den anden tone i A mens du spiller af B. Den første tone i B ligger over din stemme. Har du holdt tonehøjden, rammer den anden tone din stemme præcis.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Sammenlign med måltonen</button>
            </div>
          </details>
        </div>

        <h3>Hvorfor får du til at høre tonen før du klarer at synge den?</h3>
        <p>For at afgøre, hvilken tone der er højest, skal du kunne <strong>sammenligne</strong> to toner. Når du synger efter, skal du også kunne <strong>forestille dig</strong> tonen i stilheden og <strong>sætte ind</strong> i den rigtige tonehøjde. Måske hører du straks, at du begynder for dybt, selv om det tager lidt tid at finde tonen med stemmen.</p>
        <p>Prøv igen. Denne gang nynner du med mens tonen stadig klinger. Tag en kort pause og sæt ind igen når det er stille. Når det går let, kan du vente et ekstra åndedrag før du begynder.</p>

        <h3>Lidt for højt eller en hel oktav op?</h3>
        <p>Begge eksempler begynder med den lave tone fra i sted. Hvor langt op må du med stemmen i hvert eksempel?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Lille afstand</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ En oktav</button>
        </div>
        <p>I det første eksempel ligger den anden tone mindre end en halvtone højere. Det holder med en lille justering. I det andet hører du tonen <strong>D</strong> to gange. Den høje D-en svinger dobbelt så fort. Tonerne klinger så godt sammen at du kan synge med en hel oktav højere uden at mærke det med det samme.</p>
        <p>Er den lave D-en for lav for dig, kan du bruge den høje D-en som måltone. Nu kan du lytte efter om du må lidt op eller ned, i et beliggenhed som er behagelig for stemmen.</p>

        <h3>Når du kommer ind i omkvædet</h3>
        <p>Spil starten af et omkvæd du kender godt, og sæt på pause lige efter første tone. Spol nogle sekunder tilbage. Nyn tonen svagt før sangstemmen kommer ind. Hvor havner du hvis du prøver igen og synger det første ordet med det samme?</p>
        <p>Vil du ha tilbagemelding via mikrofonen, kan du prøve »<strong>Syng trin</strong>«.</p>
      </div>`,
    no: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Lytteforsøk</span>
        <h2>Hører du fortsatt tonen når det blir stille?</h2>
        <p class="article-lead">Velg en tone som er behagelig å nynne. La den klinge ut. Spill den en gang til i hodet før du nynner den på «mmm». Du trenger ingen mikrofon til dette forsøket.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Lav tone</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Midterste tone</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Høy tone</button>
        </div>
        <p>Fortsett å nynne og trykk på den samme knappen en gang til. Ligger stemmen din over tonen, under den eller akkurat på den? Hvis du er usikker, kan du la stemmen gli litt oppover. Blir avstanden større, prøver du nedover.</p>

        <div class="article-highlight-box">
          <h3>Er den andre tonen høyere eller lavere?</h3>
          <p>Lytt til begge toneparene og avgjør om det går opp eller ned i hvert par. Bare lytt i første omgang. Spill så hvert par på nytt og nynn bare den andre tonen.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Tonepar A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Tonepar B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Hvor ender de to toneparene?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>I par <strong>A</strong> går det oppover, og i par <strong>B</strong> går det nedover. Begge ender på samme tone. Fortsett å nynne den andre tonen i A mens du spiller av B. Den første tonen i B ligger over stemmen din. Har du holdt tonehøyden, treffer den andre tonen stemmen din akkurat.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Sammenlign med måltonen</button>
            </div>
          </details>
        </div>

        <h3>Hvorfor får du til å høre tonen før du klarer å synge den?</h3>
        <p>For å si «høyere» trenger du bare å <strong>sammenligne</strong> to toner. For å synge en tone du har hørt, må du også kunne <strong>forestille deg</strong> tonehøyden når det er stille. Så må stemmen <strong>sette inn</strong> i akkurat den høyden fra første «mmm». Du kan høre med en gang at du startet for lavt, og likevel trenge litt tid til å finne tonen.</p>
        <p>Prøv igjen. Denne gangen nynner du med mens tonen fortsatt klinger. Ta en kort pause og sett inn igjen når det er stille. Når det går lett, kan du vente et ekstra åndedrag før du begynner.</p>

        <h3>Litt for høyt eller en hel oktav opp?</h3>
        <p>Begge eksemplene begynner med den lave tonen fra i sted. Hvor langt opp må du med stemmen i hvert eksempel?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Liten avstand</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ En oktav</button>
        </div>
        <p>I det første eksempelet ligger den andre tonen mindre enn en halvtone høyere. Det holder med en liten justering. I det andre hører du tonen <strong>D</strong> to ganger. Den høye D-en svinger dobbelt så fort. Tonene klinger så godt sammen at du kan synge med en hel oktav høyere uten å merke det med en gang.</p>
        <p>Er den lave D-en for lav for deg, kan du bruke den høye D-en som måltone. Nå kan du lytte etter om du må litt opp eller ned, i et leie som er behagelig for stemmen.</p>

        <h3>Når du kommer inn i refrenget</h3>
        <p>Spill starten av et refreng du kjenner godt, og sett på pause rett etter første tone. Spol noen sekunder tilbake. Nynn tonen svakt før sangstemmen kommer inn. Hvor havner du hvis du prøver igjen og synger det første ordet med en gang?</p>
        <p>Vil du ha tilbakemelding via mikrofonen, kan du prøve «<strong>Syng trinn</strong>».</p>
      </div>`,
    pl: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Próba słuchowa</span>
        <h2>Czy nadal słyszysz dźwięk, gdy zapada cisza?</h2>
        <p class="article-lead">Wybierz dźwięk, który możesz swobodnie zanucić. Pozwól mu wybrzmieć. Odtwórz go jeszcze raz w myślach i dopiero wtedy zanuć na „mmm”. Do tej próby nie potrzebujesz mikrofonu.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Niski dźwięk</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Środkowy dźwięk</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Wysoki dźwięk</button>
        </div>
        <p>Nuć dalej i ponownie dotknij tego samego przycisku. Czy twój głos brzmi wyżej, niżej czy dokładnie na tej samej wysokości? Jeśli trudno ci to ocenić, przesuń głos odrobinę w górę. Jeśli różnica się zwiększy, spróbuj zejść niżej.</p>

        <div class="article-highlight-box">
          <h3>Czy drugi dźwięk jest wyższy czy niższy?</h3>
          <p>Posłuchaj obu par dźwięków. Przy każdej zdecyduj, czy dźwięki idą w górę, czy w dół. Na razie tylko słuchaj. Potem odtwórz każdą parę ponownie i zanuć tylko drugi dźwięk.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Para A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Para B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Na jakim dźwięku kończy się każda para?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>W parze <strong>A</strong> dźwięki idą w górę, a w parze <strong>B</strong> w dół. Obie kończą się na tym samym dźwięku. Nuć dalej drugi dźwięk z pary A i włącz parę B. Pierwszy dźwięk z pary B zabrzmi wyżej od twojego głosu. Jeśli utrzymasz wysokość, drugi zabrzmi równo z twoim głosem.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Porównaj z dźwiękiem docelowym</button>
            </div>
          </details>
        </div>

        <h3>Dlaczego łatwiej usłyszeć dźwięk niż go zaśpiewać?</h3>
        <p>Żeby powiedzieć „wyżej”, wystarczy <strong>porównać</strong> dwa dźwięki. Żeby zaśpiewać usłyszany dźwięk, trzeba też <strong>wyobrazić sobie</strong> jego wysokość w ciszy. A głos musi <strong>zacząć</strong> dokładnie na tej wysokości już od pierwszego „mmm”. Możesz od razu usłyszeć, że zaczynasz za nisko, a mimo to potrzebować chwili, żeby trafić w dźwięk.</p>
        <p>Spróbuj jeszcze raz. Tym razem zacznij nucić, gdy dźwięk jeszcze brzmi. Przerwij na chwilę i zacznij ponownie w ciszy. Gdy pójdzie ci łatwo, przed kolejnym wejściem odczekaj jeszcze jeden oddech.</p>

        <h3>Odrobinę za wysoko czy o całą oktawę wyżej?</h3>
        <p>Oba przykłady zaczynają się od niskiego dźwięku z początku próby. Jak wysoko trzeba za każdym razem przesunąć głos w górę?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Mała różnica</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Jedna oktawa</button>
        </div>
        <p>W pierwszym przykładzie drugi dźwięk jest wyższy o mniej niż półton. Wystarczy niewielka korekta. W drugim dwa razy słyszysz <strong>D</strong>. Wysokie D drga dwa razy szybciej. Te dźwięki tak dobrze ze sobą współbrzmią, że możesz śpiewać o całą oktawę wyżej i z początku tego nie zauważyć.</p>
        <p>Jeśli niskie D jest dla ciebie za niskie, spróbuj trafić w wysokie D. Teraz, w wygodnym dla siebie rejestrze, posłuchaj, czy trzeba jeszcze trochę podnieść lub obniżyć głos.</p>

        <h3>Twoje wejście w refrenie</h3>
        <p>Włącz początek dobrze znanego refrenu i zatrzymaj odtwarzanie zaraz po pierwszym dźwięku. Cofnij nagranie o kilka sekund. Zanuć cicho ten dźwięk, zanim usłyszysz śpiew. W jaki dźwięk trafisz, jeśli spróbujesz jeszcze raz i od razu zaśpiewasz pierwsze słowo?</p>
        <p>Jeśli chcesz sprawdzić swój śpiew za pomocą mikrofonu, wypróbuj ćwiczenie „<strong>Trafiaj stopnie</strong>”.</p>
      </div>`,
    cs: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Poslechový pokus</span>
        <h2>Slyšíš tón, i když už je ticho?</h2>
        <p class="article-lead">Vyber si tón, který se ti pohodlně brouká. Nech ho doznít. Přehraj si ho ještě jednou v duchu a teprve potom ho zabroukej na „mmm“. K tomuto pokusu nepotřebuješ mikrofon.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Hluboký tón</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Střední tón</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Vysoký tón</button>
        </div>
        <p>Broukej dál a klepni ještě jednou na stejné tlačítko. Je tvůj hlas nad tónem, pod ním, nebo přesně na něm? Když váháš, sklouzni při broukání kousek nahoru. Když se vzdálenost zvětší, zkus to dolů.</p>

        <div class="article-highlight-box">
          <h3>Je druhý tón vyšší, nebo nižší?</h3>
          <p>Nejdřív jen poslouchej a u každé dvojice rozhodni, jestli jde nahoru, nebo dolů. Potom si každou dvojici přehraj znovu a zabroukej vždy jen druhý tón.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Dvojice tónů A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Dvojice tónů B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Kam vedou obě dvojice?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>U <strong>A</strong> to jde nahoru, u <strong>B</strong> dolů. Obě přistanou na stejném tónu. Broukej dál druhý tón z A a přitom přehraj B. První tón z B leží nad tvým hlasem. Jestli výška vydržela, druhý se trefí přesně do tvého broukaného tónu.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Cílový tón ke srovnání</button>
            </div>
          </details>
        </div>

        <h3>Proč jde poslech dřív než zpěv?</h3>
        <p>Na „vyšší“ stačí dva tóny <strong>porovnat</strong>. K zazpívání je potřeba výšku si <strong>představit</strong> i v tichu. A tvůj hlas musí hned při prvním „mmm“ v této výšce <strong>nasadit</strong>. Můžeš tedy hned slyšet, že začátek byl moc nízko, a přesto potřebovat chvíli, než tón trefíš.</p>
        <p>Zkus to ještě jednou. Tentokrát broukej, už když tvůj tón zní. Krátce přestaň a v tichu nasaď znovu. Když se to podaří, nech si před dalším nasazením o jeden nádech víc času.</p>

        <h3>Těsně vedle, nebo o oktávu výš?</h3>
        <p>Obě ukázky začínají hlubokým tónem shora. Jak daleko nahoru je potřeba hlas v každé z nich posunout?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Malá vzdálenost</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Oktáva</button>
        </div>
        <p>V první ukázce leží druhý tón výš o méně než půltón. Tam stačí malá oprava. Ve druhé slyšíš dvakrát <strong>D</strong>. U vysokého D kmitá tón dvakrát rychleji. Oba k sobě sedí tak dobře, že při zpěvu můžeš snadno přistát o celou oktávu výš a hned si toho nevšimnout.</p>
        <p>Jestli je pro tebe hluboké D moc nízko, vezmi za cílový tón vysoké D. Teď můžeš ve své poloze slyšet, jestli musíš ještě kousek výš, nebo níž.</p>

        <h3>Tvůj nástup v refrénu</h3>
        <p>Přehraj začátek známého refrénu a hned po prvním tónu zastav. Přetoč o pár sekund zpátky. Zabroukej tón potichu ještě dřív, než hlas nastoupí. Kde přistaneš, když to potom zkusíš hned s prvním slovem?</p>
        <p>Jestli chceš zpětnou vazbu přes mikrofon, vyzkoušej <strong>Zpívání stupňů</strong>.</p>
      </div>`,
    tr: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Dinleme deneyi</span>
        <h2>Ortalık sessizleşince sesi hâlâ duyabiliyor musun?</h2>
        <p class="article-lead">Rahatça mırıldanabileceğin bir ses seç. Sesin tamamen sönmesini bekle. Önce içinden bir kez daha duy, sonra “mmm” diye mırıldan. Bu deney için mikrofona ihtiyacın yok.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Pes ses</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Ortadaki ses</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Tiz ses</button>
        </div>
        <p>Mırıldanmaya devam ederken aynı düğmeye bir daha dokun. Sesin duyduğun sesten daha mı tiz, daha mı pes, yoksa tam aynı yükseklikte mi? Emin değilsen sesini hafifçe tize doğru kaydır. Aradaki fark büyürse bu kez pese doğru kaydırmayı dene.</p>

        <div class="article-highlight-box">
          <h3>İkinci ses daha mı tiz, daha mı pes?</h3>
          <p>İki ses çiftini de dinle. Her birinde sesin tize mi yoksa pese mi gittiğine karar ver. Şimdilik sadece dinle. Sonra her çifti yeniden çal ve yalnızca ikinci sesi mırıldan.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ A çifti</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ B çifti</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>İki çift hangi seste bitiyor?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>A</strong> çiftinde ses tize, <strong>B</strong> çiftinde ise pese gidiyor. İkisi de aynı seste bitiyor. A’nın ikinci sesini mırıldanmayı sürdürürken B’yi çal. B’nin ilk sesi seninkinden daha tiz. Sesinin yüksekliğini koruduysan ikinci ses seninkiyle örtüşür.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Hedef sesle karşılaştır</button>
            </div>
          </details>
        </div>

        <h3>Neden bir sesi duymak onu söylemekten daha kolay?</h3>
        <p>“Daha tiz” demek için iki sesi <strong>karşılaştırman</strong> yeterli. Duyduğun sesi söylemek için sessizlikte o sesin yüksekliğini zihninde <strong>canlandırman</strong> da gerekiyor. Sonra daha ilk “mmm” derken tam o yükseklikten <strong>başlamalısın</strong>. Fazla pesten başladığını hemen fark etsen bile sesi tutturman biraz zaman alabilir.</p>
        <p>Bir daha dene. Bu kez ses hâlâ çalarken ona mırıldanarak eşlik et. Kısa bir ara verip sessizlikte yeniden başla. Bunu rahatça yapabildiğinde başlamadan önce bir nefes daha bekle.</p>

        <h3>Biraz mı tiz, bir oktav mı yukarıda?</h3>
        <p>İki örnek de baştaki pes sesle başlıyor. Her birinde sesini ne kadar tize kaydırman gerekir?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Küçük fark</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Bir oktav</button>
        </div>
        <p>İlk örnekte ikinci ses biraz daha tiz. Aradaki fark yarım tondan az. Küçük bir düzeltme yeterli. İkinci örnekte iki kez <strong>Re</strong> duyuyorsun. Tiz Re iki kat hızlı titreşiyor. İki ses birbirine o kadar uyumlu geliyor ki farkına bile varmadan bir oktav yukarıdan eşlik edebilirsin.</p>
        <p>Pes Re sana fazla pes geliyorsa hedef olarak tiz Re’yi seç. Böylece sesinin rahat ettiği bir bölgede biraz daha tize mi yoksa pese mi gitmen gerektiğini duyabilirsin.</p>

        <h3>Nakarata girerken</h3>
        <p>İyi bildiğin bir nakaratın başını çal ve ilk notadan hemen sonra durdur. Birkaç saniye geri sar. Şarkıcı söze girmeden önce o notayı hafifçe mırıldan. Bir daha deneyip bu kez doğrudan ilk kelimeyi söylediğinde hangi sesten başlıyorsun?</p>
        <p>Mikrofonla geri bildirim almak istersen “<strong>Dereceleri tuttur</strong>” alıştırmasını dene.</p>
      </div>`,
    uk: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Слуховий дослід</span>
        <h2>Чи чуєш ти ноту, коли навколо вже тихо?</h2>
        <p class="article-lead">Вибери ноту, яку тобі зручно наспівувати. Дай звуку стихнути. Ще раз подумки відтвори його й лише тоді проспівай на «м-м-м». Для цього досліду мікрофон не потрібен.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Низька нота</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Середня нота</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Висока нота</button>
        </div>
        <p>Продовжуй наспівувати й натисни ту саму кнопку ще раз. Твій голос звучить вище, нижче чи на тій самій висоті? Якщо вагаєшся, плавно поведи голос трохи вгору. Якщо відстань зростає, спробуй опуститися нижче.</p>

        <div class="article-highlight-box">
          <h3>Друга нота вища чи нижча?</h3>
          <p>Послухай обидві пари нот і визнач, куди рухається звук у кожній з них — угору чи вниз. Поки що тільки слухай. Потім увімкни кожну пару ще раз і наспівай лише другу ноту.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Пара A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Пара B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>На якій ноті закінчується кожна пара?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>У парі <strong>A</strong> звук іде вгору, а в парі <strong>B</strong> — униз. Обидві пари закінчуються на тій самій ноті. Продовжуй тягнути другу ноту пари A й увімкни пару B. Перша нота пари B прозвучить вище за твій голос. Якщо ти втримаєш висоту, друга збігатиметься з твоїм голосом.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Порівняй із цільовою нотою</button>
            </div>
          </details>
        </div>

        <h3>Чому почути ноту легше, ніж проспівати її?</h3>
        <p>Щоб сказати «вище», достатньо <strong>порівняти</strong> дві ноти. Щоб повторити ноту голосом, треба ще й <strong>уявити</strong> її висоту в тиші. А тоді голос має <strong>вступити</strong> саме на цій висоті з першого ж «м-м-м». Ти можеш одразу почути, що починаєш занизько, і все одно потребувати трохи часу, щоб влучити в ноту.</p>
        <p>Спробуй ще раз. Цього разу почни підспівувати, поки нота ще звучить. На мить зупинись і знову вступи в тиші. Коли це вдаватиметься легко, перед наступним вступом зроби ще один вдих.</p>

        <h3>Трохи зависоко чи на цілу октаву вище?</h3>
        <p>Обидва приклади починаються з тієї самої низької ноти, що й на початку досліду. На скільки потрібно підняти голос у кожному з них?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Мала різниця</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Одна октава</button>
        </div>
        <p>У першому прикладі друга нота вища менш ніж на півтон. Досить трохи скоригувати висоту. У другому ти двічі чуєш <strong>Ре</strong>. Високе Ре коливається вдвічі швидше. Ці звуки так добре поєднуються, що можна підспівувати на цілу октаву вище й не одразу це помітити.</p>
        <p>Якщо низьке Ре для тебе занизьке, спробуй влучити у високе Ре. Тепер у зручному для голосу регістрі прислухайся, чи потрібно ще трохи підняти або опустити голос.</p>

        <h3>Твій вступ у приспіві</h3>
        <p>Увімкни початок знайомого приспіву й постав запис на паузу одразу після першої ноти. Повернися на кілька секунд назад. Тихенько наспівай ноту, перш ніж почуєш спів. На яку ноту ти потрапиш, якщо спробуєш ще раз і відразу заспіваєш перше слово?</p>
        <p>Якщо хочеш отримати відгук за допомогою мікрофона, спробуй вправу «<strong>Влучай у ступені</strong>».</p>
      </div>`,
    ur: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">سننے کا تجربہ</span>
        <h2>کیا خاموشی میں بھی آپ کو سُر سنائی دیتا ہے؟</h2>
        <p class="article-lead">ایسا سُر چنیں جسے آپ آسانی سے گنگنا سکیں۔ آواز ختم ہونے دیں۔ پہلے ذہن میں وہی سُر ایک بار پھر سنیں، پھر ہونٹ بند کر کے «ممم» پر گنگنائیں۔ اس تجربے کے لیے مائیکروفون کی ضرورت نہیں۔</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ نیچا سُر</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ درمیانی سُر</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ اونچا سُر</button>
        </div>
        <p>گنگناتے رہیں اور وہی بٹن دوبارہ دبائیں۔ کیا آپ کی آواز اس سُر سے اونچی ہے، نیچی ہے یا بالکل اسی سُر پر ہے؟ اگر اندازہ نہ ہو تو گنگناتے ہوئے اپنا سُر آہستہ سے ذرا اونچا کریں۔ اگر فرق بڑھ جائے تو سُر نیچا کر کے دیکھیں۔</p>

        <div class="article-highlight-box">
          <h3>دوسرا سُر اونچا ہے یا نیچا؟</h3>
          <p>دونوں جوڑیاں سنیں اور ہر جوڑی کے بارے میں طے کریں کہ سُر اوپر جاتا ہے یا نیچے۔ ابھی صرف سنیں۔ پھر ہر جوڑی دوبارہ بجائیں اور صرف دوسرا سُر گنگنائیں۔</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ جوڑی ⁦A⁩</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ جوڑی ⁦B⁩</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>دونوں جوڑیاں کس سُر پر ختم ہوتی ہیں؟</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>جوڑی <strong>⁦A⁩</strong> میں سُر اوپر جاتا ہے اور جوڑی <strong>⁦B⁩</strong> میں نیچے۔ دونوں ایک ہی سُر پر ختم ہوتی ہیں۔ جوڑی ⁦A⁩ کا دوسرا سُر گنگناتے رہیں اور ساتھ ہی جوڑی ⁦B⁩ بجائیں۔ جوڑی ⁦B⁩ کا پہلا سُر آپ کی آواز سے اونچا ہوگا۔ اگر آپ نے سُر کی اونچائی برقرار رکھی ہے تو دوسرا سُر آپ کی آواز سے مل جائے گا۔</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ اصل سُر سے ملا کر سنیں</button>
            </div>
          </details>
        </div>

        <h3>سُر سن لینا اسے گانے سے آسان کیوں ہے؟</h3>
        <p>یہ کہنے کے لیے کہ دوسرا سُر اونچا ہے، دو سُروں کا <strong>موازنہ</strong> کافی ہے۔ سنا ہوا سُر گانے کے لیے خاموشی میں بھی اس کی اونچائی کا <strong>تصور</strong> کرنا پڑتا ہے۔ پھر پہلے ہی «ممم» سے آواز کو عین اسی سُر پر <strong>شروع</strong> کرنا ہوتا ہے۔ آپ کو فوراً سنائی دے سکتا ہے کہ آپ نے بہت نیچے سے شروع کیا ہے، پھر بھی صحیح سُر تک پہنچنے میں کچھ وقت لگ سکتا ہے۔</p>
        <p>دوبارہ کوشش کریں۔ اس بار سُر بجتے ہی اس کے ساتھ گنگنائیں۔ ذرا رکیں اور خاموشی میں پھر سے شروع کریں۔ جب یہ آسان لگنے لگے تو اگلی بار شروع کرنے سے پہلے ایک سانس اور لے لیں۔</p>

        <h3>ذرا سا اونچا یا پورا ایک آکٹیو اوپر؟</h3>
        <p>دونوں مثالیں اسی نیچے سُر سے شروع ہوتی ہیں جو آپ نے پہلے سنا تھا۔ ہر مثال میں آپ کو اپنا سُر کتنا اونچا کرنا ہوگا؟</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ معمولی فرق</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ ایک آکٹیو</button>
        </div>
        <p>پہلی مثال میں دوسرا سُر ذرا سا اونچا ہے۔ فرق ایک سیمی ٹون سے بھی کم ہے۔ یہاں معمولی سی تبدیلی کافی ہے۔ دوسری مثال میں آپ کو دونوں بار <strong>⁦D⁩</strong> سنائی دیتا ہے۔ اونچے ⁦D⁩ کے ارتعاش کی رفتار دگنی ہے۔ دونوں سُر اتنے اچھے سے ملتے ہیں کہ ساتھ گاتے ہوئے آپ پورا ایک آکٹیو اوپر جا سکتے ہیں اور شروع میں اس کا احساس بھی نہیں ہوتا۔</p>
        <p>اگر نیچا ⁦D⁩ آپ کے لیے بہت نیچا ہے تو اونچے ⁦D⁩ سے اپنی آواز ملائیں۔ اب آپ اپنی آواز کی آرام دہ حد میں سن کر اندازہ کر سکتے ہیں کہ سُر کو ذرا سا اونچا کرنا ہے یا نیچا۔</p>

        <h3>کورس میں گانا شروع کرنا</h3>
        <p>کسی مانوس گانے کے کورس کا آغاز سنیں اور پہلے سُر کے فوراً بعد ریکارڈنگ روک دیں۔ چند سیکنڈ پیچھے جائیں۔ گلوکار کی آواز آنے سے پہلے وہ سُر آہستہ سے گنگنائیں۔ اب دوبارہ کوشش کریں اور سیدھا پہلا لفظ گائیں۔ اس بار آپ کس سُر سے شروع کرتے ہیں؟</p>
        <p>اگر آپ مائیکروفون کی مدد سے جاننا چاہیں کہ سُر کتنا ملا تو «<strong>درجے گا کر پکڑیں</strong>» کی مشق آزمائیں۔</p>
      </div>`,
    ar: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">تجربة استماع</span>
        <h2>هل ما زلت تسمع النغمة حين يعمّ الصمت؟</h2>
        <p class="article-lead">اختر نغمة يسهل عليك أن تدندنها. دع صوتها يتلاشى. استعدها في ذهنك مرة أخرى، ثم دندنها وفمك مغلق على صوت «ممم». لن تحتاج إلى ميكروفون في هذه التجربة.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ نغمة منخفضة</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ نغمة متوسطة</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ نغمة مرتفعة</button>
        </div>
        <p>واصل الدندنة واضغط على الزر نفسه مرة أخرى. هل طبقة صوتك أعلى من النغمة أم أخفض منها أم تطابقها تمامًا؟ إذا ترددت، ارفع طبقة صوتك قليلًا بالتدريج. إذا اتّسع الفارق، جرّب أن تخفضها.</p>

        <div class="article-highlight-box">
          <h3>هل النغمة الثانية أعلى أم أخفض؟</h3>
          <p>استمع إلى كل زوج من النغمات وحدّد إن كان اللحن يصعد أم يهبط. اكتفِ بالاستماع في البداية. ثم شغّل كل زوج مرة أخرى ودندن النغمة الثانية وحدها.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ الزوج ⁦A⁩</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ الزوج ⁦B⁩</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>إلى أين يصل كل زوج من النغمات؟</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>يصعد اللحن في الزوج <strong>⁦A⁩</strong> ويهبط في الزوج <strong>⁦B⁩</strong>. وينتهي الاثنان بالنغمة نفسها. واصل دندنة النغمة الثانية من الزوج ⁦A⁩ وأنت تستمع إلى الزوج ⁦B⁩. ستسمع النغمة الأولى من ⁦B⁩ أعلى من صوتك. وإذا حافظت على طبقة صوتك فستطابقها النغمة الثانية.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ قارن بالنغمة المطلوبة</button>
            </div>
          </details>
        </div>

        <h3>لماذا يسهل عليك سماع النغمة قبل أن تتمكّن من غنائها؟</h3>
        <p>لتقول إن النغمة أعلى، يكفي أن <strong>تقارن</strong> بين نغمتين. ولكي تغنّي نغمة سمعتها، عليك أيضًا أن <strong>تتخيّل</strong> طبقتها في الصمت. ثم على صوتك أن <strong>يبدأ</strong> من تلك الطبقة بالضبط منذ أول «ممم». قد تسمع فورًا أنك بدأت من طبقة أخفض مما ينبغي، ومع ذلك تحتاج إلى لحظة كي تصيب النغمة.</p>
        <p>جرّب مرة أخرى. هذه المرة دندن مع النغمة وهي لا تزال مسموعة. توقّف لحظة ثم ابدأ من جديد وسط الصمت. وحين يسهل عليك ذلك، انتظر بقدر نَفَس إضافي قبل أن تبدأ.</p>

        <h3>أعلى بقليل أم بأوكتاف كامل؟</h3>
        <p>يبدأ المثالان بالنغمة المنخفضة التي سمعتها في البداية. كم تحتاج إلى رفع طبقة صوتك في كل منهما؟</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ فارق صغير</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ أوكتاف واحد</button>
        </div>
        <p>في المثال الأول ترتفع النغمة الثانية عن الأولى بأقل من نصف بُعد. يكفي هنا تعديل بسيط. وفي المثال الثاني تسمع نغمة <strong>⁦D⁩</strong> مرتين. تتردّد نغمة ⁦D⁩ المرتفعة بضعف تردّد النغمة المنخفضة. وتنسجم النغمتان إلى حدّ أنك قد تغنّي مع إحداهما على طبقة أعلى بأوكتاف كامل من دون أن تنتبه في البداية.</p>
        <p>إذا كانت نغمة ⁦D⁩ المنخفضة أخفض مما يناسب صوتك، فجرّب أن تصيب نغمة ⁦D⁩ المرتفعة. وأنت الآن في طبقة مريحة، أصغِ لتعرف إن كنت تحتاج إلى رفع طبقة صوتك قليلًا أو خفضها.</p>

        <h3>دخولك في اللازمة</h3>
        <p>شغّل بداية لازمة أغنية تعرفها جيدًا وأوقف التسجيل مؤقتًا بعد النغمة الأولى مباشرة. ارجع بضع ثوانٍ إلى الوراء. دندن النغمة بهدوء قبل أن يبدأ الغناء. على أيّ نغمة تبدأ إذا حاولت مرة أخرى وغنّيت الكلمة الأولى مباشرة؟</p>
        <p>إذا أردت تقييم غنائك باستخدام الميكروفون، فجرّب تمرين «<strong>أصب الدرجات بصوتك</strong>».</p>
      </div>`,
    sv: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Lyssningsförsök</span>
        <h2>Hör du fortfarande tonen när det blir tyst?</h2>
        <p class="article-lead">Välj en ton som känns bekväm att nynna. Låt den klinga ut. Spela upp den en gång till i huvudet och nynna den först därefter på ”mmm”. Du behöver ingen mikrofon för det här försöket.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Låg ton</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Mellanton</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Hög ton</button>
        </div>
        <p>Fortsätt nynna och tryck på samma knapp igen. Ligger din röst över tonen, under den eller mitt i prick? Om du är osäker kan du låta rösten glida lite uppåt. Blir avståndet större, prova att glida nedåt.</p>

        <div class="article-highlight-box">
          <h3>Är den andra tonen högre eller lägre?</h3>
          <p>Lyssna på båda tonparen och avgör för varje par om det går uppåt eller nedåt. Börja med att bara lyssna. Spela sedan varje par igen och nynna bara den andra tonen.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Tonpar A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Tonpar B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Var landar de två tonparen?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>I par <strong>A</strong> går det uppåt och i par <strong>B</strong> går det nedåt. Båda landar på samma ton. Fortsätt nynna den andra tonen i A medan du spelar upp B. Den första tonen i B ligger över din röst. Om du har hållit kvar tonhöjden möts din röst och den andra tonen.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Jämför med måltonen</button>
            </div>
          </details>
        </div>

        <h3>Varför kan du höra tonen innan du kan sjunga den?</h3>
        <p>För att säga ”högre” behöver du bara <strong>jämföra</strong> två toner. För att sjunga en ton du har hört behöver du också kunna <strong>föreställa dig</strong> tonhöjden när det är tyst. Sedan ska rösten <strong>börja</strong> på precis den höjden redan från första ”mmm”. Du kan höra direkt att du började för lågt och ändå behöva en stund för att hitta tonen.</p>
        <p>Prova igen. Nynna den här gången med medan tonen fortfarande klingar. Gör en kort paus och börja om när det är tyst. När det går lätt kan du vänta ett andetag till innan du börjar.</p>

        <h3>Lite för högt eller en hel oktav upp?</h3>
        <p>Båda exemplen börjar med den låga tonen från förut. Hur långt upp behöver du gå med rösten i varje exempel?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Litet avstånd</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ En oktav</button>
        </div>
        <p>I det första exemplet ligger den andra tonen mindre än en halvton högre. Det räcker med en liten justering. I det andra hör du två <strong>D</strong>. Det höga D:et svänger dubbelt så snabbt. Tonerna smälter ihop så väl att du kan sjunga med en hel oktav högre utan att märka det direkt.</p>
        <p>Om det låga D:et är för lågt för dig kan du välja det höga D:et som målton. Nu kan du lyssna efter om du behöver gå lite uppåt eller nedåt i ett läge som känns bekvämt för rösten.</p>

        <h3>När du börjar sjunga i refrängen</h3>
        <p>Spela början av en refräng du känner väl och pausa direkt efter första tonen. Spola tillbaka några sekunder. Nynna tonen svagt innan sången börjar. Var hamnar du om du försöker igen och sjunger första ordet direkt?</p>
        <p>Vill du ha återkoppling via mikrofonen kan du prova ”<strong>Träffa skalsteg</strong>”.</p>
      </div>`,
    el: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Πείραμα ακρόασης</span>
        <h2>Ακούς ακόμα τη νότα όταν πέφτει σιωπή;</h2>
        <p class="article-lead">Διάλεξε μια νότα που μπορείς να σιγοτραγουδήσεις άνετα. Άφησε τον ήχο να σβήσει. Άκουσε τη νότα άλλη μια φορά με το μυαλό σου και μετά τραγούδησέ τη με κλειστό στόμα, κάνοντας «μμμ». Για αυτό το πείραμα δεν χρειάζεσαι μικρόφωνο.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Χαμηλή νότα</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Μεσαία νότα</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Ψηλή νότα</button>
        </div>
        <p>Συνέχισε να σιγοτραγουδάς και πάτησε ξανά το ίδιο κουμπί. Είναι η φωνή σου πιο ψηλά, πιο χαμηλά ή ακριβώς στο ίδιο ύψος με τη νότα; Αν έχεις αμφιβολία, ανέβασε απαλά τη φωνή σου λίγο πιο ψηλά. Αν η απόσταση μεγαλώνει, δοκίμασε να κατέβεις.</p>

        <div class="article-highlight-box">
          <h3>Η δεύτερη νότα είναι πιο ψηλή ή πιο χαμηλή;</h3>
          <p>Άκουσε και τα δύο ζευγάρια και αποφάσισε για το καθένα αν οι νότες ανεβαίνουν ή κατεβαίνουν. Προς το παρόν μόνο άκου. Μετά βάλε ξανά κάθε ζευγάρι και σιγοτραγούδησε μόνο τη δεύτερη νότα.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Ζευγάρι Α</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Ζευγάρι Β</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Πού καταλήγουν τα δύο ζευγάρια;</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Στο ζευγάρι <strong>Α</strong> οι νότες ανεβαίνουν, ενώ στο <strong>Β</strong> κατεβαίνουν. Και τα δύο καταλήγουν στην ίδια νότα. Κράτησε με τη φωνή σου τη δεύτερη νότα του Α ενώ ακούς το Β. Η πρώτη νότα του Β ακούγεται πιο ψηλά από τη φωνή σου. Αν έχεις κρατήσει σταθερό το ύψος, η δεύτερη συμπίπτει με τη φωνή σου.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Σύγκρινε με τη νότα που ψάχνεις</button>
            </div>
          </details>
        </div>

        <h3>Γιατί είναι πιο εύκολο να ακούσεις τη νότα παρά να την τραγουδήσεις;</h3>
        <p>Για να πεις «πιο ψηλά» αρκεί να <strong>συγκρίνεις</strong> δύο νότες. Για να τραγουδήσεις μια νότα που άκουσες, χρειάζεται και να <strong>φανταστείς</strong> το ύψος της μέσα στη σιωπή. Ύστερα η φωνή σου πρέπει να <strong>ξεκινήσει</strong> ακριβώς σε αυτό το ύψος από το πρώτο «μμμ». Μπορεί να ακούς αμέσως ότι ξεκίνησες πολύ χαμηλά και πάλι να χρειάζεσαι λίγο χρόνο για να πετύχεις τη νότα.</p>
        <p>Δοκίμασε ξανά. Αυτή τη φορά σιγοτραγούδησε όσο ακούγεται ακόμα η νότα. Σταμάτησε για λίγο και ξεκίνα πάλι μέσα στη σιωπή. Όταν αυτό σου φαίνεται εύκολο, περίμενε άλλη μια ανάσα πριν ξεκινήσεις.</p>

        <h3>Λίγο πιο ψηλά ή μια ολόκληρη οκτάβα πάνω;</h3>
        <p>Και τα δύο παραδείγματα αρχίζουν με τη χαμηλή νότα που άκουσες στην αρχή. Πόσο θα χρειαζόταν να ανέβεις με τη φωνή σου σε κάθε περίπτωση;</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Μικρή διαφορά</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Μία οκτάβα</button>
        </div>
        <p>Στο πρώτο παράδειγμα η δεύτερη νότα είναι λίγο πιο ψηλή. Η διαφορά είναι μικρότερη από ένα ημιτόνιο. Αρκεί μια μικρή διόρθωση. Στο δεύτερο ακούς δύο φορές τη νότα <strong>Ρε</strong>. Στο ψηλό Ρε η συχνότητα της δόνησης είναι διπλάσια. Οι δύο νότες ταιριάζουν τόσο καλά που μπορεί να τραγουδάς μια ολόκληρη οκτάβα πιο ψηλά χωρίς να το καταλάβεις αμέσως.</p>
        <p>Αν το χαμηλό Ρε είναι πολύ χαμηλό για σένα, δοκίμασε να πετύχεις το ψηλό Ρε. Τώρα που η φωνή σου κινείται σε άνετη περιοχή, άκου αν χρειάζεται να ανέβεις ή να κατέβεις λίγο ακόμα.</p>

        <h3>Η είσοδός σου στο ρεφρέν</h3>
        <p>Βάλε να παίξει η αρχή ενός γνωστού σου ρεφρέν και πάτησε παύση αμέσως μετά την πρώτη νότα. Γύρισε λίγα δευτερόλεπτα πίσω. Σιγοτραγούδησε τη νότα πριν μπει η φωνή. Σε ποια νότα πέφτεις αν δοκιμάσεις ξανά τραγουδώντας κατευθείαν την πρώτη λέξη;</p>
        <p>Αν θέλεις να ελέγξεις με το μικρόφωνο πόσο κοντά έφτασες στη νότα, δοκίμασε την άσκηση «<strong>Τραγούδησε βαθμίδες</strong>».</p>
      </div>`,
    fi: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Kuuntelukoe</span>
        <h2>Kuuletko sävelen vielä, kun se on hiljaa?</h2>
        <p class="article-lead">Valitse sävel, jota on mukava hyräillä. Anna sen vaimeta. Soita se vielä kerran mielessäsi ja hyräile sitten ”mmm”. Mikrofonia et tarvitse tähän kokeeseen.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Matala sävel</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Keskimmäinen sävel</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Korkea sävel</button>
        </div>
        <p>Hyräile edelleen ja napauta samaa painiketta uudelleen. Onko äänesi sävelen ylä- vai alapuolella vai täsmälleen kohdalla? Jos et ole varma, liu’u hyräillen hieman ylöspäin. Jos etäisyys kasvaa, kokeile alaspäin.</p>

        <div class="article-highlight-box">
          <h3>Onko toinen sävel korkeampi vai matalampi?</h3>
          <p>Kuuntele molemmat sävelparit ja päätä, mihin suuntaan kumpikin menee. Kuuntele nyt vain. Soita parit sitten uudelleen ja hyräile perässä vain toinen sävel.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Sävelpari A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Sävelpari B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Mihin parit päätyvät?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Pari <strong>A</strong> menee ylös, pari <strong>B</strong> alas. Molemmat päätyvät samaan säveleen. Hyräile A:n toista säveltä samalla, kun soitat B:n. Ensimmäinen sävel on silloin äänesi yläpuolella. Jos olet pysynyt korkeudella, toinen osuu siihen.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Tarkista kohdesävel</button>
            </div>
          </details>
        </div>

        <h3>Miksi kuulet sen ennen kuin osaat laulaa sen?</h3>
        <p>Vastaukseen ”korkeampi” riittää, että <strong>vertaat</strong> säveliä. Perässä laulamiseen sinun täytyy lisäksi <strong>kuvitella</strong> sävelkorkeus hiljaisuudessa. Sitten äänesi pitää <strong>aloittaa</strong> suoraan siitä, heti ensimmäisestä ”mmm”:stä. Voit kuulla heti, että aloitit liian matalalta, ja silti sävelen löytäminen vie vielä hetken.</p>
        <p>Kokeile uudelleen. Hyräile tällä kertaa jo silloin, kun sävelesi vielä soi. Lopeta hyräily hetkeksi ja jatka sitten hiljaisuudessa. Kun se tuntuu helpolta, odota yksi hengenveto pidempään ennen kuin aloitat.</p>

        <h3>Vähän ylävireessä vai kokonainen oktaavi?</h3>
        <p>Molemmat esimerkit alkavat äskeisestä matalasta sävelestä. Kuinka paljon sinun pitäisi kummassakin siirtää ääntäsi ylöspäin?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Pieni ero</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Oktaavi</button>
        </div>
        <p>Ensimmäisessä esimerkissä toinen sävel on alle puolisävelaskelen korkeampi. Pieni korjaus riittää. Toisessa molemmat sävelet ovat <strong>D</strong>. Korkeampi D värähtelee kaksi kertaa niin nopeasti. Sävelet sulautuvat niin hyvin yhteen, että saatat aluksi laulaa huomaamattasi koko oktaavin korkeammalta.</p>
        <p>Jos matala D on sinulle liian matala, valitse tavoitteeksi korkea D. Nyt voit kuunnella pieniä korjauksia ylös tai alas alueella, joka tuntuu mukavalta.</p>

        <h3>Mukaan kertosäkeeseen</h3>
        <p>Soita tutun kertosäkeen alku ja pysäytä heti ensimmäisen sävelen jälkeen. Palaa muutama sekunti taaksepäin. Hyräile sävel hiljaa ennen kuin laulu alkaa. Mihin osut, kun yrität uudelleen ja laulat ensimmäisen sanan suoraan?</p>
        <p>Jos haluat palautetta mikrofonin kautta, kokeile harjoitusta <strong>Laula sävelasteita</strong>.</p>
      </div>`,
    pt: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Experimento de escuta</span>
        <h2>Você ainda ouve a nota quando ela se cala?</h2>
        <p class="article-lead">Escolha uma nota confortável para murmurar. Deixe-a sumir. Ouça-a de novo na cabeça e então murmure em “mmm”. Este experimento não precisa de microfone.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Nota grave</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Nota média</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Nota aguda</button>
        </div>
        <p>Continue murmurando e toque no mesmo botão outra vez. Sua voz está acima da nota, abaixo ou exatamente nela? Na dúvida, deslize um pouco para cima. Se a distância aumentar, tente deslizar para baixo.</p>

        <div class="article-highlight-box">
          <h3>A segunda nota é mais aguda ou mais grave?</h3>
          <p>Ouça os dois pares e decida para que lado cada um vai. Por enquanto, só ouça. Depois toque cada par de novo e repita murmurando só a segunda nota.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Par de notas A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Par de notas B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Onde os dois pares chegam?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>O par <strong>A</strong> sobe e o par <strong>B</strong> desce. Os dois chegam à mesma nota. Continue murmurando a segunda nota de A enquanto toca B. A primeira nota soa acima da sua voz. Se você manteve a altura, a segunda coincide com ela.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Conferir a nota-alvo</button>
            </div>
          </details>
        </div>

        <h3>Por que você ouve antes de conseguir cantar?</h3>
        <p>Para dizer “mais aguda”, basta <strong>comparar</strong> duas notas. Para repetir uma delas cantando, também é preciso <strong>imaginar</strong> a altura no silêncio. Depois, a voz precisa <strong>começar</strong> exatamente nessa altura, desde o primeiro “mmm”. Dá para ouvir na hora que você começou baixo demais e mesmo assim precisar de um momento para achar a nota.</p>
        <p>Tente de novo. Desta vez, murmure junto enquanto a nota ainda soa. Pare por um momento e volte no silêncio. Quando isso ficar fácil, espere mais uma respiração antes de começar.</p>

        <h3>Um pouquinho alto ou uma oitava inteira acima?</h3>
        <p>Os dois exemplos começam na nota grave de antes. Quanto a sua voz precisaria subir em cada um?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Pequena diferença</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Uma oitava</button>
        </div>
        <p>No primeiro exemplo, a segunda nota está menos de um semitom acima. Uma pequena correção basta. No segundo, as duas notas são <strong>Ré</strong>. O Ré agudo vibra duas vezes mais rápido. As duas notas se fundem tão bem que talvez você cante uma oitava inteira acima sem perceber de início.</p>
        <p>Se o Ré grave for grave demais para você, use o Ré agudo como alvo. Agora você pode prestar atenção em pequenas correções para cima ou para baixo em uma região confortável.</p>

        <h3>Entrar no refrão</h3>
        <p>Toque o começo de um refrão conhecido e pause logo depois da primeira nota. Volte alguns segundos. Murmure a nota baixinho antes de a voz entrar. Onde você chega quando tenta de novo, desta vez cantando logo a primeira palavra?</p>
        <p>Se quiser um retorno pelo microfone, experimente <strong>Cantar graus</strong>.</p>
      </div>`,
    ja: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">聴く実験</span>
        <h2>静かになっても、その音はまだ聞こえる？</h2>
        <p class="article-lead">楽にハミングできる音を選びましょう。音が消えるまで待ちます。頭の中でもう一度鳴らしてから、「ンー」とハミングします。この実験にマイクはいりません。</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ 低い音</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ 真ん中の音</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ 高い音</button>
        </div>
        <p>ハミングを続けながら、同じボタンをもう一度タップします。声は、音より上ですか、下ですか、ぴったりですか？ わからないときは、ハミングしながら少し上へ滑らせてみましょう。差が広がるなら、下へ滑らせます。</p>

        <div class="article-highlight-box">
          <h3>2つ目の音は、高い？ 低い？</h3>
          <p>2つの組を聴いて、それぞれどちらへ動くかを決めましょう。まずは聴くだけです。次に、もう一度鳴らして、2つ目の音だけをハミングで返します。</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ 2つの音 A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ 2つの音 B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>2つの組は、どこに着く？</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>A</strong>は上がり、<strong>B</strong>は下がります。でも、着くのは同じ音です。Aの2つ目の音をハミングしたまま、Bを鳴らしましょう。1つ目の音は、声より上に聞こえます。高さを保てていれば、2つ目の音はぴったり重なります。</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ 目標の音を確かめる</button>
            </div>
          </details>
        </div>

        <h3>聴き分けられるのに、すぐに歌えないのはなぜ？</h3>
        <p>「高い」と答えるには、2つの音を<strong>比べる</strong>だけで足ります。歌って返すには、静けさの中で高さを<strong>思い浮かべる</strong>必要もあります。そして声は、最初の「ンー」から、ちょうどその高さで<strong>始まらなければ</strong>なりません。低すぎたとすぐにわかっても、合わせるまでに少し時間がかかるのは、そのためです。</p>
        <p>もう一度やってみましょう。今度は、音が鳴っている間からいっしょにハミングします。少しだけ止めて、静けさの中でまた入ります。楽にできるようになったら、始める前に、もう一息長く待ちましょう。</p>

        <h3>少しだけ高い？ それとも1オクターブ上？</h3>
        <p>どちらの例も、さっきの低い音から始まります。それぞれ、声をどのくらい上げればいいでしょう？</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ 小さな差</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ 1オクターブ</button>
        </div>
        <p>1つ目の例では、2つ目の音は、半音より少ない差で高くなっています。少し直すだけで足ります。2つ目の例では、どちらも<strong>D</strong>です。高いDは、2倍の速さで振動します。2つの音はとてもよく溶け合うので、1オクターブ上で歌っていても、はじめは気づかないかもしれません。</p>
        <p>低いDが低すぎるなら、高いDを目標にしましょう。楽な音域で、小さな上下の直しに集中できます。</p>

        <h3>サビの出だしに合わせて</h3>
        <p>知っている曲のサビの出だしを鳴らして、最初の音のすぐあとで止めます。数秒戻って、歌が始まる前に、その音を小さくハミングします。もう一度、今度は最初の言葉からすぐに歌うと、どこに着きますか？</p>
        <p>マイクで確かめたいときは、<strong>音階の音を歌う</strong>の練習を試してみましょう。</p>
      </div>`,
    ko: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">듣기 실험</span>
        <h2>조용해져도 음이 아직 들리나요?</h2>
        <p class="article-lead">편하게 흥얼거릴 수 있는 음을 고르세요. 소리가 사라질 때까지 들으세요. 머릿속으로 한 번 더 재생하고, 그다음에야 “음–” 하고 흥얼거리세요. 이 실험에는 마이크가 필요 없어요.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ 낮은 음</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ 가운데 음</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ 높은 음</button>
        </div>
        <p>계속 흥얼거리면서 같은 버튼을 한 번 더 누르세요. 내 목소리가 그 음보다 위인가요, 아래인가요, 꼭 맞나요? 잘 모르겠으면 흥얼거리면서 조금 위로 미끄러져 보세요. 간격이 더 벌어지면 아래로 가 보세요.</p>

        <div class="article-highlight-box">
          <h3>두 번째 음은 더 높은가요, 더 낮은가요?</h3>
          <p>처음에는 듣기만 하고, 두 음마다 위로 가는지 아래로 가는지 정하세요. 그다음 한 쌍씩 다시 재생하고 두 번째 음만 따라 흥얼거리세요.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ 두 음 A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ 두 음 B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>두 쌍은 어디로 가나요?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>A</strong>는 위로, <strong>B</strong>는 아래로 가요. 둘 다 같은 음에 닿아요. A의 두 번째 음을 계속 흥얼거리면서 B를 재생하세요. B의 첫 음은 내 목소리보다 위에 있어요. 높이를 지켰다면 두 번째 음이 흥얼거리는 음과 꼭 맞아요.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ 비교할 목표 음</button>
            </div>
          </details>
        </div>

        <h3>왜 부르기보다 듣기가 먼저 될까요?</h3>
        <p>‘더 높다’를 알려면 두 음을 <strong>견주기</strong>만 하면 돼요. 따라 부르려면 고요 속에서도 음높이를 <strong>떠올려야</strong> 해요. 게다가 목소리가 첫 “음–”부터 바로 그 높이에서 <strong>시작해야</strong> 해요. 그래서 너무 낮게 시작한 것은 바로 들리는데도, 그 음에 닿기까지 잠깐 시간이 걸릴 수 있어요.</p>
        <p>한 번 더 해 보세요. 이번에는 음이 울리는 동안 벌써 함께 흥얼거리세요. 잠깐 멈췄다가 고요 속에서 새로 시작하세요. 잘되면 다음에는 숨 한 번만큼 더 기다렸다가 시작하세요.</p>

        <h3>살짝 빗나갔나요, 한 옥타브 위인가요?</h3>
        <p>두 예 모두 위의 낮은 음으로 시작해요. 목소리를 각각 얼마나 위로 움직여야 할까요?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ 작은 간격</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ 한 옥타브</button>
        </div>
        <p>첫 번째 예에서는 두 번째 음이 반음도 안 되게 높아요. 조금만 고치면 돼요. 두 번째에서는 <strong>D</strong>가 두 번 들려요. 높은 D는 두 배 빠르게 떨려요. 두 음이 아주 잘 어울려서, 따라 부르다가 자기도 모르게 한 옥타브 위로 가기 쉬워요.</p>
        <p>낮은 D가 너무 낮으면 높은 D를 목표 음으로 삼으세요. 이제 내 음역에서 조금 더 높여야 할지 낮춰야 할지 들을 수 있어요.</p>

        <h3>후렴에서 들어가기</h3>
        <p>익숙한 후렴의 처음을 재생하고 첫 음 바로 다음에 멈추세요. 몇 초 앞으로 되감으세요. 노래가 들어오기 전에 그 음을 미리 작게 흥얼거리세요. 그다음 바로 첫 낱말로 불러 보면 어디에 닿나요?</p>
        <p>마이크로 확인하고 싶다면 <strong>음도 맞혀 부르기</strong>를 해 보세요.</p>
      </div>`,
    hu: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Hallási kísérlet</span>
        <h2>Hallod még a hangot, amikor csend van?</h2>
        <p class="article-lead">Válassz egy hangot, amelyet kényelmesen el tudsz dúdolni. Hagyd elhalni. Játszd le gondolatban még egyszer, és csak utána dúdold el „mmm”-mel. Ehhez a kísérlethez nem kell mikrofon.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Mély hang</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Közepes hang</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Magas hang</button>
        </div>
        <p>Dúdolj tovább, és koppints még egyszer ugyanarra a gombra. A hangod a megszólaló hang fölött van, alatta vagy pontosan rajta? Ha bizonytalan vagy, dúdolás közben csússz egy kicsit feljebb. Ha nő a távolság, próbáld lefelé.</p>

        <div class="article-highlight-box">
          <h3>A második hang magasabb vagy mélyebb?</h3>
          <p>Először csak hallgasd, és döntsd el minden hangpárnál, felfelé vagy lefelé megy-e. Aztán játszd le mindegyik párt még egyszer, és mindig csak a második hangot dúdold utána.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ A hangpár</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ B hangpár</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Hová vezet a két hangpár?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Az <strong>A</strong> felfelé, a <strong>B</strong> lefelé megy. Mindkettő ugyanarra a hangra érkezik. Dúdold tovább az A második hangját, miközben lejátszod a B-t. A B első hangja a hangod fölött van. Ha megtartottad a magasságot, a második pontosan eltalálja a dúdolt hangodat.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Célhang összehasonlításul</button>
            </div>
          </details>
        </div>

        <h3>Miért megy a hallás már az éneklés előtt?</h3>
        <p>A „magasabb” eldöntéséhez elég két hangot <strong>összehasonlítani</strong>. Ahhoz, hogy utánaénekeld, a hangmagasságot a csendben is <strong>el kell képzelned</strong>. A hangodnak pedig már az első „mmm”-nél ezen a magasságon kell <strong>megszólalnia</strong>. Lehet tehát, hogy azonnal hallod, túl mélyen kezdted, és mégis kell egy pillanat, míg eltalálod a hangot.</p>
        <p>Próbáld meg még egyszer. Ezúttal már akkor dúdold, amikor a hangod szól. Hagyd abba röviden, és a csendben szólalj meg újra. Ha sikerül, hagyj egy lélegzetvétellel több időt a következő megszólalás előtt.</p>

        <h3>Épphogy mellé, vagy egy oktávval feljebb?</h3>
        <p>Mindkét példa a fenti mély hanggal kezdődik. Mennyivel kellene feljebb mozdítanod a hangodat az egyik és a másik esetben?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Kis távolság</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Egy oktáv</button>
        </div>
        <p>Az első példában a második hang kevesebb mint egy félhanggal magasabb. Ide elég egy kis igazítás. A másodikban kétszer hallasz <strong>D</strong>-t. A magas D kétszer olyan gyorsan rezeg. A kettő annyira összeillik, hogy éneklés közben könnyen egy egész oktávval feljebb érkezhetsz anélkül, hogy azonnal észrevennéd.</p>
        <p>Ha a mély D túl mély neked, a magas D legyen a célhangod. Így a saját fekvésedben hallhatod, kell-e még egy kicsit feljebb vagy lejjebb menned.</p>

        <h3>A belépésed a refrénben</h3>
        <p>Játszd le egy ismerős refrén elejét, és állj meg rögtön az első hang után. Tekerj vissza néhány másodpercet. Dúdold el halkan a hangot, még mielőtt belép az ének. Hová érkezel, ha utána rögtön az első szóval próbálod?</p>
        <p>Ha a mikrofonon keresztül szeretnél visszajelzést, próbáld ki a <strong>Fokok eltalálása</strong> gyakorlatot.</p>
      </div>`
  }))
});
