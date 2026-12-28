// Lauscher • Wissen – articles/27-missing-fundamental
"use strict";

registerArticle({
  id: "art-missing-fundamental",
  icon: articleIcon("inst-electronic"),
  badgeClass: "badge-sage",
  title: text({
    "de": "Der Ton, der gar nicht da ist",
    "en": "The note that isn’t there",
    "fr": "La note qui n’est pas là",
    "es": "La nota que no está",
    "it": "La nota che non c’è",
    "nl": "De toon die er niet is",
    "da": "Tonen som ikke er der",
    "no": "Tonen som ikke er der",
    "pl": "Dźwięk, którego nie ma",
    "cs": "Tón, který tam vůbec není",
    "tr": "Aslında orada olmayan ses",
    "uk": "Звук, якого немає",
    "ur": "وہ سُر جو موجود ہی نہیں",
    "ar": "النغمة التي لا وجود لها",
    "sv": "Tonen som inte finns där",
    "el": "Η νότα που δεν υπάρχει",
    fi: "Sävel, jota ei ole",
    pt: "A nota que nem está lá",
    ja: "そこにない音",
    ko: "실제로는 없는 음",
    hu: "A hang, amely ott sincs"
  }),
  subtitle: text({
    "de": "Was hörst du, wenn Lauschebär den tiefsten Ton wegnimmt?",
    "en": "What do you hear when Lauschebär takes away the lowest note?",
    "fr": "Qu’entends-tu quand Lauschebär retire le son le plus grave ?",
    "es": "¿Qué oyes cuando Lauschebär quita el tono más grave?",
    "it": "Che cosa senti quando Lauschebär toglie il suono più grave?",
    "nl": "Wat hoor je als Lauschebär de laagste toon weglaat?",
    "da": "Hvad hører du, hvornår Lauschebär tager bort den dybeste tone?",
    "no": "Hva hører du når Lauschebär tar bort den dypeste tonen?",
    "pl": "Co słyszysz, gdy Lauschebär usuwa najniższy ton?",
    "cs": "Co uslyšíš, když Lauschebär odebere nejhlubší tón?",
    "tr": "Lauschebär en pes sesi çıkarınca ne duyuyorsun?",
    "uk": "Що ти чуєш, коли Lauschebär прибирає найнижчий тон?",
    "ur": "جب ⁦Lauschebär⁩ سب سے نیچا سُر ہٹا دیتا ہے تو آپ کو کیا سنائی دیتا ہے؟",
    "ar": "ماذا تسمع عندما يحذف ⁦Lauschebär⁩ أغلظ نغمة؟",
    "sv": "Vad hör du när Lauschebär tar bort den lägsta tonen?",
    "el": "Τι ακούς όταν ο Lauschebär αφαιρεί τον χαμηλότερο τόνο;",
    fi: "Mitä kuulet, kun Lauschebär ottaa pois alimman äänen?",
    pt: "O que você ouve quando o Lauschebär tira a nota mais grave?",
    ja: "Lauschebärがいちばん低い音を取り去ると、何が聞こえる？",
    ko: "라쿤이 가장 낮은 음을 빼면 무엇이 들릴까요?",
    hu: "Mit hallasz, ha Lauschebär elveszi a legmélyebb hangot?"
  }),
  tag: text({
    "de": "Psychoakustik",
    "en": "Psychoacoustics",
    "fr": "Psychoacoustique",
    "es": "Psicoacústica",
    "it": "Psicoacustica",
    "nl": "Psychoakoestiek",
    "da": "Psykoakustik",
    "no": "Psykoakustikk",
    "pl": "Psychoakustyka",
    "cs": "Psychoakustika",
    "tr": "Psikoakustik",
    "uk": "Психоакустика",
    "ur": "صوتی ادراک",
    "ar": "الصوتيات النفسية",
    "sv": "Psykoakustik",
    "el": "Ψυχοακουστική",
    fi: "Psykoakustiikka",
    pt: "Psicoacústica",
    ja: "心理音響",
    ko: "심리 음향",
    hu: "Pszichoakusztika"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Hörversuch</span>
        <h2>Kannst du denselben Ton weitersummen?</h2>
        <p class="article-lead">Lauschebär hat fünf Sinustöne zu einem Klang gemischt. Beim zweiten Mal lässt er den tiefsten weg. Hör zuerst mit mäßiger Lautstärke. Wenn du magst, nimm Kopfhörer.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Erst hören, dann summen</h3>
          <p>Hör dir Klang 1 an und summ den Ton nach, der dir im Ohr bleibt. Spiel nun Klang 2. Musst du mit der Stimme höher gehen?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Klang 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Klang 2</button>
          </div>
        </div>

        <p>Vielleicht hörst du beim zweiten Mal einen dünneren, helleren Klang und kannst trotzdem auf derselben Tonhöhe weitersummen. Dann hat sich für dich vor allem die <strong>Klangfarbe</strong> verändert. Wenn du einzelne hohe Töne heraushörst, probier den Vergleich gleich noch einmal mit dem tiefen Ton als Orientierung.</p>

        <h3>Welcher Ton fehlt?</h3>
        <p>In Klang 1 schwingt der tiefste Ton 220-mal pro Sekunde. Das ist der <strong>Grundton</strong>, ein A mit 220 Hz. Darüber liegen vier <strong>Obertöne</strong> mit 440, 660, 880 und 1100 Hz. In Klang 2 spielt Lauschebär nur diese vier.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Klang 2 zerlegen</h3>
          <p>Hör dir zuerst den fehlenden Ton an. Hör dann, wie hoch die vier Obertöne einzeln klingen. Erkennst du das tiefe A wieder, wenn alle vier zusammen spielen?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ 220 Hz allein</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Obertöne einzeln</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Obertöne zusammen</button>
          </div>
        </div>

        <h3>Woher kommt das tiefe A?</h3>
        <p>Stell dir vier Räder mit je einem roten Punkt am Rand vor. Alle Punkte starten oben. Bis sich das erste Rad zweimal gedreht hat, drehen sich die anderen genau drei-, vier- und fünfmal. Jetzt stehen alle Punkte wieder oben.</p>
        <p>Die vier Obertöne schwingen genau zwei-, drei-, vier- und fünfmal so schnell wie der fehlende Grundton. Ihr gemeinsames Muster wiederholt sich <strong>220-mal pro Sekunde</strong>. Dein Gehör kann darin die Tonhöhe von 220 Hz erkennen, obwohl die App keinen Sinuston mit dieser Frequenz spielt. Das ist das Phänomen des <strong>fehlenden Grundtons</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Bleibt das A diesmal so tief?</h3>
          <p>Vergleiche Klang 2 mit Klang 3. Auch hier ist der tiefste gespielte Ton 440 Hz. Unter den Balken stehen die Frequenzen in Hertz. Eine gestrichelte Linie zeigt, wo ein Ton fehlt.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Klang 2 · Vier Obertöne
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Klang 3 · Nur 440 und 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Ohne 660 und 1100 Hz bleiben nur zwei Räder übrig. Wenn das eine Rad sich einmal gedreht hat, hat das andere schon zwei Runden geschafft. Beide Punkte stehen also schon nach der halben Zeit wieder oben. Das Muster wiederholt sich jetzt 440-mal pro Sekunde. Wenn du vorher das tiefe A gehört hast, kannst du hier einen Sprung um <strong>eine Oktave nach oben</strong> hören.</p>
        <h3>Der Bass aus dem Handy</h3>
        <p>Vielleicht kennst du das von einem kleinen Lautsprecher. Er gibt die tiefsten Töne einer Basslinie kaum wieder, und trotzdem kannst du sie mitsummen. Oft reichen die Obertöne, um zu hören, wohin sich der Bass bewegt.</p>
      </div>
    `,
    en: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Listening experiment</span>
        <h2>Can you keep humming the same note?</h2>
        <p class="article-lead">Lauschebär has mixed five pure tones into one sound. The second time around, he leaves out the lowest one. Listen at a moderate volume. Try headphones if you like.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Listen first, then hum</h3>
          <p>Play sound 1 and hum the note that sticks in your ear. Now play sound 2. Do you need to hum a higher note?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Sound 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Sound 2</button>
          </div>
        </div>

        <p>The second sound may seem thinner or brighter, yet you can keep humming at the same pitch. In that case, the main change you hear is in the <strong>timbre</strong>. If you hear separate high notes, try the comparison again after listening to the low note on its own.</p>

        <h3>Which note is missing?</h3>
        <p>The lowest tone in sound 1 vibrates 220 times a second. That’s the <strong>fundamental</strong>, an A at 220 Hz. Above it are four <strong>overtones</strong> at 440, 660, 880 and 1100 Hz. In sound 2, Lauschebär plays just those four.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Take sound 2 apart</h3>
          <p>Listen to the missing note first. Then notice how high the four overtones sound on their own. Can you pick out the low A again when all four play together?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ 220 Hz alone</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Overtones one by one</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Overtones together</button>
          </div>
        </div>

        <h3>Where does the low A come from?</h3>
        <p>Picture four wheels, each with a red dot on its rim. All the dots start at the top. By the time the first wheel has turned twice, the others have turned exactly three, four and five times. Now all the dots are back at the top.</p>
        <p>The four overtones vibrate two, three, four and five times as fast as the missing fundamental. Their combined pattern repeats <strong>220 times a second</strong>. Your ear can pick up a pitch of 220 Hz even though the app plays no sine wave at that frequency. This is called the <strong>missing fundamental</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Will the A stay low this time?</h3>
          <p>Compare sound 2 with sound 3. The lowest tone played is still 440 Hz. The numbers below the bars are frequencies in hertz. Dashed lines mark missing tones.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Sound 2 · Four overtones
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Sound 3 · Only 440 and 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Take away 660 and 1100 Hz and you have just two wheels left. By the time one has turned once, the other has turned twice. Both dots are back at the top in half the time. The pattern now repeats 440 times a second. If you heard the low A before, you may hear the pitch jump <strong>up an octave</strong>.</p>
        <h3>Bass from a phone speaker</h3>
        <p>You may have noticed this on a small speaker. It barely reproduces the lowest notes of a bass line, yet you can still hum along. The overtones often tell you where the bass is going.</p>
      </div>
    `,
    fr: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Expérience d’écoute</span>
        <h2>Peux-tu continuer à fredonner la même note ?</h2>
        <p class="article-lead">Lauschebär a mélangé cinq sons purs pour former un seul son. La deuxième fois, il retire le plus grave. Écoute à volume modéré, au casque si tu veux.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Écoute, puis fredonne</h3>
          <p>Écoute le son 1 et fredonne la note qui te reste dans l’oreille. Passe au son 2. Dois-tu chanter plus haut ?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Son 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Son 2</button>
          </div>
        </div>

        <p>Le deuxième son te paraît peut-être plus fin ou plus brillant, mais tu peux continuer à fredonner à la même hauteur. Dans ce cas, c’est surtout le <strong>timbre</strong> qui change pour toi. Si tu entends plusieurs notes aiguës distinctes, écoute la note grave seule avant de refaire la comparaison.</p>

        <h3>Quelle note manque ?</h3>
        <p>Dans le son 1, la note la plus grave vibre 220 fois par seconde. C’est la <strong>fondamentale</strong>, un La à 220 Hz. Au-dessus, on trouve quatre <strong>harmoniques</strong> à 440, 660, 880 et 1100 Hz. Dans le son 2, Lauschebär ne joue que ces quatre-là.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Décompose le son 2</h3>
          <p>Écoute d’abord la note absente. Remarque comme les quatre harmoniques sont aigus quand tu les écoutes séparément. Retrouves-tu le La grave quand ils sonnent ensemble ?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ 220 Hz seulement</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Harmoniques un par un</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Harmoniques ensemble</button>
          </div>
        </div>

        <h3>D’où vient le La grave ?</h3>
        <p>Imagine quatre roues avec un point rouge sur le bord de chacune. Au départ, tous les points sont en haut. Le temps que la première roue fasse deux tours, les autres en font exactement trois, quatre et cinq. Tous les points se retrouvent en haut.</p>
        <p>Les quatre harmoniques vibrent deux, trois, quatre et cinq fois plus vite que la fondamentale absente. Le motif qu’ils forment se répète <strong>220 fois par seconde</strong>. Ton oreille peut percevoir une hauteur de 220 Hz même si l’appli ne joue aucune sinusoïde à cette fréquence. C’est le phénomène de la <strong>fondamentale absente</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Le La reste-t-il aussi grave ?</h3>
          <p>Compare les sons 2 et 3. La fréquence la plus basse jouée reste de 440 Hz. Les nombres sous les barres indiquent les fréquences en hertz. Les pointillés marquent les sons absents.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Son 2 · Quatre harmoniques
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Son 3 · Seulement 440 et 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Retire les sons à 660 et 1100 Hz. Il reste deux roues. Quand l’une fait un tour, l’autre en fait deux. Les points reviennent en haut en deux fois moins de temps. Le motif se répète maintenant 440 fois par seconde. Si tu entendais le La grave, tu peux entendre un saut <strong>d’une octave vers le haut</strong>.</p>
        <h3>Les basses sur ton téléphone</h3>
        <p>Tu l’as peut-être remarqué sur un petit haut-parleur. Il restitue à peine les notes les plus graves d’une ligne de basse, et pourtant tu peux la fredonner. Les harmoniques suffisent souvent pour suivre la basse.</p>
      </div>
    `,
    es: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Experimento de escucha</span>
        <h2>¿Puedes seguir tarareando la misma nota?</h2>
        <p class="article-lead">Lauschebär ha mezclado cinco tonos puros en un solo sonido. La segunda vez quita el más grave. Escucha a un volumen moderado. Si quieres, usa auriculares.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Primero escucha, luego tararea</h3>
          <p>Escucha el sonido 1 y tararea la nota que se te queda en el oído. Ahora escucha el sonido 2. ¿Tienes que subir de tono?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Sonido 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Sonido 2</button>
          </div>
        </div>

        <p>Quizá el segundo sonido te parezca más fino o brillante y aun así puedas seguir tarareando a la misma altura. En ese caso, lo que más cambia para ti es el <strong>timbre</strong>. Si distingues varias notas agudas, escucha la nota grave sola y vuelve a comparar.</p>

        <h3>¿Qué nota falta?</h3>
        <p>En el sonido 1, el tono más grave vibra 220 veces por segundo. Es la <strong>fundamental</strong>, un La de 220 Hz. Por encima hay cuatro <strong>armónicos</strong> de 440, 660, 880 y 1100 Hz. En el sonido 2, Lauschebär solo toca esos cuatro.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Descompón el sonido 2</h3>
          <p>Escucha primero la nota que falta. Fíjate en lo agudos que suenan los cuatro armónicos por separado. ¿Vuelves a oír el La grave cuando suenan juntos?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ 220 Hz a solas</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Armónicos uno a uno</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Armónicos juntos</button>
          </div>
        </div>

        <h3>¿De dónde sale el La grave?</h3>
        <p>Imagina cuatro ruedas con un punto rojo en el borde de cada una. Al principio todos los puntos están arriba. Mientras la primera rueda da dos vueltas, las otras dan exactamente tres, cuatro y cinco. Todos los puntos vuelven a estar arriba.</p>
        <p>Los cuatro armónicos vibran al doble, al triple, al cuádruple y al quíntuple de la frecuencia de la fundamental ausente. El patrón que forman se repite <strong>220 veces por segundo</strong>. Tu oído puede percibir una altura de 220 Hz aunque la aplicación no genere ninguna onda sinusoidal a esa frecuencia. Es el fenómeno de la <strong>fundamental ausente</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>¿Sigue sonando tan grave el La?</h3>
          <p>Compara los sonidos 2 y 3. La frecuencia más baja que se reproduce sigue siendo de 440 Hz. Los números bajo las barras indican frecuencias en hercios. Las líneas discontinuas marcan los tonos ausentes.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Sonido 2 · Cuatro armónicos
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Sonido 3 · Solo 440 y 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Quita los tonos de 660 y 1100 Hz y te quedan dos ruedas. Cuando una da una vuelta, la otra da dos. Los puntos vuelven arriba en la mitad de tiempo. El patrón se repite ahora 440 veces por segundo. Si antes oías el La grave, puede que oigas un salto de <strong>una octava hacia arriba</strong>.</p>
        <h3>El bajo en el altavoz del móvil</h3>
        <p>Quizá lo hayas notado con un altavoz pequeño. Apenas reproduce las notas más graves de una línea de bajo y aun así puedes tararearla. A menudo basta con los armónicos para seguir el movimiento del bajo.</p>
      </div>
    `,
    it: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Esperimento di ascolto</span>
        <h2>Riesci a continuare a canticchiare la stessa nota?</h2>
        <p class="article-lead">Lauschebär ha mescolato cinque toni puri in un unico suono. La seconda volta toglie il più grave. Ascolta a volume moderato. Se vuoi, usa le cuffie.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Prima ascolta, poi canticchia</h3>
          <p>Ascolta il suono 1 e canticchia la nota che ti rimane nell’orecchio. Ora ascolta il suono 2. Devi salire con la voce?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Suono 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Suono 2</button>
          </div>
        </div>

        <p>Forse il secondo suono ti sembra più sottile o brillante, eppure riesci a cantare alla stessa altezza. In questo caso per te cambia soprattutto il <strong>timbro</strong>. Se distingui più note acute, ascolta la nota grave da sola e riprova a fare il confronto.</p>

        <h3>Quale nota manca?</h3>
        <p>Nel suono 1 il tono più grave vibra 220 volte al secondo. È la <strong>fondamentale</strong>, un La a 220 Hz. Al di sopra ci sono quattro <strong>armonici</strong> a 440, 660, 880 e 1100 Hz. Nel suono 2 Lauschebär suona solo questi quattro.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Scomponi il suono 2</h3>
          <p>Ascolta prima la nota che manca. Nota quanto sono acuti i quattro armonici presi singolarmente. Riesci a sentire di nuovo il La grave quando suonano insieme?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ Solo 220 Hz</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Armonici uno alla volta</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Armonici insieme</button>
          </div>
        </div>

        <h3>Da dove viene il La grave?</h3>
        <p>Immagina quattro ruote, ciascuna con un punto rosso sul bordo. All’inizio i punti sono tutti in alto. Mentre la prima ruota fa due giri, le altre ne fanno esattamente tre, quattro e cinque. Ora tutti i punti sono di nuovo in alto.</p>
        <p>I quattro armonici vibrano a una frequenza pari a due, tre, quattro e cinque volte quella della fondamentale mancante. La forma d’onda che creano insieme si ripete <strong>220 volte al secondo</strong>. Il tuo orecchio può percepire un’altezza di 220 Hz anche se l’app non genera alcuna sinusoide a quella frequenza. È il fenomeno della <strong>fondamentale mancante</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Il La resta così grave?</h3>
          <p>Confronta i suoni 2 e 3. La frequenza più bassa riprodotta è sempre 440 Hz. I numeri sotto le barre indicano le frequenze in hertz. Le linee tratteggiate segnano i toni mancanti.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Suono 2 · Quattro armonici
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Suono 3 · Solo 440 e 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Se togli i toni a 660 e 1100 Hz, restano due ruote. Mentre una fa un giro, l’altra ne fa due. I punti tornano in alto in metà tempo. Ora la forma d’onda si ripete 440 volte al secondo. Se prima sentivi il La grave, potresti sentire un salto di <strong>un’ottava verso l’alto</strong>.</p>
        <h3>Il basso dall’altoparlante del telefono</h3>
        <p>Forse l’hai notato con un piccolo altoparlante. Riproduce appena le note più gravi di una linea di basso, eppure riesci a canticchiarla. Spesso bastano gli armonici per seguire il movimento del basso.</p>
      </div>
    `,
    nl: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Luisterproef</span>
        <h2>Kun je dezelfde toon blijven neuriën?</h2>
        <p class="article-lead">Lauschebär heeft vijf zuivere tonen tot één klank gemengd. De tweede keer laat hij de laagste weg. Luister op een matig volume. Gebruik gerust een koptelefoon.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Eerst luisteren, dan neuriën</h3>
          <p>Luister naar klank 1 en neurie de toon die in je oor blijft hangen. Speel nu klank 2 af. Moet je hoger gaan neuriën?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Klank 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Klank 2</button>
          </div>
        </div>

        <p>Misschien klinkt de tweede klank dunner of helderder, maar kun je op dezelfde toonhoogte blijven neuriën. Dan hoor je vooral een verschil in <strong>klankkleur</strong>. Hoor je losse hoge tonen? Luister dan eerst naar de lage toon op zichzelf en vergelijk de klanken opnieuw.</p>

        <h3>Welke toon ontbreekt?</h3>
        <p>De laagste toon van klank 1 trilt 220 keer per seconde. Dat is de <strong>grondtoon</strong>, een A van 220 Hz. Daarboven liggen vier <strong>boventonen</strong> van 440, 660, 880 en 1100 Hz. Bij klank 2 speelt Lauschebär alleen die vier.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Haal klank 2 uit elkaar</h3>
          <p>Luister eerst naar de ontbrekende toon. Hoor je hoe hoog de vier boventonen afzonderlijk klinken? Hoor je de lage A weer als ze samen klinken?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ Alleen 220 Hz</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Boventonen één voor één</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Boventonen samen</button>
          </div>
        </div>

        <h3>Waar komt die lage A vandaan?</h3>
        <p>Stel je vier wielen voor met elk een rode stip op de rand. Alle stippen beginnen bovenaan. Terwijl het eerste wiel twee keer ronddraait, draaien de andere precies drie, vier en vijf keer rond. Nu staan alle stippen weer bovenaan.</p>
        <p>De vier boventonen trillen twee, drie, vier en vijf keer zo snel als de ontbrekende grondtoon. Het patroon dat ze samen vormen, herhaalt zich <strong>220 keer per seconde</strong>. Je kunt een toonhoogte van 220 Hz horen, ook al speelt de app geen sinustoon van die frequentie. Dit heet het verschijnsel van de <strong>ontbrekende grondtoon</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Blijft de A nu ook zo laag?</h3>
          <p>Vergelijk klank 2 en klank 3. De laagste gespeelde toon is nog steeds 440 Hz. De getallen onder de balkjes geven de frequenties in hertz aan. Een stippellijn geeft aan waar een toon ontbreekt.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Klank 2 · Vier boventonen
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Klank 3 · Alleen 440 en 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Laat 660 en 1100 Hz weg en er blijven twee wielen over. Als het ene één keer rond is, is het andere al twee keer rond. De stippen zijn in de helft van de tijd weer bovenaan. Het patroon herhaalt zich nu 440 keer per seconde. Hoorde je eerst de lage A? Dan hoor je nu misschien een sprong van <strong>een octaaf omhoog</strong>.</p>
        <h3>De bas uit je telefoon</h3>
        <p>Misschien ken je dit van een kleine luidspreker. Die geeft de laagste tonen van een baslijn nauwelijks weer en toch kun je de baslijn meeneuriën. Vaak zijn de boventonen genoeg om de bas te volgen.</p>
      </div>
    `,
    da: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Lytteforsøg</span>
        <h2>Kan du blive ved med at nynne den samme tone?</h2>
        <p class="article-lead">Lauschebär har blandet fem rene toner til én klang. Anden gang tager han bort den dybeste. Lyt med moderat lydstyrke. Brug gerne hovedtelefoner.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Lyt først, så nyn</h3>
          <p>Lyt til klang 1 og nyn tonen som sidder igen i øret. Spil så klang 2. Må du gå op i tonehøjde?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Klang 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Klang 2</button>
          </div>
        </div>

        <p>Hvis du kan blive ved med at nynne den samme tone, selv om den anden klang virker tyndere eller lysere, er det især <strong>klangfarven</strong>, der ændrer sig. Hører du flere høje toner på én gang, så lyt til den dybe tone alene, og prøv igen.</p>

        <h3>Hvilken tone mangler?</h3>
        <p>Den dybeste tone i klang 1 svinger 220 gange i sekundet. Det er <strong>grundtonen</strong>, en A på 220 Hz. Over den ligger fire <strong>overtoner</strong> på 440, 660, 880 og 1100 Hz. I klang 2 spiller Lauschebär kun disse fire.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Pluk klang 2 fra hinanden</h3>
          <p>Lyt først til tonen som mangler. Læg mærke til hvor høje de fire overtoner er hver for sig. Hører du den dybe A-en igen når alle fire klinger sammen?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ 220 Hz alene</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Overtoner én ad gangen</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Overtoner sammen</button>
          </div>
        </div>

        <h3>Hvor kommer den dybe A-en fra?</h3>
        <p>Forestil dig fire hjul med en rød prik på kanten af hvert hjul. Alle prikker starter øverst. Mens det første hjul går to runder, går de andre præcis tre, fire og fem runder. Nu er alle prikker øverst igen.</p>
        <p>De fire overtoner svinger to, tre, fire og fem gange så hurtigt som grundtonen som mangler. Mønsteret de danner sammen, gentager sig <strong>220 gange i sekundet</strong>. Du kan høre en tonehøjde på 220 Hz selv om appen ikke spiller nogle sinustone med den frekvens. Dette fænomen kaldes <strong>den manglende grundtone</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Er A-en lige dyb nu?</h3>
          <p>Sammenlign klang 2 og 3. Den dybeste tone som spilles, er stadig 440 Hz. Tallene under stregerne viser frekvenserne i hertz. En stiplet streg viser at en tone mangler.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Klang 2 · Fire overtoner
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Klang 3 · Kun 440 og 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Tager du bort 660 og 1100 Hz, står du igen med to hjul. Når det ene er gået én runde, har det andet gået to. Prikkene er tilbage på toppen på halve tiden. Nu gentager mønsteret sig 440 gange i sekundet. Hvis du hørte den dybe A-en i sted, hører du måske et spring <strong>en oktav op</strong>.</p>
        <h3>Bassen fra mobilhøjttaleren</h3>
        <p>Måske du har lagt mærke til det med en lille højttaler. Den gengiver knapt de dybeste toner i en baslinje, men du kan alligevel nynne med. Ofte er overtonerne nok til at du kan følge bassen.</p>
      </div>
    `,
    no: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Lytteforsøk</span>
        <h2>Kan du fortsette å nynne på samme tone?</h2>
        <p class="article-lead">Lauschebär har blandet fem rene toner til én klang. Andre gang tar han bort den dypeste. Lytt med moderat lydstyrke. Bruk gjerne hodetelefoner.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Lytt først, så nynn</h3>
          <p>Lytt til klang 1 og nynn tonen som sitter igjen i øret. Spill så klang 2. Må du gå opp i tonehøyde?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Klang 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Klang 2</button>
          </div>
        </div>

        <p>Kanskje den andre klangen virker tynnere eller lysere, men du kan fortsette å nynne i samme tonehøyde. Da er det først og fremst <strong>klangfargen</strong> som endrer seg for deg. Hører du flere høye toner hver for seg, kan du lytte til den dype tonen alene og prøve igjen.</p>

        <h3>Hvilken tone mangler?</h3>
        <p>Den dypeste tonen i klang 1 svinger 220 ganger i sekundet. Det er <strong>grunntonen</strong>, en A på 220 Hz. Over den ligger fire <strong>overtoner</strong> på 440, 660, 880 og 1100 Hz. I klang 2 spiller Lauschebär bare disse fire.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Plukk klang 2 fra hverandre</h3>
          <p>Lytt først til tonen som mangler. Legg merke til hvor høye de fire overtonene er hver for seg. Hører du den dype A-en igjen når alle fire klinger sammen?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ 220 Hz alene</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Overtoner én om gangen</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Overtoner sammen</button>
          </div>
        </div>

        <h3>Hvor kommer den dype A-en fra?</h3>
        <p>Se for deg fire hjul med en rød prikk på kanten av hvert hjul. Alle prikkene starter øverst. Mens det første hjulet går to runder, går de andre nøyaktig tre, fire og fem runder. Nå er alle prikkene øverst igjen.</p>
        <p>De fire overtonene svinger to, tre, fire og fem ganger så raskt som grunntonen som mangler. Mønsteret de danner sammen, gjentar seg <strong>220 ganger i sekundet</strong>. Du kan høre en tonehøyde på 220 Hz selv om appen ikke spiller noen sinustone med den frekvensen. Dette fenomenet kalles <strong>den manglende grunntonen</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Er A-en like dyp nå?</h3>
          <p>Sammenlign klang 2 og 3. Den dypeste tonen som spilles, er fortsatt 440 Hz. Tallene under strekene viser frekvensene i hertz. En stiplet strek viser at en tone mangler.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Klang 2 · Fire overtoner
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Klang 3 · Bare 440 og 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Tar du bort 660 og 1100 Hz, står du igjen med to hjul. Når det ene har gått én runde, har det andre gått to. Prikkene er tilbake på toppen på halve tiden. Nå gjentar mønsteret seg 440 ganger i sekundet. Hvis du hørte den dype A-en i sted, hører du kanskje et sprang <strong>en oktav opp</strong>.</p>
        <h3>Bassen fra mobilhøyttaleren</h3>
        <p>Kanskje du har lagt merke til det med en liten høyttaler. Den gjengir knapt de dypeste tonene i en basslinje, men du kan likevel nynne med. Ofte er overtonene nok til at du kan følge bassen.</p>
      </div>
    `,
    pl: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Eksperyment słuchowy</span>
        <h2>Czy nadal możesz nucić ten sam dźwięk?</h2>
        <p class="article-lead">Lauschebär połączył pięć czystych tonów w jeden dźwięk. Za drugim razem pomija najniższy ton. Ustaw umiarkowaną głośność. Jeśli chcesz, użyj słuchawek.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Najpierw posłuchaj, potem zanuć</h3>
          <p>Posłuchaj dźwięku 1 i zanuć to, co zostało ci w uchu. Teraz włącz dźwięk 2. Czy musisz nucić wyżej?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Dźwięk 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Dźwięk 2</button>
          </div>
        </div>

        <p>Drugi dźwięk może wydawać się cieńszy lub jaśniejszy, a mimo to nadal możesz nucić na tej samej wysokości. Wtedy słyszysz głównie zmianę <strong>barwy</strong>. Jeśli słyszysz osobne wysokie tony, posłuchaj najpierw samego niskiego tonu i powtórz porównanie.</p>

        <h3>Którego tonu brakuje?</h3>
        <p>Najniższy ton w dźwięku 1 drga 220 razy na sekundę. To <strong>ton podstawowy</strong>, czyli A o częstotliwości 220 Hz. Powyżej są cztery <strong>alikwoty</strong> o częstotliwościach 440, 660, 880 i 1100 Hz. W dźwięku 2 Lauschebär gra tylko te cztery.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Rozłóż dźwięk 2 na części</h3>
          <p>Posłuchaj najpierw brakującego tonu. Zwróć uwagę, jak wysoko brzmi każdy z czterech alikwotów z osobna. Czy znów słyszysz niskie A, gdy wszystkie brzmią razem?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ Samo 220 Hz</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Alikwoty po kolei</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Alikwoty razem</button>
          </div>
        </div>

        <h3>Skąd się bierze niskie A?</h3>
        <p>Wyobraź sobie cztery koła, każde z czerwoną kropką na obwodzie. Na początku wszystkie kropki są na górze. Gdy pierwsze koło wykona dwa obroty, pozostałe wykonają dokładnie trzy, cztery i pięć obrotów. Wszystkie kropki znów są na górze.</p>
        <p>Cztery alikwoty drgają dwa, trzy, cztery i pięć razy szybciej niż brakujący ton podstawowy. Wspólny wzór ich drgań powtarza się <strong>220 razy na sekundę</strong>. Możesz więc słyszeć dźwięk o wysokości 220 Hz, choć aplikacja nie generuje tonu sinusoidalnego o tej częstotliwości. To zjawisko <strong>brakującego tonu podstawowego</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Czy A nadal brzmi tak nisko?</h3>
          <p>Porównaj dźwięki 2 i 3. Najniższy odtwarzany ton wciąż ma 440 Hz. Liczby pod kreskami podają częstotliwości w hercach. Linie przerywane oznaczają brakujące tony.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Dźwięk 2 · Cztery alikwoty
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Dźwięk 3 · Tylko 440 i 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Po usunięciu tonów 660 i 1100 Hz zostają dwa koła. Gdy jedno wykona jeden obrót, drugie wykona dwa. Kropki wracają na górę w czasie o połowę krótszym. Teraz wzór powtarza się 440 razy na sekundę. Jeśli wcześniej było słychać niskie A, możesz teraz usłyszeć skok <strong>o oktawę w górę</strong>.</p>
        <h3>Bas z głośnika telefonu</h3>
        <p>Może znasz ten efekt z małego głośnika. Ledwo odtwarza najniższe dźwięki linii basu, a mimo to możesz ją zanucić. Często wystarczą same alikwoty, żeby śledzić przebieg linii basu.</p>
      </div>
    `,
    cs: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Poslechový pokus</span>
        <h2>Dokážeš broukat dál stejný tón?</h2>
        <p class="article-lead">Lauschebär smíchal pět sinusových tónů do jednoho zvuku. Podruhé vynechá ten nejhlubší. Poslouchej nejdřív při střední hlasitosti. Jestli chceš, vezmi si sluchátka.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Nejdřív poslouchat, potom broukat</h3>
          <p>Poslechni si zvuk 1 a zabroukej tón, který ti zůstane v uchu. Teď přehraj zvuk 2. Musíš jít hlasem výš?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Zvuk 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Zvuk 2</button>
          </div>
        </div>

        <p>Možná podruhé slyšíš tenčí, jasnější zvuk, a přesto můžeš broukat dál ve stejné výšce. Potom se pro tebe změnila hlavně <strong>barva zvuku</strong>. Jestli rozlišíš jednotlivé vysoké tóny, zkus srovnání hned ještě jednou s hlubokým tónem jako orientací.</p>

        <h3>Který tón chybí?</h3>
        <p>Ve zvuku 1 kmitá nejhlubší tón 220krát za sekundu. To je <strong>základní tón</strong>, A s 220 Hz. Nad ním leží čtyři <strong>vyšší harmonické tóny</strong> se 440, 660, 880 a 1100 Hz. Ve zvuku 2 hraje Lauschebär jen tyto čtyři.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Rozložit zvuk 2</h3>
          <p>Poslechni si nejdřív chybějící tón. Potom si poslechni, jak vysoko znějí čtyři vyšší harmonické tóny jednotlivě. Poznáš hluboké A, když hrají všechny čtyři společně?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ Jen 220 Hz</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Vyšší harmonické jednotlivě</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Vyšší harmonické společně</button>
          </div>
        </div>

        <h3>Odkud se bere hluboké A?</h3>
        <p>Představ si čtyři kola, každé s červenou tečkou na okraji. Všechny tečky začínají nahoře. Než se první kolo otočí dvakrát, otočí se ostatní přesně třikrát, čtyřikrát a pětkrát. Teď jsou všechny tečky zase nahoře.</p>
        <p>Čtyři vyšší harmonické tóny kmitají přesně dvakrát, třikrát, čtyřikrát a pětkrát tak rychle jako chybějící základní tón. Jejich společný vzorec se opakuje <strong>220krát za sekundu</strong>. Tvůj sluch v něm dokáže rozpoznat výšku 220 Hz, i když aplikace žádný sinusový tón s touto frekvencí nehraje. To je jev <strong>chybějícího základního tónu</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Zůstane A tentokrát tak hluboké?</h3>
          <p>Porovnej zvuk 2 se zvukem 3. I tady je nejhlubší zahraný tón 440 Hz. Pod sloupci jsou frekvence v hertzech. Čárkovaná čára ukazuje, kde tón chybí.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Zvuk 2 · Čtyři vyšší harmonické <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Zvuk 3 · Jen 440 a 880 Hz <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Bez 660 a 1100 Hz zbudou jen dvě kola. Když se jedno kolo otočí jednou, druhé už stihne dvě otáčky. Obě tečky jsou tedy zase nahoře už po polovině času. Vzorec se teď opakuje 440krát za sekundu. Jestli bylo předtím slyšet hluboké A, můžeš tady slyšet skok o <strong>oktávu nahoru</strong>.</p>
        <h3>Basy z mobilu</h3>
        <p>Možná to znáš z malého reproduktoru. Nejhlubší tóny basové linky skoro nepřehraje, a přesto si je dokážeš broukat. Často stačí vyšší harmonické tóny, aby bylo slyšet, kam se bas pohybuje.</p>
      </div>
    `,
    tr: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Dinleme deneyi</span>
        <h2>Aynı sesi mırıldanmaya devam edebilir misin?</h2>
        <p class="article-lead">Lauschebär beş saf tonu birleştirip tek bir ses oluşturdu. İkinci seferde en pes tonu çıkarıyor. Ses düzeyini orta seviyede tut. İstersen kulaklık kullan.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Önce dinle, sonra mırıldan</h3>
          <p>İlk sesi dinle ve kulağında kalan notayı mırıldan. Şimdi ikinci sesi dinle. Daha tiz bir nota söylemen gerekiyor mu?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ 1. ses</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ 2. ses</button>
          </div>
        </div>

        <p>İkinci ses sana daha ince ya da parlak gelebilir. Yine de aynı yükseklikte mırıldanmaya devam edebiliyorsan senin için asıl değişen şey <strong>tını</strong> demektir. Tiz sesleri ayrı ayrı duyuyorsan önce pes sesi tek başına dinle, sonra iki sesi yeniden karşılaştır.</p>

        <h3>Hangi ses eksik?</h3>
        <p>İlk sesteki en pes ton saniyede 220 kez titreşir. Bu, 220 Hz frekansındaki La, yani <strong>temel ses</strong>. Üstünde dört <strong>doğuşkan</strong> var. Frekansları 440, 660, 880 ve 1100 Hz. İkinci seste Lauschebär yalnızca bu dördünü çalıyor.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>İkinci sesi parçalarına ayır</h3>
          <p>Önce eksik olan sesi dinle. Ardından dört doğuşkanın tek tek ne kadar tiz duyulduğuna dikkat et. Dördü birlikte çalınca pes La sesini yeniden duyabiliyor musun?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ Yalnızca 220 Hz</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Doğuşkanlar tek tek</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Doğuşkanlar birlikte</button>
          </div>
        </div>

        <h3>Pes La nereden geliyor?</h3>
        <p>Her birinin kenarında kırmızı bir nokta olan dört tekerlek düşün. Başlangıçta tüm noktalar en üstte. İlk tekerlek iki tur atarken diğerleri tam üç, dört ve beş tur atıyor. Şimdi bütün noktalar yine en üstte.</p>
        <p>Dört doğuşkan, eksik olan temel sesin frekansının iki, üç, dört ve beş katında titreşir. Birlikte oluşturdukları dalga biçimi <strong>saniyede 220 kez</strong> tekrarlanır. Uygulama bu frekansta bir sinüs dalgası üretmese de kulağın 220 Hz’lik bir ses algılayabilir. Bu olaya <strong>eksik temel ses</strong> denir.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>La yine bu kadar pes mi?</h3>
          <p>İkinci ve üçüncü sesi karşılaştır. Çalınan en pes ton hâlâ 440 Hz. Çubukların altındaki sayılar frekansı hertz cinsinden gösterir. Kesik çizgiler eksik sesleri belirtir.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ 2. ses · Dört doğuşkan
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ 3. ses · Yalnızca 440 ve 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>660 ve 1100 Hz’lik sesleri çıkarınca geriye iki tekerlek kalır. Biri bir tur atarken diğeri iki tur atar. Noktalar yarı sürede yeniden en üste gelir. Dalga biçimi artık saniyede 440 kez tekrarlanır. Daha önce pes La sesini duyduysan şimdi sesin <strong>bir oktav tizleştiğini</strong> duyabilirsin.</p>
        <h3>Telefonun hoparlöründen gelen bas</h3>
        <p>Belki küçük bir hoparlörde fark etmişsindir. Bas çizgisinin en pes notalarını zar zor verir, ama sen yine de bası mırıldanabilirsin. Basın nereye gittiğini duymak için çoğu zaman doğuşkanlar yeter.</p>
      </div>
    `,
    uk: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Слуховий експеримент</span>
        <h2>Чи можеш ти й далі наспівувати ту саму ноту?</h2>
        <p class="article-lead">Lauschebär поєднав п’ять чистих тонів в один звук. Удруге він прибирає найнижчий тон. Слухай на помірній гучності. Якщо хочеш, скористайся навушниками.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Спочатку послухай, потім наспівай</h3>
          <p>Послухай звук 1 і наспівай ноту, що залишилася у вухах. Тепер увімкни звук 2. Чи треба співати вище?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Звук 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Звук 2</button>
          </div>
        </div>

        <p>Можливо, другий звук здається тоншим або яскравішим, а ти й далі можеш співати на тій самій висоті. Тоді для тебе змінився передусім <strong>тембр</strong>. Якщо чуєш окремі високі тони, послухай низький тон окремо й порівняй звуки ще раз.</p>

        <h3>Якого тону бракує?</h3>
        <p>Найнижчий тон у звуці 1 здійснює 220 коливань за секунду. Це <strong>основний тон</strong>, нота Ля з частотою 220 Гц. Вище звучать чотири <strong>обертони</strong> з частотами 440, 660, 880 і 1100 Гц. У звуці 2 Lauschebär грає лише ці чотири тони.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Розбери звук 2 на складові</h3>
          <p>Спершу послухай тон, якого бракує. Зверни увагу, як високо звучить кожен із чотирьох обертонів окремо. Коли всі чотири звучать разом, чи знову чуєш низьке Ля?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ Лише 220 Гц</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Обертони по черзі</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Обертони разом</button>
          </div>
        </div>

        <h3>Звідки береться низьке Ля?</h3>
        <p>Уяви чотири колеса з червоною цяткою на ободі кожного. Спочатку всі цятки вгорі. Поки перше колесо робить два оберти, інші роблять рівно три, чотири й п’ять обертів. Тепер усі цятки знову вгорі.</p>
        <p>Частоти чотирьох обертонів у два, три, чотири й п’ять разів вищі за частоту відсутнього основного тону. Спільний малюнок коливань повторюється <strong>220 разів за секунду</strong>. Ти можеш чути звук висотою 220 Гц, хоча застосунок не відтворює синусоїду такої частоти. Це явище <strong>відсутнього основного тону</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Чи й тепер Ля таке низьке?</h3>
          <p>Порівняй звуки 2 і 3. Найнижчий відтворюваний тон і далі має частоту 440 Гц. Числа під рисками позначають частоти в герцах. Пунктир показує, де бракує тону.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Звук 2 · Чотири обертони
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Звук 3 · Лише 440 і 880 Гц
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Якщо прибрати 660 і 1100 Гц, залишиться два колеса. Поки одне робить один оберт, друге робить два. Цятки повертаються нагору вдвічі швидше. Тепер малюнок повторюється 440 разів за секунду. Якщо раніше тобі було чутно низьке Ля, тепер можеш почути стрибок <strong>на октаву вгору</strong>.</p>
        <h3>Бас із динаміка телефона</h3>
        <p>Можливо, тобі знайоме це звучання маленького динаміка. Він ледь відтворює найнижчі ноти басової лінії, а ти все одно можеш її наспівувати. Часто самих обертонів досить, щоб стежити за рухом баса.</p>
      </div>
    `,
    ur: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">سننے کا تجربہ</span>
        <h2>کیا آپ وہی سُر گنگناتے رہ سکتے ہیں؟</h2>
        <p class="article-lead">⁦Lauschebär⁩ نے پانچ خالص سُر ملا کر ایک آواز بنائی ہے۔ دوسری بار وہ سب سے نیچا سُر نکال دیتا ہے۔ آواز کی شدت درمیانی رکھیے۔ چاہیں تو ہیڈفون استعمال کیجیے۔</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>پہلے سنیے، پھر گنگنائیے</h3>
          <p>پہلی آواز سنیے اور جو سُر کان میں رہ جائے اسے گنگنائیے۔ اب دوسری آواز سنیے۔ کیا آپ کو پہلے سے اونچا سُر گانا پڑا؟</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ پہلی آواز</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ دوسری آواز</button>
          </div>
        </div>

        <p>شاید دوسری آواز زیادہ باریک یا چمک دار لگے، پھر بھی آپ اسی اونچائی پر گنگناتے رہ سکیں۔ ایسی صورت میں آپ کو سب سے زیادہ فرق <strong>آواز کے رنگ</strong> میں محسوس ہوا۔ اگر آپ کو الگ الگ اونچے سُر سنائی دیں تو پہلے نیچا سُر اکیلا سنیے اور پھر دونوں آوازوں کا موازنہ کیجیے۔</p>

        <h3>کون سا سُر غائب ہے؟</h3>
        <p>پہلی آواز کے سب سے نیچے سُر میں ایک سیکنڈ میں 220 ارتعاش ہوتے ہیں۔ یہ <strong>بنیادی سُر</strong> ہے، یعنی 220 ہرٹز کا ⁦A⁩۔ اس کے اوپر چار <strong>اوورٹونز</strong> ہیں جن کی فریکوئنسی 440، 660، 880 اور 1100 ہرٹز ہے۔ دوسری آواز میں ⁦Lauschebär⁩ صرف یہی چار بجاتا ہے۔</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>دوسری آواز کے سُر الگ الگ سنیے</h3>
          <p>پہلے غائب سُر سنیے۔ پھر غور کیجیے کہ چاروں اوورٹونز الگ الگ کتنے اونچے لگتے ہیں۔ جب چاروں ایک ساتھ بجتے ہیں تو کیا آپ کو پھر سے نیچا ⁦A⁩ سنائی دیتا ہے؟</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ صرف 220 ہرٹز</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ اوورٹونز ایک ایک کر کے</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ اوورٹونز ایک ساتھ</button>
          </div>
        </div>

        <h3>نیچا ⁦A⁩ کہاں سے آتا ہے؟</h3>
        <p>چار پہیوں کا تصور کیجیے جن میں سے ہر ایک کے کنارے پر ایک سرخ نقطہ ہے۔ شروع میں سب نقطے اوپر ہیں۔ جتنی دیر میں پہلا پہیہ دو چکر لگاتا ہے، اتنی دیر میں باقی پہیے بالترتیب پورے تین، چار اور پانچ چکر لگاتے ہیں۔ اب سب نقطے پھر اوپر ہیں۔</p>
        <p>چاروں اوورٹونز کی فریکوئنسی غائب بنیادی سُر کی فریکوئنسی سے بالترتیب دو، تین، چار اور پانچ گنا ہے۔ ان کی لہروں سے مل کر بننے والی شکل <strong>ایک سیکنڈ میں 220 بار</strong> دہرائی جاتی ہے۔ آپ کو 220 ہرٹز کا سُر سنائی دے سکتا ہے حالانکہ ایپ اس فریکوئنسی کی کوئی سائن لہر پیدا نہیں کرتی۔ اسی کو <strong>غائب بنیادی سُر</strong> کا مظہر کہتے ہیں۔</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>کیا ⁦A⁩ اب بھی اتنا ہی نیچا ہے؟</h3>
          <p>دوسری اور تیسری آواز کا موازنہ کیجیے۔ سب سے نیچے بجنے والے سُر کی فریکوئنسی اب بھی 440 ہرٹز ہے۔ لکیروں کے نیچے درج اعداد ہرٹز میں فریکوئنسی بتاتے ہیں۔ ٹوٹی ہوئی لکیر غائب سُر کی جگہ دکھاتی ہے۔</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ دوسری آواز · چار اوورٹونز
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ تیسری آواز · صرف 440 اور 880 ہرٹز
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>660 اور 1100 ہرٹز کے سُر ہٹا دیں تو صرف دو پہیے رہ جاتے ہیں۔ جتنی دیر میں ایک پہیہ ایک چکر لگاتا ہے، دوسرا دو چکر لگا لیتا ہے۔ دونوں نقطے آدھے وقت میں پھر اوپر پہنچ جاتے ہیں۔ اب لہروں کی شکل ایک سیکنڈ میں 440 بار دہرائی جاتی ہے۔ اگر پہلے آپ کو نیچا ⁦A⁩ سنائی دیا تھا تو اب شاید آپ کو سُر <strong>ایک آکٹیو اوپر</strong> جاتا سنائی دے۔</p>
        <h3>فون کے اسپیکر سے بیس کی آواز</h3>
        <p>شاید آپ نے چھوٹے اسپیکر پر یہ محسوس کیا ہو۔ بیس لائن کے سب سے نیچے سُر اس پر بمشکل سنائی دیتے ہیں، پھر بھی آپ بیس لائن گنگنا سکتے ہیں۔ اکثر صرف اوورٹونز ہی سے اندازہ ہو جاتا ہے کہ بیس کس طرف جا رہی ہے۔</p>
      </div>
    `,
    ar: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">تجربة استماع</span>
        <h2>هل تستطيع أن تواصل الدندنة على النغمة نفسها؟</h2>
        <p class="article-lead">مزج ⁦Lauschebär⁩ خمس نغمات نقية في صوت واحد. في المرة الثانية يحذف أغلظها. استمع بمستوى صوت معتدل. يمكنك استخدام سماعات الرأس إن شئت.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>استمع أولًا ثم دندن</h3>
          <p>استمع إلى الصوت 1 ودندن بالنغمة التي تبقى في أذنك. شغّل الآن الصوت 2. هل تحتاج إلى رفع طبقة صوتك؟</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ الصوت 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ الصوت 2</button>
          </div>
        </div>

        <p>قد يبدو الصوت الثاني أرقّ أو أكثر إشراقًا، ومع ذلك تستطيع مواصلة الدندنة على الطبقة نفسها. في هذه الحالة، أهم ما تغيّر في أذنك هو <strong>لون الصوت</strong>. إذا سمعت نغمات حادّة منفصلة، فاستمع إلى النغمة الغليظة وحدها ثم أعد المقارنة.</p>

        <h3>أيّ نغمة غابت؟</h3>
        <p>تهتز أغلظ نغمة في الصوت 1 بمعدّل 220 مرة في الثانية. هذه هي <strong>النغمة الأساسية</strong>، وهي نغمة ⁦A⁩ بتردد 220 هرتز. وفوقها أربع <strong>نغمات توافقية</strong> بترددات 440 و660 و880 و1100 هرتز. في الصوت 2 يعزف ⁦Lauschebär⁩ هذه النغمات الأربع فقط.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>استمع إلى مكوّنات الصوت 2</h3>
          <p>استمع أولًا إلى النغمة الغائبة. ثم لاحظ كم تبدو النغمات التوافقية الأربع حادّة حين تسمع كلًّا منها على حدة. هل تسمع نغمة ⁦A⁩ الغليظة من جديد حين تجتمع النغمات الأربع؟</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ 220 هرتز وحدها</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ التوافقيات واحدة تلو الأخرى</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ التوافقيات معًا</button>
          </div>
        </div>

        <h3>من أين تأتي نغمة ⁦A⁩ الغليظة؟</h3>
        <p>تخيّل أربع عجلات على حافة كل منها نقطة حمراء. تبدأ النقاط كلها من الأعلى. ريثما تُتمّ العجلة الأولى دورتين، تُتمّ الأخريات ثلاث دورات وأربعًا وخمسًا بالضبط. ها هي النقاط كلها في الأعلى من جديد.</p>
        <p>ترددات النغمات التوافقية الأربع تساوي ضعف تردد النغمة الأساسية الغائبة وثلاثة أضعافه وأربعة أضعافه وخمسة أضعافه. يتكرر النمط الذي تشكّله معًا <strong>220 مرة في الثانية</strong>. تستطيع أذنك إدراك طبقة صوت ترددها 220 هرتز رغم أن التطبيق لا يولّد موجة جيبية بهذا التردد. هذه ظاهرة <strong>النغمة الأساسية الغائبة</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>هل تبقى نغمة ⁦A⁩ بهذا الغِلَظ؟</h3>
          <p>قارن الصوت 2 بالصوت 3. ما زال أقل تردد يصدره التطبيق 440 هرتز. تبيّن الأرقام تحت الخطوط الترددات بالهرتز. يشير الخط المتقطع إلى نغمة غائبة.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ الصوت 2 · أربع نغمات توافقية
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ الصوت 3 · 440 و880 هرتز فقط
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>احذف نغمتَي 660 و1100 هرتز، فتبقى عجلتان فقط. عندما تُتمّ إحداهما دورة واحدة، تُتمّ الأخرى دورتين. تعود النقطتان إلى الأعلى في نصف الوقت. الآن يتكرر النمط 440 مرة في الثانية. إذا كنت تسمع نغمة ⁦A⁩ الغليظة من قبل، فقد تسمع الآن قفزة <strong>بمقدار أوكتاف إلى الأعلى</strong>.</p>
        <h3>الباص من مكبّر صوت الهاتف</h3>
        <p>ربما لاحظت هذا مع مكبّر صوت صغير. بالكاد يُسمع منه أغلظ نغمات خط الباص، ومع ذلك يمكنك أن تدندن معه. غالبًا ما تكفي التوافقيات لتتبع حركة الباص.</p>
      </div>
    `,
    sv: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Lyssningsexperiment</span>
        <h2>Kan du fortsätta nynna på samma ton?</h2>
        <p class="article-lead">Lauschebär har blandat fem rena toner till en enda klang. Andra gången tar han bort den lägsta. Lyssna på måttlig volym. Använd gärna hörlurar.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Lyssna först, nynna sedan</h3>
          <p>Lyssna på klang 1 och nynna på tonen som dröjer sig kvar i örat. Spela nu klang 2. Behöver du gå upp i tonhöjd?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Klang 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Klang 2</button>
          </div>
        </div>

        <p>Kanske låter den andra klangen tunnare eller ljusare, men du kan fortsätta nynna på samma tonhöjd. Då är det framför allt <strong>klangfärgen</strong> som förändras för dig. Om du hör flera höga toner var för sig kan du lyssna på den låga tonen ensam och sedan jämföra igen.</p>

        <h3>Vilken ton saknas?</h3>
        <p>Den lägsta tonen i klang 1 svänger 220 gånger i sekunden. Det är <strong>grundtonen</strong>, ett A på 220 Hz. Ovanför den finns fyra <strong>övertoner</strong> på 440, 660, 880 och 1100 Hz. I klang 2 spelar Lauschebär bara de fyra.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Plocka isär klang 2</h3>
          <p>Lyssna först på tonen som saknas. Lägg märke till hur höga de fyra övertonerna låter var för sig. Hör du det låga A:et igen när alla fyra klingar tillsammans?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ Bara 220 Hz</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Övertoner en i taget</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Övertoner tillsammans</button>
          </div>
        </div>

        <h3>Varifrån kommer det låga A:et?</h3>
        <p>Föreställ dig fyra hjul med en röd prick på kanten av varje hjul. Alla prickar börjar högst upp. Medan det första hjulet snurrar två varv snurrar de andra exakt tre, fyra och fem varv. Nu är alla prickar högst upp igen.</p>
        <p>De fyra övertonerna svänger två, tre, fyra och fem gånger så snabbt som den grundton som saknas. Mönstret de bildar tillsammans upprepas <strong>220 gånger i sekunden</strong>. Du kan uppfatta en tonhöjd på 220 Hz trots att appen inte spelar någon sinuston med den frekvensen. Fenomenet kallas <strong>den saknade grundtonen</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Är A:et lika lågt nu?</h3>
          <p>Jämför klang 2 och 3. Den lägsta tonen som spelas är fortfarande 440 Hz. Talen under strecken visar frekvenserna i hertz. Streckade linjer visar var toner saknas.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Klang 2 · Fyra övertoner
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Klang 3 · Bara 440 och 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Tar du bort 660 och 1100 Hz återstår två hjul. När det ena har snurrat ett varv har det andra snurrat två. Prickarna är tillbaka högst upp på halva tiden. Nu upprepas mönstret 440 gånger i sekunden. Om du hörde det låga A:et förut kanske du hör ett språng <strong>en oktav uppåt</strong>.</p>
        <h3>Basen från mobilens högtalare</h3>
        <p>Du kanske har märkt det med en liten högtalare. Den återger knappt de lägsta tonerna i en basgång, men ändå kan du nynna med. Ofta räcker övertonerna för att du ska kunna följa basgången.</p>
      </div>
    `,
    el: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Πείραμα ακρόασης</span>
        <h2>Μπορείς να συνεχίσεις να σιγοτραγουδάς την ίδια νότα;</h2>
        <p class="article-lead">Ο Lauschebär ένωσε πέντε καθαρούς τόνους σε έναν ήχο. Τη δεύτερη φορά αφαιρεί τον χαμηλότερο. Άκου σε μέτρια ένταση. Αν θέλεις, βάλε ακουστικά.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Άκου και μετά σιγοτραγούδησε</h3>
          <p>Άκου τον ήχο 1 και σιγοτραγούδησε τη νότα που σου μένει στο αυτί. Τώρα άκου τον ήχο 2. Χρειάζεται να τραγουδήσεις πιο ψηλά;</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Ήχος 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Ήχος 2</button>
          </div>
        </div>

        <p>Ίσως ο δεύτερος ήχος να σου φαίνεται πιο λεπτός ή πιο λαμπερός, αλλά να μπορείς να συνεχίσεις στο ίδιο τονικό ύψος. Τότε αυτό που αλλάζει κυρίως για σένα είναι το <strong>ηχόχρωμα</strong>. Αν ξεχωρίζεις μεμονωμένες ψηλές νότες, άκου πρώτα τη χαμηλή νότα μόνη της και κάνε ξανά τη σύγκριση.</p>

        <h3>Ποια νότα λείπει;</h3>
        <p>Ο χαμηλότερος τόνος στον ήχο 1 κάνει 220 ταλαντώσεις το δευτερόλεπτο. Είναι η <strong>θεμελιώδης συχνότητα</strong>, ένα Λα στα 220 Hz. Πιο ψηλά ακούγονται τέσσερις <strong>αρμονικοί</strong> στα 440, 660, 880 και 1100 Hz. Στον ήχο 2 ο Lauschebär παίζει μόνο αυτούς τους τέσσερις.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Από τι αποτελείται ο ήχος 2;</h3>
          <p>Άκου πρώτα τη νότα που λείπει. Πρόσεξε πόσο ψηλά ακούγεται ο καθένας από τους τέσσερις αρμονικούς χωριστά. Ακούς ξανά το χαμηλό Λα όταν ακούγονται όλοι μαζί;</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ Μόνο 220 Hz</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Αρμονικοί ένας ένας</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Αρμονικοί μαζί</button>
          </div>
        </div>

        <h3>Από πού έρχεται το χαμηλό Λα;</h3>
        <p>Φαντάσου τέσσερις τροχούς με μια κόκκινη κουκκίδα στην περιφέρεια του καθενός. Όλες οι κουκκίδες ξεκινούν από το πάνω μέρος. Όσο ο πρώτος τροχός κάνει δύο στροφές, οι άλλοι κάνουν ακριβώς τρεις, τέσσερις και πέντε. Τώρα όλες οι κουκκίδες είναι πάλι πάνω.</p>
        <p>Οι τέσσερις αρμονικοί έχουν συχνότητες δύο, τρεις, τέσσερις και πέντε φορές τη θεμελιώδη συχνότητα που λείπει. Το μοτίβο που σχηματίζουν μαζί επαναλαμβάνεται <strong>220 φορές το δευτερόλεπτο</strong>. Μπορείς να αντιληφθείς τονικό ύψος 220 Hz παρόλο που η εφαρμογή δεν παράγει ημιτονοειδές κύμα σε αυτή τη συχνότητα. Είναι το φαινόμενο της <strong>απούσας θεμελιώδους</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Μένει το Λα τόσο χαμηλά;</h3>
          <p>Σύγκρινε τους ήχους 2 και 3. Η χαμηλότερη συχνότητα που παίζει η εφαρμογή παραμένει στα 440 Hz. Οι αριθμοί κάτω από τις γραμμές δείχνουν τις συχνότητες σε χερτζ. Οι διακεκομμένες γραμμές δείχνουν ποιοι τόνοι λείπουν.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Ήχος 2 · Τέσσερις αρμονικοί
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Ήχος 3 · Μόνο 440 και 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Αν αφαιρέσεις τα 660 και τα 1100 Hz, μένουν δύο τροχοί. Όσο ο ένας κάνει μία στροφή, ο άλλος κάνει δύο. Οι κουκκίδες επιστρέφουν στην κορυφή στον μισό χρόνο. Τώρα το μοτίβο επαναλαμβάνεται 440 φορές το δευτερόλεπτο. Αν πριν άκουγες το χαμηλό Λα, ίσως τώρα ακούσεις ένα άλμα <strong>μιας οκτάβας προς τα πάνω</strong>.</p>
        <h3>Το μπάσο από το ηχείο του κινητού</h3>
        <p>Ίσως το έχεις προσέξει σε ένα μικρό ηχείο. Με το ζόρι αναπαράγει τις χαμηλότερες νότες του μπάσου, κι όμως μπορείς να σιγοτραγουδήσεις τη γραμμή του. Συχνά οι αρμονικοί αρκούν για να ακολουθήσεις την κίνηση του μπάσου.</p>
      </div>
    `,
    fi: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Kuuntelukoe</span>
        <h2>Pystytkö hyräilemään yhä samaa säveltä?</h2>
        <p class="article-lead">Lauschebär on sekoittanut viisi puhdasta siniääntä yhdeksi soinniksi. Toisella kerralla siitä puuttuu matalin. Kuuntele kohtuullisella voimakkuudella. Kokeile halutessasi kuulokkeilla.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Kuuntele ensin, hyräile sitten</h3>
          <p>Soita ääni 1 ja hyräile säveltä, joka jää korvaasi. Soita nyt ääni 2. Pitääkö sinun hyräillä korkeampaa säveltä?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Ääni 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Ääni 2</button>
          </div>
        </div>

        <p>Toinen ääni voi tuntua ohuemmalta tai kirkkaammalta, ja silti voit jatkaa hyräilyä samalta korkeudelta. Silloin kuulet ennen kaikkea <strong>sointivärin</strong> muuttuvan. Jos kuulet erillisiä korkeita säveliä, tee vertailu uudelleen kuunneltuasi ensin matalan sävelen yksinään.</p>

        <h3>Mikä sävel puuttuu?</h3>
        <p>Äänen 1 matalin sävel värähtelee 220 kertaa sekunnissa. Se on <strong>perusääni</strong>, A taajuudella 220 Hz. Sen yläpuolella on neljä <strong>yläsäveltä</strong> taajuuksilla 440, 660, 880 ja 1 100 Hz. Äänessä 2 Lauschebär soittaa vain nämä neljä.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Pura ääni 2 osiin</h3>
          <p>Kuuntele ensin puuttuva sävel. Huomaa sitten, miten korkeita neljä yläsäveltä ovat yksitellen. Löydätkö matalan A:n taas, kun kaikki neljä soivat yhdessä?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ 220 Hz yksin</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Yläsävelet yksitellen</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Yläsävelet yhdessä</button>
          </div>
        </div>

        <h3>Mistä matala A tulee?</h3>
        <p>Kuvittele neljä pyörää, joiden jokaisen kehällä on punainen piste. Aluksi kaikki pisteet ovat ylhäällä. Kun ensimmäinen pyörä on pyörähtänyt kahdesti, muut ovat pyörähtäneet tasan kolme, neljä ja viisi kertaa. Nyt kaikki pisteet ovat taas ylhäällä.</p>
        <p>Neljä yläsäveltä värähtelevät kaksi, kolme, neljä ja viisi kertaa niin nopeasti kuin puuttuva perusääni. Niiden yhteinen kuvio toistuu <strong>220 kertaa sekunnissa</strong>. Korvasi voi kuulla siitä sävelkorkeuden 220 Hz, vaikka sovellus ei soita sillä taajuudella lainkaan siniääntä. Tämä on nimeltään <strong>puuttuva perusääni</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Pysyykö A tälläkin kertaa matalana?</h3>
          <p>Vertaa ääntä 2 ääneen 3. Matalin soitettu sävel on yhä 440 Hz. Pylväiden alla olevat luvut ovat taajuuksia hertseinä. Katkoviivat merkitsevät puuttuvia säveliä.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Ääni 2 · Neljä yläsäveltä
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Ääni 3 · Vain 440 ja 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Kun otat pois 660 ja 1 100 Hz, jäljellä on enää kaksi pyörää. Kun toinen on pyörähtänyt kerran, toinen on pyörähtänyt kahdesti. Molemmat pisteet ovat taas ylhäällä jo puolessa ajassa. Kuvio toistuu nyt 440 kertaa sekunnissa. Jos kuulit äsken matalan A:n, voit nyt kuulla sävelen hyppäävän <strong>oktaavin ylemmäs</strong>.</p>
        <h3>Bassoa puhelimen kaiuttimesta</h3>
        <p>Olet ehkä huomannut tämän pienellä kaiuttimella. Se tuskin toistaa bassolinjan matalimpia säveliä, ja silti voit hyräillä mukana. Yläsävelet kertovat usein, mihin basso on menossa.</p>
      </div>
    `,
    pt: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Experimento de escuta</span>
        <h2>Você consegue continuar murmurando a mesma nota?</h2>
        <p class="article-lead">O Lauschebär misturou cinco tons puros em um só som. Na segunda vez, ele deixa de fora o mais grave. Ouça em volume moderado, com fones, se quiser.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Primeiro ouvir, depois murmurar</h3>
          <p>Toque o som 1 e murmure a nota que fica no ouvido. Agora toque o som 2. Você precisa murmurar mais agudo?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Som 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Som 2</button>
          </div>
        </div>

        <p>O segundo som pode parecer mais fino ou mais claro, mas você consegue continuar murmurando na mesma altura. Nesse caso, a principal mudança está no <strong>timbre</strong>. Se você ouvir notas agudas separadas, ouça a nota grave sozinha e repita a comparação.</p>

        <h3>Qual nota falta?</h3>
        <p>O tom mais grave do som 1 vibra 220 vezes por segundo. Esse é o <strong>som fundamental</strong>, um Lá de 220 Hz. Acima dele há quatro <strong>harmônicos superiores</strong> em 440, 660, 880 e 1100 Hz. No som 2, o Lauschebär toca só esses quatro.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Desmonte o som 2</h3>
          <p>Ouça primeiro a nota que falta. Depois observe como os quatro harmônicos soam agudos sozinhos. Você reconhece de novo o Lá grave quando os quatro tocam juntos?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ Só 220 Hz</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Harmônicos um por um</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Harmônicos juntos</button>
          </div>
        </div>

        <h3>De onde vem o Lá grave?</h3>
        <p>Imagine quatro rodas, cada uma com um ponto vermelho na borda. Todos os pontos começam em cima. Quando a primeira roda completa duas voltas, as outras completam exatamente três, quatro e cinco. Agora todos os pontos estão em cima de novo.</p>
        <p>Os quatro harmônicos vibram duas, três, quatro e cinco vezes mais rápido que o som fundamental ausente. O padrão conjunto se repete <strong>220 vezes por segundo</strong>. O ouvido pode perceber uma altura de 220 Hz, embora o app não toque nenhuma onda senoidal nessa frequência. Isso se chama <strong>fundamental ausente</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Desta vez, o Lá continua grave?</h3>
          <p>Compare o som 2 com o som 3. O tom mais grave tocado ainda é 440 Hz. Os números abaixo das barras são frequências em hertz. Linhas tracejadas marcam tons ausentes.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Som 2 · Quatro harmônicos
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Som 3 · Só 440 e 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Sem 660 e 1100 Hz, sobram só duas rodas. Quando uma completa uma volta, a outra completa duas. Os dois pontos voltam ao topo na metade do tempo. O padrão agora se repete 440 vezes por segundo. Se antes você ouvia o Lá grave, talvez agora ouça a altura saltar <strong>uma oitava para cima</strong>.</p>
        <h3>O grave no alto-falante do celular</h3>
        <p>Talvez você já tenha notado isso em um alto-falante pequeno. Ele quase não reproduz as notas mais graves de uma linha de baixo, e mesmo assim dá para cantarolar junto. Muitas vezes, os harmônicos mostram para onde o baixo vai.</p>
      </div>
    `,
    ja: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">聴く実験</span>
        <h2>同じ音をハミングし続けられる？</h2>
        <p class="article-lead">Lauschebärが、5つの純音を混ぜて1つの響きを作りました。2回目は、いちばん低い音を抜きます。ほどよい音量で聴きましょう。ヘッドホンもおすすめです。</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>まず聴いて、それからハミング</h3>
          <p>響き1を鳴らして、耳に残った音をハミングしましょう。次に響き2を鳴らします。もっと高い音をハミングしたくなりますか？</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ 響き1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ 響き2</button>
          </div>
        </div>

        <p>2つ目の響きは、細く、または明るく聞こえるかもしれません。それでも同じ高さでハミングし続けられます。そのとき、主に変わったのは<strong>音色</strong>です。高い音がばらばらに聞こえるなら、低い音だけを聴いてから、もう一度比べてみましょう。</p>

        <h3>足りないのは、どの音？</h3>
        <p>響き1のいちばん低い音は、1秒に220回振動します。これが<strong>基音</strong>で、220 HzのA（ラ）です。その上に、440、660、880、1100 Hzの4つの<strong>倍音</strong>があります。響き2では、その4つだけが鳴ります。</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>響き2を分解する</h3>
          <p>まず、足りない音を聴きましょう。次に、4つの倍音が1つずつだと、どれだけ高く聞こえるかに注目します。4つがいっしょに鳴ると、低いAがまた聞こえてきますか？</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ 220 Hzだけ</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ 倍音を1つずつ</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ 倍音をいっしょに</button>
          </div>
        </div>

        <h3>低いAは、どこから来る？</h3>
        <p>縁に赤い点の付いた、4つの車輪を思い浮かべてください。どの点も、いちばん上から始まります。1つ目の車輪が2回まわると、ほかの車輪はちょうど3回、4回、5回まわります。そこで、すべての点がまた上にそろいます。</p>
        <p>4つの倍音は、足りない基音の2倍、3倍、4倍、5倍の速さで振動します。合わさった形は、<strong>1秒に220回</strong>繰り返します。だから、その周波数のサイン波が鳴っていなくても、耳は220 Hzの高さを聴き取れます。これを<strong>ミッシング・ファンダメンタル（失われた基音）</strong>と呼びます。</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>今度も、Aは低いまま？</h3>
          <p>響き2と響き3を比べましょう。鳴っているいちばん低い音は、どちらも440 Hzです。棒の下の数字は、周波数（ヘルツ）です。点線は、足りない音を示します。</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ 響き2 · 4つの倍音 <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ 響き3 · 440と880 Hzだけ <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>660と1100 Hzを取ると、残る車輪は2つだけです。1つが1回まわる間に、もう1つは2回まわります。2つの点は、半分の時間でまた上にそろいます。今度は、形が1秒に440回繰り返します。前に低いAが聞こえていたなら、高さが<strong>1オクターブ上</strong>へ跳ぶかもしれません。</p>
        <h3>スマートフォンのスピーカーから、低音？</h3>
        <p>小さなスピーカーで、気づいたことがあるかもしれません。ベースラインのいちばん低い音はほとんど出ないのに、いっしょにハミングできます。ベースがどこへ進むかは、多くの場合、倍音が教えてくれます。</p>
      </div>
    `,
    ko: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">듣기 실험</span>
        <h2>같은 음을 계속 흥얼거릴 수 있나요?</h2>
        <p class="article-lead">라쿤이 사인파 다섯 개를 섞어 소리 하나를 만들었어요. 두 번째에는 가장 낮은 음을 빼요. 먼저 너무 크지 않게 들어 보세요. 원하면 헤드폰을 쓰세요.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>먼저 듣고, 그다음 흥얼거리기</h3>
          <p>소리 1을 듣고 귀에 남는 음을 흥얼거려 보세요. 이제 소리 2를 재생해요. 목소리를 더 높여야 하나요?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ 소리 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ 소리 2</button>
          </div>
        </div>

        <p>두 번째 소리가 더 얇고 밝게 들리는데도 같은 음높이로 계속 흥얼거릴 수 있을지도 몰라요. 그렇다면 주로 <strong>음색</strong>이 바뀐 거예요. 높은 음이 따로따로 들린다면 낮은 음을 기준으로 삼아 바로 한 번 더 견주어 보세요.</p>

        <h3>어느 음이 빠졌을까요?</h3>
        <p>소리 1에서 가장 낮은 음은 1초에 220번 떨려요. 이것이 <strong>기본음</strong>, 220 Hz의 A예요. 그 위에 440, 660, 880, 1100 Hz의 <strong>배음</strong> 네 개가 있어요. 소리 2에서는 라쿤이 이 네 개만 울려요.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>소리 2를 나눠 보기</h3>
          <p>먼저 빠진 음을 들어 보세요. 그다음 네 배음이 하나씩 얼마나 높은지 들어 보세요. 네 개가 함께 울리면 낮은 A를 다시 알아들을 수 있나요?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ 220 Hz만</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ 배음 하나씩</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ 배음 함께</button>
          </div>
        </div>

        <h3>낮은 A는 어디에서 올까요?</h3>
        <p>테두리에 빨간 점이 하나씩 있는 바퀴 네 개를 떠올려 보세요. 모든 점이 맨 위에서 출발해요. 첫 바퀴가 두 번 도는 동안 나머지는 꼭 세 번, 네 번, 다섯 번 돌아요. 그러면 모든 점이 다시 맨 위에 와요.</p>
        <p>네 배음은 빠진 기본음보다 꼭 두 배, 세 배, 네 배, 다섯 배 빠르게 떨려요. 함께 만드는 무늬는 <strong>1초에 220번</strong> 되풀이돼요. 앱이 이 주파수의 사인파를 울리지 않아도 귀는 거기서 220 Hz의 음높이를 알아들을 수 있어요. 이것이 <strong>잃어버린 기본음(missing fundamental)</strong> 현상이에요.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>이번에도 A가 그대로 낮을까요?</h3>
          <p>소리 2와 소리 3을 견주어 보세요. 여기서도 실제로 울리는 가장 낮은 음은 440 Hz예요. 막대 아래 숫자는 헤르츠로 적은 주파수예요. 점선은 음이 빠진 자리를 보여 줘요.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ 소리 2 · 배음 네 개
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ 소리 3 · 440과 880 Hz만
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>660과 1100 Hz가 없으면 바퀴가 두 개만 남아요. 한 바퀴가 한 번 돌 때 다른 바퀴는 벌써 두 번 돌아요. 그래서 두 점은 절반의 시간 만에 다시 맨 위에 와요. 이제 무늬는 1초에 440번 되풀이돼요. 앞에서 낮은 A를 들었다면 여기서는 <strong>한 옥타브 위로</strong> 뛰는 소리가 들릴 수 있어요.</p>
        <h3>휴대폰에서 나오는 베이스</h3>
        <p>작은 스피커에서 이런 경험을 했을지도 몰라요. 베이스 라인의 가장 낮은 음을 거의 내지 못하는데도 따라 흥얼거릴 수 있어요. 베이스가 어디로 움직이는지 듣는 데는 배음만으로 충분할 때가 많아요.</p>
      </div>
    `,
    hu: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Hallási kísérlet</span>
        <h2>Tovább tudod dúdolni ugyanazt a hangot?</h2>
        <p class="article-lead">Lauschebär öt szinuszhangot kevert egyetlen hangzássá. Másodszorra elhagyja a legmélyebbet. Előbb mérsékelt hangerővel hallgasd. Ha szeretnéd, használj fejhallgatót.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Előbb hallgasd, aztán dúdold</h3>
          <p>Hallgasd meg az 1. hangzást, és dúdold el azt a hangot, amelyik a füledben marad. Most játszd le a 2. hangzást. Feljebb kell menned a hangoddal?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ 1. hangzás</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ 2. hangzás</button>
          </div>
        </div>

        <p>Másodszorra talán vékonyabb, világosabb hangzást hallasz, és mégis tovább tudsz dúdolni ugyanazon a hangmagasságon. Ekkor számodra főként a <strong>hangszín</strong> változott meg. Ha egyes magas hangokat hallasz ki belőle, próbáld meg rögtön még egyszer az összehasonlítást, a mély hanggal mint támponttal.</p>

        <h3>Melyik hang hiányzik?</h3>
        <p>Az 1. hangzásban a legmélyebb hang másodpercenként 220-szor rezeg. Ez az <strong>alaphang</strong>, egy 220 Hz-es A. Fölötte négy <strong>felhang</strong> szól: 440, 660, 880 és 1100 Hz. A 2. hangzásban Lauschebär csak ezt a négyet játssza.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>A 2. hangzás szétbontása</h3>
          <p>Hallgasd meg előbb a hiányzó hangot. Aztán figyeld meg, milyen magas külön-külön a négy felhang. Felismered újra a mély A-t, amikor mind a négy együtt szól?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ 220 Hz egyedül</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Felhangok külön</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Felhangok együtt</button>
          </div>
        </div>

        <h3>Honnan jön a mély A?</h3>
        <p>Képzelj el négy kereket, mindegyiknek egy-egy piros pont van a peremén. Minden pont felül indul. Mire az első kerék kétszer körbefordul, a többi pontosan három-, négy- és ötször fordul. Ekkor megint minden pont felül van.</p>
        <p>A négy felhang pontosan két-, három-, négy- és ötször olyan gyorsan rezeg, mint a hiányzó alaphang. Közös mintájuk <strong>másodpercenként 220-szor</strong> ismétlődik. A hallásod ebben felismerheti a 220 Hz-es hangmagasságot, bár az alkalmazás nem játszik ilyen frekvenciájú szinuszhangot. Ez a <strong>hiányzó alaphang</strong> jelensége.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Ezúttal is ilyen mély marad az A?</h3>
          <p>Hasonlítsd össze a 2. és a 3. hangzást. A legmélyebb megszólaló hang itt is 440 Hz. Az oszlopok alatt a hertzben mért frekvenciák állnak. A szaggatott vonal azt mutatja, hol hiányzik egy hang.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ 2. hangzás · Négy felhang
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ 3. hangzás · Csak 440 és 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>A 660 és az 1100 Hz nélkül csak két kerék marad. Mire az egyik kerék egyszer körbefordul, a másik már két kört tett meg. A két pont tehát már feleannyi idő után újra felül van. A minta most másodpercenként 440-szer ismétlődik. Ha előtte a mély A-t hallottad, itt <strong>egy oktávnyi ugrást hallhatsz felfelé</strong>.</p>
        <h3>Basszus a telefonból</h3>
        <p>Talán ismered ezt egy kis hangszóróról. Egy basszusmenet legmélyebb hangjait alig adja vissza, és mégis együtt tudod vele dúdolni. Gyakran elegendők a felhangok ahhoz, hogy halljuk, merre mozog a basszus.</p>
      </div>
    `
  }))
});
