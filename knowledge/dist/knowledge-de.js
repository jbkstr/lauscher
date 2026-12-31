// Lauscher • Wissen (de) – erzeugt von scripts/build-knowledge.py
// Quelle: knowledge/ – nie von Hand bearbeiten!
"use strict";
const KNOWLEDGE_ARTICLE_ORDER = ["art-why-ear-training","art-functional","art-kodaly-method","art-finding-key","art-matching-pitch","art-review-mistakes","art-earworms","art-talking-about-music","art-song-tricks","art-song-intervals","art-hearing-the-band","art-downbeat","art-mnemonics","art-check-tabs","art-musical-form","art-music-history","art-musical-genres","art-4chords","art-major-mood","art-piano-comping","art-jazz-voicings","art-jazz-progressions","art-jazz-phrasing","art-nashville-number-system","art-gravity","art-minor-plagal","art-enharmonics","art-modes-colors","art-physics-waves","art-missing-fundamental","art-shepard","art-temperament","art-frequency-words","art-world-music-cultures"];
const CIRCLE_OF_FIFTHS_FR_DATA = {"C":{"sigFr":"0 altération","majorFr":"Do majeur","minorFr":"La mineur","enharmonicFr":"","accFr":"Aucun dièse ni bémol (uniquement les touches blanches au piano)","trickFr":"Point zéro à midi du cycle : toutes les notes naturelles servent de référence.","vibeFr":"Ouvert, neutre, idéal pour débuter, en chœur et en lecture."},"G":{"sigFr":"1 dièse (♯)","majorFr":"Sol majeur","minorFr":"Mi mineur","enharmonicFr":"","accFr":"1♯ : Fa♯ (note sensible vers Sol)","trickFr":"Dernier dièse (Fa♯) + 1 demi-ton au-dessus = Sol majeur.","vibeFr":"Ouvert et résonant à la guitare acoustique, aux cordes et en folk/pop."},"D":{"sigFr":"2 dièses (♯)","majorFr":"Ré majeur","minorFr":"Si mineur","enharmonicFr":"","accFr":"2♯ : Fa♯, Do♯","trickFr":"Dernier dièse = Do♯ → un demi-ton au-dessus = Ré majeur.","vibeFr":"Tonalité éclatante pour les cordes, le rock et l’orchestre."},"A":{"sigFr":"3 dièses (♯)","majorFr":"La majeur","minorFr":"Fa♯ mineur","enharmonicFr":"","accFr":"3♯ : Fa♯, Do♯, Sol♯","trickFr":"Dernier dièse = Sol♯ → un demi-ton au-dessus = La majeur.","vibeFr":"Chaleureuse et brillante à la guitare, au violon et au chant."},"E":{"sigFr":"4 dièses (♯)","majorFr":"Mi majeur","minorFr":"Do♯ mineur","enharmonicFr":"","accFr":"4♯ : Fa♯, Do♯, Sol♯, Ré♯","trickFr":"Dernier dièse = Ré♯ → un demi-ton au-dessus = Mi majeur.","vibeFr":"Royaume de la guitare électrique, du blues et du rock classique."},"B":{"sigFr":"5 dièses (♯) / 7♭","majorFr":"Si majeur","minorFr":"Sol♯ mineur","enharmonicFr":"Enharmonique : Do♭ majeur (7♭) / La♭ mineur","accFr":"5♯ : Fa♯, Do♯, Sol♯, Ré♯, La♯","trickFr":"Dernier dièse = La♯ → un demi-ton au-dessus = Si majeur.","vibeFr":"Tombe très naturellement sous les doigts au piano (utilise les 5 touches noires)."},"F#":{"sigFr":"6 dièses / 6 bémols","majorFr":"Fa♯ majeur","minorFr":"Ré♯ / Mi♭ mineur","enharmonicFr":"Pont enharmonique de 6 heures : Fa♯ majeur (6♯) sonne exactement comme Sol♭ majeur (6♭ : Sol♭–La♭–Si♭–Do♭–Ré♭–Mi♭–Fa).","accFr":"6♯ : Fa♯, Do♯, Sol♯, Ré♯, La♯, Mi♯  (ou 6♭ : Si♭, Mi♭, La♭, Ré♭, Sol♭, Do♭)","trickFr":"Juste en face de Do majeur (pôle triton !) : au-delà, les bémols sont souvent plus simples à lire.","vibeFr":"Couleur riche et miroitante très appréciée en gospel, R&B et impressionnisme."},"Db":{"sigFr":"5 bémols (♭) / 7♯","majorFr":"Ré♭ majeur","minorFr":"Si♭ mineur","enharmonicFr":"Enharmonique : Do♯ majeur (7♯) / La♯ mineur","accFr":"5♭ : Si♭, Mi♭, La♭, Ré♭, Sol♭","trickFr":"L’avant-dernier bémol est Ré♭ → Ré♭ majeur !","vibeFr":"Timbre velouté et romantique adoré des pianistes de jazz et des ballades."},"Ab":{"sigFr":"4 bémols (♭)","majorFr":"La♭ majeur","minorFr":"Fa mineur","enharmonicFr":"","accFr":"4♭ : Si♭, Mi♭, La♭, Ré♭","trickFr":"Avant-dernier bémol = La♭ → La♭ majeur.","vibeFr":"Doux et ample — un grand classique des standards de jazz, soul et harmonies à vent."},"Eb":{"sigFr":"3 bémols (♭)","majorFr":"Mi♭ majeur","minorFr":"Do mineur","enharmonicFr":"","accFr":"3♭ : Si♭, Mi♭, La♭","trickFr":"Avant-dernier bémol = Mi♭ → Mi♭ majeur.","vibeFr":"Tonalité noble et héroïque pour les cuivres, le saxophone alto et la symphonie."},"Bb":{"sigFr":"2 bémols (♭)","majorFr":"Si♭ majeur","minorFr":"Sol mineur","enharmonicFr":"","accFr":"2♭ : Si♭, Mi♭","trickFr":"Avant-dernier bémol = Si♭ → Si♭ majeur.","vibeFr":"Tonalité reine du big band, de la trompette, de la clarinette et du jazz moderne."},"F":{"sigFr":"1 bémol (♭)","majorFr":"Fa majeur","minorFr":"Ré mineur","enharmonicFr":"","accFr":"1♭ : Si♭ (le Si naturel est abaissé en Si♭)","trickFr":"La seule à retenir directement : un seul bémol à la clé donne toujours Fa majeur.","vibeFr":"Tonalité chaleureuse et pastorale chérie des chœurs, cors et ballades folk."}};
const CIRCLE_OF_FIFTHS_WHEEL = [{"idx":0,"rootKey":"C","sigShort":"0","sigDe":"0 Vorzeichen","sigEn":"0 Sharps / Flats","wheelMajorDe":"C","wheelMajorIntl":"C","wheelMinorDe":"a","wheelMinorIntl":"Am","minorDe":"a-Moll","minorIntl":"A-Moll","minorEn":"A Minor","rootMidi":60,"minorMidi":57,"notesDe":["C","D","E","F","G","A","H"],"notesIntl":["C","D","E","F","G","A","B"],"enharmonicDe":"","enharmonicEn":"","accDe":"Keine Kreuz- oder Be-Vorzeichen (nur weiße Tasten am Klavier)","accEn":"No sharps or flats (white keys only)","trickDe":"12-Uhr-Nullpunkt des Zirkels: Alle Stammton-Intervalle bilden den Ausgangspunkt für jede andere Tonart.","trickEn":"12 o'clock anchor of the wheel: pure natural pitches with zero accidentals.","vibeDe":"Offen, neutral, ideal für Einstieg, Chor & klassische Etüden.","vibeEn":"Clear, neutral reference key for piano, vocals & sight-reading."},{"idx":1,"rootKey":"G","sigShort":"1♯","sigDe":"1 Kreuz (♯)","sigEn":"1 Sharp (♯)","wheelMajorDe":"G","wheelMajorIntl":"G","wheelMinorDe":"e","wheelMinorIntl":"Em","minorDe":"e-Moll","minorIntl":"E-Moll","minorEn":"E Minor","rootMidi":55,"minorMidi":64,"notesDe":["G","A","H","C","D","E","Fis"],"notesIntl":["G","A","B","C","D","E","F#"],"enharmonicDe":"","enharmonicEn":"","accDe":"1♯: fis (Leitton zu G)","accEn":"1♯: F♯ (leading tone to G)","trickDe":"Letztes Kreuz (fis) + 1 Halbton nach oben = G-Dur.","trickEn":"Last sharp (F♯) + one semitone up = G Major.","vibeDe":"Beliebt auf Akustikgitarre, Streichern & im Folk/Pop.","vibeEn":"Open & resonant for acoustic guitar, strings & folk/pop."},{"idx":2,"rootKey":"D","sigShort":"2♯","sigDe":"2 Kreuze (♯)","sigEn":"2 Sharps (♯)","wheelMajorDe":"D","wheelMajorIntl":"D","wheelMinorDe":"h","wheelMinorIntl":"Bm","minorDe":"h-Moll","minorIntl":"B-Moll","minorEn":"B Minor","rootMidi":62,"minorMidi":59,"notesDe":["D","E","Fis","G","A","H","Cis"],"notesIntl":["D","E","F#","G","A","B","C#"],"enharmonicDe":"","enharmonicEn":"","accDe":"2♯: fis, cis","accEn":"2♯: F♯, C♯","trickDe":"Das letzte Kreuz ist cis → einen Halbton höher liegt D-Dur.","trickEn":"Last sharp is C♯ → one semitone higher sits D Major.","vibeDe":"Strahlende Streicher-, Rock- & Festmusik-Tonart.","vibeEn":"Bright string, rock & celebratory orchestral key."},{"idx":3,"rootKey":"A","sigShort":"3♯","sigDe":"3 Kreuze (♯)","sigEn":"3 Sharps (♯)","wheelMajorDe":"A","wheelMajorIntl":"A","wheelMinorDe":"fis","wheelMinorIntl":"F#m","minorDe":"fis-Moll","minorIntl":"F#-Moll","minorEn":"F♯ Minor","rootMidi":57,"minorMidi":54,"notesDe":["A","H","Cis","D","E","Fis","Gis"],"notesIntl":["A","B","C#","D","E","F#","G#"],"enharmonicDe":"","enharmonicEn":"","accDe":"3♯: fis, cis, gis","accEn":"3♯: F♯, C♯, G♯","trickDe":"Letztes Kreuz = gis → Halbton höher = A-Dur.","trickEn":"Last sharp = G♯ → semitone up = A Major.","vibeDe":"Warm & brillant auf Gitarre, Violine und Gesangsstimmen.","vibeEn":"Warm, radiant key for guitar riffs & soaring vocals."},{"idx":4,"rootKey":"E","sigShort":"4♯","sigDe":"4 Kreuze (♯)","sigEn":"4 Sharps (♯)","wheelMajorDe":"E","wheelMajorIntl":"E","wheelMinorDe":"cis","wheelMinorIntl":"C#m","minorDe":"cis-Moll","minorIntl":"C#-Moll","minorEn":"C♯ Minor","rootMidi":64,"minorMidi":61,"notesDe":["E","Fis","Gis","A","H","Cis","Dis"],"notesIntl":["E","F#","G#","A","B","C#","D#"],"enharmonicDe":"","enharmonicEn":"","accDe":"4♯: fis, cis, gis, dis","accEn":"4♯: F♯, C♯, G♯, D♯","trickDe":"Letztes Kreuz = dis → Halbton höher = E-Dur.","trickEn":"Last sharp = D♯ → semitone up = E Major.","vibeDe":"Kräftige Gitarren- & Blues/Rock-Heimat (tiefe leere E-Saite).","vibeEn":"Classic electric guitar, blues & rock territory."},{"idx":5,"rootKey":"B","sigShort":"5♯","sigDe":"5 Kreuze (♯) / 7♭","sigEn":"5 Sharps (♯) / 7♭","wheelMajorDe":"H","wheelMajorIntl":"B","wheelMinorDe":"gis","wheelMinorIntl":"G#m","minorDe":"gis-Moll","minorIntl":"G#-Moll","minorEn":"G♯ Minor","rootMidi":59,"minorMidi":56,"notesDe":["H","Cis","Dis","E","Fis","Gis","Ais"],"notesIntl":["B","C#","D#","E","F#","G#","A#"],"enharmonicDe":"Enharmonisch: Ces-Dur (7♭) / as-Moll","enharmonicEn":"Enharmonic: C♭ Major (7♭) / A♭ Minor","accDe":"5♯: fis, cis, gis, dis, ais","accEn":"5♯: F♯, C♯, G♯, D♯, A♯","trickDe":"Letztes Kreuz = ais → Halbton höher = H-Dur (Intl: B Major).","trickEn":"Last sharp = A♯ → semitone up = B Major.","vibeDe":"Nutzt am Klavier alle 5 schwarzen Tasten – überraschend griffig!","vibeEn":"Fits the hand naturally at the piano (uses all 5 black keys)."},{"idx":6,"rootKey":"F#","sigShort":"6♯/♭","sigDe":"6 Kreuze / 6 Be","sigEn":"6 Sharps / 6 Flats","wheelMajorDe":"Fis/Ges","wheelMajorIntl":"F#/Gb","wheelMinorDe":"dis/es","wheelMinorIntl":"D#m/Ebm","minorDe":"dis- / es-Moll","minorIntl":"D#- / Eb-Moll","minorEn":"D♯ / E♭ Minor","rootMidi":54,"minorMidi":63,"notesDe":["Fis","Gis","Ais","H","Cis","Dis","Eis"],"notesIntl":["F#","G#","A#","B","C#","D#","E#"],"enharmonicDe":"6-Uhr-Brücke: Fis-Dur (6♯) klingt exakt wie Ges-Dur (6♭: Ges–As–B–Ces–Des–Es–F).","enharmonicEn":"6 o'clock enharmonic bridge: F♯ Major (6♯) sounds identical to G♭ Major (6♭: G♭–A♭–B♭–C♭–D♭–E♭–F).","accDe":"6♯: fis, cis, gis, dis, ais, eis  (bzw. 6♭: b, es, as, des, ges, ces)","accEn":"6♯: F♯, C♯, G♯, D♯, A♯, E♯  (or 6♭: B♭, E♭, A♭, D♭, G♭, C♭)","trickDe":"Direkt gegenüber von C-Dur (Tritonus-Gegenpol!): Ab hier sind Be-Vorzeichen im Alltag meist bequemer zu lesen.","trickEn":"Directly opposite C Major (Tritone Pole!): beyond this point flat spellings are usually easier to read.","vibeDe":"Schillernder, schwebender Klang (viele Soul-, Gospel- & Impressionismus-Stücke).","vibeEn":"Lush, shimmering color heard in gospel, R&B & impressionism."},{"idx":7,"rootKey":"Db","sigShort":"5♭","sigDe":"5 Be (♭) / 7♯","sigEn":"5 Flats (♭) / 7♯","wheelMajorDe":"Des","wheelMajorIntl":"Db","wheelMinorDe":"b","wheelMinorIntl":"Bbm","minorDe":"b-Moll","minorIntl":"Bb-Moll","minorEn":"B♭ Minor","rootMidi":61,"minorMidi":58,"notesDe":["Des","Es","F","Ges","As","B","C"],"notesIntl":["Db","Eb","F","Gb","Ab","Bb","C"],"enharmonicDe":"Enharmonisch: Cis-Dur (7♯) / ais-Moll","enharmonicEn":"Enharmonic: C♯ Major (7♯) / A♯ Minor","accDe":"5♭: b, es, as, des, ges","accEn":"5♭: B♭, E♭, A♭, D♭, G♭","trickDe":"Das vorletzte Be heißt des → Des-Dur!","trickEn":"Second-to-last flat is D♭ → D♭ Major!","vibeDe":"Samtig-warme Klangfarbe; Favorit für Jazzballaden & romantisches Klavier.","vibeEn":"Velvety, romantic tone loved by jazz pianists & ballad singers."},{"idx":8,"rootKey":"Ab","sigShort":"4♭","sigDe":"4 Be (♭)","sigEn":"4 Flats (♭)","wheelMajorDe":"As","wheelMajorIntl":"Ab","wheelMinorDe":"f","wheelMinorIntl":"Fm","minorDe":"f-Moll","minorIntl":"F-Moll","minorEn":"F Minor","rootMidi":56,"minorMidi":53,"notesDe":["As","B","C","Des","Es","F","G"],"notesIntl":["Ab","Bb","C","Db","Eb","F","G"],"enharmonicDe":"","enharmonicEn":"","accDe":"4♭: b, es, as, des","accEn":"4♭: B♭, E♭, A♭, D♭","trickDe":"Vorletztes Be = as → As-Dur.","trickEn":"Second-to-last flat = A♭ → A♭ Major.","vibeDe":"Weich & kraftvoll zugleich – Standard für Jazz-Standards & Bläser.","vibeEn":"Smooth & rich — a staple of jazz standards, soul & wind bands."},{"idx":9,"rootKey":"Eb","sigShort":"3♭","sigDe":"3 Be (♭)","sigEn":"3 Flats (♭)","wheelMajorDe":"Es","wheelMajorIntl":"Eb","wheelMinorDe":"c","wheelMinorIntl":"Cm","minorDe":"c-Moll","minorIntl":"C-Moll","minorEn":"C Minor","rootMidi":63,"minorMidi":60,"notesDe":["Es","F","G","As","B","C","D"],"notesIntl":["Eb","F","G","Ab","Bb","C","D"],"enharmonicDe":"","enharmonicEn":"","accDe":"3♭: b, es, as","accEn":"3♭: B♭, E♭, A♭","trickDe":"Vorletztes Be = es → Es-Dur.","trickEn":"Second-to-last flat = E♭ → E♭ Major.","vibeDe":"Heroisch-edel (Beethoven Eroica), Heimat für Altsaxophon & Horn.","vibeEn":"Noble, resonant key for brass, alto sax & orchestral drama."},{"idx":10,"rootKey":"Bb","sigShort":"2♭","sigDe":"2 Be (♭)","sigEn":"2 Flats (♭)","wheelMajorDe":"B","wheelMajorIntl":"Bb","wheelMinorDe":"g","wheelMinorIntl":"Gm","minorDe":"g-Moll","minorIntl":"G-Moll","minorEn":"G Minor","rootMidi":58,"minorMidi":55,"notesDe":["B","C","D","Es","F","G","A"],"notesIntl":["Bb","C","D","Eb","F","G","A"],"enharmonicDe":"","enharmonicEn":"","accDe":"2♭: b, es","accEn":"2♭: B♭, E♭","trickDe":"Vorletztes Be = b (Intl: Bb) → B-Dur (Bb Major).","trickEn":"Second-to-last flat = B♭ → B♭ Major.","vibeDe":"Die Top-Tonart für Bigband, Trompete, Klarinette & Modern Jazz.","vibeEn":"First-call key for big band, trumpet, clarinet & modern jazz."},{"idx":11,"rootKey":"F","sigShort":"1♭","sigDe":"1 Be (♭)","sigEn":"1 Flat (♭)","wheelMajorDe":"F","wheelMajorIntl":"F","wheelMinorDe":"d","wheelMinorIntl":"Dm","minorDe":"d-Moll","minorIntl":"D-Moll","minorEn":"D Minor","rootMidi":53,"minorMidi":62,"notesDe":["F","G","A","B","C","D","E"],"notesIntl":["F","G","A","Bb","C","D","E"],"enharmonicDe":"","enharmonicEn":"","accDe":"1♭: b (das H wird um einen Halbton zu B erniedrigt)","accEn":"1♭: B♭ (B natural lowered to B♭)","trickDe":"Merksatz für die einzige Tonart mit 1♭: Ein einzelnes Be ergibt stets F-Dur.","trickEn":"Only one flat to memorize solo: a single B♭ always means F Major.","vibeDe":"Warm-pastoral; sehr beliebt für Chöre, Hörner & Akustik-Balladen.","vibeEn":"Warm, pastoral key favored by choirs, horns & folk ballads."}];
const MUSICAL_FORM_EXAMPLES = {"binary":["A","B:end"],"ternary":["A","B","A"],"strophic":["A","A","A"],"through":["A","B","C","D"],"aaba":["A","A","B","A"],"bar":["A","A","B:end"],"rondo":["A","B","A","C","A"],"variations":["A","A′","A″"]};
const BLUES_FORM_BARS = ["I","I","I","I","IV","IV","I","I","V","IV","I","I"];
const SONATA_FORM_EXAMPLES = {"exposition":["1","→:G","2:G"],"development":["1′:Am","1′:Dm"],"recapitulation":["1","→:C","2:C"]};
const MUSICAL_GENRE_GROUPS = {"instruments":[{"key":"sonata","work":"W. A. Mozart · KV 304"},{"key":"quartet","work":"Joseph Haydn · op. 76, № 3"},{"key":"symphony","work":"Ludwig van Beethoven · op. 67"},{"key":"concerto","work":"W. A. Mozart · KV 488"}],"movement":[{"key":"march","lang":"de","work":"Johann Strauss I · Radetzky-Marsch"},{"key":"waltz","lang":"de","work":"Johann Strauss II · An der schönen blauen Donau"},{"key":"suite","work":"J. S. Bach · BWV 1007"}],"voices":[{"key":"lied","lang":"de","work":"Franz Schubert · Erlkönig"},{"key":"opera","lang":"de","work":"W. A. Mozart · Die Zauberflöte"},{"key":"oratorio","lang":"en","work":"G. F. Handel · Messiah","workDe":"G. F. Händel · Messiah"}],"texts":[{"key":"cantata","lang":"de","work":"J. S. Bach · Wachet auf, ruft uns die Stimme"},{"key":"mass","work":"J. S. Bach · BWV 232"},{"key":"requiem","work":"W. A. Mozart · Requiem KV 626"}]};
const MUSIC_HISTORY_PERIODS = [{"key":"medieval","years":"500–1400","composer":"Hildegard von Bingen","work":"Ave generosa"},{"key":"renaissance","years":"1400–1600","composer":"Josquin des Prez","work":"Ave Maria, virgo serena"},{"key":"baroque","years":"1600–1750","composer":"Antonio Vivaldi","work":"Le quattro stagioni"},{"key":"classical","years":"1750–1830","composer":"Wolfgang Amadeus Mozart","work":"Eine kleine Nachtmusik"},{"key":"romantic","years":"1800–1900","composer":"Frédéric Chopin","work":"Nocturne op. 9, № 2"},{"key":"modern","years":"1900–1945","composer":"Igor Stravinsky","composerDe":"Igor Strawinsky","work":"Le Sacre du printemps"},{"key":"contemporary","composer":"Steve Reich","work":"Music for 18 Musicians"}];
const RHYTHM_KNOWLEDGE_PATTERNS = {"meter-4-4":[[0,"accent"],[540,"tick"],[1080,"tick"],[1620,"tick"],[2160,"accent"],[2700,"tick"],[3240,"tick"],[3780,"tick"]],"meter-3-4":[[0,"accent"],[540,"tick"],[1080,"tick"],[1620,"accent"],[2160,"tick"],[2700,"tick"],[3240,"accent"],[3780,"tick"],[4320,"tick"]],"meter-6-8":[[0,"accent"],[260,"hat"],[520,"hat"],[780,"tick"],[1040,"hat"],[1300,"hat"],[1560,"accent"],[1820,"hat"],[2080,"hat"],[2340,"tick"],[2600,"hat"],[2860,"hat"]],"meter-5-4":[[0,"accent"],[500,"tick"],[1000,"tick"],[1500,"snare"],[2000,"tick"],[2500,"accent"],[3000,"tick"],[3500,"tick"],[4000,"snare"],[4500,"tick"]],"sub-quarter":[[0,"kick"],[0,"clave"],[600,"kick"],[600,"clave"],[1200,"kick"],[1200,"clave"],[1800,"kick"],[1800,"clave"]],"sub-eighth":[[0,"kick"],[0,"clave"],[300,"clave"],[600,"kick"],[600,"clave"],[900,"clave"],[1200,"kick"],[1200,"clave"],[1500,"clave"],[1800,"kick"],[1800,"clave"],[2100,"clave"]],"sub-triplet":[[0,"kick"],[0,"clave"],[200,"clave"],[400,"clave"],[600,"kick"],[600,"clave"],[800,"clave"],[1000,"clave"],[1200,"kick"],[1200,"clave"],[1400,"clave"],[1600,"clave"],[1800,"kick"],[1800,"clave"],[2000,"clave"],[2200,"clave"]],"sub-sixteenth":[[0,"kick"],[0,"clave"],[150,"clave"],[300,"clave"],[450,"clave"],[600,"kick"],[600,"clave"],[750,"clave"],[900,"clave"],[1050,"clave"],[1200,"kick"],[1200,"clave"],[1350,"clave"],[1500,"clave"],[1650,"clave"],[1800,"kick"],[1800,"clave"],[1950,"clave"],[2100,"clave"],[2250,"clave"]],"beat-march":[[0,"kick"],[0,"snare"],[0,"hat"],[550,"hat"],[1100,"kick"],[1100,"snare"],[1100,"hat"],[1650,"hat"],[2200,"kick"],[2200,"snare"],[2200,"hat"],[2750,"hat"],[3300,"kick"],[3300,"snare"],[3300,"hat"],[3850,"hat"]],"beat-backbeat":[[0,"kick"],[0,"hat"],[275,"hat"],[550,"snare"],[550,"hat"],[825,"hat"],[1100,"kick"],[1100,"hat"],[1375,"hat"],[1650,"snare"],[1650,"hat"],[1925,"hat"],[2200,"kick"],[2200,"hat"],[2475,"hat"],[2750,"snare"],[2750,"hat"],[3025,"hat"],[3300,"kick"],[3300,"hat"],[3575,"hat"],[3850,"snare"],[3850,"hat"],[4125,"hat"]],"beat-syncopation":[[0,"kick"],[0,"hat"],[275,"hat"],[550,"snare"],[825,"clave"],[825,"hat"],[1100,"hat"],[1375,"kick"],[1650,"snare"],[1925,"hat"],[2200,"kick"],[2200,"hat"],[2475,"hat"],[2750,"snare"],[3025,"clave"],[3025,"hat"],[3300,"hat"],[3575,"kick"],[3850,"snare"],[4125,"hat"]],"beat-swing":[[0,"kick"],[0,"hat"],[560,"snare"],[560,"hat"],[930,"hat"],[1120,"kick"],[1120,"hat"],[1680,"snare"],[1680,"hat"],[2050,"hat"],[2240,"kick"],[2240,"hat"],[2800,"snare"],[2800,"hat"],[3170,"hat"],[3360,"kick"],[3360,"hat"],[3920,"snare"],[3920,"hat"],[4290,"hat"]],"poly-3-2":[[0,"kick"],[0,"clave"],[600,"clave"],[900,"kick"],[1200,"clave"],[1800,"kick"],[1800,"clave"],[2400,"clave"],[2700,"kick"],[3000,"clave"]],"inst-kick":[[0,"kick"],[500,"kick"],[1000,"kick"],[1250,"kick"],[1500,"kick"]],"inst-snare":[[0,"snare"],[520,"snare"],[1040,"snare"],[1300,"snare"],[1430,"snare"],[1560,"snare"]],"inst-hat":[[0,"hat"],[150,"hat"],[300,"hat"],[450,"hat"],[600,"hat"],[750,"hat"],[900,"hat"],[1050,"hat"],[1200,"hat"],[1350,"hat"],[1500,"hat"],[1650,"hat"]],"inst-toms":[[0,"tom_high"],[260,"tom_high"],[520,"tom_mid"],[780,"tom_mid"],[1040,"tom_low"],[1380,"kick"]],"inst-conga":[[0,"conga_low"],[270,"conga_high"],[540,"conga_high"],[810,"conga_low"],[1080,"conga_high"],[1350,"conga_low"],[1620,"conga_high"],[1890,"conga_high"],[2160,"conga_low"],[2430,"conga_high"]],"inst-cajon":[[0,"cajon_bass",0.92],[250,"cajon_slap",0.42],[500,"cajon_slap",0.9],[750,"cajon_bass",0.72],[1000,"cajon_bass",0.92],[1250,"cajon_bass",0.78],[1500,"cajon_slap",0.92],[1750,"cajon_slap",0.45]],"inst-djembe-timpani":[[0,"djembe_bass",0.9],[220,"djembe_slap",0.78],[440,"djembe_slap",0.88],[660,"djembe_bass",0.85],[1020,"timpani_low",0.9],[1460,"timpani_high",0.86],[1900,"timpani_low",0.95]],"inst-clave":[[0,"clave"],[480,"clave"],[960,"clave"],[1600,"clave"],[1920,"clave"],[2560,"clave"],[3040,"clave"],[3520,"clave"],[4160,"clave"],[4480,"clave"]],"inst-shaker":[[0,"shaker"],[160,"shaker"],[320,"shaker"],[480,"shaker"],[640,"shaker"],[800,"shaker"],[960,"shaker"],[1120,"shaker"],[1280,"shaker"],[1440,"shaker"],[1600,"shaker"],[1760,"shaker"]],"inst-cowbell":[[0,"kick"],[0,"cowbell"],[520,"cowbell"],[780,"cowbell"],[1040,"kick"],[1040,"cowbell"],[1560,"cowbell"]],"band-groove":[[0,"kick"],[0,"hat"],[0,"shaker"],[260,"hat"],[260,"shaker"],[520,"snare"],[520,"hat"],[520,"shaker"],[780,"hat"],[780,"shaker"],[1040,"kick"],[1040,"hat"],[1040,"shaker"],[1300,"kick"],[1300,"hat"],[1300,"shaker"],[1560,"snare"],[1560,"hat"],[1560,"shaker"],[1820,"hat"],[1820,"shaker"],[2080,"kick"],[2080,"hat"],[2080,"shaker"],[2340,"hat"],[2340,"shaker"],[2600,"snare"],[2600,"hat"],[2600,"shaker"],[2860,"hat"],[2860,"shaker"]],"kodaly-phrase":[[0,"kick"],[0,"clave"],[600,"kick"],[600,"clave"],[900,"clave"],[1200,"kick"],[1200,"clave"],[1350,"clave"],[1500,"clave"],[1650,"clave"],[1800,"kick"],[1800,"clave"],[2400,"kick"],[2400,"clave"],[3000,"kick"],[3000,"clave"],[3300,"clave"],[3600,"kick"],[3600,"clave"],[3750,"clave"],[3900,"clave"],[4050,"clave"],[4200,"kick"],[4200,"clave"]]};
const INTERVAL_ENCYCLOPEDIA = [{"key":"P1","symbol":"P1","name":"Reine Prime","semitones":0,"ratio":"1 : 1","ratioExplain":"1 : 1 bedeutet: Beide Töne schwingen exakt gleich schnell. Während Ton 1 eine Schwingung macht, macht auch Ton 2 genau eine Schwingung – es ist derselbe Ton.","category":"pure","mood":"Vollkommene Verschmelzung, Ruhepunkt, Identität","physics":"Beide Töne haben exakt dieselbe Frequenz (z. B. 261,6 Hz und 261,6 Hz). Die Schallwellen liegen deckungsgleich übereinander.","songsAsc":"„One Note Samba“ (Strophenmelodie auf einem Ton), Anfang von „Thank You for the Music“ (ABBA – erste zwei Silben)","songsDesc":"Jeder wiederholte Ton in Rhythmus-Hooks (z. B. „Poker Face“ – Lady Gaga im Intro)"},{"key":"m2","symbol":"m2","name":"Kleine Sekunde","semitones":1,"ratio":"16 : 15","ratioExplain":"16 : 15 bedeutet: Der höhere Ton schwingt nur minimal schneller als der tiefere. Erst nach 16 Schwingungen des höheren (bzw. 15 des tieferen) treffen sich ihre Wellenberge wieder – dazwischen reiben sie sich stark im Ohr.","category":"tension","mood":"Hochgradig gespannt, lauernd, geheimnisvoll oder drängend (Leitton!)","physics":"Erst nach 16 Schwingungen des oberen Tons treffen die Wellen wieder zusammen. Im Ohr liegen beide Töne so nah beieinander, dass eine deutliche akustische Reibung (Rauigkeit) entsteht.","songsAsc":"„Der weiße Hai“ (Jaws-Thema: Dü-düm…), „Pink Panther“ (Auftakt), „Für Elise“ (als Wechselnote E–Dis–E)","songsDesc":"„Für Elise“ (Beethoven – die ersten zwei Töne E → Dis), „Joy to the World“ (erster Schritt abwärts)"},{"key":"M2","symbol":"M2","name":"Große Sekunde","semitones":2,"ratio":"9 : 8","ratioExplain":"9 : 8 bedeutet: Auf 8 Schwingungen des tieferen Tons kommen genau 9 Schwingungen des höheren Tons. Das ist noch nah beieinander, klingt aber schon wie ein klarer, offener Melodieschritt.","category":"major","mood":"Natürlicher Gehschritt, erzählerisch, offen, der Beginn einer Melodie","physics":"Das Verhältnis 9:8 entsteht, wenn man zwei reine Quinten übereinanderschichtet und eine Oktave abzieht. Es klingt wie eine sanfte Bewegung weg vom Grundton.","songsAsc":"„Happy Birthday“ (zweiter auf dritten Ton: „Hap-py BIRTH-day“), „Stille Nacht“, „Alle meine Entchen“ (C → D)","songsDesc":"„Yesterday“ (The Beatles – „Yes-ter-day“), „Mary Had a Little Lamb“"},{"key":"m3","symbol":"m3","name":"Kleine Terz","semitones":3,"ratio":"6 : 5","ratioExplain":"6 : 5 bedeutet: Während der tiefere Ton 5-mal schwingt, schwingt der höhere Ton 6-mal. Ein einfaches, regelmäßiges Verhältnis, das unserem Ohr weich und harmonisch erscheint.","category":"minor","mood":"Nachdenklich, warm, melancholisch, aber auch erdig und intim","physics":"Mit 6:5 ist das Verhältnis noch sehr glatt (Konsonanz), liegt aber tiefer als die große Terz – das Grundrezept für jeden Moll-Akkord.","songsAsc":"„Seven Nation Army“ (The White Stripes – erster Sprung im Bass-Riff), „Greensleeves“, „Smoke on the Water“ (erster Schritt)","songsDesc":"„Kuckucksruf“ im Wald (und „Kuckuck, Kuckuck, ruft’s aus dem Wald“), „Hey Jude“ (The Beatles – „Hey Jude“)"},{"key":"M3","symbol":"M3","name":"Große Terz","semitones":4,"ratio":"5 : 4","ratioExplain":"5 : 4 bedeutet: Auf 4 Wellen des tieferen Tons passen genau 5 Wellen des höheren Tons. Weil die Zahlen 5 und 4 so klein sind, verschmelzen beide Töne zu einem warmen, strahlenden Dur-Klang.","category":"major","mood":"Strahlend, freundlich, warm, zuversichtlich (das Herz jedes Dur-Akkords)","physics":"Das Verhältnis 5:4 taucht bereits als 5. Ton ganz von selbst in der natürlichen Obertonreihe jedes gesungenen oder gezupften Tons auf.","songsAsc":"„Oh When the Saints“, „Morning Has Broken“ (Cat Stevens), „Kumbaya“","songsDesc":"„Summertime“ (Gershwin), „Swing Low, Sweet Chariot“, Schicksalssinfonie (Beethoven – 5. Sinfonie)"},{"key":"P4","symbol":"P4","name":"Reine Quarte","semitones":5,"ratio":"4 : 3","ratioExplain":"4 : 3 bedeutet: Während der tiefere Ton 3 Schwingungen macht, schafft der höhere Ton genau 4. Schon nach jedem 3. Wellenberg treffen sich beide Wellen wieder am selben Punkt!","category":"pure","mood":"Aufrufend, feierlich, fanfarenartig, offen","physics":"Als Umkehrung der Quinte in die Oktave hat die Quarte das sehr glatte Verhältnis 4:3. Allein gespielt wirkt sie extrem stabil, über einem Bass kann sie aber nach Auflösung in die Terz verlangen.","songsAsc":"„Treulich geführt“ (Brautchor, Wagner), „Harry Potter“ (Hedwig’s Theme – erster Sprung), „Amazing Grace“","songsDesc":"„Eine kleine Nachtmusik“ (Mozart – erstes Intervall), „Oh Come, All Ye Faithful“"},{"key":"TT","symbol":"TT","name":"Tritonus (überm. Quarte / verm. Quinte)","semitones":6,"ratio":"ca. 45 : 32","ratioExplain":"45 : 32 bedeutet: Die beiden Wellen finden fast keinen gemeinsamen Rhythmus – erst nach 32 bzw. 45 Schwingungen treffen sie wieder aufeinander. Unser Ohr hört dieses ständige Gegeneinanderlaufen als knisternde Spannung!","category":"tension","mood":"Schwebend, mysteriös, elektrisierend, unaufgelöst","physics":"Teilt die Oktave auf dem Klavier genau in der Mitte (6 Halbtöne). Da die Wellen kein einfaches gemeinsames Vielfaches haben, entsteht eine markante Reibung, die im Dominantseptakkord (V7) als Motor der Musik dient.","songsAsc":"„Die Simpsons“ (Titelmelodie: „The Simp-sons“), „Maria“ (West Side Story)","songsDesc":"„Black Sabbath“ (Intro-Riff), „YYZ“ (Rush)"},{"key":"P5","symbol":"P5","name":"Reine Quinte","semitones":7,"ratio":"3 : 2","ratioExplain":"3 : 2 bedeutet: Der höhere Ton schwingt genau anderthalbmal (1,5x) so schnell wie der Grundton. Auf 2 lange Wellen unten passen exakt 3 kürzere Wellen oben – deshalb klingt die Quinte so felsenfest und rein!","category":"pure","mood":"Heroisch, kraftvoll, geerdet, kristallklar (die Basis für Powerchords)","physics":"Nach der Oktave das einfachste Zahlenverhältnis überhaupt (3:2). Der obere Ton schwingt genau 1,5-mal so schnell wie der Grundton – deshalb klingen selbst verzerrte E-Gitarren mit Quinten (Powerchords) sauber.","songsAsc":"„Star Wars“ (Main Theme), „Twinkle, Twinkle, Little Star“ (Morgen kommt der Weihnachtsmann), „Also sprach Zarathustra“","songsDesc":"„Familie Feuerstein“ (Flintstones), „Game of Thrones“ (Titelmelodie – erster Sprung abwärts)"},{"key":"m6","symbol":"m6","name":"Kleine Sexte","semitones":8,"ratio":"8 : 5","ratioExplain":"8 : 5 bedeutet: Auf 5 Schwingungen des Grundtons kommen 8 Schwingungen des oberen Tons. Das Muster ist weich, weit gespannt und hat eine leicht sehnsüchtige Färbung.","category":"minor","mood":"Sehnsüchtig, dramatisch, bittersüß, filmisch-romantisch","physics":"Die Umkehrung der großen Terz (8:5). Sie verbindet weiten melodischen Raum mit einer weichen Moll-Färbung.","songsAsc":"„The Entertainer“ (Scott Joplin – nach dem Auftakt), „In My Life“ (The Beatles – Gitarren-Intro)","songsDesc":"„Love Story“ (Filmmelodie: Where Do I Begin)"},{"key":"M6","symbol":"M6","name":"Große Sexte","semitones":9,"ratio":"5 : 3","ratioExplain":"5 : 3 bedeutet: Während der tiefere Ton 3-mal schwingt, schwingt der höhere Ton 5-mal. Durch die kleinen Zahlen 5 und 3 klingt dieses große Intervall besonders warm, rund und freundlich.","category":"major","mood":"Schwungvoll, warmherzig, pastoral, einladend","physics":"Das Verhältnis 5:3 ist eng mit der kleinen Terz verwandt und klingt sehr weich und gesanglich.","songsAsc":"„My Bonnie Lies Over the Ocean“, Nocturne Es-Dur op. 9 Nr. 2 (Chopin – Anfang), „Dashing Through the Snow“ (Jingle Bells)","songsDesc":"„Music of the Night“ (Phantom der Oper), „Man in the Mirror“ (Michael Jackson – „I’m gonna make a change“)"},{"key":"m7","symbol":"m7","name":"Kleine Septime","semitones":10,"ratio":"16 : 9","ratioExplain":"16 : 9 (in der Naturtonreihe auch 7 : 4) bedeutet: Der obere Ton ist schon fast bei der doppelten Geschwindigkeit der Oktave (18:9 wäre 2:1), bleibt aber knapp darunter. Das sorgt für den typisch lässigen Blues- und Soul-Zug.","category":"tension","mood":"Bluesig, lässig, soulvoll, mit sanftem Zug nach unten","physics":"In der Naturtonreihe erscheint die Naturseptime sogar im Verhältnis 7:4. Sie nimmt der Musik die Strenge und gibt Blues, Funk und Jazz ihren entspannten Groove.","songsAsc":"„The Winner Takes It All“ (ABBA), „Somewhere“ (West Side Story – „There’s a place for us“), „Star Trek“ (Original-Thema)","songsDesc":"„Watermelon Man“ (Herbie Hancock)"},{"key":"M7","symbol":"M7","name":"Große Septime","semitones":11,"ratio":"15 : 8","ratioExplain":"15 : 8 bedeutet: Es fehlt nur noch ein winziger Schritt bis zu 16 : 8 (also 2 : 1, der Oktave!). Weil beide Töne fast – aber eben noch nicht ganz – im Oktav-Gleichtakt schwingen, entsteht eine feine, schillernde Reibung.","category":"tension","mood":"Träumerisch-schwebend (im Maj7-Akkord) oder spitz-reibend (isoliert)","physics":"Nur einen Halbton unter der Oktave (15:8). Allein gespielt reibt sie stark, aber eingebettet in einen Dur-Dreiklang (Cmaj7) klingt sie wie schwerelose Lounge- oder Filmmusik.","songsAsc":"„Take On Me“ (a-ha – im Refrain), „Superman“ (Zwischenteil)","songsDesc":"„I Love You“ (Cole Porter)"},{"key":"P8","symbol":"P8","name":"Reine Oktave","semitones":12,"ratio":"2 : 1","ratioExplain":"2 : 1 bedeutet: Der höhere Ton schwingt exakt doppelt so schnell wie der Grundton (seine Wellenlänge ist genau halb so lang). Auf jede lange Welle passen genau 2 kurze Wellen – sie verschmelzen fast wie ein einziger Ton!","category":"pure","mood":"Weite, Glanz, Abrundung – derselbe Ton auf einer höheren Ebene","physics":"Exakt doppelte Frequenz (2:1). Wenn Männer mit Frauen oder Kindern ein Lied „gemeinsam“ singen, singen sie meist automatisch im Oktavabstand.","songsAsc":"„Somewhere Over the Rainbow“ (Der Zauberer von Oz), „Singin’ in the Rain“","songsDesc":"„Willow Weep for Me“"},{"key":"m9","symbol":"m9","name":"Kleine None","semitones":13,"ratio":"32 : 15","ratioExplain":"32 : 15 bedeutet: Der obere Ton schwingt etwas mehr als doppelt so schnell wie der Grundton (Oktave + kleine Sekunde). Das sperrige Zahlenverhältnis sorgt für eine dramatische, feurige Spannung.","category":"tension","mood":"Exotisch, dramatisch, hochgespannt (Flamenco- & Jazz-Spannung)","physics":"Eine Oktave plus eine kleine Sekunde. Durch den großen Abstand klingt sie etwas offener als die enge kleine Sekunde, behält aber ihre dunkle Schärfe.","songsAsc":"Alterierte Jazz-Dominanten (V7♭9) und Flamenco-Gitarrenläufe","songsDesc":"Dramatische Filmmusik-Akzente"},{"key":"M9","symbol":"M9","name":"Große None","semitones":14,"ratio":"9 : 4","ratioExplain":"9 : 4 bedeutet: Während der tiefe Grundton 4-mal schwingt, macht der hohe Ton 9 Schwingungen (mehr als doppelt so schnell). Das ergibt einen sehr offenen, edlen und schwebenden Klang.","category":"major","mood":"Luftig, modern, schwebend-edel (Pop- & Neo-Soul-Farbe)","physics":"Eine Oktave plus eine große Sekunde (oder zwei reine Quinten übereinander: C → G → D). Verleiht Akkorden (Add9 / Maj9) einen schimmernden, weiten Klang.","songsAsc":"„Every Breath You Take“ (The Police – das Gitarren-Arpeggio nutzt genau diese überstreckte None!)","songsDesc":"Moderne Pop- und R&B-Klavier-Voicings"}];
const CADENCE_ENCYCLOPEDIA = [{"id":"authentic","category":"classic","name":"Die Klassische Vollkadenz","formula":"I – IV – V – I","tag":"Basis & Anker","tagClass":"tag-sage","bars":["I","IV","V","I"],"whyItWorks":"Sie erzählt eine komplette Kurzgeschichte in vier Takten: **I (Tonika)** stellt das Zuhause vor. **IV (Subdominante)** öffnet die Tür und bricht auf. **V (Dominante)** erzeugt maximale Spannung durch den Leitton, und **I** löst diese Spannung befriedigend auf.","songs":["„Twist and Shout“ – The Beatles (I – IV – V)","„La Bamba“ – Ritchie Valens","„Three Little Birds“ – Bob Marley","Fast jedes klassische Kinder- und Volkslied"]},{"id":"plagal-amen","category":"classic","name":"Die Plagalkadenz („Amen-Schluss“)","formula":"I – IV – I","tag":"Warm & Erhaben","tagClass":"tag-sage","bars":["I","IV","I"],"whyItWorks":"Im Gegensatz zur spannungsreichen Dominante (**V**) fehlt der **IV** der scharfe Leitton zur Tonika. Deshalb wirkt der Übergang **IV → I** nicht dramatisch zugespitzt, sondern weich, tröstlich und fast feierlich – klassisch bekannt als das „Amen“ am Ende von Chorälen.","songs":["„Hey Jude“ – The Beatles (langes „Na-na-na“-Outro mit ♭VII–IV–I)","„Let It Be“ – The Beatles (Zwischenspiel F–C)","Traditionelle Gospel- und Kirchenschlüsse („Amen“)"]},{"id":"half-cadence","category":"classic","name":"Der Halbschluss (Offene Frage)","formula":"I – IV – ii – V","tag":"Spannungsbogen","tagClass":"tag-peach","bars":["I","IV","ii","V"],"whyItWorks":"Eine Phrase, die mitten auf der **Dominante (V)** stehen bleibt, wirkt wie ein Doppelpunkt in einem Satz: „…⁠und gleich passiert es!“ Im Vers oder in der Pre-Chorus-Sektion sorgt der Halbschluss dafür, dass der Einstieg in den Refrain auf **I** wie eine Befreiung knallt.","songs":["Klassische Sonaten-Hauptsätze (Mozart, Haydn)","Fast jeder Pop-Pre-Chorus vor dem großen Refrain-Drop","„Ode an die Freude“ – Ludwig van Beethoven (Ende der ersten Zeile)"]},{"id":"pachelbel","category":"classic","name":"Die Pachelbel-Sequenz","formula":"I – V – vi – iii – IV – I – IV – V","tag":"Barock bis Pop","tagClass":"tag-lilac","bars":["I","V","vi","iii","IV","I","IV","V"],"stepMs":1500,"chordDur":1.38,"whyItWorks":"Eine geniale Basslinie aus der Zeit um 1700: Der Bass fällt abwechselnd eine Quarte und steigt eine Sekunde (**C → G → A → E → F → C**), bevor **F → G** zurück zur Tonika führt. Jeder Schritt verzahnt sich nahtlos mit dem nächsten, sodass die ganze Kette aus acht Akkorden gleichzeitig beruhigend und endlos vorwärtstreibend klingt.","songs":["„Kanon in D“ – Johann Pachelbel","„Basket Case“ – Green Day","„Memories“ – Maroon 5","„Go West“ – Village People / Pet Shop Boys"]},{"id":"pop4","category":"pop","name":"Die „4-Chords“ Pop-Hymne","formula":"I – V – vi – IV","tag":"Pop-Klassiker","tagClass":"tag-peach","bars":["I","V","vi","IV"],"whyItWorks":"Die wohl erfolgreichste Akkordfolge der letzten 50 Jahre! Der Trick: In der Mitte steckt ein **Trugschluss (V → vi)**, der für Herzschmerz und Emotion sorgt. Und weil sie auf der offenen **IV** endet statt auf der **I**, kommt sie nie ganz zur Ruhe – man will den Refrain endlos im Loop hören.","songs":["„Let It Be“ – The Beatles (Strophe)","„Someone Like You“ – Adele (Refrain)","„With or Without You“ – U2","„No Woman, No Cry“ – Bob Marley","„Don’t Stop Believin’“ – Journey"]},{"id":"doowop","category":"pop","name":"Die 50s / Soul-Progression","formula":"I – vi – IV – V","tag":"Soul & Retro","tagClass":"tag-lilac","bars":["I","vi","IV","V"],"whyItWorks":"Von der strahlenden Tonika (**I**) gleitet man sanft in die verwandte Moll-Parallele (**vi**) – beide teilen sich zwei von drei Tönen! Danach baut sich über **IV** und **V** ein unwiderstehlicher Sog zurück zum Anfang auf.","songs":["„Stand By Me“ – Ben E. King","„Every Breath You Take“ – The Police","„Unchained Melody“ – The Righteous Brothers","„Happiness Is a Warm Gun“ – The Beatles (Outro)"]},{"id":"sad-pop","category":"pop","name":"Die emotionale Moll-Start-Folge","formula":"vi – IV – I – V","tag":"Melancholie & Power","tagClass":"tag-lilac","bars":["vi","IV","I","V"],"whyItWorks":"Spannend: Es sind exakt dieselben vier Akkorde wie bei „I – V – vi – IV“ – aber die Schleife beginnt auf der **Moll-Parallele (vi)**. Dadurch wechselt die Grundstimmung sofort von strahlendem Optimismus zu nachdenklicher Sehnsucht, obwohl sich über die **I** und **V** wieder gewaltige Energie aufbaut.","songs":["„Zombie“ – The Cranberries (Em – C – G – D)","„Save Tonight“ – Eagle-Eye Cherry","„Numb“ – Linkin Park","„Despacito“ – Luis Fonsi"]},{"id":"minor-plagal","category":"pop","name":"Die nostalgische Moll-Subdominante","formula":"I – IV – iv – I","tag":"Bittersüß & Hollywood","tagClass":"tag-peach","bars":["I","IV","iv","I"],"whyItWorks":"Einer der rührendsten Tricks der Harmonielehre: Erst geht es optimistisch zur **IV (F-Dur)**, doch dann färbt sich genau dieser Akkord überraschend zu **iv (F-Moll)** um – man spricht von *Modal Interchange* (Ausleihe aus C-Moll). Dabei sinkt der Ton **A** um einen Halbton auf **As** und zieht zärtlich zurück zum **G** der Tonika.","songs":["„In My Life“ – The Beatles","„Don’t Look Back in Anger“ – Oasis (Pre-Chorus F → Fm → C)","„Wake Me Up When September Ends“ – Green Day","Klassische Disney-Balladen & alte Filmabspänne"]},{"id":"creep-chromatic","category":"pop","name":"Die Chromatische Steigerung („Creep“)","formula":"I – III7 – IV – iv","tag":"Herzschmerz-Klassiker","tagClass":"tag-lilac","bars":["I","III7","IV","iv"],"whyItWorks":"Höre auf die versteckte innere Stimme: Im C-Dur (**I**) liegt das **G**, der ungewohnte Dur-Akkord **E7 (III7)** hebt es zum **Gis**, **F-Dur (IV)** steigt weiter zum **A**, und **F-Moll (iv)** lässt es wehmütig zum **As** sinken. Eine unauffällige Melodielinie (**G → Gis → A → As**) hält den ganzen Song emotional zusammen.","songs":["„Creep“ – Radiohead","„The Air That I Breathe“ – The Hollies","„Get Free“ – Lana Del Rey"]},{"id":"royal-road","category":"pop","name":"Die „Royal Road“ (Oudou Shinkou)","formula":"IV – V – iii – vi","tag":"J-Pop & Anime-Hymne","tagClass":"tag-sage","bars":["IV","V","iii","vi"],"whyItWorks":"In Japan gilt sie als Königsweg unter den Akkordfolgen: Sie startet gleich energiegeladen auf der **IV**, stürmt über die **V**, landet aber nicht auf der sicheren **I**, sondern gleitet schwebend durch **iii** und **vi**. Das verhindert endgültige Ruhe und erzeugt dieses typisch euphorisch-sehnsüchtige Gefühl moderner Soundtracks.","songs":["„Kimi wa Rock o Kikanai“ – Aimyon (J-Pop, Refrain)","„Never Gonna Give You Up“ – Rick Astley (Refrain)","Unzählige Anime-Openings & Nintendo-Soundtracks (z. B. Mario Kart / Zelda)"]},{"id":"sus4-resolve","category":"pop","name":"Die Vorhalt-Auflösung (sus4)","formula":"I – IV – Vsus4 – V – I","tag":"Elegante Spannung","tagClass":"tag-sage","bars":["I","IV","Vsus4","V","I"],"whyItWorks":"Bei **Vsus4** wird die große Terz des Dominantakkords (das **H** in G-Dur) kurz zurückgehalten und durch die Quarte (**C**) ersetzt. Dadurch entsteht eine schwebende, metallische Spannung, die sich im nächsten Schlag durch den winzigen Schritt **C → H** befreiend in die echte Dominante **V** und dann zur **I** entlädt.","songs":["„Crazy Little Thing Called Love“ – Queen","„Pinball Wizard“ – The Who"]},{"id":"deceptive","category":"epic","name":"Der Trugschluss","formula":"I – IV – V – vi","tag":"Emotionaler Twist","tagClass":"tag-lilac","bars":["I","IV","V","vi"],"whyItWorks":"Nach **I – IV – V** ist unser Gehirn zu 100 % darauf programmiert, den erlösenden Dur-Akkord (**I**) zu hören. Der Leitton löst sich zwar tatsächlich in den Grundton C auf – aber darunter legt der Bass ein **A** statt eines **C** (A-Moll statt C-Dur). Das Ergebnis: Ein überraschender, nachdenklicher Gänsehaut-Moment.","songs":["„Hallelujah“ – Leonard Cohen (an der Stelle „the minor fall, the major lift…“)","„Livin’ on a Prayer“ – Bon Jovi","Zahlreiche Filmmusik-Höhepunkte (Hans Zimmer, John Williams)"]},{"id":"mario-cadence","category":"epic","name":"Die „Mario-Kadenz“ (Siegesfanfare)","formula":"I – ♭VI – ♭VII – I","tag":"Videospiel & Fanfare","tagClass":"tag-peach","bars":["I","bVI","bVII","I"],"whyItWorks":"Hier tauchen mit **♭VI (As-Dur)** und **♭VII (B-Dur)** plötzlich zwei kräftige Dur-Akkorde aus der Moll-Welt auf. Wenn der Bass heroisch in Ganztonschritten aufwärts marschiert (**As → B → C**), entsteht sofort dieses triumphale Gefühl von Sieg, Abenteuer und Level-geschafft!","songs":["„Super Mario Bros.“ – Level-Clear-Fanfare (Nintendo)","„With a Little Help from My Friends“ – The Beatles / Joe Cocker (Schluss)","„P.S. I Love You“ – The Beatles & klassische Rock-Outros"]},{"id":"mixolydian-rock","category":"epic","name":"Die Stadion-Rock-Kadenz (Mixolydisch)","formula":"I – ♭VII – IV – I","tag":"Rock & Groove","tagClass":"tag-sage","bars":["I","bVII","IV","I"],"whyItWorks":"Kein spitzer Leitton, kein steifer Schulbuch-Schluss: Durch die **♭VII (B-Dur – mit b statt dem Leitton h)** bekommt C-Dur einen erdigen, rebellischen Rock-Charakter (mixolydische Skala). Von der **I** fällt man lässig einen Ganzton tiefer auf die **♭VII** und rollt über die **IV** wuchtig nach Hause.","songs":["„Sweet Child o’ Mine“ – Guns N’ Roses","„Sympathy for the Devil“ – The Rolling Stones","„Hey Jude“ – The Beatles (Refrain-Outro)","„Royals“ – Lorde"]},{"id":"andalusian","category":"epic","name":"Die Andalusische Kadenz","formula":"vi – V – IV – III7","tag":"Flamenco & Drama","tagClass":"tag-peach","bars":["vi","V","IV","III7"],"whyItWorks":"Seit Jahrhunderten der Inbegriff von Leidenschaft und Drama: Der Bass rutscht unaufhaltsam stufenweise bergab (**A → G → F → E**), bis der feurige Dur-Akkord **E7 (III7)** den Blick scharf nach oben reißt und den Kreislauf von vorn entfacht.","songs":["„Hit the Road Jack“ – Ray Charles","„Smooth Criminal“ – Michael Jackson","„Sultans of Swing“ – Dire Straits (Strophe)"]},{"id":"jazz251","category":"jazz","name":"Die ii–V–I-Verbindung","formula":"ii – V7 – I – I","tag":"Jazz & Groove","tagClass":"tag-sage","bars":["ii","V7","I","I"],"whyItWorks":"Im Jazz und Soul ersetzt die weiche Subdominantparallele (**ii**, in C-Dur: Dm) oft die normale IV. Von **ii** nach **V7** nach **I** fällt der Bass jeweils um eine reine Quinte nach unten (D → G → C) – die natürlichste Schwerkraftbewegung der westlichen Musik.","songs":["„Sunday Morning“ – Maroon 5 (das komplette Lied besteht fast nur aus ii – V7 – I!)","„Autumn Leaves“ – Jazz-Standard","„Fly Me to the Moon“ – Frank Sinatra"]},{"id":"jazz1625","category":"jazz","name":"Der Swing-Standard (I–vi–ii–V)","formula":"Imaj7 – vi – ii – V7 – Imaj7","tag":"Swing & Standards","tagClass":"tag-lilac","bars":["Imaj7","vi","ii","V7","Imaj7"],"whyItWorks":"Die erwachsene Jazz-Schwester der 50s-Progression: Die große Septime in **Imaj7 (Cmaj7)** veredelt das Zuhause mit einem schimmernden Glanz, bevor **vi → ii → V7** entlang des Quintenzirkels butterweich durch den Takt schwingt.","songs":["„I Got Rhythm“ – George Gershwin (Rhythm Changes)","„Blue Moon“ – Richard Rodgers","„Heart and Soul“ – Hoagy Carmichael"]},{"id":"tritonesub","category":"jazz","name":"Die Tritonussubstitution","formula":"ii – ♭II7 – I – I","tag":"Jazz-Geheimwaffe","tagClass":"tag-peach","bars":["ii","bII7","I","I"],"whyItWorks":"Warum darf man in C-Dur statt **G7 (V7)** einfach **Des7 (♭II7)** spielen? Weil beide Akkorde exakt denselben **Tritonus (F und H / Ces)** im Bauch tragen! Gleichzeitig gleitet der Bass nun butterweich in Halbtonschritten abwärts: **D → Des → C**.","songs":["„The Girl from Ipanema“ – Antônio Carlos Jobim","Typische Schlusswendungen in Lo-Fi Hip-Hop, Neo-Soul und Gospel"]},{"id":"blues12","category":"jazz","name":"Die Blues-Kadenz (Dominant-Blues)","formula":"I7 – IV7 – I7 – V7 – IV7 – I7","tag":"Blues & Rock’n’Roll","tagClass":"tag-peach","bars":["I7","IV7","I7","V7","IV7","I7"],"whyItWorks":"In der klassischen Harmonielehre trägt vor allem die V die Dominantseptime (**V7**). Der Blues wirft diese Regel über Bord und gibt allen drei Grundakkorden (**I7, IV7, V7**) diese raue, erdige Reibung zwischen großer Terz und kleiner Septime – daraus entsteht genau das unnachahmliche Blues-Gefühl.","songs":["„Johnny B. Goode“ – Chuck Berry","„Hound Dog“ – Elvis Presley","„Sweet Home Chicago“ – Robert Johnson / Blues Brothers"]}];
const CHORDS_ENCYCLOPEDIA = [{"id":"maj","family":"triad","tagClass":"tag-peach","badge":"Dreiklang • Stufe 1","formula":"1 – 3 – 5","name":"Dur-Dreiklang (C / Cmaj)","notesC":"C · E · G","structure":"große Terz (4 HT) + kleine Terz (3 HT)","character":"Hell, stabil, offen und ruhend. Der akustisch ausgewogenste Dreiklang, weil seine Töne direkt aus den ersten Obertönen (4:5:6) eines Grundtons stammen.","usage":"Heimathafen und Schlussakkord fast aller Dur-Stücke (Tonika I), strahlende Refrains, Hymnen und Volkslieder.","offsets":[0,4,7],"bassMidi":48},{"id":"min","family":"triad","tagClass":"tag-peach","badge":"Dreiklang • Stufe 1","formula":"1 – ♭3 – 5","name":"Moll-Dreiklang (Cm / Cmin)","notesC":"C · Es · G","structure":"kleine Terz (3 HT) + große Terz (4 HT)","character":"Warm, nachdenklich, sanft melancholisch oder ernst. Schon ein einziger Halbton tiefer auf der Terz dreht die gesamte Grundstimmung.","usage":"Tonika in Moll-Stücken (i) sowie die gefühlvolle Parallelstufe (vi) in unzähligen Pop-Balladen.","offsets":[0,3,7],"bassMidi":48},{"id":"dim","family":"triad","tagClass":"tag-peach","badge":"Dreiklang • Stufe 1","formula":"1 – ♭3 – ♭5","name":"Verminderter Dreiklang (C° / Cdim)","notesC":"C · Es · Ges","structure":"kleine Terz (3 HT) + kleine Terz (3 HT)","character":"Eng, gespannt, unruhig und geheimnisvoll. Zwischen Grundton und ♭5 entsteht der spannungsgeladene Tritonus (6 HT), der dringend nach Auflösung sucht.","usage":"Leitton-Akkord auf der 7. Stufe in Dur (vii°) und 2. Stufe in Moll (ii°) sowie als dramatischer Durchgangsakkord.","offsets":[0,3,6],"bassMidi":48},{"id":"aug","family":"triad","tagClass":"tag-peach","badge":"Dreiklang • Stufe 1","formula":"1 – 3 – ♯5","name":"Übermäßiger Dreiklang (C+ / Caug)","notesC":"C · E · Gis","structure":"große Terz (4 HT) + große Terz (4 HT)","character":"Schwebend, verträumt, surreal und leicht unheimlich. Da alle Abstände gleich groß sind (symmetrische Drittelung der Oktave), verliert das Ohr kurz den Boden.","usage":"Chromatische Aufwärts-Übergänge (z. B. C → C+ → C6 → C7), Beatles-Balladen („Oh! Darling“), Filmmusik und Traumsequenzen.","offsets":[0,4,8],"bassMidi":48},{"id":"sus4","family":"sus","tagClass":"tag-sage","badge":"Vorhalt • Stufe 2","formula":"1 – 4 – 5","name":"Quartvorhalt (Csus4 / Csus)","notesC":"C · F · G","structure":"reine Quarte (5 HT) + große Sekunde (2 HT)","character":"Offen, erwartungsvoll und schwebend – weder Dur noch Moll, weil die Terz fehlt und durch die 4 ersetzt (vorgehalten) wird.","usage":"Drängt klassisch zurück auf die Durterz (Csus4 → C). Berühmt in Rock-Riffs (The Who „Pinball Wizard“), Worship, Folk und feierlichen Schlüssen.","offsets":[0,5,7],"bassMidi":48},{"id":"sus2","family":"sus","tagClass":"tag-sage","badge":"Vorhalt • Stufe 3","formula":"1 – 2 – 5","name":"Sekundvorhalt (Csus2)","notesC":"C · D · G","structure":"große Sekunde (2 HT) + reine Quarte (5 HT)","character":"Luftig, weit, klar und modern – noch offener und weniger drängend als sus4. Lässt viel Raum für Gesang und Melodien.","usage":"Akustik-Pop, Indie, Ambient, Gitarren-Arpeggios (The Police, Coldplay, Tom Petty „Free Fallin’“).","offsets":[0,2,7],"bassMidi":48},{"id":"5","family":"sus","tagClass":"tag-sage","badge":"Praxis-Farbe • Zweiklang","formula":"1 – 5 (– 8)","name":"Powerchord (C5)","notesC":"C · G (· C)","structure":"reine Quinte (7 HT), bewusst ohne Terz","character":"Druckvoll, roh, direkt und ohne Tongeschlecht (weder Dur noch Moll). Da keine Terz mitschwingt, verschmelzen die Obertöne selbst bei starker Gitarren-Verzerrung ohne zu matschen.","usage":"Das Rückgrat von Rock, Punk und Metal – lässt sich mit einem einzigen Griffmuster über das gesamte Griffbrett schieben.","offsets":[0,7,12],"bassMidi":48},{"id":"6","family":"sus","tagClass":"tag-sage","badge":"Praxis-Farbe • Vierklang","formula":"1 – 3 – 5 – 6","name":"Dur mit großer Sexte (C6, Sixte ajoutée)","notesC":"C · E · G · A","structure":"Dur-Dreiklang + große Sexte (9 HT)","character":"Sonnig, charmant, nostalgisch und wohlig – wie ein warmes Vintage-Lächeln ohne die Reibung einer Septime. (Enthält dieselben Töne wie Am7!)","usage":"Swing, Beatles-Schlüsse („She Loves You“), Hawaiian-Gitarre, Chanson und als weiche Alternative zu maj7 auf der Tonika.","offsets":[0,4,7,9],"bassMidi":48},{"id":"m6","family":"sus","tagClass":"tag-sage","badge":"Praxis-Farbe • Vierklang","formula":"1 – ♭3 – 5 – 6","name":"Moll mit großer Sexte (Cm6)","notesC":"C · Es · G · A","structure":"Moll-Dreiklang + große Sexte (9 HT)","character":"Herb, elegant und leicht geheimnisvoll: Die große Sexte hellt den Moll-Klang auf, zwischen kleiner Terz und Sexte liegt ein Tritonus. (Enthält dieselben Töne wie Aø7!)","usage":"Als Moll-Subdominante mit Sixte ajoutée vor der Dominante, als Moll-Tonika in Jazz und Bossa Nova sowie in Film- und Krimimusik.","offsets":[0,3,7,9],"bassMidi":48},{"id":"add9","family":"sus","tagClass":"tag-sage","badge":"Praxis-Farbe • Vierklang","formula":"1 – 3 – 5 – 9","name":"Add9-Akkord (Cadd9)","notesC":"C · E · G · D","structure":"Dur-Dreiklang + große None (14 HT), ohne Septime","character":"Glänzend, frisch, emotional und modern. Anders als sus2 bleibt die warme Durterz erhalten; anders als maj9 fehlt die jazzige Septime.","usage":"Einer der beliebtesten Pop- & Singer-Songwriter-Akkorde überhaupt (Oasis „Wonderwall“, Green Day, akustische Balladen).","offsets":[0,4,7,14],"bassMidi":48},{"id":"7","family":"seventh","tagClass":"tag-lilac","badge":"Septakkord • Stufe 2","formula":"1 – 3 – 5 – ♭7","name":"Dominantseptakkord (C7)","notesC":"C · E · G · B","structure":"Dur-Dreiklang + kleine Septime (10 HT)","character":"Kraftvoll, bluesig und vorwärtsdrängend. Zwischen der großen Terz (E) und der kleinen Septime (B) liegt ein Tritonus, der wie ein Magnet zur Tonika (F) zieht.","usage":"Der Motor der westlichen Harmonik auf der V. Stufe (V7 → I) – und im Blues sogar als erdige Grundfarbe auf allen drei Stufen (I7, IV7, V7).","offsets":[0,4,7,10],"bassMidi":48},{"id":"maj7","family":"seventh","tagClass":"tag-lilac","badge":"Septakkord • Stufe 2","formula":"1 – 3 – 5 – 7","name":"Großer Septakkord (Cmaj7 / CΔ7)","notesC":"C · E · G · H","structure":"Dur-Dreiklang + große Septime (11 HT)","character":"Seidig, verträumt, edel, warm und schwebend. Die sanfte Reibung zwischen großer Septime und Oktave verleiht dem Dur-Klang sofort Tiefe und Eleganz.","usage":"Bossa Nova, Neo-Soul, Lo-Fi-Beats, Jazz-Balladen und als edler Tonika- oder Subdominant-Akkord (Imaj7, IVmaj7).","offsets":[0,4,7,11],"bassMidi":48},{"id":"m7","family":"seventh","tagClass":"tag-lilac","badge":"Septakkord • Stufe 2","formula":"1 – ♭3 – 5 – ♭7","name":"Moll-Septakkord (Cm7 / Cmin7)","notesC":"C · Es · G · B","structure":"Moll-Dreiklang + kleine Septime (10 HT)","character":"Samtig, entspannt, cool und weich. Die kleine Septime nimmt dem reinen Moll die Schwere und macht es rund und geschmeidig.","usage":"Allgegenwärtig in Funk, R&B, Soul, Lo-Fi und als klassischer Einstieg der Jazz-Kadenz ii7 – V7 – Imaj7.","offsets":[0,3,7,10],"bassMidi":48},{"id":"m7b5","family":"seventh","tagClass":"tag-lilac","badge":"Septakkord • Stufe 3","formula":"1 – ♭3 – ♭5 – ♭7","name":"Halbverminderter Septakkord (Cm7♭5 / Cø7)","notesC":"C · Es · Ges · B","structure":"verminderter Dreiklang + kleine Septime (10 HT)","character":"Bittersüß, sehnsüchtig, nachdenklich und edel-düster. Weniger spitz als vollvermindert, sondern voll warmer, herbstlicher Spannung.","usage":"Die zentrale II. Stufe jeder Moll-Kadenz (iiø7 – V7 – i) – berühmt aus „Autumn Leaves“, Chanson und Film-Balladen.","offsets":[0,3,6,10],"bassMidi":48},{"id":"dim7","family":"seventh","tagClass":"tag-lilac","badge":"Septakkord • Stufe 3","formula":"1 – ♭3 – ♭5 – ♭♭7","name":"Vollverminderter Septakkord (C°7 / Cdim7)","notesC":"C · Es · Ges · Heses (A)","structure":"3 kleine Terzen übereinander (3 + 3 + 3 HT)","character":"Hochdramatisch, zugespitzt, theatralisch – enthält gleich zwei ineinander verschränkte Tritoni. Vollständig symmetrisch: Jeder seiner 4 Töne kann Grundton sein!","usage":"Spannungs-Steigerer in Klassik & Stummfilm, chromatischer Übergangsakkord (z. B. C → Cis°7 → Dm7) und flexibler Modulations-Joker.","offsets":[0,3,6,9],"bassMidi":48},{"id":"mMaj7","family":"seventh","tagClass":"tag-lilac","badge":"Septakkord • Stufe 3","formula":"1 – ♭3 – 5 – 7","name":"Moll-Major-7 (Cm(maj7))","notesC":"C · Es · G · H","structure":"Moll-Dreiklang + große Septime (11 HT)","character":"Geheimnisvoll, cineastisch, spannungsgeladen und leicht zwielichtig. In den oberen drei Tönen (Es–G–H) versteckt sich ein übermäßiger Dreiklang!","usage":"Der berühmte „James-Bond“- und Film-Noir-Schlussakkord sowie charakteristischer Klang chromatischer Moll-Linien („Stairway to Heaven“, „My Funny Valentine“).","offsets":[0,3,7,11],"bassMidi":48},{"id":"maj9","family":"extended","tagClass":"tag-peach","badge":"Jazz & Option • Stufe 4","formula":"1 – 3 – 5 – 7 – 9","name":"Major-9-Akkord (Cmaj9)","notesC":"C · E · G · H · D","structure":"Großer Septakkord + große None (14 HT)","character":"Üppig, schimmernd, schwebend und luxuriös. Oben schwingt ein kompletter G-Dur-Dreiklang (G–H–D) über dem warmen C-Fundament mit.","usage":"Neo-Soul, Fusion, Smooth Jazz, R&B und als weit strahlender Schlussakkord moderner Arrangements.","offsets":[0,4,7,11,14],"bassMidi":48},{"id":"7b9","family":"extended","tagClass":"tag-peach","badge":"Jazz & Option • Stufe 4","formula":"1 – 3 – 5 – ♭7 – ♭9","name":"Dominant-7♭9 (C7♭9)","notesC":"C · E · G · B · Des","structure":"Dominantseptakkord + kleine None (13 HT)","character":"Feurig, dramatisch, orientalisch-würzig und extrem auflösungshungrig. Über dem Grundton C steht ein kompletter vollverminderter Septakkord (E–G–B–Des)!","usage":"Die klassische Jazz- & Flamenco-Dominante vor einem Moll-Akkord (V7♭9 → i) – zieht unwiderstehlich ins Ziel.","offsets":[0,4,7,10,13],"bassMidi":48},{"id":"7s9","family":"extended","tagClass":"tag-peach","badge":"Jazz & Option • Stufe 4","formula":"1 – 3 – 5 – ♭7 – ♯9","name":"Dominant-7♯9 • „Hendrix-Akkord“ (C7♯9)","notesC":"C · E · G · B · Dis","structure":"Dominantseptakkord + übermäßige None (15 HT)","character":"Roh, funkig, bissig und elektrisierend! Klingt wie Dur und Moll gleichzeitig, weil unten die große Terz (E) und oben die ♯9 (klingt wie Mollterz Es) aufeinanderprallen.","usage":"Unsterblich gemacht durch Jimi Hendrix („Purple Haze“), Funk, Blues-Rock, Soul und moderne Jazz-Dominanten.","offsets":[0,4,7,10,15],"bassMidi":48}];
const CHORDS_REFERENCE_COPY_DE = {"sec1Tag":"1. Grundprinzip","sec1Chip":"Terzschichtung","sec1Title":"Was ist ein Akkord – und wie baut man ihn?","sec1Lead":"Ein <strong>Akkord</strong> entsteht, sobald mindestens <strong>drei verschiedene Töne</strong> gleichzeitig (oder direkt nacheinander als zerlegtes <em>Arpeggio</em>) erklingen und eine gemeinsame harmonische Einheit bilden. Das klassische Bauprinzip heißt <strong>Terzschichtung</strong>: Man startet auf einem Ton der Tonleiter, überspringt den nächsten, nimmt den übernächsten – und stapelt so Grundton (<code>1</code>), Terz (<code>3</code>), Quinte (<code>5</code>) und bei Vierklängen die Septime (<code>7</code>).","sec1MajorTitle":"Dur-Dreiklang (4 + 3 Halbtöne)","sec1MajorText":"Unten liegt eine <strong>große Terz</strong> (4 HT, z. B. <code>C → E</code>), oben drauf eine <strong>kleine Terz</strong> (3 HT, <code>E → G</code>). Zusammen spannen sie eine reine Quinte (7 HT) auf – hell, klar und stabil.","sec1MinorTitle":"Moll-Dreiklang (3 + 4 Halbtöne)","sec1MinorText":"Unten liegt die <strong>kleine Terz</strong> (3 HT, <code>C → Es</code>), oben die <strong>große Terz</strong> (4 HT, <code>Es → G</code>). Dieselbe reine Quinte außen, aber ein Halbton tiefer in der Mitte färbt den Klang warm und nachdenklich.","sec1BtnBuildMaj":"▶ Dur schichten (C – E – G)","sec1BtnBuildMin":"▶ Moll schichten (C – Es – G)","sec1BtnCompare":"▶ Direktvergleich: Dur ↔ Moll","lexTag":"2. Akkord-Lexikon","lexChip":"19 Typen zum Anhören","lexTitle":"Alle wichtigen Akkordtypen auf einen Blick","lexIntro":"Filtere nach Akkordfamilie und höre jeden Akkord über dem Grundton <code>C</code> als <strong>Vollklang</strong> oder zerlegt als <strong>Arpeggio</strong> – exakt passend zu den sechs Stufen im Akkord-Training plus den wichtigsten Songbook-Farben.","filterAria":"Akkordtypen filtern","filterAll":"Alle","filterTriad":"Dreiklänge","filterSus":"Sus & Farbe","filterSeventh":"Septakkorde","filterExtended":"Jazz & Optionen","lblNotesC":"Töne über C:","lblStructure":"Aufbau:","lblCharacter":"Klangcharakter:","lblUsage":"Praxis & Hör-Anker:","btnBlock":"▶ Vollklang","btnArpUp":"▶ Arpeggio ↗","btnArpDown":"▶ Arpeggio ↘","sec3Tag":"3. Umkehrungen & Slash-Chords","sec3Chip":"Bass: 1 • 3 • 5 • 7","sec3Title":"Warum der tiefste Ton den Charakter eines Akkords verändert","sec3Lead":"Solange ein Akkord dieselben Töne enthält (z. B. <code>C, E, G</code>), bleibt es ein C-Dur-Akkord – aber je nachdem, <strong>welcher Ton ganz unten im Bass</strong> liegt, ändert sich seine Stabilität und Bewegungsrichtung dramatisch:","sec3Steps":["<strong>Grundstellung (<code>Bass: 1</code>, z. B. <code>C</code>):</strong> Der Grundton liegt unten (<code>C–E–G</code>). Maximal stabil, geerdet und ideal für Anfänge und Schlüsse.","<strong>1. Umkehrung • Sextakkord (<code>Bass: 3</code>, z. B. <code>C/E</code>, Generalbass <code>6</code>):</strong> Die Terz liegt im Bass (<code>E–G–C</code>). Klingt leichter, fließender und verbindet Nachbarakkorde geschmeidig.","<strong>2. Umkehrung • Quartsextakkord (<code>Bass: 5</code>, z. B. <code>C/G</code>, Generalbass <code>6/4</code>):</strong> Die Quinte liegt im Bass (<code>G–C–E</code>). Schwebend und gespannt – wirkt vor der Dominante oft wie ein Anlauf zur Schlusskadenz.","<strong>3. Umkehrung bei Vierklängen (<code>Bass: 7</code>, z. B. <code>G7/F</code>, Generalbass <code>2</code>):</strong> Die Septime liegt ganz unten! Sie drängt fast zwingend einen Schritt abwärts in die Terz des Zielakkords (<code>G7/F → C/E</code>).","<strong>Slash-Chords lesen (<code>Akkord/Bass</code>):</strong> Links vom Schrägstrich steht der Akkord, rechts der tiefste Basston. <code>C/E</code> ist eine Umkehrung; <code>F/G</code> setzt sogar einen akkordfremden Bass darunter (ergibt den berühmten schwebenden Pop-Klang <code>G9sus4</code>)."],"sec3BtnRoot":"▶ Grundstellung (C)","sec3BtnInv1":"▶ 1. Umkehrung (C/E)","sec3BtnInv2":"▶ 2. Umkehrung (C/G)","sec3BtnInv3":"▶ 3. Umkehrung (G7/F → C/E)","sec3BtnWalkdown":"▶ Bass-Walkdown (C – G/H – Am – C/G – F)","sec4Tag":"4. Diatonische Stufenakkorde","sec4Chip":"Tonleiter → Akkorde","sec4Title":"Welche Akkorde automatisch in einer Tonart stecken","sec4Lead":"Schichtet man auf jeder der 7 Stufen einer Tonleiter zwei Terzen <em>nur aus den eigenen Tönen der Tonleiter</em>, entsteht ein festes Muster aus Dur-, Moll- und verminderten Akkorden – <strong>in jeder Dur- oder Moll-Tonart identisch!</strong> Tippe auf eine Stufe, um sie direkt zu hören:","sec4MajorLabel":"C-Dur (alle weißen Tasten) – Großbuchstabe = Dur, Kleinbuchstabe = Moll:","sec4MinorLabel":"a-Moll (natürlich) – dieselben Tasten, aber ab Stufe vi gedacht:","sec4MajorDegrees":[{"roman":"I","name":"C","sub":"Cmaj7 • Dur","cls":"is-major","seq":"48:60,64,67"},{"roman":"ii","name":"Dm","sub":"Dm7 • Moll","cls":"is-minor","seq":"50:62,65,69"},{"roman":"iii","name":"Em","sub":"Em7 • Moll","cls":"is-minor","seq":"52:64,67,71"},{"roman":"IV","name":"F","sub":"Fmaj7 • Dur","cls":"is-major","seq":"53:65,69,72"},{"roman":"V","name":"G","sub":"G7 • Dur","cls":"is-major","seq":"55:67,71,74"},{"roman":"vi","name":"Am","sub":"Am7 • Moll","cls":"is-minor","seq":"57:69,72,76"},{"roman":"vii°","name":"H°","sub":"Hm7♭5 • Verm.","cls":"is-dim","seq":"59:71,74,77"}],"sec4MinorDegrees":[{"roman":"i","name":"Am","sub":"Am7 • Moll","cls":"is-minor","seq":"45:57,60,64"},{"roman":"ii°","name":"H°","sub":"Hm7♭5 • Verm.","cls":"is-dim","seq":"47:59,62,65"},{"roman":"III","name":"C","sub":"Cmaj7 • Dur","cls":"is-major","seq":"48:60,64,67"},{"roman":"iv","name":"Dm","sub":"Dm7 • Moll","cls":"is-minor","seq":"50:62,65,69"},{"roman":"v","name":"Em","sub":"Em7 (oft E7)","cls":"is-minor","seq":"52:64,67,71"},{"roman":"VI","name":"F","sub":"Fmaj7 • Dur","cls":"is-major","seq":"53:65,69,72"},{"roman":"VII","name":"G","sub":"G7 • Dur","cls":"is-major","seq":"55:67,71,74"}],"sec4BtnMajScale":"▶ Alle 7 Stufen in C-Dur (I → vii° → I)","sec4BtnMinScale":"▶ Alle 7 Stufen in a-Moll (i → VII → i)","sec5Tag":"5. Optionstöne, Voicings & Stimmführung","sec5Chip":"9 • 11 • 13 & Voice Leading","sec5Title":"Vom Grundgriff zum edlen Klangbild","sec5Items":["<strong>Was bedeuten 9, 11 und 13?</strong> Zählt man über die Oktave (<code>8</code>) weiter, landet die <code>2</code> als <strong>None (9)</strong>, die <code>4</code> als <strong>Undezime (11)</strong> und die <code>6</code> als <strong>Tredezime (13)</strong> eine Oktave höher – dort reiben sie sich kaum noch am Grundton, sondern schimmern als Klangfarbe oben drüber.","<strong>Die häufigste Verwechslung – <code>sus2</code> vs. <code>add9</code> vs. <code>maj9</code> vs. <code>9</code>:</strong> <code>Csus2</code> ersetzt die Terz (<code>1–2–5</code>). <code>Cadd9</code> behält die Terz, hat aber <em>keine</em> Septime (<code>1–3–5–9</code>). <code>Cmaj9</code> enthält die <em>große</em> Septime (<code>1–3–5–7–9</code>), während schlichtes <code>C9</code> die <em>kleine</em> Dominant-Septime (<code>1–3–5–♭7–9</code>) mitbringt!","<strong>Guide Tones (Terz &amp; Septime):</strong> Terz (<code>3</code>) und Septime (<code>7</code>) bestimmen fast den ganzen Charakter eines Vierklangs. Die reine Quinte (<code>5</code>) steckt ohnehin schon im Obertonspektrum des Grundtons und darf in vollen Jazz- oder Band-Voicings problemlos weggelassen werden.","<strong>Stimmführung (Voice Leading):</strong> Statt mit jedem Akkordwechsel die ganze Hand weit über die Tasten oder das Griffbrett springen zu lassen, lässt man <strong>gemeinsame Töne liegen</strong> und bewegt die übrigen Stimmen nur um 1–2 Halbtöne. Sofort klingt selbst eine einfache Pop-Folge ruhig, professionell und sanglich."],"sec5BtnCompare9":"▶ Vergleich: Csus2 → Cadd9 → Cmaj9","sec5BtnJumpy":"▶ Hüpfende Grundstellungen (C – Am – F – G – C)","sec5BtnSmooth":"▶ Weiches Voice Leading (gleiche Akkorde, kleinste Wege)","sec6Tag":"6. Lead-Sheet-Spickzettel","sec6Chip":"Symbole lesen","sec6Title":"Akkordsymbole weltweit sicher entziffern","sec6Intro":"In Songbooks, Real Books und Pop-Charts existieren oft mehrere Kurzschreibweisen für denselben Akkord. Diese Übersicht übersetzt die wichtigsten Zeichen auf einen Blick:","sec6Rows":[{"code":"C","meaning":"Dur-Dreiklang (1–3–5)"},{"code":"Cm · Cmin · C-","meaning":"Moll-Dreiklang (1–♭3–5)"},{"code":"C7","meaning":"Dominantseptakkord (Dur + kl. 7: 1–3–5–♭7)"},{"code":"Cmaj7 · CΔ · CΔ7 · CM7","meaning":"Großer Septakkord (Dur + gr. 7: 1–3–5–7)"},{"code":"Cm7 · C-7","meaning":"Moll-Septakkord (Moll + kl. 7: 1–♭3–5–♭7)"},{"code":"C° · Cdim / C°7","meaning":"Verminderter Dreiklang / Vollvermindert 7"},{"code":"Cø7 · Cm7♭5","meaning":"Halbverminderter Septakkord (1–♭3–♭5–♭7)"},{"code":"C+ · Caug · C(♯5)","meaning":"Übermäßiger Dreiklang (1–3–♯5)"},{"code":"Csus4 (Csus) · Csus2","meaning":"Vorhalt: Terz durch 4 bzw. 2 ersetzt"},{"code":"Cadd9 · C6 · C/E","meaning":"Zusatz-9 (ohne 7) · Dreiklang mit großer Sexte · Slash-Bass E"}],"sec6Note":"<strong>Achtung bei Groß-/Kleinschreibung &amp; deutschem H/B:</strong> International steht <code>CM7</code> (großes M) für <em>Major 7</em>, <code>Cm7</code> (kleines m) für <em>Minor 7</em>. Im deutschsprachigen Raum heißt das internationale <code>B</code> meist <code>H</code> und <code>B♭</code> heißt <code>B</code> – in den App-Einstellungen kannst du deine bevorzugte Schreibweise frei wählen.","sec7Tag":"7. Gehörbildungs-Kompass","sec7Chip":"4-Schritte-Methode","sec7Title":"So erkennst du Akkorde im Gehörtraining sicher","sec7Steps":["<strong>1. Grundfarbe spüren:</strong> Klingt der Kern hell (Dur), warm-weich (Moll), schwebend-offen (sus2/sus4) oder gespannt-symmetrisch (dim/aug)?","<strong>2. Die Quinte prüfen:</strong> Ist das Gerüst stabil (reine 5), gedrückt-eng (♭5 → vermindert / halbvermindert) oder auseinandergezogen-verträumt (♯5 → übermäßig)?","<strong>3. Die Septime heraushören:</strong> Schwebt ein edler Glanz oben mit (<code>maj7</code>), drängt es stark vorwärts (<code>7</code>), oder klingt es weich-rund (<code>m7</code>)?","<strong>4. Für Umkehrungen den tiefsten Ton mitsingen:</strong> Summe erst den tiefsten Ton im Bass und teste im Kopf, ob er sich wie das stabile Fundament (<code>1</code>), die leichte Terz (<code>3</code>) oder die schwebende Quinte (<code>5</code>) anfühlt."],"sec7JumpIntervals":"Zu Intervallen →","sec7JumpCadences":"Zu Kadenzen & Harmonien →","sec7JumpCircle":"Zum Quintenzirkel →","sec7JumpArranging":"Zu Arrangieren →"};
const PRODUCTION_REFERENCE_COPY_DE = {"sec1Tag":"1. Frequenz-Landkarte","sec1Chip":"63 Hz → 12 kHz","sec1Title":"Das Frequenzspektrum: Wo jedes Instrument zu Hause ist","sec1Lead":"Unser Gehör erfasst ungefähr <strong>20 Hz bis 20 kHz</strong> – aber wir nehmen Tonhöhen und Frequenzen <strong>logarithmisch in Oktaven</strong> wahr: Eine Verdopplung der Frequenz (z. B. <code>125 Hz → 250 Hz → 500 Hz → 1 kHz</code>) klingt jeweils nach einem gleich großen Schritt nach oben. Genau deshalb nutzen EQ-Trainings <strong>Rosa Rauschen (Pink Noise)</strong>: Es verteilt exakt gleich viel Energie auf jede Oktave. Tippe auf jedes Band, um die Anhebung im Rauschen oder den reinen Referenzton zu hören:","btnEqAb":"▶ EQ A/B","btnTone":"▶ Ton","bands":[{"hz":63,"title":"63 Hz • Subbass","range":"20 – 80 Hz","desc":"Mehr spürbar als hörbar: tiefes Kick-Fundament, 808-Sub und Kino-Wucht. Zu viel davon frisst sofort den gesamten Headroom und dröhnt auf kleinen Boxen."},{"hz":125,"title":"125 Hz • Bass & Druck","range":"80 – 180 Hz","desc":"Wärme und körperlicher Punch von E-Bass, Kick-Kessel und tiefer Männerstimme. Hier entscheidet sich, ob das Fundament trägt oder wummert."},{"hz":250,"title":"250 Hz • Fülle / Matsch","range":"180 – 350 Hz","desc":"Körper für Gitarren, Klavier und Gesang – aber die häufigste <strong>Matsch-Zone</strong>, wenn sich zu viele Spuren hier stapeln. Sanftes Absenken räumt sofort auf."},{"hz":500,"title":"500 Hz • Holz & Karton","range":"350 – 750 Hz","desc":"Holzige Wärme bei Akustik-Instrumenten; überbetont klingt der Mix sofort hohl, pappig oder „wie aus einem Pappkarton“."},{"hz":1000,"title":"1 kHz • Kern & Nase","range":"750 Hz – 1,5 kHz","desc":"Zentraler Ankerpunkt fast jeder Melodie – trägt auch auf winzigen Handy-Lautsprechern. Zuviel davon wirkt schnell nasal oder quäkend."},{"hz":2000,"title":"2 kHz • Präsenz & Attack","range":"1,5 – 3 kHz","desc":"Sprachverständlichkeit, Plektrum-Anschlag, Snare-Knack und Durchsetzungskraft. In diesem Bereich ist das menschliche Ohr besonders empfindlich."},{"hz":4000,"title":"4 kHz • Direktheit & Biss","range":"3 – 5,5 kHz","desc":"Konsonanten, Gitarren-Biss und Nähe „vor der Nase“. Vorsichtig dosieren: Zu viel lässt die Ohren schnell ermüden."},{"hz":8000,"title":"8 kHz • Brillanz & Glanz","range":"6 – 10 kHz","desc":"Scharfe S-Laute (Sibilanz um 6–7 kHz), Becken-Schimmer und frischer Studio-Glanz bei Akustikgitarre und Gesang."},{"hz":12000,"title":"12 kHz • Luft (Air)","range":"10 – 16 kHz","desc":"Offener, seidiger „Air“-Schimmer über dem gesamten Mix – wie ein frisch geöffnetes Fenster ohne Schärfe."}],"sec2Tag":"2. Equalizer (EQ) verstehen","sec2Chip":"Filter • Q-Faktor • Cut vs. Boost","sec2Title":"Die 4 Filterformen und die Regel „Erst aufräumen, dann färben“","sec2Lead":"Ein <strong>Equalizer</strong> ist im Grunde ein feinfühliger Lautstärkeregler für einzelne Frequenzbereiche. Wer die vier Grundformen kennt, hört Eingriffe sofort gezielt heraus:","sec2Items":["<strong>Low-Cut (High-Pass-Filter):</strong> Schneidet alles unterhalb einer Grenzfrequenz weg. Der wichtigste Aufräum-Filter im Mix – entfernt Griffgeräusche, Trittschall und Bass-Müll von Gesang, Gitarren, Streichern und Becken.","<strong>High-Cut (Low-Pass-Filter):</strong> Dämpft alles oberhalb einer Grenzfrequenz. Macht grelle Spuren weicher oder schiebt Hintergrund-Flächen dezent nach hinten.","<strong>Bell / Glockenfilter &amp; Q-Faktor:</strong> Hebt oder senkt rund um eine gewählte Frequenz. Der <strong>Q-Faktor</strong> bestimmt die Breite: Ein <em>kleines Q</em> (z. B. <code>0,7</code>) formt breit und musikalisch; ein <em>hohes Q</em> (z. B. <code>4–6</code>) arbeitet schmal und chirurgisch gegen einzelne Störfrequenzen.","<strong>Low- &amp; High-Shelf (Kuhschwanz):</strong> Hebt oder senkt den kompletten Bass- oder Höhenbereich gleichmäßig wie ein sanftes Plateau (z. B. +2 dB „Air“-Shelf ab 10 kHz).","<strong>Cut before Boost &amp; Maskierung:</strong> Wenn zwei Instrumente um denselben Bereich kämpfen (z. B. Kick und Bass bei 80–120 Hz), klingt sanftes <em>Absenken</em> auf der Nebenrolle fast immer sauberer als endloses Hochdrehen der Hauptrolle."],"sec2BtnLowcut":"▶ A/B: Low-Cut (380 Hz)","sec2BtnHighcut":"▶ A/B: High-Cut (1,15 kHz)","sec2BtnWideQ":"▶ A/B: Breiter Q (0,75)","sec2BtnNarrowQ":"▶ A/B: Schmaler Q (4,6)","sec2BtnCutMid":"▶ A/B: Mitten-Cut (−11 dB bei 500 Hz)","sec3Tag":"3. Stereobild & Panorama","sec3Chip":"Links • Mitte • Rechts","sec3Title":"Breite schaffen, ohne dass der Mix auseinanderfällt","sec3Lead":"Im <strong>Panorama</strong> verteilen wir Instrumente zwischen ganz links (<code>L 100 %</code>), der Mitte (<code>C 0 %</code>) und ganz rechts (<code>R 100 %</code>). Höre den Unterschied am besten mit Kopfhörern oder zwei Lautsprechern:","sec3LeftTitle":"Was in die Mitte (Center) gehört","sec3LeftText":"<strong>Kick, Bass, Snare und Hauptgesang</strong> bilden die stabile Achse im Zentrum. Tiefe Frequenzen haben viel Energie – hart links/rechts gepannt wirken sie instabil und verlieren auf Mono-Anlagen Druck.","sec3RightTitle":"Was nach Links &amp; Rechts darf","sec3RightText":"<strong>Begleitgitarren, Klavier/Keys, Chöre, Percussion und Gegenmelodien</strong> schaffen auf den Seiten Luft für den Gesang. Spiegelbildliche Partner (z. B. Gitarre links, Klavier rechts) halten die Waage.","sec3Note":"<strong>Mono-Kompatibilität prüfen:</strong> Club-Anlagen, Bluetooth-Boxen und Handys mischen Links und Rechts oft zu <em>Mono</em> zusammen. Klingt ein extrem breiter Effekt in Mono plötzlich hohl oder dünn, löschen sich Phasenanteile gegenseitig aus.","sec3BtnMono":"▶ 1. Enger Mono-Mix (alles Mitte)","sec3BtnStereo":"▶ 2. Breiter Stereo-Mix (Gitarre L · Klavier R)","sec3BtnPanSweep":"▶ 3. Panorama-Fahrt (Links → Mitte → Rechts)","sec4Tag":"4. Tiefenstaffelung (Nah & Fern)","sec4Chip":"Hall • Delay • Direktschall","sec4Title":"Die dritte Dimension: Was vorne steht und was im Hintergrund schwebt","sec4Lead":"Ein lebendiger Mix hat drei Achsen: <strong>Höhe</strong> (Frequenzen), <strong>Breite</strong> (Panorama) und <strong>Tiefe</strong> (vorne ↔ hinten). Unser Gehirn misst Entfernung im Raum anhand von drei einfachen Hinweisen:","sec4Steps":["<strong>1. Trocken vs. Hall (Dry/Wet):</strong> Je mehr direkter, trockener Schall ankommt, desto näher steht der Musiker vor dir. Viel Hall (<em>Reverb</em>) schiebt ein Signal sofort weiter in den Raum zurück.","<strong>2. Helligkeit (Höhen-Dämpfung):</strong> Luft schluckt auf Distanz hohe Frequenzen. Ein höhenreiches Signal wirkt nah; ein leicht abgedunkeltes Signal (High-Cut) wirkt entfernter.","<strong>3. Pre-Delay &amp; Delay statt Dauer-Hall:</strong> Ein kurzes <em>Pre-Delay</em> (20–50 ms vor der Hallfahne) lässt Gesang trotz Raumgefühl klar vorne stehen. Rhythmische <em>Delays</em> (Echos) erzeugen oft mehr Tiefe bei deutlich weniger Matsch als große Hallfahnen."],"sec4BtnDry":"▶ Nah & direkt (trocken, vorn im Mix)","sec4BtnWet":"▶ Fern & weich (leiser, viel Raumhall)","sec5Tag":"5. Dynamik, Kompressor & Headroom","sec5Chip":"Threshold • Ratio • Attack • Release","sec5Title":"Pegel bändigen, ohne die Musik plattzudrücken","sec5Lead":"<strong>Dynamik</strong> ist der Unterschied zwischen leisen und lauten Stellen. Ein <strong>Kompressor</strong> ist wie ein blitzschneller, automatischer Lautstärkeregler, der laute Spitzen sanft einfängt, damit leise Details besser hörbar bleiben:","sec5Facts":[{"title":"Threshold (Schwelle)","text":"Ab welchem Pegel (z. B. −18 dBFS) der Kompressor überhaupt eingreift. Alles darunter bleibt unberührt."},{"title":"Ratio (Verhältnis)","text":"Wie stark Pegel über der Schwelle gedrückt werden: <code>2:1</code> ist sanft, <code>4:1</code> straff, ab <code>10:1</code> spricht man von einem Limiter."},{"title":"Attack (Ansprechzeit)","text":"Wie schnell er zupackt: <em>Schnell</em> (1–5 ms) glättet harte Spitzen; <em>langsam</em> (20–40 ms) lässt den ersten Anschlag (Punch) durch."},{"title":"Release (Abklingzeit)","text":"Wie schnell der Pegel wieder normal wird – am musikalischsten im Groove des Songtempos."}],"sec5Headroom":"<strong>Headroom &amp; digitales Clipping (<code>0 dBFS</code>):</strong> In der digitalen Welt ist <code>0 dBFS</code> die harte Decke – alles darüber verzerrt hart (Clipping). Lass beim Mischen rund <code>6 dB</code> Reserve (Headroom) auf der Summe; erst ein sauber eingestellter <strong>Limiter</strong> am Schluss hebt die Gesamtlautheit sicher an.","sec6Tag":"6. Abhör-Praxis & Gehörschutz","sec6Chip":"Fletcher-Munson & Pausen","sec6Title":"Warum leises Hören deine Ohren und deine Mixe schützt","sec6Steps":["<strong>Die Lautheits-Falle (Kurven gleicher Lautstärke, Fletcher-Munson / ISO 226):</strong> Bei höherer Lautstärke nimmt das menschliche Ohr Bässe und Höhen automatisch stärker wahr. Deshalb klingt „1 dB lauter“ beim A/B-Test fast immer besser – gleiche die Lautstärke beim Vergleichen also immer an!","<strong>Leise gegenhören:</strong> Drehe den Mix kurz auf Zimmerlautstärke herunter. Bleiben Gesang, Snare und Hauptmelodie klar verständlich, stimmt die Balance.","<strong>Gehörschutz &amp; Pausen:</strong> Nach 30–45 Minuten konzentriertem Hören gewöhnen sich die Ohren an zu grelle Höhen oder zu viel Bass. Schon 5 Minuten echte Stille kalibrieren dein Gehör neu – und bewahren deine Hörgesundheit langfristig."],"sec6JumpArticle":"Artikel: Mitten, Kante & Luft →","sec6JumpPhysics":"Zu Physik & Klang →","sec6JumpArranging":"Zu Arrangieren →"};
const MELODY_REFERENCE_COPY_DE = {"sec1Tag":"1. Schritt, Sprung & Kontur","sec1Chip":"Warum Melodien im Ohr bleiben","sec1Title":"Was eine unvergessliche Melodie ausmacht","sec1Lead":"Die stärksten Melodien der Musikgeschichte klingen mühelos singbar – und das ist kein Zufall. Sie folgen einem einfachen Gleichgewicht aus <strong>ruhigen Tonschritten</strong> (Sekunden) und wenigen, gezielten <strong>Sprüngen</strong> als emotionalem Ausrufezeichen:","sec1LeftTitle":"Schritte tragen den Fluss","sec1LeftText":"Bewegt sich eine Melodie überwiegend stufenweise (z. B. <code>Do – Re – Mi – Fa – Sol</code>), folgt das Ohr ihr mühelos wie einem gesprochenen Satz. Schritte erzeugen Nähe und Sanglichkeit.","sec1RightTitle":"Sprünge setzen Höhepunkte","sec1RightText":"Ein großer Sprung nach oben (Quarte, Quinte, Sexte oder Oktave) öffnet plötzlich den Raum und sorgt für Gänsehaut – besonders wirkungsvoll, wenn die Melodie danach <strong>stufenweise in Gegenrichtung</strong> wieder ausgleicht.","sec1Contours":"<strong>Die 4 klassischen Melodiekonturen:</strong> <em>Bogen</em> (steigt zum Höhepunkt und fällt ruhig ab – der Evergreen), <em>Welle</em> (pendelt sanft auf und ab), <em>Aufstieg</em> (baut Spannung zum Refrain auf) und <em>Abstieg</em> (seufzend, entspannend).","sec1BtnStepwise":"▶ Singbare Bogen-Melodie (Schritte + gezielter Sprung)","sec1BtnJumpy":"▶ Kontrast: Nur weite Sprünge (unruhig & schwer zu merken)","sec2Tag":"2. Motiv, Variation & Sequenz","sec2Chip":"Aus 3 Tönen wird ein Song","sec2Title":"Wiederholung mit kleiner Änderung: Das Geheimnis von Ohrwürmern","sec2Lead":"Ein <strong>Motiv</strong> ist die kleinste erkennbare musikalische Idee – oft nur 3 bis 5 Töne mit einem griffigen Rhythmus (denke an das legendäre <em>Ta-ta-ta-taaa</em> aus Beethovens 5. Sinfonie). Gute Melodien werfen nicht alle zwei Takte neue Ideen in den Raum, sondern <strong>entwickeln ein einziges Motiv</strong> weiter:","sec2Items":["<strong>Wörtliche Wiederholung:</strong> Das Ohr liebt Wiedererkennung! Ein Motiv zweimal zu bringen, verankert es sofort im Gedächtnis.","<strong>Sequenz (Stufenweise Versetzung):</strong> Dasselbe Motiv wandert eine Tonstufe höher oder tiefer weiter (z. B. <code>C–D–E</code> → <code>D–E–F</code> → <code>E–F–G</code>). So entsteht Vorwärtsdrang bei maximaler Vertrautheit.","<strong>Rhythmische Variation:</strong> Dieselben Töne mit neuem Rhythmus (Synkope, Punktierung oder Pause) klingen sofort frisch, bleiben aber verwandt.","<strong>Höhepunkt (Climax):</strong> Beim dritten Anlauf bricht die Melodie aus dem Muster aus und erreicht ihren höchsten oder ausdrucksstärksten Ton."],"sec2BtnSeq":"▶ Motiv-Sequenz (gleiche Figur steigt aufwärts)","sec2BtnVar":"▶ Motiv + rhythmische Variation (gleiche Töne, neuer Groove)","sec3Tag":"3. Phrasierung & Frage–Antwort","sec3Chip":"Vordersatz • Nachsatz • Atem","sec3Title":"Satzzeichen der Musik: Warum Pausen genauso wichtig sind wie Töne","sec3Lead":"Eine Melodie ohne Pausen klingt wie ein Text ohne Punkt und Komma. Meist gruppieren sich Melodien in 2- oder 4-taktige <strong>Phrasen</strong>, die wie ein Gespräch aus <strong>Frage (Vordersatz)</strong> und <strong>Antwort (Nachsatz)</strong> funktionieren:","sec3Steps":["<strong>1. Die musikalische Frage (Halbschluss):</strong> Endet auf einem spannungsgeladenen Ton der Dominante (<code>V</code> – oft <code>Re</code> oder <code>Ti</code>). Das Ohr spürt sofort: „Da kommt noch etwas!“","<strong>2. Das Atemloch (Pause):</strong> Ein kurzer Moment Stille lässt die Frage wirken, gibt der Stimme Luft und öffnet Platz für ein kleines Begleit-Fill.","<strong>3. Die musikalische Antwort (Ganzschluss):</strong> Greift den Anfang der Frage auf, biegt aber am Schluss ruhig auf den Grundton (<code>I</code> / <code>Do</code>) ab – das Gefühl von „Angekommen“."],"sec3BtnQuestion":"▶ Offene Frage (endet gespannt auf V)","sec3BtnAnswer":"▶ Geschlossene Antwort (landet ruhig auf I)","sec3BtnPeriod":"▶ Komplette Frage–Antwort-Periode","sec4Tag":"4. Akkordtöne vs. Spannungstöne","sec4Chip":"Melodie trifft Harmonie","sec4Title":"Wie sich Melodietöne an den Akkorden darunter reiben und lösen","sec4Lead":"Über jedem Akkord haben die 7 Töne der Tonleiter ganz unterschiedliche Rollen – wer diesen Unterschied hört, durchschaut sofort den emotionalen Kern einer Melodie:","sec4Items":["<strong>Akkordtöne (<code>1, 3, 5</code> – stabile Anker):</strong> Sie gehören direkt zum laufenden Akkord. Landet eine Melodie auf ihnen (besonders auf betonten Zählzeiten), klingt sie klar, geerdet und sicher.","<strong>Durchgangstöne &amp; Wechselnoten:</strong> Liegen meist auf unbetonten Schlägen und verbinden zwei Akkordtöne geschmeidig miteinander (z. B. <code>C – D – E</code> über C-Dur: <code>D</code> führt elegant von <code>C</code> nach <code>E</code>).","<strong>Vorhalt (Appoggiatura) – der Gänsehaut-Trick:</strong> Ein akkordfremder Ton steht mutig genau auf dem <em>betonten</em> Taktschlag (z. B. <code>A</code> über C-Dur) und löst sich erst danach um einen Schritt in den Akkordton (<code>G</code>) auf. Genau diese kurze Reibung erzeugt Sehnsucht!"],"sec4BtnChordTones":"▶ Nur Akkordtöne (stabil, aber schlicht)","sec4BtnPassing":"▶ Mit Durchgangstönen & Vorhalt (lebendig & gefühlvoll)","sec5Tag":"5. Songformen & Spannungsbogen","sec5Chip":"Intro • Strophe • Refrain • Bridge","sec5Title":"Die Architektur ganzer Songs","sec5Lead":"Ein ganzer Song entsteht, indem man kontrastierende Melodieteile zu einem dramaturgischen Bogen verbindet. Diese sechs Bausteine begegnen dir in fast jedem Pop-, Rock- und Folk-Stück:","sec5Parts":[{"name":"Intro","role":"Eröffnung & Atmosphäre","desc":"Stellt Tempo, Tonart und Klangfarbe vor – oft mit dem zentralen Riff oder Akkordmuster, noch ohne Gesang."},{"name":"Strophe (Verse)","role":"Geschichte & Aufbau","desc":"Erzählt den Text und bewegt sich meist in ruhigerer, tieferer Gesangslage, damit später noch Luft nach oben bleibt."},{"name":"Pre-Chorus","role":"Spannungsrampe","desc":"Kurzer Übergangsteil (2–4 Takte), der harmonisch und melodisch anzieht und maximale Vorfreude auf den Refrain erzeugt."},{"name":"Refrain (Chorus)","role":"Höhepunkt & Hook","desc":"Das emotionale Zentrum des Songs: eingängigste Melodie, meist höhere Lage, klarer Rhythmus und volleres Arrangement."},{"name":"Bridge (C-Teil)","role":"Kontrast & Wendepunkt","desc":"Bricht nach dem 2. Refrain bewusst aus (neue Akkorde, neue Melodiekontur), damit der finale Refrain wieder richtig zündet."},{"name":"Outro","role":"Ausklang & Schlussbild","desc":"Führt die Energie ruhig zurück, wiederholt die Hook oder setzt einen überraschenden Schlussakkord."}],"sec5FormLink":"Formenlehre","sec5Note":"<strong>Zwei große Klassiker der Formenlehre:</strong> Moderne Songs nutzen meist die <strong>Strophe–Refrain-Form</strong> (z. B. <code>Intro – V1 – C – V2 – C – Bridge – C – Outro</code>). Jazz-Standards, Musicals und viele Beatles-Songs (z. B. „Yesterday“) nutzen die <strong>AABA-Form</strong>: zweimal das Hauptthema (<code>A</code>), ein kontrastierender Mittelteil (<code>B</code> / Bridge) und die Rückkehr zu <code>A</code>.","sec6Tag":"6. Gehörbildungs-Kompass fürs Melodiediktat","sec6Chip":"4-Schritte-Methode","sec6Title":"So merkst und erkennst du Melodien im Training sicher","sec6Steps":["<strong>1. Erst die Kontur, nicht Einzeltöne:</strong> Zeichne im Kopf mit, wo die Linie steigt, fällt oder einen Sprung macht – genau wie eine kleine Gebirgskette.","<strong>2. Startton &amp; Zielton in der Tonart verankern:</strong> Höre nach der Referenzkadenz zuerst, auf welcher Solfège-Stufe (<code>Do, Mi, Sol …</code>) die Phrase beginnt und wo sie landet.","<strong>3. Rhythmus vom Ton trennen:</strong> Klopfe oder sprich im Kopf erst das rhythmische Muster (Achtel, Viertel, Punktierung) und fülle dann die Tonhöhen ein.","<strong>4. Sofort innerlich mitsingen:</strong> Wer eine Phrase nach einmaligem Hören lautlos nachsingen kann, hat sie im Kurzzeitgedächtnis gespeichert und kann jeden Ton in Ruhe prüfen."],"sec6JumpSolfege":"Zu Solfège & Stufen →","sec6JumpIntervals":"Zu Intervallen →","sec6JumpRhythm":"Zu Rhythmus & Takte →","sec6JumpArranging":"Zu Arrangieren →"};
const COUNTERPOINT_REFERENCE_COPY_DE = {"sec1Tag":"1. Was ist Kontrapunkt?","sec1Chip":"Punctus contra punctum","sec1Title":"Wenn zwei Melodien ein gleichberechtigtes Gespräch führen","sec1Lead":"Der Begriff <strong>Kontrapunkt</strong> stammt vom lateinischen <em>punctus contra punctum</em> – wörtlich „Punkt gegen Punkt“ (Punkt = Note). Statt einer Melodie mit stummer Akkordbegleitung webt der Kontrapunkt <strong>zwei oder mehr eigenständige Melodielinien</strong> so ineinander, dass jede Stimme für sich singbar bleibt und alle gemeinsam schlüssige Harmonien ergeben:","sec1LeftTitle":"Homophonie (Vertikal)","sec1LeftText":"Eine klare Hauptmelodie führt, während die übrigen Stimmen als geschlossener Akkord-Teppich darunter folgen. Ideal für Songs mit Text im Fokus.","sec1RightTitle":"Polyphonie / Kontrapunkt (Horizontal)","sec1RightText":"Mehrere gleichberechtigte Linien bewegen sich mit eigener Kontur und eigenem Rhythmus. Das Ohr kann jeder Stimme einzeln folgen oder ihr Zusammenspiel genießen.","sec1BtnHomo":"▶ Homophonie (Melodie + Akkordblöcke)","sec1BtnPoly":"▶ Kontrapunkt (zwei selbstständige Stimmen)","sec2Tag":"2. Die 4 Stimmbewegungen","sec2Chip":"Das Bewegungs-ABC","sec2Title":"Wie sich zwei Stimmen zueinander bewegen können","sec2Lead":"Sobald zwei Stimmen von einem Ton zum nächsten schreiten, entstehen genau <strong>vier mögliche Bewegungsarten</strong> – sie entscheiden darüber, ob Stimmen verschmelzen oder eigenständig leuchten:","sec2Motions":[{"name":"Gegenbewegung (Motus contrarius)","desc":"Eine Stimme steigt, die andere fällt. Das Herzstück des Kontrapunkts: Sie erzeugt die größte Unabhängigkeit und räumliche Weite."},{"name":"Seitenbewegung (Motus obliquus)","desc":"Eine Stimme bleibt liegen, während die andere sich bewegt. Schafft Ruhe, klare Orientierung und bildet die Basis für ausdrucksstarke Vorhalte."},{"name":"Parallelbewegung (Motus parallelus)","desc":"Beide Stimmen bewegen sich im selben Abstand in dieselbe Richtung. In Terzen und Sexten klingt das warm und voll – bei Quinten und Oktaven verschmelzen die Stimmen zu stark."},{"name":"Gerade Bewegung (Motus rectus)","desc":"Beide Stimmen gehen in dieselbe Richtung, aber mit wechselndem Intervall (z. B. Terz → Sexte). Sparsam eingesetzt hält sie die Balance."}],"sec2BtnContrary":"▶ Gegenbewegung (öffnen & schließen)","sec2BtnOblique":"▶ Seitenbewegung (eine Stimme ruht)","sec2BtnParallel":"▶ Parallelbewegung (warme Terzen)","sec2BtnSimilar":"▶ Gerade Bewegung (gleiche Richtung, neuer Abstand)","sec3Tag":"3. Konsonanz & Parallelen-Verbot","sec3Chip":"Hörpsychologie statt Bürokratie","sec3Title":"Warum parallele Quinten und Oktaven im Kontrapunkt verboten sind","sec3Lead":"Die berühmten Regeln des Kontrapunkts sind keine trockene Pflicht, sondern angewandte Akustik – ihr einziges Ziel ist es, <strong>jede Stimme klar hörbar und selbstständig zu halten</strong>:","sec3Items":["<strong>Vollkommene Konsonanzen (<code>1, 5, 8</code>):</strong> Prime, Quinte und Oktave haben so einfache Schwingungsverhältnisse, dass viele ihrer Obertöne zusammenfallen. Laufen zwei Stimmen parallel in Quinten oder Oktaven, verschmelzen sie im Ohr kurzzeitig zu einer einzigen Stimme – die Mehrstimmigkeit bricht zusammen!","<strong>Unvollkommene Konsonanzen (<code>3, 6</code>):</strong> Terzen und Sexten sind das Rückgrat des Kontrapunkts: Sie klingen warm und farbig, ohne die Eigenständigkeit der Stimmen aufzulösen.","<strong>Dissonanzen (<code>2, 4, 7, Tritonus</code>):</strong> Reibung sorgt für Leben und Vorwärtsdrang. Im strengen Satz platzt eine Dissonanz nicht unvorbereitet hinein, sondern erscheint fließend als Durchgang oder gebundener Vorhalt und löst sich stufenweise auf. Die Quarte zählt dabei nur über dem tiefsten Ton als Dissonanz – akustisch ist 4:3 eine Konsonanz.","<strong>Rhythmische Arbeitsteilung &amp; eigene Höhepunkte:</strong> Ruht die obere Stimme auf einem langen Ton, darf die untere aufblühen – und jede Linie hat ihren eigenen höchsten Punkt zu einer anderen Zeit."],"sec3BtnParFifths":"▶ Parallele Quinten (Stimmen verschmelzen hohl)","sec3BtnContraryThirds":"▶ Gegenbewegung (klar & lebendig)","sec4Tag":"4. Die 5 Gattungen nach Fux","sec4Chip":"Gradus ad Parnassum (1725)","sec4Title":"Schritt für Schritt zum freien Kontrapunkt","sec4Lead":"Der Komponist Johann Joseph Fux entwickelte ein Trainingsprogramm, nach dem schon Mozart, Haydn und Beethoven lernten. Über einer ruhigen Grundmelodie – dem <strong>Cantus firmus</strong> – übt man fünf aufeinander aufbauende Stufen (<em>Gattungen</em>):","sec4Species":[{"name":"1. Gattung","role":"1 : 1 • Note gegen Note","desc":"Auf jeden Ton des Cantus firmus genau ein konsonanter Ton. Schärft den Blick für Gegenbewegung und saubere Zielintervalle."},{"name":"2. Gattung","role":"2 : 1 • Zwei gegen eine","desc":"Zwei halbe Noten pro Ton des Cantus firmus. Erstmals kommen fließende, unbetonte Durchgangsdissonanzen ins Spiel."},{"name":"3. Gattung","role":"4 : 1 • Vier gegen eine","desc":"Vier Viertel pro Ton des Cantus firmus. Lebendige Melodiebögen mit Durchgangs- und Wechselnoten entstehen."},{"name":"4. Gattung","role":"Synkopen & Vorhalte","desc":"Ein konsonanter Ton wird über den Taktstrich gehalten, reibt sich kurz als Dissonanz (z. B. 7–6 oder 4–3) und löst sich sanft abwärts auf."},{"name":"5. Gattung","role":"Floridus • Blühend","desc":"Verbindet alle vier Gattungen frei zu einer ausdrucksstarken, geschmeidigen Gegenmelodie – echte Musik!"}],"sec4Note":"<strong>Hör-Tipp für die 4. Gattung:</strong> Achte beim dritten Hörbeispiel auf die kurze Reibung genau auf jedem neuen Basston – das ist der berühmte <strong>Vorhalts-Effekt</strong> (<em>Suspension</em>), der von Palestrina über Bach bis zu modernen Filmscores für Gänsehaut sorgt.","sec4BtnSp1":"▶ 1. Gattung (Note gegen Note)","sec4BtnSp2":"▶ 2. Gattung (2 : 1 mit Durchgangstönen)","sec4BtnSp4":"▶ 4. Gattung (7–6-Vorhaltskette mit Synkopen)","sec5Tag":"5. Imitation, Kanon & Fuge","sec5Chip":"Eine Idee, viele Stimmen","sec5Title":"Wenn Stimmen sich gegenseitig nachahmen und spiegeln","sec5Lead":"Kontrapunkt wird besonders faszinierend, wenn die Stimmen nicht nur irgendwie zusammenpassen, sondern <strong>dasselbe musikalische Thema</strong> untereinander weiterreichen:","sec5Items":["<strong>Imitation:</strong> Stimme 2 greift kurz nach Stimme 1 exakt dasselbe Motiv auf – oft auf derselben Tonhöhe, eine Oktave tiefer oder eine Quinte höher.","<strong>Kanon:</strong> Die strengste Form der Imitation. Alle Stimmen spielen oder singen über das ganze Stück genau dieselbe Melodie, nur zeitversetzt (wie bei „Bruder Jakob“; in Pachelbels Kanon bilden drei Violinen den Kanon über einem wiederholten Bass).","<strong>Fuge:</strong> Die Königsdisziplin (meisterhaft bei Johann Sebastian Bach). Eine Stimme stellt das Thema (<em>Dux</em>) allein vor, die nächste antwortet auf der Quinte (<em>Comes</em>), während Stimme 1 eine eigene Gegenmelodie (<em>Kontrasubjekt</em>) weiterspinnt.","<strong>Spiegel &amp; Verwandlung:</strong> Komponisten drehen ein Thema auf den Kopf (<em>Umkehrung</em> – jeder Schritt aufwärts wird zum Schritt abwärts), dehnen es in Zeitlupe (<em>Augmentation</em>) oder spielen es rückwärts (<em>Krebs</em>)."],"sec5BtnCanon":"▶ Zweistimmiger Kanon (zeitversetzte Imitation)","sec5BtnInversion":"▶ Thema & Umkehrung (Spiegelbild im Kontrapunkt)","sec6Tag":"6. Kontrapunkt heute & Hör-Kompass","sec6Chip":"Von Bach bis Pop & Film","sec6Title":"Wo dir Kontrapunkt jeden Tag begegnet – und wie du ihn hörst","sec6Lead":"Kontrapunkt klingt nicht nur nach Barock-Orgel oder Renaissance-Chor: Ein <strong>Walking Bass</strong> im Jazz, Paul McCartneys melodiöse Basslinien bei den Beatles, zwei sich antwortende E-Gitarren im Rock, Gegenmelodien im Pop-Refrain oder epische Filmmusik-Themen nutzen exakt dieselben Prinzipien.","sec6Steps":["<strong>1. Stimmen einzeln verfolgen:</strong> Höre eine Passage zweimal – beim ersten Mal singst du innerlich die höchste Linie mit, beim zweiten Mal nur den tiefsten Bass.","<strong>2. Auf Öffnen und Schließen achten:</strong> Wenn die obere Linie steigt und der Bass fällt, hörst du sofort das typische Aufblühen der Gegenbewegung.","<strong>3. Vorhalte als Reibung spüren:</strong> Achte auf kurze Spannungsmomente auf betonten Schlägen, die sich sofort einen Schritt tiefer entspannen.","<strong>4. Selbst im Arrangement nutzen:</strong> Halte eine Stimme ruhig, wenn die Hauptmelodie viel los hat – und lass die Gegenstimme in den Atemlöchern antworten."],"sec6JumpMelody":"Zu Melodie & Songform →","sec6JumpIntervals":"Zu Intervallen →","sec6JumpChords":"Zu Akkorden →","sec6JumpArranging":"Zu Arrangieren →"};
const INTONATION_REFERENCE_COPY_DE = {"sec1Tag":"1. Was ist Intonation?","sec1Chip":"Cent & Feinabstimmung","sec1Title":"Mehr als „richtig oder falsch“ – die Kunst des exakten Treffens","sec1Lead":"<strong>Intonation</strong> bedeutet, einen Ton nicht nur ungefähr, sondern im Klangzusammenhang exakt sauber zu treffen – bezogen auf einen Grundton, einen Akkord oder das Ensemble. Feine Abweichungen messen Musiker:innen in <strong>Cent</strong>: 100 Cent sind genau ein Halbton, 1.200 Cent eine Oktave.","sec1LeftTitle":"Zu tief (flat, − Cent)","sec1LeftText":"Klingt matt, schwer oder „hängend“. Im Chor, bei Streichern und Bläsern passiert das oft bei sinkender Körperspannung oder in absteigenden Linien.","sec1RightTitle":"Zu hoch (sharp, + Cent)","sec1RightText":"Klingt eng, gedrückt oder schrill. Entsteht häufig bei zu viel Druck, Luft oder Anspannung – besonders in hohen Lagen und bei lauten Stellen.","sec1BtnFlat":"▶ Zu tief (−25 ct)","sec1BtnClean":"▶ Sauber (0 ct)","sec1BtnSharp":"▶ Zu hoch (+25 ct)","sec2Tag":"2. Schwebungen hören","sec2Chip":"Akustischer Kompass","sec2Title":"Warum das Ohr Verstimmungen als „Wabern“ spürt","sec2Lead":"Sind zwei Töne minimal gegeneinander verstimmt, verstärken und schwächen sich ihre Schallwellen abwechselnd – ein rhythmisches Pulsieren entsteht: die <strong>Schwebung</strong>. Je größer der Abstand, desto schneller das Flirren. Rückt der Ton an die saubere Stelle, wird das Wogen langsamer und verschwindet schließlich ganz. Wie schnell, hängt auch von der Tonhöhe ab: Bei a¹ (440 Hz) ergeben 30 Cent etwa 8 Schwebungen pro Sekunde, 10 Cent etwa 2,5 – eine Oktave tiefer nur halb so viele.","sec2Facts":[{"name":"±30–35 ct (deutlich)","desc":"Schnelles, unruhiges Flirren – leicht zu hören und ideal für den Einstieg."},{"name":"±15–20 ct (mittel)","desc":"Klar hörbares Pulsieren wie ein sanftes Tremolo über dem Klang."},{"name":"±5–10 ct (fein)","desc":"Langsames, träges Wogen – der Feinbereich für Chor, Orchester und Studio."},{"name":"0 ct (eingerastet)","desc":"Ruhiges Leuchten und spürbare Resonanz – der Ton „rastet ein“."}],"sec2BtnFast":"▶ Starkes Flirren (+30 ct)","sec2BtnSlow":"▶ Langsames Wogen (+10 ct)","sec2BtnLocked":"▶ Eingerastet (0 ct)","sec3Tag":"3. Reine vs. gleichstufige Stimmung","sec3Chip":"Warum 5 : 4 einrastet","sec3Title":"Im Akkord klingt „rein“ anders als am Klavier","sec3Lead":"Ein Klavier nutzt die <strong>gleichstufige Stimmung</strong> (jeder Halbton genau 100 Cent), damit alle 24 Tonarten gleichermaßen funktionieren. Stimmen, Streicher und Bläser können jeden Ton flexibel anpassen und stimmen Akkorde <strong>rein</strong>, sodass sich die Obertöne ohne Schwebung treffen:","sec3Ratios":[{"name":"Oktave (2 : 1)","offset":"0 ct","desc":"In beiden Stimmungen identisch – absolut ruhig, offen und ohne Reibung."},{"name":"Reine Quinte (3 : 2)","offset":"+2 ct","desc":"Nur winzige 2 Cent weiter als am Klavier – das stabile Rückgrat im Ensemble."},{"name":"Große Terz (5 : 4)","offset":"−14 ct","desc":"Spürbar tiefer als am Klavier! Im Dur-Akkord erzeugt genau das den warmen, strahlenden „Einrast-Effekt“."},{"name":"Kleine Terz (6 : 5)","offset":"+16 ct","desc":"Spürbar höher als am Klavier – schenkt Moll-Akkorden klare Ruhe statt stumpfem Druck."}],"sec3Note":"<strong>Wichtig für die Übung:</strong> Im Intonations-Trainer gilt deshalb <em>rein gestimmt</em> zum Bordun oder Akkord als „sauber“ – genau so, wie Streicher, Bläser und Chöre in der Praxis intonieren.","sec3BtnThirdEt":"▶ Dur-Terz gleichstufig (+14 ct)","sec3BtnThirdJust":"▶ Dur-Terz rein (5 : 4)","sec3BtnChordCompare":"▶ Dur-Akkord: gleichstufig → rein","sec4Tag":"4. Intonation im Zusammenklang","sec4Chip":"Harmonie & Melodie","sec4Title":"Dieselbe Note braucht je nach Rolle eine andere Feinabstimmung","sec4Lead":"Gute Intonation ist nicht starr – Musizierende balancieren ständig zwischen <strong>vertikalem</strong> (Akkord-) und <strong>horizontalem</strong> (Melodie-)Hören:","sec4Items":["<strong>Akkord-Terzen (vertikal):</strong> In liegenden Dur-Akkorden die große Terz leicht entspannen (−14 ct), in Moll-Akkorden die kleine Terz sanft anheben (+16 ct), bis das Flirren verschwindet.","<strong>Leittöne (horizontal):</strong> In einer Melodie zieht der Leitton (z. B. H vor C) oft ein Stück nach oben zum Zielton – das erhöht die melodische Spannung.","<strong>Grundton &amp; Quinte als Anker:</strong> Bass und Quinte tragen das Fundament. Stehen sie ruhig, finden Terzen und Sexten fast von selbst ihren Platz.","<strong>Lautstärke &amp; Lage:</strong> Beim Lauterwerden oder in hohen Lagen rutschen viele Stimmen und Instrumente nach oben – bewusst locker bleiben und nach unten hören."],"sec4BtnChordSharp":"▶ Dur-Akkord: Terz zu hoch (+18 ct über rein)","sec4BtnChordJust":"▶ Dur-Akkord: rein gestimmt","sec4BtnMinorJust":"▶ Moll-Akkord: rein gestimmt","sec5Tag":"5. Typische Fallen in der Praxis","sec5Chip":"Stimme, Streicher, Bläser","sec5Title":"Worauf unterschiedliche Instrumente besonders achten","sec5Lead":"Jedes Instrument hat eigene Intonations-Tücken – wer sie kennt, korrigiert blitzschnell nach Gehör:","sec5Tips":[{"name":"Gesang &amp; Chor","desc":"Absteigende Linien und lange Haltetöne sinken oft ab; große Terzen im Schlussakkord dafür lieber entspannt und nicht hochdrücken."},{"name":"Streicher (Geige, Cello …)","desc":"Leere Saiten als reine Quinten-Referenz nutzen und beim Lagenwechsel den Zielton erst innerlich hören, dann greifen."},{"name":"Bläser (Holz &amp; Blech)","desc":"Ansatz, Luftführung und Raumtemperatur verschieben einzelne Töne – regelmäßiges Üben mit Bordun schult den automatischen Ausgleich."},{"name":"Gitarre &amp; Bünde","desc":"Zu fester Griffdruck oder seitliches Ziehen macht Töne zu hoch; Saiten direkt hinter dem Bundstäbchen mit leichtem Druck greifen."}],"sec6Tag":"6. Übe-Kompass für feine Ohren","sec6Chip":"Praxis-Strategie","sec6Title":"In 4 Schritten zu sicherer Intonation","sec6Lead":"Intonation ist kein angeborenes Talent, sondern gezielte Gewöhnung – schon wenige Minuten täglich über einem ruhigen Bezugston verändern das Hören spürbar:","sec6Steps":["<strong>1. Erst das Fundament wirken lassen:</strong> Höre bewusst in den Bordun oder Akkord hinein, bevor du urteilst – suche das ruhige „Einrasten“, nicht eine isolierte Tonhöhe.","<strong>2. Leise mitsummen:</strong> Bei Unsicherheit zuerst den Bezugston und dann den Zielton kurz mitsummen – oft spürt der Körper sofort, ob der Ton nach oben oder unten will.","<strong>3. Kopfhörer &amp; mittlere Lautstärke:</strong> Gerade bei ±5–15 Cent sind feine Schwebungen über Kopfhörer deutlich klarer als über kleine Handylautsprecher.","<strong>4. Bordun + Trainer kombinieren:</strong> Spiele oder singe langsame Tonleitern zum Werkzeug <em>Bordun &amp; Stimmton</em> und verfeinere dein Urteil im <em>Intonations-Trainer</em> von Stufe 1 bis 5."],"sec6JumpIntervals":"Zu Intervalle →","sec6JumpVocals":"Zu Gesang &amp; Stimme →","sec6JumpPhysics":"Zu Physik &amp; Klang →","sec6JumpTemperament":"Artikel: Stimmung &amp; Komma →"};
const TABLATURE_REFERENCE_COPY_DE = {"sec1Tag":"1. Sechs Linien, sechs Saiten","sec1Chip":"Hohe Saite oben","sec1Title":"Ein Bild vom Griffbrett","sec1Lead":"Eine <strong>Tabulatur</strong>, kurz <strong>Tab</strong>, zeigt dir, wo du auf der Gitarre greifst. Jede Linie steht für eine Saite: ganz oben die dünne, hohe <strong>e-Saite</strong>, ganz unten die dicke, tiefe <strong>E-Saite</strong>.","sec1Memory":"<strong>Merkbild:</strong> Leg die Gitarre flach auf den Schoß, die Saiten zeigen zur Decke. Von dir aus gesehen liegt die hohe e-Saite jetzt am weitesten weg, also oben, genau wie im Tab.","sec1FigTitle":"C-Dur-Akkord: erst Ton für Ton, dann zusammen","sec1FigText":"Von links: A-Saite im 3. Bund, D-Saite im 2. Bund, G-Saite leer, {h}-Saite im 1. Bund, hohe e-Saite leer. Ganz rechts klingen alle fünf gleichzeitig.","sec1BtnSeq":"Nacheinander","sec1BtnAll":"Zusammen","sec1Points":["Die Buchstaben links sind die Namen der Saiten. Viele Tabs lassen sie weg.","„TAB“ am Anfang sagt nur: Das hier ist eine Tabulatur, keine Notenzeile."],"sec2Tag":"2. Zahlen lesen","sec2Chip":"Bund, nicht Finger","sec2Title":"Jede Zahl ist ein Bund","sec2Lead":"Die Zahl sagt dir, in welchem <strong>Bund</strong> du die Saite drückst. Bünde sind die Felder zwischen den Metallstäben am Hals. Gezählt wird vom Kopf der Gitarre aus.","sec2Points":["<strong>3</strong> heißt: im 3. Bund drücken. Welchen Finger du nimmst, steht nicht da.","<strong>0</strong> heißt Leersaite: zupfen, ohne zu greifen.","<strong>x</strong> heißt abgedämpft: Du berührst die Saite nur, es klickt.","<strong>Nebeneinander</strong> heißt nacheinander, von links nach rechts. <strong>Übereinander</strong> heißt gleichzeitig.","Steht auf einer Linie keine Zahl, spielst du die Saite nicht."],"sec2FigTitle":"Kurzes Riff zum Mitlesen","sec2FigText":"Es beginnt so: A-Saite zweimal leer, A-Saite im 3. Bund, D-Saite leer. Am Ende klingen zwei Saiten gleichzeitig. Die Markierung zeigt, wo du gerade bist.","sec2Btn":"Riff anhören","sec3Tag":"3. Tab, Griffbild oder Noten?","sec3Chip":"Drei Schreibweisen","sec3Title":"Dreimal derselbe a-Moll-Akkord","sec3Lead":"Tab und Noten zeigen den Akkord hier Ton für Ton, das Griffbild zeigt ihn auf einmal.","sec3Btn":"Anhören","sec3TabTitle":"Tab","sec3TabText":"<strong>Zeigt</strong> Saite, Bund und Reihenfolge. <strong>Es fehlen</strong> die Tonnamen und oft der Rhythmus.","sec3GripTitle":"Griffbild","sec3GripLabel":"Griffbild a-Moll, von der tiefen E-Saite aus: nicht spielen, leer, 2. Bund, 2. Bund, 1. Bund, leer","sec3GripText":"<strong>Zeigt</strong> den ganzen Griff. Die Saiten stehen senkrecht, die tiefe E-Saite links, x heißt nicht spielen. <strong>Es fehlen</strong> Reihenfolge und Rhythmus.","sec3NotesTitle":"Noten","sec3NotesText":"<strong>Zeigen</strong> Tonhöhe und Dauer, für jedes Instrument. <strong>Es fehlt,</strong> auf welcher Saite du den Ton spielst.","sec3Tool":"Im Griffbrett siehst du jeden Griff auch als Tab. Tippe dort auf „Als Tab“.","sec4Tag":"4. Rhythmus im Tab","sec4Chip":"Mal da, mal nicht","sec4Title":"Gleiche Zahlen, anderer Rhythmus","sec4Lead":"Die Zahlen sagen dir, was du greifst, aber nicht, wie lange es klingt. Dafür findest du drei Lösungen:","sec4Points":["<strong>Kein Rhythmus:</strong> So sind viele Tabs im Internet. Der Abstand der Zahlen ist höchstens ein Hinweis.","<strong>Hälse am Tab:</strong> Striche und Balken stehen direkt an den Zahlen oder unter den Linien.","<strong>Noten darüber:</strong> Die Notenzeile zeigt den Rhythmus, der Tab den Griff."],"sec4LegendTitle":"So schreibt es Lauscher","sec4LegendText":"Von links: <strong>Viertel</strong> mit Hals, zwei <strong>Achtel</strong> mit Balken, <strong>Halbe</strong> mit Kreis und Hals, <strong>Ganze</strong> mit Kreis ohne Hals. Eine feste Regel gibt es nicht, andere Hefte schreiben es anders.","sec4ATitle":"Rhythmus A","sec4AText":"Zwei Viertel, zwei Achtel, eine Viertel.","sec4ABtn":"Rhythmus A anhören","sec4BTitle":"Rhythmus B","sec4BText":"Vier Achtel, dann eine Halbe.","sec4BBtn":"Rhythmus B anhören","sec4Tip":"<strong>Tipp:</strong> Erst hören, dann spielen. Hast du den Klang im Ohr, musst du dem Tab nur noch die Griffe entnehmen.","sec4Article":"Artikel: Stimmt dieser Tab? →","sec5Tag":"5. Spielzeichen","sec5Chip":"Gedruckt und im Internet","sec5Title":"Wie ein Ton gespielt wird","sec5Lead":"Zeichen an den Zahlen verraten die Spieltechnik. Oben siehst du jeweils das gedruckte Zeichen, neben dem Namen die Schreibweise in Internet-Tabs.","sec5Hammer":"Nur den ersten Ton zupfen. Für den zweiten schlägst du einen Finger auf die Saite.","sec5Pull":"Nur den ersten Ton zupfen. Dann ziehst du den Finger ab, und der tiefere Ton klingt.","sec5Slide":"Der Finger rutscht auf der Saite zur nächsten Zahl, aufwärts oder abwärts.","sec5Bend":"Die Saite zur Seite ziehen, bis der Ton höher klingt. ½ heißt: einen Halbton höher.","sec5Vibrato":"Der Greiffinger bewegt die Saite leicht, der Ton bebt.","sec5Palm":"Der Handballen liegt am Steg leicht auf den Saiten. Es klingt kurz und dumpf.","sec5MuteName":"Abgedämpft","sec5Mute":"Die Greifhand berührt die Saite nur. Es klickt, ohne klaren Ton.","sec5Note":"Internet-Tabs sind nicht einheitlich. Oft steht am Anfang oder Ende eine Zeichenerklärung.","sec6Tag":"6. Stimmung und Kapodaster","sec6Chip":"Steht meist am Anfang","sec6Title":"Erst stimmen, dann greifen","sec6Lead":"Steht nichts dabei, gilt die <strong>Standardstimmung</strong>, von tief nach hoch: E A D G {h} e. Eine andere Stimmung oder ein Kapodaster steht meist am Anfang des Tabs.","sec6FigTitle":"Drop D","sec6FigText":"Die tiefe E-Saite wird einen Ganzton tiefer auf D gestimmt. So greifst du kräftige Akkorde auf den drei tiefen Saiten mit nur einem Finger.","sec6Points":["<strong>Mit Kapodaster</strong> zählen die Zahlen ab dem Kapo: 0 ist die Saite, die am Kapo beginnt, 2 ist der zweite Bund nach dem Kapo.","Sitzt der Kapo im 2. Bund, klingt alles zwei Halbtöne höher. Die Zahlen bleiben gleich."],"sec7Tag":"7. Bass und andere Instrumente","sec7Chip":"Linien = Saiten","sec7Title":"Vier Saiten, vier Linien","sec7Lead":"Tabs gibt es für viele Zupfinstrumente, meist mit einer Linie je Saite. Beim <strong>Bass</strong> sind es vier: oben die hohe G-Saite, unten die tiefe E-Saite.","sec7FigTitle":"Basslauf in C-Dur","sec7FigText":"Auf dem Handy hörst du die tiefen Töne mit Kopfhörern besser.","sec7Btn":"Basslauf anhören","sec7Points":["<strong>Ukulele:</strong> auch vier Linien, von unten G C E A. Üblich ist ein hohes G, dann ist die unterste Linie nicht die tiefste Saite.","<strong>Eine Oktave tiefer:</strong> Gitarre und Bass klingen eine Oktave tiefer, als ihre Noten geschrieben sind. Beim Tab spielt das keine Rolle, denn er zeigt den Griff."],"linkTitle":"Tabs für Gitarre und Bass","linkText":"Neben Noten gibt es die Tabulatur: Linien stehen für Saiten, Zahlen für Bünde.","linkBtn":"Wissen: Tabulatur →"};
const SOLFEGE_STEPS = [{"syllable":"Do","degree":"1. Stufe (Grundton)","semitones":0,"resolvePath":[0],"resolveDesc":"Ruht bereits in der Tonika (Do wird zur Bestätigung nochmals angeschlagen)","color":"sage","character":"Fels in der Brandung, Ruhepol, Zuhause","desc":"Alle anderen Töne beziehen ihre Spannung nur aus ihrem Verhältnis zu Do. Wenn eine Melodie auf Do endet, atmet das Ohr aus."},{"syllable":"Re","degree":"2. Stufe","semitones":2,"resolvePath":[2,0],"resolveDesc":"Auflösung abwärts zur Tonika: Re → Do","color":"peach","character":"Schwebend, fragend, auf dem Weg","desc":"Re steht zwischen Do und Mi. Bleibt eine Melodie auf Re stehen, klingt sie offen – sie zieht sanft einen Schritt zurück nach unten in die Tonika (Re → Do)."},{"syllable":"Mi","degree":"3. Stufe (Dur-Terz)","semitones":4,"resolvePath":[4,2,0],"resolveDesc":"Auflösung abwärts über die Tonleiter: Mi → Re → Do","color":"sage","character":"Warm, leuchtend, tröstend, stabil","desc":"Mi entscheidet über das Geschlecht der Tonart (Dur). Auf dem Weg nach Hause wandert er über Re sanft hinab zum Grundton Do."},{"syllable":"Fa","degree":"4. Stufe (Quarte)","semitones":5,"resolvePath":[5,4,2,0],"resolveDesc":"Auflösung abwärts zur Tonika: Fa → Mi → Re → Do","color":"peach","character":"Gewichtig, ernst, mit Zug nach unten","desc":"Fa liegt nur einen Halbton über Mi! Dadurch wirkt auf Fa eine spürbare Schwerkraft nach unten: Er fällt zunächst nach Mi und wandert weiter über Re nach Do."},{"syllable":"Sol","degree":"5. Stufe (Quinte)","semitones":7,"resolvePath":[7,9,11,12],"resolveDesc":"Auflösung aufwärts zur oberen Tonika: Sol → La → Ti → Do","color":"sage","character":"Strahlend, offen, kräftig, zweiter Anker","desc":"Ab Sol zieht die melodische Linie in der oberen Hälfte der Oktave nach oben zum hohen Do (Sol → La → Ti → Do)."},{"syllable":"La","degree":"6. Stufe (Sexte / Moll-Parallele)","semitones":9,"resolvePath":[9,11,12],"resolveDesc":"Auflösung aufwärts zur oberen Tonika: La → Ti → Do","color":"lilac","character":"Lyrisch, weich, ein Hauch Melancholie","desc":"La ist gleichzeitig der Grundton der parallelen Moll-Tonart. Im funktionalen Hören strebt La über den Leitton Ti nach oben in das helle Do."},{"syllable":"Ti","degree":"7. Stufe (Leitton)","semitones":11,"resolvePath":[11,12],"resolveDesc":"Direkte Leitton-Auflösung aufwärts: Ti → Do","color":"peach","character":"Magnetisch, spitz, drängend nach oben","desc":"Ti liegt nur einen einzigen Halbton unter dem oberen Do. Kein anderer Ton hat einen so starken Drang nach Auflösung wie Ti → Do!"}];
const SOLFEGE_STEPS_MINOR = [{"syllable":"Do","degree":"1. Stufe (Grundton)","semitones":0,"resolvePath":[0],"resolveDesc":"Ruht bereits in der Moll-Tonika (Do wird zur Bestätigung nochmals angeschlagen)","color":"sage","character":"Ernstes Zuhause, dunkler Ruhepol","desc":"Auch in Moll bleibt Do der Grundton, auf den alles zurückfällt. Der Moll-Dreiklang Do – Me – Sol färbt dieses Zuhause dunkler und ernster als in Dur."},{"syllable":"Re","degree":"2. Stufe","semitones":2,"resolvePath":[2,0],"resolveDesc":"Auflösung abwärts zur Tonika: Re → Do","color":"peach","character":"Unruhig, suchend, wie ein Seufzer","desc":"Re liegt einen Ganzton über Do. Weil direkt darüber das tiefere Me folgt, wirkt Re in Moll enger und unruhiger – es sinkt zurück ins Do."},{"syllable":"Me","degree":"♭3. Stufe (Moll-Terz)","semitones":3,"resolvePath":[3,2,0],"resolveDesc":"Auflösung abwärts über die Tonleiter: Me → Re → Do","color":"lilac","character":"Melancholisch, dunkel-warm, nachdenklich","desc":"Me ist die kleine Terz und macht die Tonart zu Moll – genau einen Halbton tiefer als Mi in Dur. Dieser eine Ton färbt den ganzen Klang traurig oder nachdenklich."},{"syllable":"Fa","degree":"4. Stufe (Quarte)","semitones":5,"resolvePath":[5,3,2,0],"resolveDesc":"Auflösung abwärts zur Tonika: Fa → Me → Re → Do","color":"peach","character":"Schwer, klagend, mit Zug nach unten","desc":"Fa liegt in Moll einen Ganzton über Me. Er trägt die Moll-Subdominante (iv) und sinkt über Me und Re zurück nach Do."},{"syllable":"Sol","degree":"5. Stufe (Quinte)","semitones":7,"resolvePath":[7,8,10,12],"resolveDesc":"Auflösung aufwärts zur oberen Tonika: Sol → Le → Te → Do","color":"sage","character":"Stabil, offen, zweiter Anker","desc":"Die Quinte ist in Dur und Moll gleich. Ab Sol zieht die Linie durch die obere Hälfte der Moll-Tonleiter hinauf zum hohen Do."},{"syllable":"Le","degree":"♭6. Stufe (kleine Sexte)","semitones":8,"resolvePath":[8,10,12],"resolveDesc":"Auflösung aufwärts zur oberen Tonika: Le → Te → Do","color":"lilac","character":"Sehnsüchtig, schmerzlich, dramatisch","desc":"Le liegt nur einen Halbton über Sol und zieht deshalb stark zurück nach unten (Le → Sol) – typisch für klagende Moll-Melodien. Hier hörst du den Weg nach oben über Te zum hohen Do."},{"syllable":"Te","degree":"♭7. Stufe (kleine Septime)","semitones":10,"resolvePath":[10,12],"resolveDesc":"Auflösung aufwärts zur oberen Tonika: Te → Do","color":"peach","character":"Weich, modal, ohne Leitton-Druck","desc":"Te liegt einen Ganzton unter dem oberen Do und drängt deshalb viel weniger als Ti in Dur. Für einen starken Schluss erhöht harmonisches Moll diese Stufe wieder zu Ti – den hörst du im Dur-Akkord V der Kadenz."}];
const KNOWLEDGE_ARTICLES = [{"id":"art-why-ear-training","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 8.5a6 6 0 1 1 11.4 2.5c-.6 1.3-1.4 1.9-1.9 3.1-.4 1-.5 2.4-1.7 3.2A2.5 2.5 0 0 1 10 15\"/><path d=\"M10.5 8.5a2.2 2.2 0 0 1 4 1.2c0 .9-.6 1.4-1 2.2\"/><path d=\"M19.5 6.5a8 8 0 0 1 0 7\"/></svg>","badgeClass":"badge-sage","title":"Warum überhaupt Gehörbildung?","subtitle":"Was trainierte Ohren dir bringen, für wen sie geeignet sind und wie du startest","tag":"Grundlagen & Motivation","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Warum Gehörbildung?</span>
        <h2>Die Brücke zwischen deinem Kopf und der Musik</h2>
        <p class="article-lead">
          Vielleicht kennst du das: Du hast eine Melodie im Kopf oder hörst einen Lieblingssong – doch am Instrument musst du erst lange herumprobieren, bis du die richtigen Töne findest. <strong>Gehörbildung</strong> trainiert genau diese Verbindung: Was dein Ohr wahrnimmt, verstehst du sofort als Muster, Spannung und Rhythmus.
        </p>

        <h3>Was bringt dir Gehörbildung ganz konkret?</h3>
        <ul class="article-steps-list">
          <li><strong>Melodien &amp; Songs schneller heraushören:</strong> Statt jeden Ton einzeln zu raten, erkennst du sofort Sprünge (<em>„Das ist eine Quinte aufwärts!“</em>) und typische Akkordfolgen (<em>„Das ist I–V–vi–IV!“</em>).</li>
          <li><strong>Freier spielen, improvisieren &amp; komponieren:</strong> Wer weiß, wie sich eine Subdominante, ein Leitton oder eine Synkope anfühlt, findet beim Jammen, Songwriting oder in der DAW zielsicher den nächsten passenden Klang.</li>
          <li><strong>Sauberer singen &amp; sicherer zusammenspielen:</strong> Dein Ohr merkt früher, ob ein Ton wirklich stimmt, wie zwei Stimmen zusammen verschmelzen und wo in einer Band der gemeinsame Puls liegt.</li>
          <li><strong>Noten und Akkordsymbole innerlich hören:</strong> Ein Akkordblatt oder eine Melodie bleibt kein stummer Text mehr – du hörst beim Lesen innerlich mit, was gleich passieren wird.</li>
        </ul>

        <h3>Für wen ist dieses Training geeignet?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Einsteiger &amp; Neugierige (ab ca. 8 Jahren)</h5>
            <p>Du brauchst weder jahrelangen Unterricht noch perfekte Notenkenntnisse. Du lernst spielerisch durch Hören, Vergleichen und Staunen – und baust von Anfang an echtes Klangverständnis auf.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Instrumentalist:innen &amp; Sänger:innen</h5>
            <p>Ideal, wenn du Gitarre, Klavier, Blasinstrumente oder Gesang spielst, unabhängiger von Noten werden willst und harmonische Zusammenhänge im Band- oder Choralltag direkt spüren möchtest.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Songwriter, Beatmaker &amp; Produzent:innen</h5>
            <p>In der DAW hilft geschultes Hören beim Erkennen von Kadenzen, Basslines, Grooves und Frequenz-Rollen von Kick, Snare und Percussion.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Fortgeschrittene &amp; Prüfungsvorbereitung</h5>
            <p>Mit Stufen bis zur Tritonussubstitution, allen chromatischen Intervallen und freien Tonartwechseln im Bereich Solfège trainierst du gezielt auch anspruchsvolles Material.</p>
          </div>
        </div>

        <h3>Der größte Mythos: Braucht man ein „absolutes Gehör“?</h3>
        <p>
          <strong>Nein!</strong> Ein absolutes Gehör (einen einzelnen Ton völlig ohne Vergleich mit Namen zu nennen) haben nur sehr wenige Menschen – und im musikalischen Alltag braucht man es kaum. Fast die gesamte Musik lebt vom <strong>relativen (funktionalen) Hören</strong>: Wie verhalten sich Töne und Akkorde <em>zueinander</em>?
        </p>

        <div class="article-highlight-box">
          <h4>Sofort-Beweis: Dein Ohr erkennt Beziehungen automatisch</h4>
          <p>Egal ob in C-Dur oder in F-Dur: Sobald du einen Zusammenhang hörst, spürt dein Ohr die Spannung der Dominante (<strong>V</strong>) und das Heimkommen auf der Tonika (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Vollkadenz (I – IV – V7 – I) anhören</button>
        </div>

        <h3>So wirst du spürbar besser (Die 10-Minuten-Regel)</h3>
        <ul class="article-steps-list">
          <li><strong>Lieber oft kurz als selten lang:</strong> 5 bis 10 Minuten an vier Tagen pro Woche schlagen eine zweistündige Marathonsitzung am Sonntag deutlich.</li>
          <li><strong>Aktiv mitgehen:</strong> Summe den gesuchten Ton leise mit, klopfe den Puls mit dem Fuß oder vergleiche nach einem Irrtum <strong>Deine Wahl</strong> mit <strong>Gesucht</strong>.</li>
          <li><strong>Neugier statt Druck:</strong> Jeder Fehler trainiert dein Gehirn genauso wie ein Treffer – erst durch den direkten Vergleich lernt das Ohr feine Unterschiede.</li>
        </ul>
      </div>
    `},{"id":"art-talking-about-music","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z\"/><path d=\"M9.5 10v3\"/><path d=\"M12.5 8.5v6\"/><path d=\"M15.5 10.5v2\"/></svg>","badgeClass":"badge-peach","title":"Wie redet man über Musik?","subtitle":"Empfindungen, Bilder & Wahrnehmung einfach teilen – ganz ohne Fachsprache","tag":"Kommunikation & Hören","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Wahrnehmung &amp; Sprache</span>
        <h2>Über Musik sprechen, ohne Noten oder Fachwörter zu brauchen</h2>
        <p class="article-lead">
          Ein Song berührt dich tief, macht dich unruhig oder zaubert ein bestimmtes Bild vor dein inneres Auge – doch sobald dich jemand fragt: <em>„Und, wie fandest du es?“</em>, bleibt oft nur ein hilfloses <em>„Irgendwie schön“</em> oder <em>„Hat mir nicht so gefallen“</em>. Warum ist es so schwer, über Gehörtes zu sprechen – und wie wird es ganz leicht?
        </p>

        <p>
          Viele Menschen schweigen über Musik, weil sie denken, man müsse erst Noten, Fachbegriffe oder Instrumentennamen kennen, um mitreden zu dürfen. Genau das stimmt nicht. Im Alltag – beim gemeinsamen Musikhören, nach einem Konzert, im Unterricht oder in der Probe – geht es selten um das technische <strong>Warum</strong>. Entscheidend ist das <strong>Was</strong>: Was spürst du? Was nimmst du wahr? Wie verändert sich der Klang für dich im Laufe des Stücks?
        </p>

        <div class="k-song-ref">
          <strong>Wichtiger Unterschied:</strong> Selbst Profis, Filmkomponist:innen, Orchester und Chorleitungen sprechen im Arbeitsalltag überwiegend in <em>Gefühlen, Bildern und Körperwahrnehmungen</em>. Ein Satz wie <em>„Am Anfang wirkt es wie dichter Nebel, und ab der Mitte reißt plötzlich der Himmel auf“</em> sagt musikalisch oft viel mehr aus als jedes trockene Etikett.
        </div>

        <h3>1. Die wichtigste Grundregel: Vom Urteil zur Wahrnehmung</h3>
        <p>
          Ein Urteil wie <em>„Das ist langweilig“</em>, <em>„Das ist schief“</em> oder <em>„Das ist super“</em> schließt ein Gespräch ab, weil niemand weiß, was genau in deinem Ohr passiert ist. Eine <strong>Wahrnehmung</strong> hingegen lädt andere ein, mitzuhören. Dabei hilft eine einfache Drei-Schritt-Brücke:
        </p>
        <ul class="article-steps-list">
          <li><strong>Wo im Stück?</strong> Verankere deinen Eindruck kurz zeitlich: <em>„Ganz am Anfang“</em>, <em>„Sobald es lauter wird“</em>, <em>„Kurz vor dem Ende“</em> oder <em>„Bei dem plötzlichen Bruch“</em>.</li>
          <li><strong>Was passiert dort für mich?</strong> Bleibe bewusst bei der Ich-Perspektive: <em>„Auf mich wirkt es…“</em>, <em>„Da spüre ich…“</em>, <em>„Für meine Ohren wird es da…“</em>.</li>
          <li><strong>Woran erinnert das Gefühl?</strong> Nutze ganz normale Wörter aus Raum, Temperatur, Bewegung oder Stimmungen: <em>„eng“</em>, <em>„warm“</em>, <em>„gehetzt“</em>, <em>„wie Durchatmen“</em>.</li>
        </ul>

        <h3>2. Sechs einfache Wahrnehmungs-Felder für den Alltag</h3>
        <p>
          Du brauchst kein riesiges Spezialvokabular. Fast alles, was Musik in uns auslöst, lässt sich über sechs ganz alltägliche Sinnesebenen beschreiben, die wirklich jeder sofort versteht:
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>A. Stimmung &amp; Gefühlston</h5>
            <p>Gehe einen Schritt über „traurig“ und „fröhlich“ hinaus: Klingt es eher <em>tröstlich, wehmütig, sehnsüchtig, geborgen, versöhnlich, stolz, verspielt, spöttisch, rastlos, geheimnisvoll, verletzlich</em> oder <em>bittersüß</em>? Besonders genau wird es, wenn du Mischungen benennst: <em>„Auf den ersten Blick leicht, aber mit einem ernsten Unterton.“</em></p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>B. Raum, Nähe &amp; Dichte</h5>
            <p>Wie voll und wie nah fühlt sich der Moment an? Hilfreiche Wörter sind <em>eng, dicht, geballt, überladen, wuchtig</em> vs. <em>weit, luftig, durchsichtig, aufgeräumt, zerbrechlich</em> – sowie <em>ganz nah (als flüstere jemand ans Ohr)</em> vs. <em>weit entfernt / wie in einer großen Halle</em>.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>C. Farbe, Wärme &amp; Oberfläche</h5>
            <p>Stell dir vor, du könntest den Klang anfassen oder sehen: Ist er <em>warm, golden, samtig, matt, rauchig, erdig, weich</em> – oder eher <em>kühl, silbrig, gläsern, hell, grell, spitz, kantig, körnig, rau, blechern</em>? Auch Gewicht hilft: <em>schwer wie Blei</em> vs. <em>federleicht</em>.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>D. Bewegung &amp; Körpersog</h5>
            <p>Was macht dein Körper (oder würde er gern tun)? Wörter voller Leben: <em>vorwärtsdrängend, federnd, schleppend, marschierend, stolpernd, taumelnd, kreisend, atemlos, zurückgelehnt, zögerlich</em>. Und: <em>Zieht es dich mit – oder bremst es dich aus?</em></p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>E. Spannung, Atmung &amp; Verlauf</h5>
            <p>Jedes Stück erzählt eine kleine Reise: <em>Anlauf nehmen, Warten, Kipppunkt, Befreiung, plötzliches Innehalten, Rückzug, offene Frage, Ankommen, Nachhall</em>. Sätze wie <em>„Da halte ich innerlich die Luft an“</em> oder <em>„Dort fällt endlich Druck ab“</em> treffen ins Schwarze.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>F. Miteinander der Stimmen</h5>
            <p>Auch ohne Instrumentennamen kannst du das Zusammenspiel schildern: <em>„Eine Stimme tritt vor und erzählt, der Rest trägt wie ein Teppich“</em>, <em>„wie ein Frage-Antwort-Spiel“</em>, <em>„alle ziehen am selben Strang“</em> oder <em>„plötzlich reden alle gleichzeitig aufeinander ein“</em>.</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Hör-Check: Spüre denselben Klangunterschied ohne jedes Fachwort</h4>
          <p>Achte bei diesen drei kurzen Paaren nicht auf „richtige Töne“, sondern nur darauf, welches <strong>Alltagswort</strong> spontan in deinem Körper entsteht:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-dense">▶ Eng &amp; geballt</button>
            <button class="btn-tool" data-play-custom="talk-open">▶ Weit &amp; luftig</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-warm">▶ Warm &amp; weich</button>
            <button class="btn-tool" data-play-custom="talk-sharp">▶ Hell &amp; spitz</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-drive">▶ Drängend nach vorn</button>
            <button class="btn-tool" data-play-custom="talk-float">▶ Schwebend &amp; ruhig</button>
          </div>
        </div>

        <h3>3. Was im Gespräch hilft – und was eher blockiert</h3>
        <p>
          Manche gut gemeinten Ausdrücke machen ein Gespräch leider sofort eng oder sorgen für Missverständnisse – vor allem, wenn Menschen mit unterschiedlichem Vorwissen zusammensitzen.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Eher hinderlich &amp; unklar</h5>
            <p><strong>Leere Gütesiegel:</strong> „Gut / schlecht / billig / professionell / unmusikalisch.“ Sie teilen nur ein Urteil mit, lassen das Gegenüber aber völlig im Dunkeln, was dich berührt oder gestört hat.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Hilfreich &amp; verbindend</h5>
            <p><strong>Konkrete Wirkung beschreiben:</strong> „Am Anfang nimmt mich die ruhige Art sofort mit – im Mittelteil wird mir die Stimmung dann zu gehetzt und grell.“</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Schein-Fachwörter auf Verdacht</h5>
            <p>Wörter wie „falsch“, „atonal“, „übersteuert“, „zu viel Dynamik“ oder „schräg“, wenn man eigentlich „es reibt sich“, „es wird zu spitz“ oder „mir fehlt Wärme“ meint – Profis verstehen darunter oft technisch etwas ganz anderes.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Ehrliche Bildsprache</h5>
            <p>Lieber unverstellt bleiben: „Ich kenne das Fachwort nicht, aber an der Stelle fühlt es sich an, als würden zwei Dinge kurz aneinander reiben, bevor es wieder weich wird.“</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Personen-Urteile &amp; Schubladen</h5>
            <p>„Er hat kein Gefühl“ oder „Typische Fahrstuhlmusik / reiner Kommerz.“ Das wertet ab und macht eine Gruppe oder ein Gespräch sofort defensiv.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Moment &amp; Kontrast benennen</h5>
            <p>„Für mich fließt die ganze Stelle so gleichmäßig dahin, dass mir ein kleiner Haken oder eine Kante zum Festhalten fehlt.“</p>
          </div>
        </div>

        <h3>4. Der Übersetzer: Von „irgendwie…“ zu klaren Sätzen</h3>
        <p>
          Oft fehlt nur ein kleiner Schubs, um aus einem vagen Bauchgefühl einen treffenden Satz zu machen. Diese sechs Alltagsbeispiele zeigen, wie einfach das geht:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Statt: „Klingt irgendwie komisch / schräg.“</strong>
              <span>Besser: „An der Stelle reibt sich für mich kurz etwas – unruhig, fast als würde man kurz das Gleichgewicht suchen.“</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Statt: „Voll langweilig.“</strong>
              <span>Besser: „Es bleibt für mich lange in derselben Stimmung; ich warte irgendwann auf einen kleinen Bruch oder Aufbruch.“</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Statt: „Einfach mega schön.“</strong>
              <span>Besser: „Beim Übergang geht für mich richtig Weite auf – plötzlich kann ich tief durchatmen.“</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Statt: „Es ist irgendwie zu schnell.“</strong>
              <span>Besser: „Für mein Gefühl überschlagen sich die Ereignisse dort – es wirkt gehetzt, selbst wenn das Tempo gleich bleibt.“</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Statt: „Zu laut / nervig!“</strong>
              <span>Besser: „Im lauten Teil rückt alles sehr dicht zusammen und wird für meine Ohren hart und schneidend.“</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Statt: „Klingt halt traurig.“</strong>
              <span>Besser: „Es wirkt nicht verzweifelt, sondern eher leise, rückblickend und ein bisschen tröstlich wie ein später Abend.“</span>
            </div>
          </div>
        </div>

        <h3>5. Tipps für verschiedene Situationen</h3>
        <ul class="article-steps-list">
          <li><strong>Nach einem Konzert oder beim Musikhören mit Freund:innen:</strong> Frag nicht nur <em>„Wie fandest du es?“</em>, sondern: <em>„Welcher Augenblick ist dir geblieben?“</em>, <em>„Welche Tageszeit oder Filmszene passt für dich dazu?“</em> oder <em>„Wo hat dich die Musik verloren – und wo gepackt?“</em></li>
          <li><strong>Im Chor, in der Band oder im Unterricht:</strong> Wenn du selbst Feedback gibst, spiegle zuerst die vorhandene Wirkung, bevor du dir etwas anderes wünschst (<em>„Die Strophe klingt schon wunderbar zart und zurückgenommen – im letzten Teil wünsche ich mir noch mehr Aufleuchten und Mut“</em>). Und wenn du selbst lernst oder singst: Trau dich ruhig zu sagen <em>„Da fühlt es sich für mich eng/schwer/gehetzt an“</em> – genau mit solchen ehrlichen Eindrücken können Lehrkräfte sofort weiterarbeiten!</li>
          <li><strong>Wenn zwei Menschen völlig Verschiedenes hören:</strong> Was für dich <em>tröstlich</em> klingt, empfindet jemand anderes vielleicht als <em>melancholisch</em> oder <em>kühl</em>. In der Musik gibt es bei Empfindungen kein Richtig oder Falsch – eigene Erinnerungen, Kultur und Tagesform hören immer mit. Gerade die Unterschiede machen das Gespräch spannend.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Spickzettel für dein nächstes Musikgespräch (4 einfache Fragen)</h4>
          <p>Wenn dir mal die Worte fehlen, pick dir einfach <strong>eine</strong> dieser vier Fragen heraus:</p>
          <ul class="article-steps-list">
            <li><strong>Farbe &amp; Gefühl:</strong> Ist es eher warm, weich, dunkel – oder hell, kühl, spitz?</li>
            <li><strong>Raum:</strong> Wirkt es eng und nah – oder weit, offen und luftig?</li>
            <li><strong>Bewegung:</strong> Drängt es nach vorn, wiegt es sich, hakt es – oder steht es ruhig?</li>
            <li><strong>Verlauf:</strong> Welcher Moment verändert plötzlich das Gefühl im Stück?</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-musical-form","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-melody",{size:24}):"","badgeClass":"badge-sage","title":"Formenlehre","subtitle":"Liedformen, Rondo und Variationen hören, die Sonatenform verstehen","tag":"Musikalische Form","extraCopy":{"sentence":["Der Satz nimmt Anlauf","Mit denselben drei Tönen kann auch ein Satz beginnen. Gemeint ist hier eine Melodieform, nicht der Satz einer Sonate. Die Idee erklingt sofort noch einmal, oft auf anderer Tonhöhe. Danach werden die Bausteine kürzer und drängen zum Schluss. Die Periode fragt und antwortet, der Satz läuft auf ein Ziel zu.","▶ Satz hören"],"strophic":["Strophenlied","Jede Strophe bringt neuen Text, die Musik bleibt gleich. So kannst du nach der ersten Strophe schon mitsingen. Viele Volkslieder funktionieren so, und auch Schubert hat das „Heidenröslein“ als Strophenlied vertont."],"through":["Durchkomponiert","Hier bekommt jeder Abschnitt eigene Musik. So kann ein Lied seiner Geschichte Schritt für Schritt folgen, etwa in Schuberts „Erlkönig“. Dort hält das pochende Klavier alles zusammen. Hör auf die Grenzen: Kommt irgendwo etwas Bekanntes wieder?"],"bar":["Barform AAB","Zwei gleiche Teile, die Stollen, führen zu einem neuen dritten, dem Abgesang. Schon Minnesänger bauten ihre Strophen so, später auch viele Choräle, zum Beispiel „Wachet auf, ruft uns die Stimme“. Anders als bei AABA endet das Stück hier mit B."],"blues":["Zwölftaktiger Blues","Auch viele Bluesstrophen folgen AAB, hier als drei Zeilen zu je vier Takten. Die erste Zeile wird wiederholt, die dritte antwortet. Darunter wechseln die Akkorde auf der ersten, vierten und fünften Stufe: I, IV und V. Hör auf den Anfang jeder Zeile. Die zweite beginnt mit IV, die dritte mit V."],"aaba":["Songform AABA","Viele Jazz-Standards folgen diesem Plan, auch „Yesterday“ von den Beatles. Das Thema A erklingt gleich zweimal, bis du es im Ohr hast. Dann bringt B, die Bridge, etwas Neues und bleibt am Ende offen. Summ weiter, bevor A zurückkehrt. Oft dauert jeder Teil acht Takte, hier sind es nur zwei."],"verseChorus":"Pop- und Rocksongs wechseln meist zwischen Strophe und Refrain. Die Strophe bringt jedes Mal neuen Text, der Refrain kehrt mit denselben Worten wieder. Wie Intro, Pre-Chorus und Bridge dazukommen, liest du hier:","sonataKey":"Hier hörst du einen ganzen Satz im Kleinformat. 1 steht für den Hauptsatz, 2 für den Seitensatz und der Pfeil für die Überleitung. 1′ ist der veränderte Hauptsatz.","sonataCompare":"Der lange Ton im Hauptsatz ist das C, der Grundton. Spiel Exposition und Reprise direkt nacheinander ab und summ ihn jeweils am Schluss. In der Exposition endet der Seitensatz auf einem anderen Ton, dem G. In der Reprise triffst du dein C eine Oktave tiefer wieder."},"render":() => renderMusicalFormArticle({
      heading: "Wann kommt der Anfang wieder?",
      lead: "Die Form eines Stücks beschreibt, wie seine Teile zusammenhängen. Summ den Anfang mit und hör dann auf drei Dinge. Wo erkennst du eine Wiederholung? Was hat sich verändert? Wo hörst du einen deutlichen Kontrast?",
      periodTitle: "Vom Motiv zur Periode",
      period: "Ein Motiv ist eine kurze, markante Idee. Mehrere Motive können eine Phrase bilden, die du in einem Atemzug singst. Hör hier auf die ersten drei Töne. Sie eröffnen beide Hälften einer Periode. Der Vordersatz bleibt wie eine Frage offen, der Nachsatz antwortet mit einem deutlicheren Schluss.",
      periodPlay: "▶ Frage und Antwort hören",
      letters: "Für größere Abschnitte vergeben wir Buchstaben. Der erste heißt A. Kehrt er unverändert zurück, schreiben wir wieder A. Eine Variante heißt A′, ein neuer Teil B. In den folgenden Miniaturen dauert jeder Teil zwei Takte.",
      binary: ["Zweiteilige Liedform", "A steigt in zwei Sprüngen auf und kehrt zum Ausgangston zurück. B setzt hoch ein und steigt in drei längeren Tönen ab. Hier endet das Stück schon mit B."],
      ternary: ["Dreiteilige Liedform", "Du hörst denselben Anfang. Summ am Ende von B die ersten Töne von A. Diesmal kehrt der ganze erste Teil zurück und rahmt die Mitte ein."],
      rondo: ["Rondo", "A kehrt als Refrain immer wieder. Dazwischen stehen verschiedene Zwischenteile, die Couplets. Erkennst du C daran, dass derselbe tiefe Ton dreimal kurz erklingt?"],
      variations: ["Thema mit Variationen", "Das Thema A bleibt in jeder Variation erkennbar. In A′ ändert sich nur der Rhythmus. In A″ verbinden zusätzliche Töne die Sprünge der Melodie. Hör auf den ersten und den letzten Ton."],
      sonataTitle: "Sonatenhauptsatzform",
      sonata: "Eine Sonate kann mehrere Sätze haben. Die Sonatenform beschreibt den Aufbau eines einzelnen Satzes. Achte beim Hören darauf, in welcher Tonart ein vertrautes Thema wiederkommt.",
      stages: [
        ["Exposition", "Der Hauptsatz beginnt etwa in C-Dur. Eine Überleitung führt zum Seitensatz, hier in G-Dur."],
        ["Durchführung", "Ein kurzes Motiv wandert durch verschiedene Tonarten. Vielleicht erkennst du es nur noch am Rhythmus."],
        ["Reprise", "Der Hauptsatz kehrt zurück. Auch der Seitensatz erklingt jetzt in der Grundtonart C-Dur. Eine Coda kann den Satz abrunden."]
      ],
      tipTitle: "Dein Hörplan",
      tip: "Schreib die Form deines Lieblingsstücks als Buchstabenfolge auf. Markiere beim ersten Hören die Grenzen an Pausen oder deutlichen Schlüssen. Prüfe beim zweiten Mal, ob nach jeder Grenze etwas Neues beginnt. Bleibt die Musik bei neuem Strophentext gleich, bleibt auch der Buchstabe gleich.",
      more: "Melodie & Songform"
    })},{"id":"art-music-history","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("nav-knowledge",{size:24}):"","badgeClass":"badge-lilac","title":"Musikgeschichte & Epochen","subtitle":"Sieben Stationen vom Mittelalter bis heute mit Hörbeispielen und Werktipps","tag":"Hören & Lernen","render":() => renderMusicHistoryArticle({
      heading: "Wie viele Stimmen hörst du?",
      lead: "Hör dir die ersten beiden Beispiele direkt nacheinander an. Die Melodie bleibt gleich. Was ändert sich, sobald eine zweite Stimme einsetzt?",
      examples: "Die Jahreszahlen geben dir eine grobe Orientierung in der westlichen Kunstmusik. Stile überschneiden sich. Die Hörknöpfe spielen kurze, eigens geschriebene Beispiele. Die genannten Werke kannst du danach selbst entdecken.",
      since: "seit 1945",
      listen: "Hörtipp",
      medieval: ["Mittelalter", "Im Kloster komponierte Hildegard von Bingen Gesänge für den Gottesdienst. Auch wenn viele dieselbe Melodie singen, hörst du nur eine Stimme. Das heißt Einstimmigkeit. Im Mittelalter entwickelte sich auch die Mehrstimmigkeit.", "Eine Melodie"],
      renaissance: ["Renaissance", "Der Notendruck half, Musik über weite Strecken zu verbreiten. In den Motetten von Josquin des Prez übernimmt eine Stimme die Melodie der anderen. Hör im Beispiel, wie die tiefere Stimme den Anfang der höheren nachahmt. Das nennt man Imitation.", "Zwei Stimmen"],
      baroque: ["Barock", "In Venedig entstanden die ersten öffentlichen Opernhäuser. Von Vivaldi bis Bach bildete der Generalbass oft das Fundament. Über einer Basslinie spielte etwa ein Cembalo oder eine Laute Akkorde. Hier wandert dieselbe kleine Figur über dem Bass stufenweise abwärts. Das ist eine Sequenz.", "Sequenz"],
      classical: ["Wiener Klassik", "Haydn, Mozart und Beethoven prägten das Wiener Konzertleben. Hör auf die Begleitung aus gebrochenen Akkorden. Darüber beginnt die Melodie zweimal gleich. Welcher Schluss klingt wie eine Frage, welcher wie eine Antwort?", "Frage und Antwort"],
      romantic: ["Romantik", "In Salons und Konzertsälen brachte das Klavier Melodien zum Singen. Clara Schumann und Frédéric Chopin traten selbst als Pianisten auf. Folge der Oberstimme. Sie sinkt in Halbtonschritten, bevor sie sich am Ende wieder hebt.", "Chromatische Linie"],
      modern: ["Frühe Moderne", "In Paris experimentierten Komponisten mit Klangfarben und Rhythmus. In Strawinskys Ballett „Le Sacre du printemps“ überraschen die Akzente. Zähl hier acht gleichmäßige Schläge. Die Betonungen teilen sie in zwei Dreiergruppen und eine Zweiergruppe.", "Akzente 3 + 3 + 2"],
      contemporary: ["Nachkriegszeit bis heute", "Elektronische Musik, Minimal Music und viele weitere Stile bestehen nebeneinander. Steve Reich arbeitet mit wiederholten Mustern. Caroline Shaw verbindet in ihrer „Partita for 8 Voices“ Gesang, Sprechen und Flüstern. Hier kommt bei jeder Wiederholung ein Ton hinzu.", "Wachsendes Muster"],
      tipTitle: "Ein Merkmal reicht selten",
      tip: "Vergleiche Barock und Minimal Music. In beiden Beispielen hörst du Wiederholungen. Wandert die Figur auf eine andere Tonhöhe oder wird sie länger? Beschreibe zuerst, was du hörst, und ordne es dann einer Epoche zu.",
      world: "Musiksysteme der Welt"
    })},{"id":"art-musical-genres","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-ensembles",{size:24}):"","badgeClass":"badge-peach","title":"Musikalische Gattungen","subtitle":"Von der Sonate bis zum Requiem. Wer musiziert und wofür?","tag":"Hören & Lernen","render":() => renderMusicalGenresArticle({
      heading: "Was verrät dir die Besetzung?",
      lead: "Eine Geige und ein Klavier spielen zusammen. Ist das schon eine Sonate? Die Besetzung gibt dir einen ersten Hinweis. Für die Gattung, also die Art des Werks, zählen auch der Anlass, der Text und der Aufbau.",
      exampleTitle: "Ein Werk, drei Fragen",
      example: "Was ist Beethovens Fünfte? Eine Sinfonie, das ist ihre Gattung. Wie ist der erste Satz aufgebaut? Er folgt der Sonatenform. In welche Epoche gehört das Werk? Zur Wiener Klassik.",
      demos: "Die Hörknöpfe spielen kurze Beispiele, die wir für diesen Artikel geschrieben haben. Unter „Hörtipp“ findest du jeweils ein Werk zum Weiterhören.",
      listen: "Hörtipp",
      instruments: "Wer übernimmt die Melodie?",
      sonata: ["Sonate", "Eine Sonate hat oft mehrere Sätze. Sie kann für ein Instrument allein oder für zwei geschrieben sein. Hier antwortet das Klavier der Geige. Zum Schluss spielen beide zusammen.", "Geige und Klavier"],
      quartet: ["Streichquartett", "Der Name bezeichnet die Gruppe und das Werk für sie. Zwei Violinen, Bratsche und Violoncello spielen je eine eigene Stimme. Zähle die Einsätze vom tiefsten zum höchsten Instrument.", "Vier Einsätze"],
      symphony: ["Sinfonie", "Eine Sinfonie ist ein Orchesterwerk mit meist mehreren Sätzen. Einzelne Instrumente können kurz hervortreten. Hör, wie die Blechbläser die Melodie von den Streichern übernehmen.", "Orchester"],
      concerto: ["Solokonzert", "Ein Soloinstrument steht dem Orchester als Partner gegenüber. Der Anfang klingt wie im Sinfoniebeispiel. Diesmal antwortet ein Klavier mit einem schnellen Lauf, dann kehrt das ganze Orchester zurück. Wenn alle zusammen spielen, heißt das Tutti.", "Solo und Tutti"],
      movement: "Wie bewegt sich die Musik?",
      march: ["Marsch", "Ein gleichmäßiger Schritt prägt den Marsch, oft im 2/4- oder 4/4-Takt. Zähle im Beispiel immer eins, zwei. Auf die Eins fällt der tiefe Basston.", "Zweiertakt"],
      waltz: ["Walzer", "Der Walzer ist ein Tanz im Dreiertakt. Die Melodie hat hier dieselben Töne wie beim Marsch. Wie viele leichte Akkorde hörst du jetzt nach jedem Basston?", "Dreiertakt"],
      suite: ["Suite", "Eine Suite vereint mehrere eigenständige Stücke. In einer barocken Suite folgen oft Tänze wie Allemande, Courante, Sarabande und Gigue aufeinander. Auch Musik aus einem Ballett kann eine Suite bilden."],
      voices: "Was erzählt die Stimme?",
      lied: ["Kunstlied", "Oft vertont eine Singstimme mit Klavier ein Gedicht. Das Klavier kann das Geschehen hörbar machen oder die Stimme kommentieren. Hier greift es die Melodie der wortlosen Gesangsstimme auf.", "Stimme und Klavier"],
      opera: ["Oper", "Auf der Bühne verkörpern Sängerinnen und Sänger Figuren einer Handlung. Ein Rezitativ folgt oft dem Sprechrhythmus. In einer Arie kann eine Figur bei einem Gefühl verweilen."],
      oratorio: ["Oratorium", "Solostimmen, Chor und Orchester erzählen oft eine biblische Geschichte, meist ohne szenisches Spiel. Auch hier gibt es Arien und Rezitative. Eine einzelne Arie verrät dir deshalb selten, ob du eine Oper oder ein Oratorium hörst."],
      texts: "Welcher Text wird vertont?",
      cantata: ["Kantate", "Eine Kantate verbindet häufig mehrere Teile für Gesang und Instrumente. Sie kann geistlich oder weltlich sein. Bach schrieb viele Kirchenkantaten für bestimmte Sonntage und Feste."],
      mass: ["Messe", "Eine Messe vertont liturgische Texte wie Kyrie, Gloria, Credo, Sanctus und Agnus Dei. Hör im Beispiel, wie vier Chorstimmen im gleichen Rhythmus von Akkord zu Akkord wechseln.", "Vier Chorstimmen"],
      requiem: ["Requiem", "Ein Requiem ist ursprünglich eine Totenmesse. Seinen Namen hat es von den ersten Worten „Requiem aeternam“ – ewige Ruhe. Später entstanden auch freie Werke zum Gedenken an Verstorbene."],
      tipTitle: "Hör noch einmal hin",
      tip: "Vergleiche Sinfonie und Solokonzert. Wer antwortet auf den gleichen Anfang? Achte bei einem ganzen Werk darauf, ob dieses Instrument immer wieder die Führung übernimmt. Ein kurzes Solo allein ist noch kein Beleg für ein Solokonzert.",
      more: "Orchester und Ensembles"
    })},{"id":"art-4chords","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>","badgeClass":"badge-peach","title":"Das 4-Akkorde-Phänomen","subtitle":"Warum hunderte Welthits mit denselben vier Stufen auskommen","tag":"Kadenzen & Pop","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Kadenzen in der Popmusik</span>
        <h2>Warum reichen 4 Akkorde für 1.000 Welthits?</h2>
        <p class="article-lead">
          Von den Beatles (<em>Let It Be</em>) über Adele (<em>Someone Like You</em>) bis hin zu Green Day und Taylor Swift: Immer wieder begegnet uns exakt dieselbe Formel: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Hör dir die Formel direkt an (in C-Dur: C – G – Am – F):</h4>
          <p>Achte darauf, wie sich die Stimmung von Takt zu Takt wandelt:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Pop-Kadenz (I – V – vi – IV) abspielen</button>
        </div>

        <h3>Die Psychologie hinter den 4 Takten</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Takt 1 – Tonika (I):</strong> Alles beginnt stabil, klar und vertraut. Wir wissen sofort, wo wir zu Hause sind.
          </li>
          <li>
            <strong>Takt 2 – Dominante (V):</strong> Es entsteht Weite und ein erster Vorwärtsdrang.
          </li>
          <li>
            <strong>Takt 3 – Moll-Parallele (vi):</strong> Hier passiert die Magie! Statt zurück zur Tonika zu gehen, biegt die Musik in einen <em>Trugschluss</em> ab. Plötzlich mischt sich eine warme, leicht wehmütige Emotion in den Song.
          </li>
          <li>
            <strong>Takt 4 – Subdominante (IV):</strong> Der vierte Takt löst die Frage noch nicht endgültig auf, sondern wirkt wie ein offenes Einatmen – perfekt, um nahtlos wieder in Takt 1 zu springen!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Der Trick mit dem Startpunkt</h4>
          <p>
            Viele Produzenten nutzen exakt dieselben vier Akkorde, starten die Schleife aber einfach auf dem 3. Akkord (also auf der Moll-Parallele: <strong>vi – IV – I – V</strong>), so wie Toto im Refrain von <em>Africa</em>. Sofort klingt derselbe Loop dramatischer und ernster (wie in <em>Numb</em> von Linkin Park oder <em>Save Tonight</em> von Eagle-Eye Cherry):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Moll-Variante (vi – IV – I – V) vergleichen</button>
        </div>
      </div>
    `},{"id":"art-gravity","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 4v7a6 6 0 0 0 12 0V4\"/><line x1=\"4\" y1=\"4\" x2=\"8\" y2=\"4\"/><line x1=\"16\" y1=\"4\" x2=\"20\" y2=\"4\"/><line x1=\"6\" y1=\"8\" x2=\"8\" y2=\"8\"/><line x1=\"16\" y1=\"8\" x2=\"18\" y2=\"8\"/></svg>","badgeClass":"badge-sage","title":"Magnetismus im Ohr: Leitton & Tritonus","subtitle":"Wie zwei Halbtöne unser Gehirn nach Auflösung verlangen lassen","tag":"Spannung & Auflösung","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Harmonische Schwerkraft</span>
        <h2>Warum zieht uns Musik magnetisch an?</h2>
        <p class="article-lead">
          Wenn wir Musik hören, nehmen wir Töne nicht isoliert wahr, sondern spüren Kräfte zwischen ihnen – fast wie Schwerkraft oder Magnetismus. Zwei Phänomene sind dafür hauptverantwortlich.
        </p>

        <h3>1. Der Leitton (7 → 1)</h3>
        <p>
          In einer Dur-Tonleiter liegt zwischen dem 7. Ton (in C-Dur das <strong>H</strong>) und dem oberen Grundton (<strong>C</strong>) nur ein einziger Halbtonschritt. Spielt man eine Tonleiter von C bis H und hält plötzlich an, rebelliert unser Ohr förmlich:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Tonleiter bis H (unaufgelöst!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Auflösung H → C hören</button>
        </div>

        <h3>2. Der Tritonus-Kollaps (V7 → I)</h3>
        <p>
          Noch stärker wird der Zug, wenn wir zur Dominante (G-Dur) die kleine Septime (das <strong>F</strong>) hinzufügen. Jetzt treffen im Akkord <strong>G7</strong> zwei Tasten aufeinander, die sich im Abstand eines <strong>Tritonus</strong> reiben:
        </p>
        <ul class="article-steps-list">
          <li>Das <strong>H</strong> (7. Stufe) will einen Halbton nach oben zum <strong>C</strong>.</li>
          <li>Das <strong>F</strong> (4. Stufe) will einen Halbton nach unten zum <strong>E</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Höre beide Töne isoliert im Kollaps nach innen:</h4>
          <p>Erst erklingen F und H gemeinsam (Spannung), dann fallen sie nach innen auf E und C (Erlösung):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Tritonus-Kollaps (F+H → E+C) anhören</button>
        </div>
      </div>
    `},{"id":"art-minor-plagal","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("minor-chord",{size:24}):"","badgeClass":"badge-lilac","title":"Der Gänsehaut-Trick: Moll-Subdominante (iv → I)","subtitle":"Von den Beatles bis Radiohead & Disney: Wenn Dur kurz wehmütig wird","tag":"Songwriting-Geheimnis","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmonische Farben</span>
        <h2>Der schönste Akkordwechsel der Popgeschichte?</h2>
        <p class="article-lead">
          Stell dir einen warmen Sommertag vor (Dur-Tonika <strong>I</strong>), es zieht eine helle Wolke auf (Subdominante <strong>IV</strong>) – und plötzlich färbt sich der Himmel für einen Augenblick golden-melancholisch, bevor die Sonne wieder durchbricht.
        </p>

        <h3>Was passiert bei IV → iv → I?</h3>
        <p>
          In C-Dur ist die Subdominante ein <strong>F-Dur-Akkord (F – A – C)</strong>. Wenn wir nun den mittleren Ton <strong>A</strong> um einen halben Ton nach unten auf <strong>As</strong> absenken, wird daraus <strong>F-Moll (iv)</strong>. Dieser Ton <strong>As</strong> ist aus C-Moll „ausgeliehen“ und gleitet danach butterweich weiter hinab zum <strong>G</strong> des C-Dur-Akkords (<strong>A → As → G</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>Höre den direkten Vergleich:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Normal: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Mit Moll-Trick: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Berühmte Songs mit genau diesem Effekt</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – „In My Life“</strong></li>
          <li><strong>Radiohead – „Creep“</strong> (die kompletten Strophen und der Refrain: G – H – C – Cm)</li>
          <li><strong>Oasis – „Don’t Look Back in Anger“</strong> (im Pre-Chorus)</li>
          <li><strong>Green Day – „Wake Me Up When September Ends“</strong></li>
        </ul>
      </div>
    `},{"id":"art-physics-waves","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 12c2.5-6 5.5-6 8 0s5.5 6 8 0 3.5-3 4-2\"/></svg>","badgeClass":"badge-sage","title":"Konsonanz & Dissonanz: Wenn Luftwellen tanzen","subtitle":"Vom Spektrum über die kritische Bandbreite bis zur Magie des Kontexts","tag":"Physik & Akustik","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Physik &amp; Psychoakustik</span>
        <h2>Dissonanz heißt nicht „falsch“ – sondern Spannung!</h2>
        <p class="article-lead">
          Oft denkt man bei <strong>Konsonanz</strong> an „hübsch“ und bei <strong>Dissonanz</strong> an „falsch“. In Wahrheit sind beide die zwei Pole, die Musik überhaupt erst erzählerisch machen: Konsonanz ist das <em>Ankommen und Ausruhen</em>, Dissonanz ist der <em>Aufbruch, Reiz und Motor</em> hin zum nächsten Klang.
        </p>

        <div class="article-highlight-box">
          <h4>Kurztest: Spannung braucht Erlösung</h4>
          <p>Höre einmal eine Akkordfolge, die nur in reiner Ruhe verharrt – und direkt daneben eine Vorhalt-Reibung, die sich erlösend entlädt:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Nur Konsonanz (statisch)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Mit Reibung → Auflösung</button>
          </div>
        </div>

        <h3>1. Kein Schwarz-Weiß: Das 4-Stufen-Spektrum</h3>
        <p>
          Schon Pythagoras entdeckte an der geteilten Saite: Je kleiner die ganzen Zahlen eines Frequenzverhältnisses sind, desto stärker verschmelzen zwei Töne zu einer Einheit. Die Musiktheorie unterscheidet dabei vier feine Abstufungen:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Vollkommene Konsonanz (Maximale Verschmelzung)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Oktave (2:1), Quinte (3:2) &amp; Quarte (4:3): So glatt und stabil, dass man kaum noch zwei getrennte Stimmen heraushört – ideal für Powerchords, offene Bordun-Klänge oder Schlussakkorde.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Oktave (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Quinte (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Quarte (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Unvollkommene Konsonanz (Warm &amp; Farbig)</span>
              <span>5:4 · 6:5 · 5:3 · 8:5</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Große &amp; kleine Terz sowie Sexten: Genug Eigenständigkeit, um Dur- und Moll-Farben lebendig zu machen. Fun-Fact: Im frühen Mittelalter galten Terzen noch als Dissonanz – erst in der Renaissance wurden sie zur Herzstück-Konsonanz!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ Gr. Terz (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ Kl. Terz (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ Gr. Sexte (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Milde Dissonanz (Weicher Reiz &amp; Fluss)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">Große Sekunde und kleine Septime erzeugen einen angenehmen, beweglichen Reibungsdruck – unverzichtbar für Jazz-Septakkorde, Blues und moderne Balladen.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ Gr. Sekunde (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ Kl. Septime (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Scharfe Dissonanz (Hohe Energie &amp; Rauigkeit)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">Kleine Sekunde, große Septime und Tritonus prallen mit schnellen Schwebungen aufeinander – wie der weiße Hai im Wasser oder der Leitton direkt vor seiner Erlösung.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Tritonus (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ Gr. Septime (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ Kl. Sekunde (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Was passiert dabei biologisch im Innenohr?</h3>
        <ul class="article-steps-list">
          <li><strong>Kritische Bandbreite (Cochlea):</strong> Auf unserer Hörschnecke (Basilarmembran) liegen die Rezeptoren für verschiedene Frequenzen nebeneinander. Liegen zwei Töne zu eng zusammen (unter ca. 15–20 % Frequenzabstand), geraten genau dieselben Haarzellen gleichzeitig in Stress – wir empfinden ein raues Flattern („Rauigkeit“).</li>
          <li><strong>Der Bass-Effekt (Lower Interval Limit):</strong> Im tiefen Bass rücken die Hertz-Abstände extrem nah zusammen! Zwischen <code>C2</code> (65 Hz) und <code>E2</code> (82 Hz) liegen nur 17 Hz – die eigentlich „freundliche“ Große Terz fällt dort ins selbe kritische Band und beginnt zu matschen. In der Mittellage (<code>C4 + E4</code>, 68 Hz Abstand) klingt dasselbe Intervall strahlend klar.</li>
          <li><strong>Reibende Obertöne:</strong> Jeder natürliche Ton bringt leise Obertöne mit. Bei <code>C4 + H4</code> (Große Septime) ist der 1. Oberton von C4 das <code>C5</code> – und das reibt nur einen einzigen Halbton über dem <code>H4</code>!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Eng &amp; rau (Tiefes Register)</h5>
            <p>Zwei Töne drängen sich ins selbe kritische Band im Innenohr:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ Gr. Terz im Bass (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ Kl. Sekunde im Bass (C2+Des2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Klar &amp; aufgelöst (Mitte / Weit)</h5>
            <p>Dasselbe Intervall in höherer oder weiter Lage trennt sich sauber auf:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ Gr. Terz in Mitte (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Weit gespannt (C3+Des5)</button>
          </div>
        </div>

        <h3>3. Kontext-Magie: Wie ein Akkord Reibung in Glanz verwandelt</h3>
        <p>
          Ob ein Ton scharf oder zauberhaft wirkt, entscheidet nicht nur die Physik, sondern auch dein musikalisches Gedächtnis und die Begleittöne. Spiele zwei Töne isoliert – und höre dann exakt dasselbe Intervall eingebettet in einen vollen Akkord:
        </p>

        <div class="article-highlight-box">
          <h4>Experiment: Die Große Septime C + H (15 : 8)</h4>
          <p>Allein gespielt reibt <strong>C4 + H4</strong> spitz am Ohr. Legt man aber E4 und G4 dazwischen (<strong>Cmaj7</strong>), hört unser Gehirn einen warmen, stimmigen Akkord – die Schärfe verwandelt sich in goldenen Jazz-Glanz!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Isoliert: C4 + H4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ Im Kontext: Cmaj7 (C–E–G–H)</button>
          </div>
        </div>
      </div>
    `},{"id":"art-song-tricks","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"Die besten Song-Eselsbrücken für Intervalle","subtitle":"Von Star Wars bis zu den Simpsons","tag":"Praxis-Guide","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Merkhilfen fürs Training</span>
        <h2>Intervalle erkennen mit Liedanfängen</h2>
        <p class="article-lead">
          Der schnellste Weg, ein Intervall im Alltag sofort zu erkennen, ist ein vertrautes Lied im Kopf, in dessen Anfang genau dieser Tonsprung steckt. Bei „Happy Birthday“, „Seven Nation Army“ und „Morgen kommt der Weihnachtsmann“ wiederholt sich erst der Ton, dann kommt der Sprung. Hier ist der Spickzettel für die wichtigsten Sprünge aufwärts:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Kleine Sekunde (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>Der weiße Hai (Jaws)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Hören</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Große Sekunde (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Happy Birthday / Alle meine Entchen</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Hören</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Kleine Terz (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Hören</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Große Terz (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>Oh When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Hören</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Reine Quarte (P4)</strong>
              <span>Harry Potter / Brautchor (Treulich geführt)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Hören</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tritonus (TT)</strong>
              <span>Die Simpsons („The Simp-sons“)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Hören</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Reine Quinte (P5)</strong>
              <span>Star Wars / Morgen kommt der Weihnachtsmann</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Hören</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Große Sexte (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Hören</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Reine Oktave (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Hören</button>
          </div>
        </div>
      </div>
    `},{"id":"art-functional","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-lilac","title":"Relatives vs. Absolutes Gehör","subtitle":"Warum funktionales Hören viel musikalischer ist als reines Töne-Raten","tag":"Methode","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Hintergrund & Didaktik</span>
        <h2>Warum Beziehungen wichtiger sind als Frequenzen</h2>
        <p class="article-lead">
          Viele glauben, ein „gutes Gehör“ bedeute, dass man beim Klappern einer Kaffeetasse sofort sagen kann: „Das war ein Fis!“ (das sogenannte <em>absolute Gehör</em>). In Wahrheit funktioniert Musik aber ganz anders.
        </p>

        <h3>Ein Ton allein hat noch kein Gefühl</h3>
        <p>
          Derselbe Ton <strong>E</strong> klingt in <strong>C-Dur</strong> warm, strahlend und entspannt (weil er dort die große Terz <em>Mi</em> ist). Spielt man exakt dasselbe <strong>E</strong> aber in <strong>F-Dur</strong>, klingt es plötzlich hochgespannt und drängend (weil es dort der Leitton <em>Ti</em> ist!).
        </p>

        <div class="article-highlight-box">
          <h4>Das Aha-Experiment: Derselbe Ton E4 in zwei Rollen</h4>
          <p>Höre zweimal exakt denselben Zielton <strong>E4</strong> – einmal nach einem C-Dur-Akkord (Ruhe) und einmal nach einem F-Dur-Akkord (Spannung):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ E4 in C-Dur (entspanntes Mi)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ E4 in F-Dur (gespanntes Ti)</button>
          </div>
        </div>

        <p>
          Genau deshalb trainieren wir hier das <strong>funktionale (relative) Gehör</strong>: Dein Ohr lernt, welche <em>Rolle</em> ein Ton oder Akkord im großen Ganzen spielt – und diese Fähigkeit funktioniert sofort in allen 12 Tonarten!
        </p>
      </div>
    `},{"id":"art-world-music-cultures","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"/><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"/></svg>","badgeClass":"badge-lilac","title":"Musiksysteme der Welt: 12 Töne, Mikrotonalität & Kultur","subtitle":"Warum das westliche Klavier nur eine von vielen Klangwelten ist","tag":"Weltmusik & Akustik","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Kulturen, Stimmung &amp; Mikrotonalität</span>
        <h2>Das 12-Ton-Raster ist eine Erfindung – kein Naturgesetz</h2>
        <p class="article-lead">
          Wer mit Klavier, Gitarre oder westlicher Popmusik aufwächst, hält 12 feste Halbtöne pro Oktave oft für die natürliche Grundordnung jeder Musik. Doch ein Blick rund um den Globus zeigt das Gegenteil: Andere Kulturen teilen die Oktave in 22 oder 53 Stufen, biegen Töne bewusst zwischen den Klavier­tasten hindurch, stimmen ganze Orchester mit gewollter Schwebung – oder erzählen stundenlange Dramen ganz ohne westliche Akkordfolgen.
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
          <h4>Hörvergleich: Reiner Natur-Dreiklang vs. westliche 12-TET-Stimmung</h4>
          <p>Höre zuerst den physikalisch reinen Dur-Dreiklang (<code>4:5:6</code> – Quinte <code>3:2</code>, Terz <code>5:4</code>) – und direkt danach denselben C-Dur-Akkord in gleichstufiger 12-TET-Stimmung. Achte auf das leise Flimmern in der 12-TET-Terz!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Reiner Dur-Dreiklang (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Gleichstufig 12-TET</button>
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
            Ein echter <strong>Viertelton</strong> misst <code>50 Cent</code>, ein neutraler <strong>Dreiviertelton</strong> <code>150 Cent</code> – Letzterer liegt genau zwischen Halbton und Ganzton und klingt wie eine völlig eigene Welt.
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
          Das berühmteste Markenzeichen dieser Welt sind die <strong>neutralen Intervalle</strong> – etwa die <em>neutrale Terz</em> bei rund <strong>350 Cent</strong> (genau in der Mitte zwischen westlicher kleiner Terz mit 300 Cent und großer Terz mit 400 Cent!). Auf einem westlichen Klavier existiert dieser Ton schlicht nicht; auf der bundlosen Laute <em>Oud</em> und der Längsflöte <em>Ney</em> bildet er dagegen das strahlende, zugleich weiche Zentrum ganzer Epochen.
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
          <li><strong>Raga &amp; Tageszeit:</strong> Ein Raga ist eine musikalische Persönlichkeit mit Aufstiegs- (<em>Aroha</em>) und Abstiegspfad (<em>Avaroha</em>), wichtigstem Ton (<em>Vadi</em>) und eigener Uhrzeit (Morgen-Ragas wie <em>Bhairav</em> vs. Nacht-Ragas wie <em>Darbari Kanada</em>).</li>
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
            <p>Teilt die Oktave nicht in 12 gleiche Teile, sondern grob in <strong>5 ähnlich große Abstände</strong> von rund <code>240 Cent</code>. Das Faszinierende: In einer idealen Sléndro-Stimmung gibt es weder eine exakte westliche große Terz noch eine klassische reine Quinte oder Quarte – das Ohr lässt westliche Akkord-Erwartungen einfach los!</p>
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
          <li><strong>Ostasien – Klangfarbe, Fingerdruck &amp; das Prinzip „Ma“:</strong> Traditionelle chinesische (<em>Guqin</em>, Pentatonik mit über 100 Anschlag- und Ziehtechniken) oder japanische Musik (<em>Shakuhachi</em>-Bambusflöte) verwendet oft fünf Töne pro Oktave (Pentatonik), verlagert die Kunst aber tief in Mikroton-Biegungen, Atemgeräusche und das bewusste Zeitempfinden <strong>Ma (間)</strong> – die spannungsvolle Stille <em>zwischen</em> zwei Klängen, die genauso viel Gewicht trägt wie der gespielte Ton selbst.</li>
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
    `},{"id":"art-mnemonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/><path d=\"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1.1 2h5.8c.1-.8.5-1.5 1.1-2A7 7 0 0 0 12 2z\"/></svg>","badgeClass":"badge-peach","title":"Eselsbrücken beim Lernen","subtitle":"Die besten Merksprüche für Quintenzirkel, Notenschlüssel, Saiten, Intervalle & Rhythmus","tag":"Merkhilfen & Praxis","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Merkhilfen &amp; Praxis</span>
        <h2>Eselsbrücken beim Lernen: Musikwissen, das sofort hängenbleibt</h2>
        <p class="article-lead">
          Warum merken wir uns einen lustigen Satz über alte Esel oder frische Brötchen in zehn Sekunden – während trockene Buchstabenreihen nach fünf Minuten wieder verschwinden? Unser Gehirn liebt <strong>Bilder, Geschichten, Reime und Rhythmus</strong>. Hier findest du die bekanntesten und nützlichsten Eselsbrücken der deutschen Musikausbildung auf einen Blick.
        </p>

        <h3>1. Quintenzirkel &amp; Vorzeichen der Tonarten</h3>
        <p>
          Im Quintenzirkel wandern die Tonarten im Uhrzeigersinn in reinen Quinten nach oben (jeder Schritt bekommt ein <strong>♯</strong> dazu) und gegen den Uhrzeigersinn in Quinten nach unten (jeder Schritt bekommt ein <strong>♭</strong> dazu):
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Kreuz-Tonarten (1♯ bis 6♯): G – D – A – E – H – Fis</h5>
            <p>
              <strong>„<u>G</u>eh <u>D</u>u <u>A</u>lter <u>E</u>sel <u>H</u>ole <u>Fis</u>che“</strong><br>
              <em>Alternative:</em> „<strong>G</strong>ib <strong>D</strong>em <strong>A</strong>lten <strong>E</strong>sel <strong>H</strong>eute <strong>Fis</strong>ch“.<br>
              Start bei C-Dur (0 Vorzeichen) → 1♯ = G-Dur, 2♯ = D-Dur, 3♯ = A-Dur, 4♯ = E-Dur, 5♯ = H-Dur, 6♯ = Fis-Dur.
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>B-Tonarten (1♭ bis 6♭): F – B – Es – As – Des – Ges</h5>
            <p>
              <strong>„<u>F</u>rische <u>B</u>rötchen <u>Es</u>sen <u>As</u>se <u>Des</u> <u>Ges</u>angs“</strong><br>
              <em>Alternative:</em> „<strong>F</strong>rische <strong>B</strong>rezeln <strong>Es</strong>sen <strong>As</strong>se <strong>Des</strong> <strong>Ges</strong>angs“.<br>
              1♭ = F-Dur, 2♭ = B-Dur, 3♭ = Es-Dur, 4♭ = As-Dur, 5♭ = Des-Dur, 6♭ = Ges-Dur.
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Zwei Profi-Kurztricks zum Ablesen der Tonart am Notenanfang</h4>
          <ul class="article-steps-list">
            <li><strong>Bei Kreuzen (♯):</strong> Das <em>allerletzte Kreuz</em> rechts in der Vorzeichnung ist immer der <strong>Leitton (7. Stufe)</strong>. Geh von dort einfach <strong>einen Halbton höher</strong> – schon hast du die Dur-Tonart! (Beispiel: Letztes Kreuz auf <em>Cis</em> → ein Halbton höher = <strong>D-Dur</strong>).</li>
            <li><strong>Bei Bs (♭):</strong> Das <em>vorletzte ♭</em> verrät direkt den Namen der Dur-Tonart! (Beispiel: 3 Bs = B, <strong>Es</strong>, As → <strong>Es-Dur</strong>. Nur 1♭ = <strong>F-Dur</strong> merkst du dir separat).</li>
            <li><strong>Parallele Moll-Tonart finden:</strong> Rechne vom Dur-Grundton einfach <strong>3 Halbtöne (eine kleine Terz) abwärts</strong> (oder lies auf der 6. Stufe ab: C-Dur → a-Moll, G-Dur → e-Moll).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Direkt zum interaktiven Quintenzirkel</button>
        </div>

        <h3>2. Notenlinien &amp; Zwischenräume im Violin-, Bass- und Altschlüssel</h3>
        <p>
          Beim Notenlesen brauchst du nicht jede Linie einzeln abzuzählen – mit diesen Sprüchen (immer <strong>von unten nach oben</strong> gelesen) hast du sofort ein festes Raster:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Violinschlüssel • 4 Zwischenräume: F – A – C – E</strong>
              <span>Ergibt von unten nach oben gelesen das englische Wort <strong>„FACE“</strong> (Gesicht) – oder den Spruch: <em>„<strong>F</strong>ritz <strong>A</strong>ß <strong>C</strong>itronen-<strong>E</strong>is“</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Violinschlüssel • 5 Linien: E – G – H – D – F</strong>
              <span><em>„<strong>E</strong>s <strong>G</strong>eht <strong>H</strong>urtig <strong>D</strong>urch <strong>F</strong>leiß“</em> oder kindgerecht: <em>„<strong>E</strong>ine <strong>G</strong>ans <strong>H</strong>at <strong>D</strong>icke <strong>F</strong>üße“</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Bassschlüssel • 5 Linien: G – H – D – F – A</strong>
              <span><em>„<strong>G</strong>ustav <strong>H</strong>at <strong>D</strong>rei <strong>F</strong>linke <strong>A</strong>ffen“</em> oder <em>„<strong>G</strong>ute <strong>H</strong>unde <strong>D</strong>ürfen <strong>F</strong>rei <strong>A</strong>uslaufen“</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Bassschlüssel • 4 Zwischenräume: A – C – E – G</strong>
              <span><em>„<strong>A</strong>lle <strong>C</strong>lowns <strong>E</strong>ssen <strong>G</strong>emüse“</em> (oder <em>„<strong>A</strong>lle <strong>C</strong>ellos <strong>E</strong>rklingen <strong>G</strong>ut“</em>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Die 3 Schlüssel-Ankerpunkte (G-, F- und C-Schlüssel)</strong>
              <span>• <strong>Violinschlüssel = G-Schlüssel:</strong> Die Schnecke kreist um die 2. Linie (<strong>g'</strong>).<br>• <strong>Bassschlüssel = F-Schlüssel:</strong> Die zwei Punkte rahmen die 4. Linie (<strong>f</strong>) ein. <em>Umrechnungs-Trick:</em> Jede Note im Bassschlüssel heißt <strong>zwei Stufen (eine Terz) höher im Namen</strong> als an derselben Stelle im Violinschlüssel (unterste Linie: <strong>e'</strong> → <strong>G</strong>)!<br>• <strong>Altschlüssel = C-Schlüssel:</strong> Die Einbuchtung in der Mitte zeigt exakt auf die 3. Linie = das <strong>Schlüsselloch-C (c')</strong>!</span>
            </div>
          </div>
        </div>

        <h3>3. Leere Saiten auf Gitarre, Bass, Streichern &amp; Ukulele</h3>
        <p>
          Alle Saitensprüche werden standardmäßig <strong>von der tiefsten (dicksten) zur höchsten (dünnsten) Saite</strong> gesprochen:
        </p>
        <ul class="article-steps-list">
          <li><strong>Gitarre (6 Saiten: E – A – D – G – H – E):</strong> <em>„<strong>E</strong>ine <strong>A</strong>lte <strong>D</strong>ame <strong>G</strong>eht <strong>H</strong>eute <strong>E</strong>inkaufen“</em> (oder <em>„<strong>E</strong>in <strong>A</strong>nfänger <strong>D</strong>er <strong>G</strong>itarre <strong>H</strong>at <strong>E</strong>ifer“</em>).</li>
          <li><strong>E-Bass &amp; Kontrabass (4 Saiten: E – A – D – G):</strong> <em>„<strong>E</strong>in <strong>A</strong>nfänger <strong>D</strong>er <strong>G</strong>itarre“</em> – eine Oktave tiefer als die vier tiefen Gitarrensaiten (alles reine Quarten aufwärts).</li>
          <li><strong>Violine / Geige (4 Saiten: G – D – A – E):</strong> <em>„<strong>G</strong>eh <strong>D</strong>u <strong>A</strong>lter <strong>E</strong>sel“</em> – exakt die ersten vier Schritte des Quintenzirkels in reinen Quinten aufwärts!</li>
          <li><strong>Viola (Bratsche) &amp; Violoncello (4 Saiten: C – G – D – A):</strong> <em>„<strong>C</strong>äsar <strong>G</strong>ing <strong>D</strong>urch <strong>A</strong>frika“</em> (oder <em>„<strong>C</strong>lowns <strong>G</strong>ehen <strong>D</strong>urch <strong>A</strong>frika“</em> – ebenfalls reine Quinten aufwärts ab C).</li>
          <li><strong>Ukulele (4 Saiten in C-Stimmung: G – C – E – A):</strong> <em>„<strong>G</strong>ute <strong>C</strong>lowns <strong>E</strong>ssen <strong>A</strong>pfelmus“</em> – und klanglich passen die vier leeren Saiten exakt auf die Melodie <em>„My Dog Has Fleas“</em>! Ausnahme von der Regel: Die G-Saite ist hoch gestimmt, die tiefste Saite ist C.</li>
        </ul>

        <h3>4. Intervalle sofort an Liedanfängen erkennen</h3>
        <p>
          Die stärkste Eselsbrücke für dein Gehör sind bekannte Melodien, in deren Anfang genau das gesuchte Intervall steckt. Tippe auf ein Intervall, um die Brücke direkt zu hören:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Kleine Sekunde (1 HT) &amp; Große Sekunde (2 HT)</strong>
              <span>• <strong>Kl. Sekunde:</strong> <em>Der weiße Hai (Jaws)</em> aufwärts / <em>Für Elise</em> abwärts.<br>• <strong>Gr. Sekunde:</strong> <em>Alle meine Entchen</em> (Ton 1→2) oder <em>Happy Birthday</em> (nach der Tonwiederholung).</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ kl. 2</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Kleine Terz (3 HT) &amp; Große Terz (4 HT)</strong>
              <span>• <strong>Kl. Terz:</strong> <em>Greensleeves</em> aufwärts / <em>Kuckucksruf</em> oder <em>Hey Jude</em> abwärts.<br>• <strong>Gr. Terz:</strong> <em>Oh When the Saints</em> oder <em>Morning Has Broken</em> (aufwärts), <em>Summertime</em> (abwärts).</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ gr. 3</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Reine Quarte (5 HT) &amp; Tritonus (6 HT)</strong>
              <span>• <strong>Quarte:</strong> <em>Brautchor („Treulich geführt“)</em> oder <em>Amazing Grace</em>.<br>• <strong>Tritonus (überm. 4 / verm. 5):</strong> <em>The Simpsons („The Simp-sons“)</em> oder <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Tritonus</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Quinte (7 HT), Sexte (9 HT) &amp; Oktave (12 HT)</strong>
              <span>• <strong>Quinte:</strong> <em>Star Wars (Hauptthema)</em> oder <em>Morgen kommt der Weihnachtsmann</em> (von „Morgen“ zu „kommt“).<br>• <strong>Große Sexte (9 HT):</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Oktave (12 HT):</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ Quinte</button>
          </div>
        </div>

        <h3>5. Kirchentonarten, Dreiklänge &amp; Rhythmus-Sprechsilben</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>Die 7 Kirchentonarten (Modi) in der richtigen Reihenfolge</h5>
            <p>
              Von den weißen Klaviertasten <strong>C – D – E – F – G – A – H</strong> abgeleitet:<br>
              <strong><u>I</u>onisch – <u>D</u>orisch – <u>P</u>hrygisch – <u>L</u>ydisch – <u>M</u>ixolydisch – <u>Ä</u>olisch – <u>L</u>okrisch</strong><br>
              Merkspruch: <em>„<strong>I</strong>n <strong>D</strong>eutschland <strong>P</strong>assieren <strong>L</strong>eider <strong>M</strong>anchmal <strong>Ä</strong>rgerliche <strong>L</strong>ügen“</em>.<br>
              <strong>Hör-Abkürzung über den Charakterton:</strong><br>
              • Dur + hohe <strong>♯4</strong> (schwebend) = <strong>Lydisch</strong><br>
              • Dur + tiefe <strong>♭7</strong> (bluesig-rockig) = <strong>Mixolydisch</strong><br>
              • Moll + helle <strong>♮6</strong> = <strong>Dorisch</strong><br>
              • Moll + dunkle <strong>♭2</strong> (Flamenco) = <strong>Phrygisch</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Rhythmus-Wortanker &amp; Dreiklangs-Formel</h5>
            <p>
              <strong>Rhythmen sprechen statt rechnen:</strong><br>
              • Viertel (♩): <em>„Schritt“</em> / <em>„Tee“</em><br>
              • Achtelpaar (♪♪): <em>„Kaf-fee“</em> / <em>„Lau-fen“</em><br>
              • Achteltriole (3 auf 1 Schlag): <em>„A-na-nas“</em> / <em>„Erd-bee-re“</em><br>
              • Vier Sechzehntel (4 auf 1 Schlag): <em>„Scho-ko-la-de“</em> / <em>„Ap-fel-ku-chen“</em><br>
              <strong>Dreiklangs-Abstände (Halbtöne):</strong><br>
              • <strong>Dur = 4 + 3</strong> (erst große Terz, dann kleine Terz)<br>
              • <strong>Moll = 3 + 4</strong> (erst kleine Terz, dann große Terz)<br>
              • <strong>Vermindert = 3 + 3</strong> • <strong>Übermäßig = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `},{"id":"art-nashville-number-system","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3.5\" width=\"18\" height=\"17\" rx=\"2.5\"/><line x1=\"3\" y1=\"12\" x2=\"21\" y2=\"12\" opacity=\"0.55\"/><line x1=\"12\" y1=\"3.5\" x2=\"12\" y2=\"20.5\" opacity=\"0.55\"/><text x=\"7.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">1</text><text x=\"16.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"7.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"16.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"5.8\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">6-</text></svg>","badgeClass":"badge-peach","title":"Das Nashville-Zahlensystem","subtitle":"Wie Ziffern statt Akkordnamen ganze Bands sekundenschnell transponieren lassen","tag":"Praxis & Studio","render":() => `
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
    `},{"id":"art-review-mistakes","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 12a8.5 8.5 0 0 1 14.6-5.9L20.5 8.5\"/><path d=\"M20.5 3.5v5h-5\"/><path d=\"M20.5 12a8.5 8.5 0 0 1-14.6 5.9L3.5 15.5\"/><path d=\"M3.5 20.5v-5h5\"/><path d=\"M10 12.2l1.6 1.6 3-3.3\"/></svg>","badgeClass":"badge-sage","title":"Warum kommen meine Fehler wieder?","subtitle":"Wie Lauscher Verwechslungen gezielt wiederholt – und warum verteiltes Üben so gut wirkt","tag":"Lernen & Methode","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Lernen mit System</span>
        <h2>Deine Fehler sind dein persönlicher Übungsplan</h2>
        <p class="article-lead">
          Vielleicht ist es dir schon aufgefallen: Hast du eben eine kleine Sexte für eine große gehalten, taucht genau diese kleine Sexte ein paar Aufgaben später wieder auf. Das ist kein Zufall. Lauscher merkt sich, was du verwechselst, und bringt es so lange zurück, bis es sitzt – ohne Punkte, ohne Anzeige, ganz nebenbei.
        </p>

        <h3>Was dabei im Hintergrund passiert</h3>
        <ul class="article-steps-list">
          <li><strong>Erst eine kurze Pause:</strong> Ein verwechseltes Element kommt nie sofort wieder, sondern frühestens 2–3 Aufgaben später. So musst du es wirklich wiedererkennen, statt dich nur an die letzte Antwort zu erinnern.</li>
          <li><strong>Dann mit wachsendem Abstand:</strong> Nach dem ersten Treffer wartet es 5–8 Aufgaben, danach 8–11. Jeder Abstand ist etwas größer – genau so wandert Wissen ins Langzeitgedächtnis.</li>
          <li><strong>Bis es wirklich sitzt:</strong> Erst nach 2 Treffern auf Anhieb gilt es als gelernt. Hast du es mehrmals verwechselt, braucht es 3.</li>
          <li><strong>Auch die Gegenseite:</strong> Die Antwort, die du fälschlich gewählt hast, kommt ebenfalls einmal dran. Eine Verwechslung hat immer zwei Seiten – du übst beide.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>So kann das in einer Übungsrunde aussehen:</strong></div>
          <div>Aufgabe 4: Die kleine Sexte hältst du für eine große. ✗</div>
          <div>Aufgabe 7: Die kleine Sexte kommt wieder – diesmal richtig. ✓</div>
          <div>Aufgabe 8: Zum Vergleich erklingt einmal die große Sexte.</div>
          <div>Aufgabe 14: Noch einmal die kleine Sexte – wieder richtig. ✓ Gelernt!</div>
        </div>

        <h3>Über Tage hinweg: deine Schwächen-Gewichte</h3>
        <p>
          Das Gedächtnis für die laufende Übungsrunde gilt nur, solange die App geöffnet ist. Damit Schwieriges nach einem Neustart nicht einfach verschwindet, legt Lauscher zusätzlich kleine <strong>Schwächen-Gewichte</strong> an: Jeder Fehler erhöht das Gewicht eines Elements, jeder Treffer auf Anhieb senkt es. Bei der ganz normalen Zufallsauswahl werden schwierige Kandidaten dadurch bis zu viermal so oft gezogen.
        </p>
        <p>
          Und weil Fortschritt echt ist, verblassen die Gewichte von selbst: Nach vier Tagen zählt ein alter Fehler nur noch halb so viel. Was du inzwischen kannst, rückt also automatisch wieder ins normale Mittelfeld.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Wo es wirkt</h5>
            <p>In allen Übungen mit festen Antworten: Intervalle, Akkorde, Kadenz-Stufen, Modi, Solfège, Notenlesen, Taktarten und Frequenzbänder.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Wo bewusst nicht</h5>
            <p>In Prüfungen bleibt alles fair zufällig, und im Nur-Hören-Modus wird nichts bewertet. Die Gewichte liegen nur lokal auf deinem Gerät und wandern mit, wenn du dein Profil sicherst.</p>
          </div>
        </div>

        <h3>Warum das so gut funktioniert</h3>
        <ul class="article-steps-list">
          <li><strong>Verteiltes Wiederholen:</strong> Schon Hermann Ebbinghaus beschrieb im 19. Jahrhundert die Vergessenskurve. Seitdem bestätigt die Gedächtnisforschung immer wieder: Was wir mit wachsenden Pausen wiederholen, behalten wir viel länger als Gepauktes am Stück.</li>
          <li><strong>Abrufen statt nur Anhören:</strong> Jede Wiederholung ist ein kleiner Test. Das aktive Erinnern festigt die Spur im Gedächtnis stärker als bloßes erneutes Zuhören.</li>
          <li><strong>Danach nebenbei weiterhören:</strong> Am besten wirkt wohl beides. Schalte nach dem Üben „Nur hören“ ein und lass dieselben Klänge noch ein paar Minuten laufen, während du etwas anderes machst.</li>
          <li><strong>Kontrast schärft das Ohr:</strong> Ähnliche Klänge direkt gegeneinander zu hören, lehrt dein Ohr genau den Unterschied, auf den es ankommt.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Hör-Check: eine typische Verwechslung</h4>
          <p>Kleine und große Sexte liegen nur einen Halbton auseinander. Hör beide nacheinander und achte auf die Farbe: weich und wehmütig – oder offen und strahlend?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Kleine Sexte</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Große Sexte</button>
          </div>
        </div>

        <h3>So holst du das Meiste heraus</h3>
        <ul class="article-steps-list">
          <li><strong>Fehler nicht wegklicken:</strong> Nutze nach einer falschen Antwort die A/B-Vergleichsknöpfe und hör dir beide Klänge bewusst an.</li>
          <li><strong>Lieber kurz und oft:</strong> Mehrere kurze Einheiten über die Woche verteilt passen perfekt zu den wachsenden Abständen.</li>
          <li><strong>Hören statt raten:</strong> Ein ehrlicher Fehler hilft mehr als ein Glückstreffer – er zeigt genau, wo dein Ohr noch Futter braucht.</li>
        </ul>
      </div>
    `},{"id":"art-modes-colors","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 20h4v-3.5h4V13h4V9.5h4V6\"/><circle cx=\"19\" cy=\"4.5\" r=\"1.6\"/><path d=\"M3 20h18\"/></svg>","badgeClass":"badge-lilac","title":"Warum klingt Dorisch nach Santana?","subtitle":"Ein einziger Ton macht den Unterschied: So erkennst du Modi an ihrem Charakterton","tag":"Modi & Klangfarbe","render":() => `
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
    `},{"id":"art-frequency-words","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 21v-6\"/><path d=\"M5 11V3\"/><path d=\"M12 21v-9\"/><path d=\"M12 8V3\"/><path d=\"M19 21v-4\"/><path d=\"M19 13V3\"/><path d=\"M2.5 15h5\"/><path d=\"M9.5 8h5\"/><path d=\"M16.5 17h5\"/></svg>","badgeClass":"badge-peach","title":"Mitten, Kante & Luft","subtitle":"Wie Tontechniker:innen über Frequenzen sprechen – und was die Bänder im Produktions-Training bedeuten","tag":"Produktion & Mixing","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Frequenzen hören</span>
        <h2>Eine Landkarte von 20 Hz bis 20 kHz</h2>
        <p class="article-lead">
          Im Studio sagt kaum jemand: „Bitte 3 dB mehr bei 2,5 kHz.“ Stattdessen heißt es: „Die Gitarre braucht mehr Kante“, „Der Mix ist matschig“ oder „Gib der Stimme etwas Luft“. Hinter diesen Bildern stecken ziemlich genaue Frequenzbereiche. Wer sie kennt, versteht Mixing-Tipps sofort – und ordnet im Produktions-Training die Bänder schneller zu.
        </p>

        <p>
          Unser Ohr hört ungefähr von 20 Hz bis 20 kHz, die obere Grenze sinkt mit dem Alter. Weil wir Tonhöhen nicht linear, sondern in Verhältnissen wahrnehmen, ist jede Verdopplung der Frequenz eine Oktave: 63 → 125 → 250 → 500 Hz sind für dein Ohr gleich große Schritte, obwohl die Zahlen immer weiter springen.
        </p>

        <div class="article-highlight-box">
          <h4>Hör-Check: einmal quer durchs Spektrum</h4>
          <p>Ein Sinuston wandert in großen Schritten von 63 Hz bis 12 kHz. Für ganz unten und ganz oben brauchst du gute Kopfhörer – Handy-Lautsprecher geben die Extreme kaum wieder. Bitte leise starten!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Sinus-Wanderung 63 Hz → 12 kHz</button>
        </div>

        <h3>Die Bänder und ihre Spitznamen</h3>
        <p>Jeder Knopf spielt Rosa Rauschen erst neutral und dann mit einer kräftigen Anhebung in diesem Band – genau wie im EQ-Training. Achte darauf, was sich verändert, und such dir ein eigenes Wort dafür.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Tiefen: Fundament &amp; Druck</h5>
            <p>Hier sitzen Kick-Drum, Bass und der Grundton tiefer Instrumente. Subbass spürst du eher im Körper, als dass du ihn hörst. Zu viel: dröhnend, wummernd. Zu wenig: dünn und kraftlos.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Tiefmitten: Wärme oder Matsch</h5>
            <p>Fast alle Instrumente haben hier Energie, deshalb stapelt sich dieser Bereich schnell. Ein bisschen klingt warm und voll, zu viel matschig oder wie aus einem Karton. Hier wird im Mix am häufigsten abgesenkt.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Mitten: Kern &amp; Charakter</h5>
            <p>Das Zentrum von Gitarre, Klavier und Stimme. Zu viel klingt nasal, blechern oder nach Telefon, zu wenig hohl. Hier entscheidet sich, ob ein Instrument erkennbar bleibt.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Präsenz: Kante &amp; Verständlichkeit</h5>
            <p>Hier ist unser Ohr am empfindlichsten. Etwas Anhebung schiebt Stimme und Gitarre nach vorn und macht Konsonanten deutlich. Zu viel wird schnell hart, aggressiv und ermüdend.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Höhen: Glanz &amp; Luft</h5>
            <p>Um 6–8 kHz sitzen S-Laute und Becken (zu viel: scharf und zischelnd), darüber Brillanz und die „Luft“, die einen Mix offen und hochwertig klingen lässt.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Warum Wörter statt Zahlen?</h3>
        <p>
          Zahlen sind genau, Wörter beschreiben, was du hörst. Außerdem ist jede Frequenzangabe in Wahrheit ein Bereich: Ein breiter EQ (wie in Stufe 1 des EQ-Trainings) wirkt fast über eine Oktave, ein chirurgischer EQ (Stufe 3) nur auf einen schmalen Streifen. Ein Wort wie „Kante“ meint deshalb eine Gegend, keinen exakten Punkt.
        </p>
        <div class="k-song-ref">
          <strong>Profi-Trick „Boost &amp; Sweep“:</strong> Tontechniker:innen heben ein schmales Band kräftig an und fahren damit langsam durchs Spektrum, bis das Störende laut wird. Genau dort senken sie dann ab. Das EQ-Training schult dieses Hören.
        </div>

        <h3>Schütze deine Ohren</h3>
        <p>
          Frequenz-Training gelingt am besten leise. Bei hoher Lautstärke treten Bässe und Höhen stärker hervor, und das Ohr ermüdet schnell. Stell die Lautstärke so ein, dass du dich daneben noch normal unterhalten könntest, und mach nach 20–30 Minuten eine Pause.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Zum Nachschlagewerk Produktion →</button>
        </div>
      </div>
    `},{"id":"art-temperament","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 2.5v8a3.5 3.5 0 0 0 7 0v-8\"/><path d=\"M12 14v7.5\"/><path d=\"M9.5 21.5h5\"/><path d=\"M18.5 5.5c1 1.2 1 3 0 4.2\"/><path d=\"M20.8 3.8c2 2.2 2 5.4 0 7.6\"/></svg>","badgeClass":"badge-sage","title":"Warum ist das Klavier absichtlich verstimmt?","subtitle":"Reine und gleichstufige Stimmung, das Pythagoreische Komma und was „Sweetened“ im Stimmgerät bedeutet","tag":"Stimmung & Akustik","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Stimmung &amp; Akustik</span>
        <h2>Ein Kompromiss, den du jeden Tag hörst</h2>
        <p class="article-lead">
          Ein frisch gestimmtes Klavier ist streng genommen in fast allen Intervallen ein klein wenig verstimmt – und zwar mit voller Absicht. Nur so kann man auf derselben Klaviatur in allen 24 Dur- und Molltonarten spielen. Dahinter steckt ein Rechenproblem, das Musiker:innen seit über 2.000 Jahren beschäftigt.
        </p>

        <h3>Reine Intervalle: einfache Zahlenverhältnisse</h3>
        <p>
          Klingen zwei Töne besonders ruhig zusammen, stehen ihre Frequenzen in einem einfachen Verhältnis: Oktave <strong>2 : 1</strong>, Quinte <strong>3 : 2</strong>, große Terz <strong>5 : 4</strong>. Ihre Obertöne passen dann genau aufeinander, und nichts schwebt.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Zum Artikel „Konsonanz &amp; Dissonanz“ →</button>
        </div>

        <h3>Das Problem: Zwölf Quinten gehen nicht auf</h3>
        <p>
          Stapelt man zwölf reine Quinten übereinander (C – G – D – A – E – …), landet man wieder bei C, sieben Oktaven höher. Eigentlich. Tatsächlich ist der Quintenturm ein kleines Stück zu hoch: (3/2)¹² ergibt etwa 129,75, sieben Oktaven aber genau 2⁷ = 128. Diese Lücke von rund 23,5 Cent – fast ein Viertel Halbton – heißt <strong>Pythagoreisches Komma</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Hör-Check: das Komma</h4>
          <p>Erst das normale C, dann beide gleichzeitig: das C am Ende von zwölf reinen Quinten (zurück in die Ausgangsoktave geholt) zusammen mit dem Original. Das Wabern ist die Lücke, die irgendwo im System verschwinden muss.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Original-C</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ Quinten-C + Original-C</button>
          </div>
        </div>

        <h3>Die Lösung: alle Halbtöne gleich groß</h3>
        <p>Die <strong>gleichstufige Stimmung</strong> verteilt das Komma gerecht auf alle zwölf Quinten. Jeder Halbton ist exakt gleich groß (100 Cent). Die Folgen:</p>
        <ul class="article-steps-list">
          <li><strong>Quinten:</strong> nur knapp 2 Cent zu klein – praktisch rein. Du hörst höchstens eine langsame Schwebung.</li>
          <li><strong>Große Terzen:</strong> rund 14 Cent zu groß. Wer genau hinhört, bemerkt ein schnelles Flirren im Klang.</li>
          <li><strong>Dafür:</strong> Jede Tonart klingt gleich gut, und Modulieren oder Transponieren ist grenzenlos möglich.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Hör-Check: rein gegen gleichstufig</h4>
          <p>Achte auf das schnelle Flattern bei der gleichstufigen Terz – bei der reinen Terz steht der Klang still. Bei den Quinten ist der Unterschied viel kleiner.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Reine große Terz (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Gleichstufige große Terz</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Reine Quinte (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Gleichstufige Quinte</button>
          </div>
        </div>

        <h3>Ein Blick in die Geschichte</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pythagoreisch (Mittelalter)</h5>
            <p>Reine Quinten, dafür sehr scharfe Terzen – passend zu einer Musik, die vor allem auf Quinten und Oktaven baute.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Mitteltönig (Renaissance &amp; Frühbarock)</h5>
            <p>Reine große Terzen, dafür eine unbrauchbare „Wolfsquinte“. Entfernte Tonarten klangen schief und wurden gemieden.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Wohltemperiert &amp; gleichstufig</h5>
            <p>Bachs <em>Wohltemperiertes Klavier</em> (1722) zeigte, dass man in allen 24 Tonarten spielen kann – noch mit leichten Farbunterschieden. Die völlig gleichstufige Stimmung setzte sich im 19. Jahrhundert durch und ist heute Standard.</p>
          </div>
        </div>

        <h3>Was das Stimmgerät damit zu tun hat</h3>
        <ul class="article-steps-list">
          <li><strong>Gleichstufig:</strong> die Standard-Einstellung. Jede Saite wird auf ihre gleichstufige Tonhöhe gestimmt.</li>
          <li><strong>Sweetened (Gitarre, unter „Intonation“):</strong> Die Bünde sind gleichstufig gesetzt, doch beim Greifen ziehen Saitenspannung und Fingerdruck viele Töne leicht nach oben. Die Sweetened-Stimmung stimmt deshalb die meisten Saiten um 0,5 bis gut 2 Cent tiefer, die H-Saite bleibt der Bezug. Offene Akkorde in der ersten Lage klingen dadurch runder.</li>
          <li><strong>Railsback (Klavier, unter „Spreizung“):</strong> Klaviersaiten sind steif, ihre Obertöne liegen etwas zu hoch. Klavierstimmer:innen spreizen deshalb die Oktaven: den Bass tiefer, den Diskant höher – an den Rändern um bis zu 30 Cent. Die Kurve ist nach dem Physiker O. L. Railsback benannt.</li>
          <li><strong>Kammerton:</strong> 440 Hz für das A ist internationaler Standard. Viele Orchester stimmen etwas höher auf 442 oder 443 Hz, Barock-Ensembles oft tiefer auf 415 Hz. Im Stimmgerät stellst du den Wert über den A-Regler ein.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Stimmgerät öffnen →</button>
        </div>
      </div>
    `},{"id":"art-jazz-voicings","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 19h18M3 12h18M3 5h18\"/><circle cx=\"7\" cy=\"19\" r=\"2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"currentColor\"/><circle cx=\"17\" cy=\"5\" r=\"2\" fill=\"currentColor\"/></svg>","badgeClass":"badge-peach","title":"Jazz-Voicings hören","subtitle":"Wie Terz und Septime den Klang prägen und wann die Quinte entscheidet","tag":"Jazzharmonik","render":() => `
      <div class="article-body">
        <h2>Ein Akkord, zwei Lagen</h2>
        <p class="article-lead">Ein Voicing ist die Verteilung der Akkordtöne auf die Stimmen. Höre zweimal C7. Der Grundton C bleibt im Bass. Welcher Ton wandert nach oben?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 eng</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 weit</button>
          <p>Die Terz E springt eine Oktave nach oben. Jetzt liegt die kleine Septime unter der Terz. Sie heißt in deutscher Schreibweise B, international B♭.</p>
        </div>
        <h3>Was du weglassen kannst</h3>
        <p>Beide Beispiele kommen ohne die Quinte G aus. Über dem C hörst du schon an der großen Terz und der kleinen Septime, dass es C7 ist. Hebst du die Septime um einen Halbton an, entsteht Cmaj7. Mit der großen None D wird daraus Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 ohne Quinte</button>
        <h3>Wann ein Halbton entscheidet</h3>
        <p>Bei den nächsten beiden Klängen bleiben Grundton, kleine Terz und kleine Septime gleich. Verfolge die Quinte G zwischen den anderen Tönen. Im zweiten Beispiel sinkt sie um einen Halbton.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Erst die verminderte Quinte macht den halbverminderten Akkord hörbar.</p>
        </div>
        <p>Übe maj9, 7♭9 und 7♯9 auch unter „Akkorde (Gleichzeitig)“ auf Stufe 4.</p>
      </div>`},{"id":"art-jazz-progressions","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 8h4m3 4h4m3 4h4M3 14h4m3 4h4m3 4h4M3 2h4m3 4h4m3 4h4\"/></svg>","badgeClass":"badge-sage","title":"Jazzverbindungen hören","subtitle":"Vom ii–V–I zum Turnaround und zur Tritonussubstitution","tag":"Jazzharmonik","render":() => `
      <div class="article-body">
        <h2>Zwei Wege nach C-Dur</h2>
        <p class="article-lead">Hör auf den Bass. Beginnt er auf D oder F? Beide Folgen führen über G7 zurück zur Tonika Cmaj7. Hier hörst du die Folgen direkt. In der Übung erklingt zuerst die Tonika als Orientierung.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 steht auf der zweiten Stufe. Die Verbindung ii7–V7–Imaj7 heißt kurz ii–V–I. Das F aus Dm7 bleibt in G7 liegen und sinkt dann einen Halbton zum E. Im zweiten Beispiel startet der Bass auf der vierten Stufe.</p>
        </div>
        <h3>In Moll</h3>
        <p>Über D hörst du jetzt F, As und C. Die verminderte Quinte As macht aus Dm7 einen halbverminderten Akkord (iiø7). Vergleiche ihn mit Fm7 (iv7). G7 löst sich hier in einen einfachen c-Moll-Dreiklang auf.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>Ein Turnaround führt zurück zum Anfang</h3>
        <p>Höre die Folge zweimal hintereinander. Das offene Ende auf G7 zieht wieder zu Cmaj7. Im zweiten Beispiel steigt die Terz von Am7 von C auf Cis. So wird aus vi7 die Zwischendominante A7 (VI7), die zu Dm7 drängt.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Tritonussubstitution</h3>
        <p>Ersetze G7 durch Des7 (♭II7). Die Grundtöne G und Des liegen einen Tritonus auseinander. Terz und Septime von G7, also H und F, bleiben im Klang erhalten. In Des7 heißt das H nun Ces. Terz und Septime tauschen ihre Rollen. Der Bass geht in zwei Halbtonschritten von D über Des nach C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – Des7 – Cmaj7</button>
      </div>`},{"id":"art-jazz-phrasing","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V6l10-2v12\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"16\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"Jazzphrasierung und Swing","subtitle":"Akkordtöne, Annäherungen, Synkopen und gerade vs. geswingte Achtel","tag":"Jazz & Melodie","render":() => `
      <div class="article-body">
        <h2>Akkordtöne und Zieltöne</h2>
        <p class="article-lead">Eine Jazzmelodie wandert selten ziellos durch die Tonleiter. Sie steuert hörbare Ankerpunkte des Akkords an – vor allem Terz und Septime. Wenn ein Motiv über Cmaj7 auf der großen Septime H landet, hörst du sofort die typische Jazzfarbe.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Motiv über Cmaj7 (Zielton H)</button>
          <p>Starte beim Hören auf den ersten Ton und prüfe, auf welchem Akkordton die Phrase ruht.</p>
        </div>
        <h3>Chromatische Annäherungstöne und Synkopen</h3>
        <p>Um einen Zielton spannender zu erreichen, schiebt man oft einen leiterfremden Ton einen Halbton darunter oder darüber davor – zum Beispiel Fis vor G oder Es vor E. Gleichzeitig setzen Jazzphrasen Akzente gern auf leichte Taktteile („und“-Zählzeiten) und binden sie über den nächsten Schlag. Solche Synkopen geben der Linie Vorwärtsdrang.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Synkope und chromatische Annäherung</button>
        <h3>Phrasierung über ii–V–I</h3>
        <p>In der Verbindung Dm7 – G7 – Cmaj7 wechseln die Guide Tones (Terz und Septime) im Halbtonschritt: Das F (Septime von G7) fällt direkt auf das E (Terz von Cmaj7). Wenn du beim Diktat zuerst die Akkorde verfolgst, ergeben sich viele Zieltöne wie von selbst.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Gerade Phrase über ii–V–I</button>
        <h3>Gerade Achtel vs. Swing – gleiche Notation, anderes Spiel</h3>
        <p>Im Jazz werden Swing-Achtel fast immer als gewöhnliche, gerade Achtel notiert. Erst beim Spielen entsteht das typische Lang–Kurz-Gefühl innerhalb desselben Schlags. Pausen, Haltebögen, Taktgrenzen und die Begleitung behalten dabei ihre feste metrische Position.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Dieselbe Phrase: gerade</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Dieselbe Phrase: Swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Swing-Melodie allein</button>
          <p><strong>Wichtig für die Praxis:</strong> Das hier verwendete 2:1-Verhältnis (wie eine Triole aus Viertel und Achtel) ist eine vereinfachte Übevariante für das Gehörtraining. In echter Jazzmusik ist Swing kein starres Raster – je nach Tempo, Stil und Ausdruck fällt er leichter, entspannter oder schärfer aus. Im Diktat notierst du in beiden Fällen dieselben geschriebenen Achtel.</p>
        </div>
      </div>`},{"id":"art-enharmonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 5v14M9.5 4v14M3 10l9-2M3 15.5l9-2\"/><path d=\"M16 3.5V19c3-1.6 5-3.6 5-5.7 0-2.6-3.2-2.9-5-.6\"/></svg>","badgeClass":"badge-lilac","title":"Enharmonik: Ist Fis dasselbe wie Ges?","subtitle":"Eine Taste, zwei Namen: warum die Schreibweise verrät, wohin ein Ton will","tag":"Harmonie & Notation","render":() => `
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
    `},{"id":"art-check-tabs","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18M3 10h18M3 15h6M3 20h6\"/><path d=\"m12.5 17.5 3 3 5.5-6\"/></svg>","badgeClass":"badge-peach","title":"Stimmt dieser Tab?","subtitle":"In fünf Schritten mit den Ohren prüfen, ob die Zahlen richtig sind","tag":"Praxis","render":() => `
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
    `},{"id":"art-piano-comping","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M9 13v7M15 13v7\"/><path d=\"M7.5 4v9h3V4M13.5 4v9h3V4\"/></svg>","badgeClass":"badge-sage","title":"Klavier: vom Akkordblatt zum Song","subtitle":"Warum Bass links und Dreiklang rechts noch nicht nach dem Song klingen","tag":"Klavierpraxis","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praxis</span>
        <h2>Vom Akkordblatt zum Song</h2>
        <p class="article-lead">Du kannst die Akkorde. Links spielst du den Bass, rechts den Dreiklang, und trotzdem klingt es nicht nach dem Song. Das liegt nicht an deinen Griffen. Auf dem Akkordblatt fehlt das meiste von dem, was du auf der Aufnahme hörst.</p>
        <p>Es fehlen der Weg des Basses, die Lage der Töne, der Rhythmus, die Einwürfe und der Aufbau. Hier kommen sie nacheinander dazu, Schicht für Schicht, immer mit denselben vier Akkorden.</p>
        <div class="article-highlight-box comping-example">
          <h4>Beide Male steht C, G, Am, F auf dem Blatt</h4>
          <p>Hör zuerst beide Fassungen. Im Bild ist jede Zeile eine Taste, von hoch nach tief, und die Kästchen zeigen, wann sie klingt. Tippst du auf einen Akkord, hörst du nur diesen Takt.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Wie auf dem Blatt</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Wie im Song</span></button>
          </div>
        </div>
        <h3>1. Erst hören: Wer spielt was?</h3>
        <p>Auf der Aufnahme spielt meist eine ganze Band, du hast zwei Hände. Spiel deshalb nicht alles nach, sondern übersetze das Wichtigste.</p>
        <ul class="article-steps-list">
          <li><strong>Bass und Bassdrum</strong> werden zur linken Hand.</li>
          <li><strong>Snare oder Klatschen</strong> werden zu Akzenten rechts, meist auf 2 und 4.</li>
          <li><strong>Hi-Hat oder Gitarre</strong> werden zu leisen Tönen dazwischen, oft mit dem Daumen.</li>
          <li><strong>Streicher und Flächen</strong> werden zu liegenden Tönen und Pedal.</li>
          <li><strong>Das Riff, das jeder erkennt,</strong> kommt nach oben in die rechte Hand.</li>
          <li><strong>Den Gesang</strong> spielst du nicht mit. Du lässt ihm Platz.</li>
        </ul>
        <p>Hör den Refrain dreimal: einmal nur auf den Bass, einmal nur auf das Schlagzeug und einmal auf das, was du mitsummen würdest. Daraus wählst du <strong>eine Basslinie, einen Rhythmus und ein Erkennungszeichen</strong>. Mehr braucht es selten.</p>
        <h3>2. Links: Der Bass will irgendwohin</h3>
        <p>Setzt du nur den Grundton auf die 1, stehen vier Akkorde nebeneinander. Im Song spielt der Bass eine Linie, die sie verbindet. Dafür gibt es drei Mittel:</p>
        <ul class="article-steps-list">
          <li><strong>Den Rhythmus der Bassdrum übernehmen.</strong> Sehr häufig ist 1, „2 und“, 3.</li>
          <li><strong>In Schritten gehen statt zu springen.</strong> Nimm beim G-Akkord das H in den Bass, dann läuft er C, H, A. Auf dem Blatt heißt das G/H, international G/B.</li>
          <li><strong>Kurz vor dem Wechsel einen verbindenden Ton spielen.</strong> Hier führt ein G von A nach F und später von F zurück nach C.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Vom Grundton zur Linie</h4>
          <p>Rechts bleibt alles gleich, nur die linke Hand ändert sich.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Nur Grundtöne</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Basslinie</span></button>
          </div>
        </div>
        <h3>3. Rechts: Klang statt Dreiklang</h3>
        <p>In Popsongs hörst du den blanken Dreiklang seltener, als das Blatt vermuten lässt. Drei Dinge machen den Unterschied:</p>
        <ul class="article-steps-list">
          <li><strong>Ein Ton bleibt liegen.</strong> Das G passt hier zu allen vier Akkorden. Aus Am wird dadurch Am7, und das F klingt ohne seine Terz A offen und weit (Fsus2).</li>
          <li><strong>Doppelte Töne fallen weg.</strong> Liegt das H schon im Bass, brauchst du es rechts nicht noch einmal.</li>
          <li><strong>Der oberste Ton zählt am meisten.</strong> Man hört ihn als kleine Melodie, hier C, D, C, C. Reibt er sich mit dem Gesang, such eine andere Lage.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Dreiklang oder offener Klang?</h4>
          <p>Die Basslinie ist dieselbe. Rechts bewegt sich nur noch, was sich bewegen muss.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Dreiklänge</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Offener Klang</span></button>
          </div>
        </div>
        <h3>4. Beide Hände spielen einen Groove</h3>
        <p>Hier hakt es oft am meisten. Viele üben rechts und links getrennt und setzen beides dann zusammen. Der Groove entsteht aber erst <strong>zwischen</strong> den Händen. Teil dafür die rechte Hand auf: Die oberen Töne kommen auf die Schläge, der Daumen spielt leise dazwischen. Zusammen mit dem Bass ergibt das durchgehende Achtel, wie bei einer Hi-Hat.</p>
        <p>Klopf es zuerst auf den Tisch und sprich dazu: „beide, Daumen, oben, beide, beide, Daumen, oben, Daumen“. Erst wenn das rund läuft, kommen die Tasten dazu.</p>
        <div class="article-highlight-box comping-example">
          <h4>Gehalten oder im Groove?</h4>
          <p>Dieselben Töne, nur anders über den Takt verteilt.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Akkorde gehalten</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Mit Groove</span></button>
          </div>
        </div>
        <h3>5. Der Akkord kommt früher als gedacht</h3>
        <p>In vielen Popsongs wechselt der Akkord nicht auf der 1, sondern schon auf „4 und“. Der Bass kommt trotzdem auf der 1. Diese kleine Verschiebung gibt Schub, und ohne sie klingt ein Song schnell brav. Im Bild zeigt der gestrichelte Rahmen einen Ton, der aus dem Takt davor noch liegt.</p>
        <div class="article-highlight-box comping-example">
          <h4>Auf der 1 oder vorgezogen?</h4>
          <p>Achte auf den Übergang zwischen den Takten. Üb das Vorziehen zuerst nur an einer einzigen Stelle, zum Beispiel vor dem F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Wechsel auf der 1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Vorgezogen</span></button>
          </div>
        </div>
        <h3>6. In die Lücken spielen</h3>
        <p>Singt gerade niemand, darf das Klavier antworten. Drei bis fünf Töne reichen, und der letzte führt in den nächsten Akkord. In C-Dur passen <strong>C, D, E, G und A</strong> über alle vier Akkorde. Hat der Song ein bekanntes Riff, nimm das statt eines eigenen Einwurfs. Es sagt den Leuten schneller als jeder schöne Akkord, welcher Song gerade läuft.</p>
        <div class="article-highlight-box comping-example">
          <h4>Der vierte Takt antwortet</h4>
          <p>Im Bild siehst du den Takt mit dem Einwurf.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Ohne Einwurf</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Mit Einwurf</span></button>
          </div>
        </div>
        <h3>7. Strophe und Refrain sind nicht gleich</h3>
        <p>Meist kommen im ganzen Song dieselben paar Akkorde wieder. Dass sich trotzdem etwas entwickelt, liegt an vier Reglern: wie viele Töne, wie hoch, wie laut und wie bewegt der Bass ist.</p>
        <ul class="article-steps-list">
          <li><strong>Intro:</strong> das Riff oder die oberen Töne allein.</li>
          <li><strong>Strophe:</strong> langer Bass, wenige Töne, viel Platz für den Text.</li>
          <li><strong>Vor dem Refrain:</strong> der Groove setzt ein und wird lauter. Oder du lässt einen Schlag Stille.</li>
          <li><strong>Refrain:</strong> Oktaven links (bei kleinen Händen einzelne Basstöne), volle Akkorde rechts, Akzente auf 2 und 4.</li>
          <li><strong>Letzte Strophe oder Bridge:</strong> noch einmal fast nichts. Dann wirkt der letzte Refrain.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Vier Takte Strophe, vier Takte Refrain</h4>
          <p>Beide Teile haben dieselben Akkorde und dasselbe Tempo.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Strophe, dann Refrain</span></button>
          </div>
        </div>
        <h3>8. Welcher Typ ist dein Song?</h3>
        <p>Nicht jeder Song schaukelt in Achteln. Basslinie und Lage nimmst du mit, nur der Rhythmus wechselt. Die genannten Songs stehen für die Spielart, die Beispiele sind eigene kleine Muster.</p>
        <div class="article-highlight-box comping-example">
          <h4>Zerlegte Sechzehntel</h4>
          <p>Du hörst ein gleichmäßiges Perlen, wie in „Someone Like You“ von Adele. Rechts wechselst du zwischen unten, oben, Mitte, oben, links liegt ein langer Bass. Betont wird nur der erste Ton jeder Vierergruppe.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Zerlegte Sechzehntel</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Drei, drei, zwei</h4>
          <p>Du hörst ein kreisendes Muster, das sich gegen den Takt stellt, wie in „Clocks“ von Coldplay. Teil acht Achtel in 3 + 3 + 2 und betone jeweils den obersten Ton. Der Fuß klopft dabei gleichmäßig Viertel.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Drei, drei, zwei</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Sechsachtel-Ballade</h4>
          <p>Du kannst „1 2 3 4 5 6“ mitzählen und wiegst dich auf 1 und 4, wie in „Hallelujah“ von Leonard Cohen. Links kommt der Bass auf 1 und 4, rechts läuft der Akkord hoch und wieder herunter.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Sechsachtel-Ballade</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Gitarrensong</h4>
          <p>Im Original spielt vor allem eine Gitarre. Übertrag ihr Schlagmuster, statt Dreiklänge zu halten. Sehr verbreitet ist „ab, ab auf, auf ab auf“: rechts auf 1, 2, „2 und“, „3 und“, 4, „4 und“. Auf der 3 fehlt der Schlag, dort springt die linke Hand ein.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Gitarrensong</span></button>
          </div>
        </div>
        <h3>So gehst du an einen neuen Song</h3>
        <ol class="article-steps-list">
          <li><strong>Hören:</strong> Refrain dreimal, wie oben. Notiere auf dem Blatt, wo der Bass spielt und ob der Akkord auf der 1 oder früher wechselt.</li>
          <li><strong>Bass:</strong> Spiel nur die Basslinie und summ die Melodie dazu.</li>
          <li><strong>Lage:</strong> Such den Ton, der liegen bleiben kann, und schreib dir die obersten Töne auf.</li>
          <li><strong>Groove:</strong> Üb ihn mit nur zwei Akkorden im Kreis, langsam, bis du dabei reden kannst.</li>
          <li><strong>Song:</strong> Spiel alles in einem Zug durch. Danach dünnst du die Strophe aus und setzt zuletzt Riff und Einwürfe dazu.</li>
        </ol>
        <h3>Wenn es hakt</h3>
        <ul class="article-steps-list">
          <li><strong>Es ist zu viel auf einmal:</strong> Lass Schichten weg, und zwar in dieser Reihenfolge: Einwürfe, Vorziehen, Daumen. Der Bass bleibt.</li>
          <li><strong>Der Groove stockt beim Wechsel:</strong> Üb nur die Nahtstelle, also den letzten Schlag eines Takts und den ersten des nächsten.</li>
          <li><strong>Es klingt steif:</strong> Prüf die Lautstärken. Bass und obere Töne tragen, der Daumen ist fast nur zu ahnen.</li>
          <li><strong>Es klingt matschig:</strong> Nimm das Pedal bei jedem neuen Basston kurz hoch und tritt es direkt danach wieder. Und spiel links in der Tiefe einzelne Töne, Quinten oder Oktaven statt enger Dreiklänge.</li>
          <li><strong>Beim Singen bricht alles zusammen:</strong> Geh eine Schicht zurück, bis beides zusammen läuft.</li>
          <li><strong>Niemand singt:</strong> Dann spielt rechts oben die Melodie, darunter ein oder zwei Akkordtöne auf den Schlägen. Die Töne dazwischen übernimmt die linke Hand.</li>
          <li><strong>Es klingt trotz allem falsch:</strong> Trau deinem Ohr mehr als dem Blatt. Akkordblätter aus dem Internet lassen Basstöne und schnelle Wechsel oft weg.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Werkzeug: Klaviatur →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Wissen: Singen &amp; Spielen →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Artikel: Das 4-Akkorde-Phänomen →</button>
        </div>
      </div>
    `},{"id":"art-earworms","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12a9 9 0 1 1-2.6-6.4\"/><polyline points=\"18.4 2.6 18.4 5.6 15.4 5.6\"/><circle cx=\"10.2\" cy=\"14.8\" r=\"2\"/><path d=\"M12.2 14.8V8.4l3.6 1.2\"/></svg>","badgeClass":"badge-lilac","title":"Warum bekommen wir einen Ohrwurm?","subtitle":"Wie Wiederholung, Erwartung und musikalisches Gedächtnis Melodien im Kopf kreisen lassen","tag":"Hören & Gedächtnis","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Hören &amp; Gedächtnis</span>
        <h2>Eine Endlosschleife, die dein Gehirn selbst baut</h2>
        <p class="article-lead">
          Du hörst im Vorbeigehen ein paar Takte eines Songs – und Stunden später läuft genau diese Zeile noch immer in deinem Kopf. In der Musikpsychologie heißt das <strong>unwillkürliche musikalische Vorstellung</strong>, im Alltag einfach <strong>Ohrwurm</strong>. Dass eine Melodie so hartnäckig hängenbleibt, ist kein Fehler im System, sondern das Zusammenspiel aus <strong>Wiederholung</strong>, <strong>Erwartung</strong> und <strong>musikalischem Gedächtnis</strong>.
        </p>

        <h3>1. Wiederholung: Warum dein Gehirn Muster liebt</h3>
        <p>
          Ein Ohrwurm ist fast nie ein ganzes Lied, sondern ein kompakter Ausschnitt – meist ein Refrain oder ein kurzes Motiv von zwei bis vier Takten. Genau solche Bausteine kann dein Gehirn in einem Zug greifen und immer wieder abspielen:
        </p>
        <ul class="article-steps-list">
          <li><strong>Kurze, singbare Kontur:</strong> Typische Ohrwürmer bewegen sich überwiegend in kleinen, gut singbaren Schritten und Sprüngen (Sekunden und Terzen). Dein Ohr folgt der Linie mühelos wie einem gesprochenen Satz.</li>
          <li><strong>Ein einziger markanter Haken:</strong> Zu glatt wird schnell langweilig, zu sprunghaft lässt sich kaum merken. Besonders eingängig wird eine Melodie, wenn sie auf eine ruhige Linie <em>einen</em> auffälligen Sprung oder eine kleine rhythmische Verschiebung setzt.</li>
          <li><strong>Wiederholung mit leichter Drehung:</strong> Kehrt dasselbe Motiv direkt danach noch einmal wieder – leicht versetzt oder mit verändertem Zielton –, wirkt es sofort vertraut und bleibt gleichzeitig spannend.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Hör-Check: Was bleibt eher hängen?</h4>
          <p>Beide Beispiele nutzen dieselbe Tonart und dasselbe Tempo. Das erste baut auf einem wiederkehrenden Motiv mit einem klaren Sprung nach oben auf; das zweite wandert ohne Wiederholung durch weite Sprünge:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Eingängige Schleife (Motiv + Haken)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Kontrast: ohne Wiederholung</button>
          </div>
        </div>

        <h3>2. Erwartung: Der Sog der offenen Schleife</h3>
        <p>
          Dein Gehirn hört Musik nie nur passiv mit – es rät ständig einen Schritt voraus. Es erwartet den nächsten Pulsschlag, die nächste Tonleiterstufe und vor allem die harmonische Auflösung zurück auf den Grundton (die <strong>Tonika</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>Unvollständiges bleibt präsenter:</strong> Bricht eine vertraute Phrase auf einer gespannten Stufe ab – etwa auf der Dominante oder dem Leitton –, fehlt dem Ohr der Ruhepunkt. Ähnlich wie beim <strong>Zeigarnik-Effekt</strong> für unerledigte Aufgaben hält das Gehirn offene musikalische Gedanken länger wach als sauber abgeschlossene.</li>
          <li><strong>Der nahtlose Rücksprung:</strong> Viele Pop-Refrains und 4-Akkord-Schleifen landen am Ende gar nicht dauerhaft auf einer ruhigen Schluss-Tonika, sondern führen harmonisch und rhythmisch direkt wieder in den ersten Takt zurück. Das Ende bereitet den Anfang vor – eine gebaute Endlosschleife.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Spür den Sog: offen oder angekommen?</h4>
          <p>Hör zuerst die offene Fassung: Sie bricht auf dem Leitton <strong>H</strong> über der Dominante ab, sodass dein Kopf das fehlende <strong>C</strong> fast von selbst ergänzt. Danach hör dieselbe Phrase mit ruhigem Schluss:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Offenes Ende (drängt weiter)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Geschlossener Schluss (kommt an)</button>
          </div>
        </div>

        <h3>3. Musikalisches Gedächtnis: Die innere Hörschleife</h3>
        <p>
          Dass du eine Melodie ohne Lautsprecher im Kopf hören kannst, liegt an der <strong>phonologischen Schleife</strong> im Arbeitsgedächtnis. Es ist derselbe kurze Zwischenspeicher, mit dem du dir eine Telefonnummer merkst, indem du sie lautlos wiederholst – nur eben für Tonhöhen, Klangfarben und Rhythmen.
        </p>
        <p>
          Dabei arbeiten Hören und Bewegung eng zusammen: Schon beim rein innerlichen Mitsingen werden motorische Bereiche für Stimme, Atmung und Takt mit angeregt. Und je öfter eine Melodie im Langzeitgedächtnis verknüpft wurde, desto leichter springt sie an, sobald deine Aufmerksamkeit gerade nicht voll belegt ist – beim Zähneputzen, Spazierengehen, Duschen oder kurz vor dem Einschlafen.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Typische Auslöser im Alltag</h5>
            <p>Ein einzelnes Wort aus dem Songtext, ein ähnlicher Rhythmus wie Schritte oder ein Blinker, ein vertrauter Ort oder schlicht ruhige Routine im Leerlauf des Gehirns.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Dein Vorteil beim Gehörtraining</h5>
            <p>Genau diese innere Hörschleife macht <strong>Audiation</strong> möglich – das innere Vorhören von Intervallen, Stufen und Melodien. Wer Ohrwürmer bekommt, hat bereits ein sehr waches musikalisches Gedächtnis.</p>
          </div>
        </div>

        <h3>4. Ohrwürmer nutzen – und wieder loswerden</h3>
        <p>
          Statt dich über eine hartnäckige Melodie zu ärgern, kannst du sie direkt als kleine Hör-Übung nehmen: Welcher Tonsprung bildet den markanten Haken? Steigt die Linie am Ende, oder fällt sie ruhig auf den Grundton zurück? Oft reicht genau dieses bewusste Hinhören schon, um die Schleife zu durchbrechen.
        </p>
        <p>
          Wenn eine Melodie trotzdem einfach nicht weiterziehen will, helfen vier schlichte Wege:
        </p>
        <ul class="article-steps-list">
          <li><strong>Einmal bis zum echten Schluss hören:</strong> Gib deinem Gehirn die fehlende Auflösung. Sobald der Song sauber zu Ende klingt, schließt sich die offene Erwartung oft von selbst.</li>
          <li><strong>Die innere Schleife anders beschäftigen:</strong> Ein kurzes Worträtsel, lautes Lesen oder ein paar Rechenaufgaben nutzen denselben Arbeitsspeicher und verdrängen die Melodie.</li>
          <li><strong>Ein kurzes Gegenmotiv anspielen:</strong> Eine schlichte, klar abgeschlossene Melodie kann die hängende Spur im Arbeitsgedächtnis überschreiben.</li>
          <li><strong>Nicht krampfhaft wegdrücken:</strong> Wer sich zwingt, nicht an den Song zu denken, prüft ständig nach, ob er noch da ist – und startet die Schleife dabei jedes Mal neu.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">Zur Melodie-Referenz →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Artikel: Magnetismus im Ohr →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Artikel: Warum kommen meine Fehler wieder? →</button>
        </div>
      </div>
    `},{"id":"art-major-mood","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-chords",{size:24}):"","badgeClass":"badge-lilac","title":"Warum klingt Dur manchmal traurig?","subtitle":"Vier Akkorde, drei Fassungen. Was machen Tempo und Melodie mit der Stimmung?","tag":"Dur & Gefühl","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Hörversuch</span>
        <h2>Wiedersehen oder Abschied?</h2>
        <p class="article-lead">Zwei Menschen winken sich am Bahnsteig zu. Kommt der Zug gerade an oder fährt er ab? Hör dir beide Fassungen an. Welche passt für dich zu welcher Szene?</p>

        <div class="article-highlight-box">
          <h3>Was ändert sich beim zweiten Mal?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Zügig</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Langsam</button>
          </div>
        </div>

        <p>In beiden Fassungen hörst du <strong>C-Dur, F-Dur, G-Dur und wieder C-Dur</strong>. Sogar die höchsten Töne steigen genau gleich an. In B dauert es aber zweieinhalbmal so lange, bis der nächste Akkord kommt. Sing den höchsten Ton mit. Spürst du beim dritten Akkord, wie lange du auf den letzten Ton wartest?</p>

        <h3>Was verrät dir das Wort „Dur“?</h3>
        <p>Spielst du C, E und G zusammen, hörst du einen C-Dur-Dreiklang. Das E liegt eine große Terz über dem C. Daran erkennst du hier Dur. Ob die Musik auf dich fröhlich, ruhig oder wehmütig wirkt, hängt auch davon ab, <strong>wie sich die Töne bewegen</strong>.</p>

        <div class="article-highlight-box">
          <h3>Folge jetzt dem höchsten Ton</h3>
          <p>Vergleiche B und C. Beide sind gleich langsam. Summ erst die eine Linie mit, dann die andere.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Aufwärts</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · Abwärts</button>
          </div>
        </div>

        <p>In B steigt die Oberstimme Schritt für Schritt zum Grundton hinauf <strong>(G – A – H – C)</strong>. In C sinkt sie <strong>(C – A – G – E)</strong>. Alle übrigen Stimmen bleiben gleich. Die fallende Linie kann wie ein Seufzer klingen. Vielleicht hörst du darin auch Erleichterung.</p>
        <p>Probier das mit deiner Stimme aus. Sag zweimal „Bis bald“, einmal schnell und mit steigender Stimme, dann langsam und mit sinkender Stimme. Beim zweiten Mal klingt vielleicht schon ein bisschen Abschied mit. Solche vertrauten Bewegungen können wir auch in einer Melodie hören.</p>
        <h3>Zurück an den Bahnsteig</h3>
        <p>Spiel C noch einmal und stell dir vor, jemand steigt endlich aus dem Zug. Dann hör dieselbe Fassung zum Bild des abfahrenden Zuges. Ändert sich dein Eindruck? Auch die Geschichte, die du im Kopf hast, prägt das, was du fühlst.</p>
        <p><strong>Beim nächsten Song</strong> beschreibe zuerst die Stimmung. Hör dann auf das Tempo und sing die Melodie mit. Prüfe erst danach, ob der Schlussakkord Dur oder Moll ist. So kannst du beides auseinanderhalten, selbst wenn ein Abschied in Dur klingt.</p>
      </div>
    `},{"id":"art-missing-fundamental","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"Der Ton, der gar nicht da ist","subtitle":"Was hörst du, wenn Lauschebär den tiefsten Ton wegnimmt?","tag":"Psychoakustik","render":() => `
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
    `},{"id":"art-song-intervals","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Warum erkenne ich Intervalle in Songs nicht wieder?","subtitle":"Finde eine große Terz in einer Melodie und sing den fehlenden Ton.","tag":"Intervalle im Song","render":() => `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Hörversuch</span>
        <h2>Wo steckt der Sprung?</h2>
        <p class="article-lead">Zwei Töne, eine kurze Pause zum Nachdenken, und du weißt es. Im Song ist die Melodie schon drei Töne weiter, während du noch überlegst. Probier aus, was dir hilft, die Stelle wiederzufinden.</p>

        <div class="article-highlight-box">
          <h3>Erst allein, dann mittendrin</h3>
          <p>Hör dir die beiden Flötentöne an und summ sie nach. Vom C hinauf zum E sind es vier Halbtöne, eine <strong>große Terz</strong>. Spiel dann die Melodie mit Klavier. Heb einen Finger, sobald du denselben Sprung in der Flöte hörst.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ C und E allein</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Flöte mit Klavier</button>
          </div>
        </div>

        <h3>Warum ist das schwieriger?</h3>
        <p>In der Übung ist schon klar, welche zwei Töne du vergleichen sollst. Im Song musst du erst <strong>eine Stimme verfolgen</strong> und darin <strong>zwei aufeinanderfolgende Töne auswählen</strong>. Wenn du vom tiefen Klavierton zur Flöte wechselst, hörst du einen ganz anderen Abstand.</p>
        <p>Auch der Rhythmus spielt mit. Vorhin hattest du Zeit, das C nachzusummen. In der Melodie setzt schon eine Viertelsekunde nach dem C das E ein. Dieses lange E fällt viel mehr auf. Genau dort kannst du ansetzen.</p>

        <div class="article-highlight-box">
          <h3>Geh vom langen Ton einen Schritt zurück</h3>
          <p>Hör die Flöte ohne Klavier. Sing das lange E in der Mitte mit. Hör noch einmal hin und nimm den kurzen Ton direkt davor dazu.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Flöte allein</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>Die Flöte spielt E – D – <strong>C – E</strong> – F – D – C. Der dritte und vierte Ton bilden die gesuchte Terz.</p>
        </div>

        <h3>Kannst du den Zielton schon hören?</h3>
        <p>Jetzt hört die Flöte nach dem C auf. Stell dir den nächsten Ton kurz vor und sing ihn auf „la“. Spiel danach die ganze Stelle und sing diesmal über das Klavier hinweg mit.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Bis zum C</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Mit Klavier prüfen</button>
        </div>

        <h3>Wie hilft dir ein vertrauter Liedanfang?</h3>
        <p>Ein Liedanfang kann dir helfen, eine Terz zu benennen. Aber vielleicht erkennst du den Sprung nur, wenn der Rhythmus und die nächsten Töne auch zum Lied passen. Sing deshalb nur die beiden Töne, zwischen denen der Sprung liegt. Halt nach dem zweiten an. Sing das Paar erst schnell, dann langsam und schließlich von einem anderen Ausgangston aus.</p>

        <div class="article-highlight-box">
          <h3>Hörtest mit neuem Ausgangston</h3>
          <p>Beide Melodien beginnen mit G und F. Hör auf den Sprung vom <strong>zweiten zum dritten Ton</strong>. In welcher Melodie geht es vom F eine große Terz nach oben?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Melodie A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Melodie B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Auflösung zum Hörtest</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Melodie B.</strong> Von F nach A sind es vier Halbtöne, genau wie von C nach E. In Melodie A geht es von F nach As, also nur drei Halbtöne hinauf. Das ist eine kleine Terz. Sing bei beiden das F mit und achte darauf, wie weit du danach nach oben musst.</p>
            </div>
          </details>
        </div>

        <h3>Beim nächsten Song</h3>
        <p>Such dir im Refrain einen langen Ton. Spul ein paar Sekunden zurück. Sing nur den Ton direkt davor und dann den langen Ton. Wiederhole die zwei Töne ohne Text auf „la“. Jetzt hast du dir aus dem Song eine eigene Intervallaufgabe gemacht.</p>
      </div>
    `},{"id":"art-downbeat","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-rhythm",{size:24}):"","badgeClass":"badge-sage","title":"Wo ist die Eins?","subtitle":"Steig mitten im Groove ein und finde den Taktanfang.","tag":"Puls & Takt","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Hörversuch</span>
        <h2>Dein Fuß wippt schon. Aber wann sagst du „eins“?</h2>
        <p class="article-lead">Du machst das Radio an. Die Band spielt längst, und nach wenigen Sekunden wippst du mit. Versuch jetzt, im richtigen Moment „eins“ zu sagen. Was verrät dir, wo ein neuer Takt beginnt?</p>
        <div class="article-highlight-box">
          <h3>Steig mitten im Takt ein</h3>
          <p>Wipp zu den gleichmäßigen, hellen Schlägen der Hi-Hat. Lass den Fuß weiterlaufen und klopf mit der Hand nur auf die vermutete Eins. Auf vier Schläge mit dem Fuß kommt ein Klopfen mit der Hand.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Abspielen</span></button>
          <p>Beginnt der Ausschnitt auf der Eins, Zwei, Drei oder Vier? Hör ruhig noch einmal hin, bevor du nachsiehst.</p>
        </div>

        <h3>Was dir die einzelnen Instrumente verraten</h3>
        <p>Die <strong>Hi-Hat</strong> gibt dir hier den Puls. Die Schläge kommen in gleichen Abständen. Im <strong>4/4-Takt</strong> fasst du jeweils vier dieser Schläge zu einer Gruppe zusammen. Der erste Schlag jeder Gruppe ist die Eins.</p>
        <p>Die <strong>Snare</strong> klingt wie ein kräftiges Klatschen. In diesem Groove sitzt sie auf Zwei und Vier. Sag zu jedem Klatschen abwechselnd „zwei“ und „vier“. Wenn du beides vertauschst, passt es immer noch zur Snare.</p>
        <p>Jetzt hör auf die tiefe <strong>Bassdrum</strong>. Einmal spielt sie einen einzelnen Schlag, das andere Mal zwei dicht hintereinander. Welcher davon fällt mit dem Klavier zusammen?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Groove A auflösen und mitzählen</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Du steigst auf der <strong>Zwei</strong> ein. Zähl „zwei – drei und – vier – <strong>eins</strong>“. Beim „und“ hörst du den zweiten tiefen Schlag. Dein Fuß bleibt im selben Tempo. Erst beim vierten Fußschlag hörst du das Klavier zusammen mit der einzelnen Bassdrum.</p>
            <p>Jetzt markiert ein heller Holzschlag jede Eins. Die Zahlen zeigen dir, wo du im Takt bist.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Groove A mitzählen</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Abspielen</span></button>
          </div>
        </details>

        <h3>Muss die Eins der lauteste Schlag sein?</h3>
        <p>Nein. Die Eins ist eine Stelle im Takt. Eine Band kann dort leise spielen oder sogar eine Pause lassen. Zähl einmal laut „eins, zwei, drei, vier“. Beim nächsten Durchgang denkst du die Eins nur und sprichst erst bei „zwei“ wieder mit. Dein Fuß hält den Platz für die fehlende Eins frei.</p>

        <div class="article-highlight-box">
          <h3>Noch ein Versuch ohne Bassdrum auf der Eins</h3>
          <p>Der zweite Ausschnitt beginnt an einer anderen Stelle. Die Bassdrum spielt nur noch den Doppelschlag. Klopf wieder auf die Eins. Auf welcher Zählzeit steigt die Aufnahme ein?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Abspielen</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Groove B auflösen und mitzählen</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Der Doppelschlag verrät die <strong>Drei</strong>. Zähl „drei und – vier – <strong>eins</strong>“. Das Klavier setzt schon beim dritten Fußschlag ein. Dort beginnt der neue Takt, obwohl die Bassdrum schweigt.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Groove B mitzählen</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Abspielen</span></button>
          </div>
        </details>

        <h3>Und bei deinem nächsten Song?</h3>
        <p>Wipp erst mit, ohne zu zählen. Hör dann, wo ein Bassmuster von vorn beginnt oder ein Akkord wechselt. Probier dort deine Eins und zähl ein paar Takte weiter. Passt der nächste Durchgang? Wenn nur ein gleichmäßiger Puls zu hören ist, können mehrere Zählweisen passen. Warte, bis eine weitere Stimme dazukommt.</p>
      </div>
    `},{"id":"art-finding-key","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-sage","title":"Wie hört man die Tonart heraus?","subtitle":"Den Grundton summen und Dur von Moll unterscheiden","tag":"Tonart hören","render":() => `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Hörversuch</span>
        <h2>Wie würdest du die Melodie beenden?</h2>
        <p class="article-lead">Flöte und Klavier hören kurz vor dem Schluss auf. Summ in die Stille hinein den Ton, auf dem das Stück für dich zu Ende sein könnte. Wie er heißt, kannst du gleich herausfinden.</p>

        <div class="article-highlight-box">
          <h3>Dein Ton im Vergleich</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Melodie ohne Schluss</button>
          </div>
          <p>Summ weiter und spiel die Töne einzeln dazu. Welcher trifft deinen Ton? Wenn du eine Oktave höher oder tiefer singst, zählt das auch.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ D</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ E</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Welcher Ton bringt Ruhe?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Die Flöte bleibt auf dem E stehen. Hast du das E weitergesummt? Versuch jetzt, einen ganzen Ton tiefer auf dem <strong>D</strong> zu landen. Hör, wie sich dabei die Spannung im Klavier löst. Das D ist hier der <strong>Grundton</strong> der Tonart.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Mit Schluss prüfen</button>
            </div>
          </details>
        </div>

        <h3>Dur oder Moll?</h3>
        <p>Summ bei beiden Schlüssen denselben Grundton mit. Die Flöte landet beide Male auf dem D. Achte beim letzten Akkord auf den höchsten Klavierton.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ D-Dur</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ d-Moll</button>
        </div>
        <p>Schon am Anfang hörst du ein Fis. Der Schluss in <strong>D-Dur</strong> greift es wieder auf. Beim zweiten Schluss rutscht nur dieses Fis um einen Halbton zum F. Damit wird aus der großen Terz über D eine kleine. So kannst du die Farbe des Schlussakkords wechseln, während dein Summton gleich bleibt.</p>

        <div class="article-highlight-box">
          <h3>Noch einmal ohne Vorgabe</h3>
          <p>Die Flöte beginnt auf dem E. Wo möchtest du am Ende ankommen? Summ deinen Schlusston und such ihn auf einem Instrument. Hör noch einmal auf den ersten Klavierakkord. Klingt er nach Dur oder Moll?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Zweite Melodie</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Tonart aufdecken</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Vom letzten Flötenton Gis geht es einen Halbton hinauf zum <strong>A</strong>. Das Klavier kehrt zum ersten Akkord zurück. A, C und E ergeben <strong>a-Moll</strong>. Für A-Dur müsstest du das C zum Cis erhöhen.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Mit A mitsummen</button>
            </div>
          </details>
        </div>

        <h3>Probier es mit einem Song</h3>
        <p>Halt kurz vor dem Ende einer Refrainzeile an. Summ den Ton, auf dem du die Zeile beenden würdest. Such ihn Taste für Taste auf einem Klavier. Dafür brauchst du kein absolutes Gehör. Spiel auf diesem Grundton einen Dur- und einen Molldreiklang und vergleich beide mit der Stelle, an der der Refrain zur Ruhe kommt.</p>
        <p>Wiederhol das an einer zweiten Stelle. Eine Melodie kann auch auf der Terz oder Quinte enden. Und selbst alle Töne zusammen verraten die Tonart manchmal noch nicht. C-Dur und natürliches a-Moll teilen sich dieselben sieben Töne. Entscheidend ist, ob du immer wieder zum C oder zum A zurückwillst.</p>
        <p>Bleibt beides plausibel? Manche Akkordschleifen lassen das offen. Und wenn sich in der Strophe ein anderer Grundton einpendelt als im Refrain, kann die Tonart gewechselt haben.</p>
      </div>`},{"id":"art-hearing-the-band","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Warum höre ich immer nur die Melodie?","subtitle":"Finde Bass, Schlagzeug und Klavier im Klang der ganzen Band wieder.","tag":"Gezielt hinhören","render":() => `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Hörversuch</span>
        <h2>Was summst du gleich nach?</h2>
        <p class="article-lead">Lass die Band einmal spielen. Wenn es still wird, summ oder klopf das Erste nach, das dir im Ohr geblieben ist.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Die ganze Band</span><span class="demo-action">Abspielen</span></button>
        <p>Waren es vier hohe Töne, die nach und nach tiefer werden? Dann bist du den Streichern gefolgt. Vielleicht haben dich auch die schnellen Klaviertöne oder das Wummern der großen Trommel gepackt.</p>

        <h3>Eine Stimme unter vielen</h3>
        <p>Stell dir vor, du sitzt mit Freunden an einem vollen Tisch. Alle reden durcheinander. Dann hörst du deinen Namen und plötzlich kannst du dem Gespräch am anderen Ende folgen.</p>
        <p>Auch beim Musikhören kannst du deine Aufmerksamkeit lenken. Töne mit ähnlicher Klangfarbe, die in derselben Höhe bleiben oder sich in kleinen Schritten bewegen, hörst du leicht als zusammenhängende Linie. Wenn du sie innerlich schon mitsingst, bleibst du oft bei ihr.</p>
        <p>Wie findest du nun den Bass? Gib deinem Ohr etwas, das es wiedererkennen kann. Lauschebär lässt die Band dafür kurz aussetzen.</p>

        <div class="article-highlight-box">
          <h3>Erst allein, dann zusammen</h3>
          <p>Wähle ein Instrument. Nach zwei Takten beginnt es von vorn und die anderen spielen mit. Bleib bei deiner Stimme. Mit Kopfhörern hörst du den Bass oft besser als über den Handylautsprecher.</p>
          <p><strong>Bass</strong> · Summ die vier tiefen Töne mit. Wohin springt der letzte Ton?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Bass, dann Band</span><span class="demo-action">Abspielen</span></button>
          <p><strong>Schlagzeug</strong> · Klopf beim tiefen Wumm auf dein Knie und beim helleren Schlag in die Hände. Schaffst du den Wechsel auch mit der Band?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Schlagzeug, dann Band</span><span class="demo-action">Abspielen</span></button>
          <p><strong>Klavier</strong> · Lass deine Finger mit den ersten vier Tönen über den Tisch wandern. Hörst du, wie die nächste Gruppe wieder tiefer anfängt?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Klavier, dann Band</span><span class="demo-action">Abspielen</span></button>
        </div>

        <h3>Jetzt ohne Vorsprung</h3>
        <p>Hier spielt die Band genau wie am Anfang. Folge diesmal dem Bass bis zum Schluss. Gehen Bass und Streicher beim letzten Ton in dieselbe Richtung?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Die Band noch einmal</span><span class="demo-action">Abspielen</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Die letzten beiden Töne vergleichen</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Der Bass springt <strong>nach oben</strong>. Kurz darauf gehen die Streicher noch einen Schritt <strong>nach unten</strong>. Spiel den Ausschnitt zweimal und zeichne mit der Hand erst die eine Bewegung in die Luft, dann die andere.</p>
          </div>
        </details>

        <h3>Bei deinem Lieblingslied</h3>
        <p>Such dir einen Refrain aus, den du mitsingen kannst. Hör ihn einmal an und klopf nur den Rhythmus des Basses mit. Beim zweiten Mal singst du wieder mit. An welcher Stelle macht der Bass etwas Spannendes, während du einen langen Ton hältst?</p>
        <p>Auch die Richtung kann dir helfen, ein Instrument wiederzufinden. In <strong>Stereobild &amp; Panorama</strong> hörst du mit Kopfhörern, wo es zwischen links und rechts spielt.</p>
      </div>`},{"id":"art-shepard","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"Die Tonleiter, die niemals endet","subtitle":"Hör die Shepard-Tonleiter und entdecke, wie drei Stimmen eine endlose Treppe bilden.","tag":"Hörillusion","render":() => `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Hörversuch</span>
        <h2>Wie hoch kommt die Tonleiter?</h2>
        <p class="article-lead">Lauschebär hat eine Treppe aus Tönen gebaut. Schließ die Augen und geh mit der Hand bei jedem Schritt ein Stück mit. Wo ist deine Hand, wenn der letzte Ton verklingt?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>Die Klangtreppe</span><span class="demo-action">Abspielen</span></button>
        <p>Wie viel höher klingt der letzte Ton als der erste? Versuch, den Abstand zu schätzen. Ein kleiner Schritt, eine Oktave oder sogar mehrere?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Nur Anfang und Ende</span><span class="demo-action">Abspielen</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Wie weit bist du gekommen?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Du bist wieder am Ausgangspunkt. Nach zwölf Halbtonschritten hörst du wieder genau den Anfangsklang. In diesem Beispiel hast du die Runde dreimal gemacht. Wenn deine Hand jetzt weit oben ist, hat die Täuschung funktioniert.</p>
          </div>
        </details>

        <h3>Wer übernimmt die nächste Stufe?</h3>
        <p>Stell dir vor, drei Menschen singen dieselbe Melodie. Eine Stimme singt tief, die zweite eine Oktave höher und die dritte noch eine Oktave darüber. Alle steigen gemeinsam Halbton für Halbton auf.</p>
        <p>Jetzt wird die höchste Stimme immer leiser. Gleichzeitig kommt von unten eine leise Stimme immer deutlicher durch. So kannst du dem Aufstieg folgen, obwohl der Klang als Ganzes in derselben Höhenlage bleibt. Diese Hörtäuschung heißt <strong>Shepard-Tonleiter</strong>.</p>

        <div class="article-highlight-box">
          <h3>Hör dir die drei Schichten an</h3>
          <p>Lauschebär nimmt dafür reine Sinustöne. Jeder Balken steht für einen Klang der Runde. Seine Höhe zeigt, wie laut die jeweilige Schicht eingemischt wird. Hör zuerst oben hin.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Oben</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Abspielen</span></button>
          <p>Die Töne steigen und verschwinden dabei fast unbemerkt. Ab wann hörst du sie nicht mehr?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Unten</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Abspielen</span></button>
          <p>Hier beginnt es mit Stille. Hörst du, wie sich die tiefen Töne nach vorn schieben?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Mitte</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Abspielen</span></button>
          <p>Diese Stimme ist auf halbem Weg am stärksten. Sie verbindet die beiden anderen.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Eine Runde zusammen</span><span class="demo-action">Abspielen</span></button>
          <p>Am Ende klingt die untere Stimme genau so hoch und so laut wie die mittlere am Anfang. Die mittlere hat den Platz der oberen übernommen. Damit kann die nächste Runde beginnen.</p>
        </div>

        <h3>Geht es auch bergab?</h3>
        <p>Dreh die Treppe um. An welchem Ende muss jetzt eine Stimme leiser werden, damit der Abstieg immer weitergehen kann?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Die Treppe abwärts</span><span class="demo-action">Abspielen</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Die Richtung prüfen</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Diesmal verschwindet die tiefste Stimme. Oben kommt eine neue hinzu. Wenn du einen Wechsel hörst, folge beim nächsten Mal nur dem Abstand zwischen zwei aufeinanderfolgenden Klängen.</p>
          </div>
        </details>

        <h3>Beim nächsten Musikhören</h3>
        <p>Achte beim nächsten langen Anstieg vor einem Refrain auf den Bass. Steigt er mit der Melodie auf, bleibt er liegen oder setzt er zwischendurch tiefer wieder ein? Hör die Stelle zweimal und folge jedes Mal einer anderen Stimme.</p>
        <p>Im Frequenztraining kannst du mit einzelnen Sinustönen üben, tiefe, mittlere und hohe Lagen zu unterscheiden.</p>
      </div>`},{"id":"art-matching-pitch","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("type-mic",{size:24}):"","badgeClass":"badge-sage","title":"Warum höre ich den Ton, treffe ihn aber beim Singen nicht?","subtitle":"Einen Ton im Kopf behalten und nachsummen, ganz ohne Mikrofon","tag":"Töne treffen","render":() => `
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
      </div>`},{"id":"art-kodaly-method","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-lilac","title":"Die Kodály-Methode","subtitle":"Mit Stimme, Silben und Handzeichen zum inneren Hören","tag":"Methode","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Musikpädagogik &amp; Gehörbildung</span>
        <h2>Musik gehört allen – mit der Stimme als erstem Instrument</h2>
        <p class="article-lead">
          <em>„Musik gehört allen“</em> – dieser Satz fasst die Lebensaufgabe des ungarischen Komponisten und Musikpädagogen <strong>Zoltán Kodály</strong> (1882–1967) zusammen. Seine Methode stellt kein Instrument und keine trockene Regel an den Anfang, sondern deine <strong>eigene Stimme</strong>. Erst singen und hören, dann benennen und lesen – so wächst das <strong>innere Hören</strong>.
        </p>

        <div class="article-highlight-box">
          <h3>Hörversuch: Vom Ruf So–Mi zur ganzen Tonleiter</h3>
          <p>
            Kodály beginnt nicht mit allen zwölf Halbtönen. Den Anfang macht das natürlichste Intervall überhaupt: die fallende kleine Terz <strong>So–Mi</strong> (in Lauscher heißt die 5. Stufe auch <strong>Sol</strong>) – wie beim Kinderruf <em>„Ku-ckuck!“</em>. Danach kommt <strong>La</strong> hinzu, dann <strong>Do</strong> und <strong>Re</strong>: fertig ist die halbtonfreie <strong>Pentatonik</strong>. Erst wenn diese fünf Töne sicher sitzen, folgen <strong>Fa</strong> und <strong>Ti</strong> mit ihrer Halbton-Spannung.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (kleine Terz)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentatonik (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Mit Fa &amp; Ti (Dur-Tonleiter)</button>
          </div>
          <p>
            Summ <strong>So–Mi</strong> zuerst leise nach. Hör dann, wie offen und entspannt die Pentatonik noch klingt – und wie <strong>Fa</strong> und <strong>Ti</strong> im vierten Beispiel plötzlich starken Zug Richtung Mi und Do hineinbringen.
          </p>
        </div>

        <h3>Vier Werkzeuge, die ineinandergreifen</h3>
        <p>
          Kodály hat die Bausteine seiner Methode nicht alle selbst erfunden. Er sammelte bewährte Ideen aus ganz Europa und verband sie gemeinsam mit ungarischen Lehrerinnen und Kollegen zu einem stimmigen Weg vom ersten Lied bis zum sicheren Vom-Blatt-Singen.
        </p>

        <h3>1. Relative Solmisation (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Die Idee reicht von <em>Guido von Arezzo</em> bis zur englischen <em>Tonic Sol-fa</em> (Sarah Glover und John Curwen): <strong>Do</strong> ist immer der Grundton der Dur-Tonart – egal ob ein Stück in C-Dur, F-Dur oder Es-Dur steht. Dein Ohr lernt die <strong>Rolle</strong> jedes Tons im Klangraum statt isolierter Tonnamen.
        </p>
        <div class="article-highlight-box">
          <h4>Hörvergleich: Andere Tonart, dieselben Silben</h4>
          <p>
            Beide Beispiele spielen exakt dasselbe Motiv <strong>Do–Mi–So–La–So–Mi–Do</strong> – einmal mit C als Do, einmal mit F als Do. Hör auf das Gefühl der Stufen, nicht auf die Buchstaben:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Motiv in C-Dur (Do = C)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Motiv in F-Dur (Do = F)</button>
          </div>
        </div>
        <p>
          <strong>Übrigens bei Moll:</strong> In der ungarischen Kodály-Tradition beginnt paralleles Moll auf <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), sodass die Silben zwischen parallelem Dur und Moll gleich bleiben. In Lauscher nutzt Solfège auf Deutsch und Englisch standardmäßig <strong>Do-basiertes Moll</strong> (<em>Do–Re–Me–Fa–Sol–Le–Te</em> mit ♭3, ♭6, ♭7), auf Ungarisch, Japanisch und Koreanisch dagegen <strong>La-basiertes Moll</strong>. Beide Wege schulen dasselbe funktionale Gehör.
        </p>

        <h3>2. Curwen-Handzeichen</h3>
        <p>
          Von John Curwen im 19. Jahrhundert entwickelt und durch Kodály weltweit bekannt geworden: Jede Silbe bekommt eine eigene Handform in passender Höhe vor dem Körper. Du siehst und spürst, wohin ein Ton will – beim <strong>Fa</strong> zeigt der Daumen abwärts zu Mi, beim <strong>Ti</strong> deutet der Zeigefinger nach oben zum hohen Do.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Geschlossene Faust auf Bauchhöhe – ruhiger Anker</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Flache Hand schräg aufwärts – leichter Aufschwung</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Waagerechte Hand – warm, klar und ausgeglichen</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Daumen weist abwärts – spürbarer Zug zu Mi</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Handfläche zum Körper – offen und strahlend</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Locker gewölbte Hand – weich und schwebend</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Zeigefinger weist aufwärts – drängt zum hohen Do</span>
          </div>
        </div>

        <h3>3. Rhythmussilben (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Aufbauend auf dem französischen System von Aimé Paris und Émile Chevé bekommen Rhythmen keine Rechenbrüche, sondern sprechbare Silben. Jede Figur hat ihr eigenes Mundgefühl – auf Ungarisch wird die Viertelnote <em>tá</em> gesprochen, eine Halbe gedehnt (<em>ta-a</em>) und eine Pause als leises <em>Sch</em> oder stummes Öffnen der Hände gespürt.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Viertelnote (1 Schlag)</strong>
              <span>Ein ruhiger, gleichmäßiger Schritt genau auf dem Puls.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (Viertel)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — Zwei Achtel (2 Töne pro Schlag)</strong>
              <span>Zwei flotte, gleiche Schritte in der Zeit eines einzelnen Pulsschlags.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (Achtel)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Vier Sechzehntel (4 Töne pro Schlag)</strong>
              <span>Vier schnelle, gleichmäßige Silben auf einem Grundschlag.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (Sechzehntel)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Alles kombiniert: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Sprich die Silben über dem laufenden Grundpuls zweimal laut mit.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Muster abspielen</button>
          </div>
        </div>

        <h3>4. Erst erleben, dann lesen</h3>
        <p>
          Das pädagogische Kernprinzip der Kodály-Methode folgt drei klaren Schritten:
        </p>
        <ul class="article-steps-list">
          <li><strong>Vorbereiten:</strong> Du singst, klatschst und hörst ein neues Muster in einfachen Liedern, noch ganz ohne Fachbegriff.</li>
          <li><strong>Bewusstmachen:</strong> Erst wenn dein Ohr das Muster längst wiedererkennt, bekommt es seinen Namen, sein Handzeichen und sein Zeichen.</li>
          <li><strong>Üben &amp; Übertragen:</strong> Du entdeckst dasselbe Muster in neuen Melodien, liest es und singst es selbst – oft zuerst in verkürzter <strong>Stabnotation</strong> (Notenhälse für den Rhythmus, darunter nur die Anfangsbuchstaben <code>d r m s l</code>), bevor die fünf Notenlinien dazukommen.</li>
        </ul>

        <h3>Volkslieder und das Ziel: inneres Hören</h3>
        <p>
          Gemeinsam mit <strong>Béla Bartók</strong> sammelte Kodály Tausende Volkslieder. Seine Überzeugung: Einfache, über Generationen gewachsene Melodien bilden die musikalische „Muttersprache“, über die man natürlich in Chorgesang, Kunstmusik und Mehrstimmigkeit hineinwächst. Seine zweistimmigen Singübungen ohne Begleitinstrument trainieren dabei ganz nebenbei reines, genaues Hören im Zusammenspiel.
        </p>
        <p>
          All das dient einem Ziel: dem <strong>inneren Hören</strong>. Du schaust auf eine Melodie und hörst sie im Kopf – und wenn Musik erklingt, siehst du innerlich sofort ihre Stufen und Rhythmen vor dir.
        </p>

        <h3>So nutzt du die Kodály-Idee direkt in Lauscher</h3>
        <ul class="article-steps-list">
          <li><strong>Solfège &amp; Stufen treffen:</strong> Summ den gesuchten Ton zuerst leise auf seine Silbe nach, bevor du die Antwort antippst.</li>
          <li><strong>Rhythmus-Rad mit Kodály-Silben:</strong> Im Nachschlagewerk <strong>Rhythmus &amp; Takte</strong> kannst du beim <strong>Rhythmus-Rad</strong> direkt auf <strong>Kodály</strong> umschalten und alle neun Figuren mit <em>Ta</em>, <em>Ti-ti</em> &amp; Co. auf demselben Puls mitsprechen.</li>
          <li><strong>Melodien als Ganzes singen:</strong> Hör bei Melodie- und Rhythmus-Übungen zuerst auf die kleine Wendung als Ganzes – erst innerlich mitsingen oder klatschen, dann eingeben.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Zum Nachschlagewerk Solfège →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Zum Rhythmus-Rad (Kodály-Silben) →</button>
        </div>
      </div>
    `}];
const PHYSICS_WAVE_EXPLANATIONS = {"2,1":"<strong>Oktave (2 : 1):</strong> Auf 2 lange grüne Wellen passen exakt <strong>4 halb so lange orange Wellen</strong>. In Spur 3 wiederholt sich das Gesamtbild an jeder gestrichelten Linie deckungsgleich – deshalb verschmelzen beide Töne fast zu einem.","3,2":"<strong>Reine Quinte (3 : 2):</strong> Während der Grundton 2 lange grüne Wellen macht, schafft der höhere Ton exakt <strong>3 orange Wellen</strong>. Am Start und nach jedem 2er-Block treffen sie sauber zusammen – stabil, offen und voller Power.","4,3":"<strong>Reine Quarte (4 : 3):</strong> 3 grüne Wellen treffen genau auf 4 orange Wellen. Danach läuft das ganze Muster komplett synchron wieder von vorn.","5,4":"<strong>Große Terz (5 : 4):</strong> 4 grüne auf 5 orange Wellen. In Spur 3 entsteht eine weiche, runde Mischwelle – genau das ist der warme Sound unserer Dur-Akkorde.","6,5":"<strong>Kleine Terz (6 : 5):</strong> 5 grüne auf 6 orange Wellen: etwas dichter gepackt als die große Terz – genau diese feine Wellenbewegung gibt Moll seine gefühlvolle Farbe.","5,3":"<strong>Große Sexte (5 : 3):</strong> Verhältnis 1,67 : 1 – die Umkehrung der kleinen Terz. Klingt weit, gesanglich und angenehm aufgeräumt.","45,32":"<strong>Tritonus (45 : 32):</strong> Die orangen Wellenberge passen fast nirgends ins Raster der grünen Welle – schau auf Spur 3: eine zackige, unruhig kippende Welle voller Spannung.","16,15":"<strong>Kleine Sekunde (16 : 15):</strong> Beide Wellen sind fast gleich schnell, driften aber Stück für Stück auseinander – das erzeugt die dicken und dünnen „Bäuche“ in Spur 3 (Schwebung)."};
const PHYSICS_OVERTONES = [{"num":1,"note":"C2","ratio":"1x · Grundton","freq":65.41,"special":false},{"num":2,"note":"C3","ratio":"2x · Oktave","freq":130.82,"special":false},{"num":3,"note":"G3","ratio":"3x · Quinte","freq":196.23,"special":false},{"num":4,"note":"C4","ratio":"4x · 2. Okt.","freq":261.64,"special":false},{"num":5,"note":"E4","ratio":"5x · Gr. Terz","freq":327.05,"special":false},{"num":6,"note":"G4","ratio":"6x · Quinte","freq":392.46,"special":false},{"num":7,"note":"~B4*","ratio":"7x · Natur-7","freq":457.87,"special":true},{"num":8,"note":"C5","ratio":"8x · 3. Okt.","freq":523.28,"special":false},{"num":9,"note":"D5","ratio":"9x · Sekunde","freq":588.69,"special":false},{"num":10,"note":"E5","ratio":"10x · Gr. Terz","freq":654.1,"special":false},{"num":11,"note":"~F5/Fis*","ratio":"11x · Alphorn-Fa","freq":719.51,"special":true},{"num":12,"note":"G5","ratio":"12x · Quinte","freq":784.92,"special":false}];
const CATEGORY_HELP_GUIDES = {"cadence":{"tagClass":"tag-sage","tag":"Anleitung • Kadenzen","title":"So funktioniert das Kadenz-Training","lead":"Statt einzelne Akkorde isoliert zu raten, hörst du hier komplette viertaktige Akkordfolgen im Zusammenhang – in <strong>Dur</strong> und in <strong>Moll</strong> – und bestimmst die gesuchte Akkordstufe am Fragezeichen. Dazu kommen Schlussarten, Modulationen, Jazzverbindungen und Diktate.","sections":"\n      <h3>Den fehlenden Akkord finden (Dur &amp; Moll)</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Dur • Letzter Akkord gesucht</h5>\n          <p>Die Takte 1–3 sind sichtbar und gründen die Dur-Tonart. Du hörst alle vier Takte und bestimmst den fehlenden Akkord für <strong>Takt 4</strong>.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Dur • Zufälliger Takt (1–4)</h5>\n          <p>Das Fragezeichen wandert zufällig auf Takt 1, 2, 3 oder 4. Auch wenn Takt 1 gesucht ist, bleibt immer eine sichtbare Tonika (<strong>I</strong>) erhalten.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Moll • Letzter Akkord gesucht</h5>\n          <p>Dieselben Hör-Aufgaben in echten Moll-Tonarten (z. B. <code>i–iv–V</code>): Höre drei Takte Kontext und wähle die fehlende Moll-Funktion in <strong>Takt 4</strong>.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Moll • Zufälliger Takt (1–4)</h5>\n          <p>Das Fragezeichen steht irgendwo in Takt 1–4; zur sicheren Orientierung bleibt stets mindestens eine sichtbare Moll-Tonika (<strong>i</strong>) im System.</p>\n        </div>\n      </div>\n\n      <h3>Schwierigkeitsstufen (Dur &amp; Moll)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Stufe 1 – Basis (I–V / i–V):</strong> Die vier Grundpfeiler: in Dur <code>I, IV, V, vi</code>, in Moll <code>i, iv, V, VI</code>.</li>\n        <li><strong>Stufe 2 – Diatonisch (ii–vi / ii°–VII):</strong> Weitere Akkorde der Tonart (in Dur inkl. <code>ii</code> &amp; <code>iii</code>; in Moll inkl. <code>ii°, III, v, V, VII</code>).</li>\n        <li><strong>Stufe 3 – Erweitert (V/V / N6):</strong> Neben <code>V7</code> und Zwischendominante <code>V/V</code> taucht in Moll der Neapolitaner <code>N6</code> auf.</li>\n        <li><strong>Stufe 4 – Jazz &amp; Tritonus (♭II7 / iiø7):</strong> Voller Umfang bis hin zu Tritonussubstitution <code>♭II7</code> sowie Moll-<code>ii–V</code> (<code>iiø7</code>).</li>\n        <li><strong>Stufe 5 – Umkehrungen (I⁶, I⁶₄–V, V⁶₅ …):</strong> Akkord <em>und</em> Stellung bestimmen: Sextakkorde (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), Quintsextakkorde (<code>ii⁶₅</code>, <code>V⁶₅</code>) und der Quartsextvorhalt <code>I⁶₄</code> vor der Dominante – im vierstimmigen Satz mit geführter Bassstimme (Moll: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>\n      </ul>\n\n      <h3>Schlussarten erkennen</h3>\n      <p>Hier sind Takt 3 und 4 verdeckt. Du bestimmst, <strong>wie die Phrase endet</strong>. <strong>Ganzschluss</strong> (<code>V → I</code>, angekommen), <strong>Halbschluss</strong> (<code>… → V</code>, offen), <strong>Trugschluss</strong> (<code>V → vi</code> bzw. <code>V → VI</code>, überraschend) und <strong>Plagalschluss</strong> (<code>IV → I</code> bzw. <code>iv → i</code>, wie ein „Amen“). Stufe 1 beginnt mit Ganz- und Halbschluss, Stufe 4 mischt alle vier mit Umkehrungen und Quartsextvorhalt. In Moll erklingt immer die Dur-Dominante mit Leitton.</p>\n\n      <h3>Modulation erkennen</h3>\n      <p>Vier Akkorde festigen die Ausgangstonart. Vier weitere führen in eine neue Tonart. Von C-Dur aus führt die Dominante nach G-Dur, die Subdominante nach F-Dur und die Parallele nach a-Moll. Von a-Moll aus sind die Ziele e-Moll, d-Moll und C-Dur. Die letzten beiden Akkorde bestätigen die neue Tonika.</p>\n\n      <h3>Weitere Übungen</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Schluss und Akkorde:</strong> Nach der Tonika hörst du den Schluss. Bestimme erst die Schlussart, dann die Akkorde.</li>\n        <li><strong>Welcher Akkord passt?</strong> Höre eine kurze Melodie und wähle zu jedem Takt einen Begleitakkord. „Abspielen“ nimmt deine Akkorde mit. Oft passen mehrere, nach dem Prüfen kannst du eine andere Begleitung anhören.</li>\n        <li><strong>Jazzverbindungen:</strong> Höre die Tonika und dann die Folge. Trage die fehlenden Akkorde ein, von <code>ii–V–I</code> bis zur Tritonussubstitution.</li>\n        <li><strong>Akkordfolgen-Diktat:</strong> Notiere vierstimmige Akkordfolgen. Am Anfang genügen die Symbole, später kommen Stellung, Bass und Oberstimme dazu.</li>\n      </ul>\n\n      <h3>Stufen oder Funktionen?</h3>\n      <p>Über der Stufenauswahl (oder in den Einstellungen unter „Akkordbezeichnung“) schaltest du zwischen römischen Stufen (<code>I – IV – V</code>) und Funktionssymbolen um (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, in Moll <code>t – s – D</code>). Eine tiefgestellte Zahl nennt den Basston (<code>T₃</code> = Terz im Bass). Dein Fortschritt bleibt dabei gleich.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Steuerung, Nur hören &amp; Prüfung</h4>\n        <p>Oben im Aufgabenfeld wählst du <strong>Tonart</strong> und <strong>Tempo (BPM)</strong>. Unten geben dir <strong>Tonika (I)</strong> / <strong>Tonika (i)</strong> und <strong>Akkord nochmal</strong> direkten Halt; links aktiviert der <strong>Loop-Button</strong> die Endlosschleife, rechts <strong>Nur hören</strong> den automatischen Durchlauf. Nach einem Irrtum hörst du mit <strong>Deine Wahl</strong> und <strong>Gesucht</strong> beide Akkorde im Vergleich, und <strong>Basston hören</strong> spielt nur den Bass. In der <strong>Kategorie-Prüfung</strong> hast du einen Versuch pro Frage.</p>\n      </div>\n    "},"interval":{"tagClass":"tag-peach","tag":"Anleitung • Intervalle","title":"So funktioniert das Intervalltraining","lead":"Hier schärfst du dein Gehör für einzelne Tonabstände zwischen zwei Tönen – aufwärts, abwärts, gleichzeitig und über eine gehaltene Streicher-Fläche. Melodische Intervalle beginnen zuerst immer auf C, mit etwas Übung wechselt der Ausgangston. Über der Fläche wechselt er bei jeder Aufgabe, immer in einer gut hörbaren mittleren Lage. (Für ganze Akkorde und Umkehrungen gibt es den eigenen Bereich <strong>Akkorde</strong>!)","sections":"\n      <h3>Intervalle hören</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-peach\">\n          <h5>Melodische Intervalle (Aufwärts)</h5>\n          <p>Zwei Töne erklingen nacheinander nach oben: Takt 1 zeigt den Ausgangston (Lage <code>F3–E4</code>), Takt 2 fragt nach dem Sprung hinauf zum höheren Zielton.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Melodische Intervalle (Abwärts)</h5>\n          <p>Zwei Töne erklingen nacheinander nach unten: Takt 1 startet auf einem höheren Ausgangston (Lage <code>Fis4–F5</code>), Takt 2 fragt nach dem Abstand abwärts – eine klassische Hör-Challenge! Gemessen wird vom oberen Ton aus. Dur und Moll meinen hier die Größe der Intervalle, nicht die Tonart: Eine große Terz unter C liegt As.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Harmonische Intervalle</h5>\n          <p>Beide Töne klingen gleichzeitig als Zweiklang. Du achtest auf Verschmelzung oder Reibung – nach richtiger Antwort stehen oben beide Töne (z. B. <code>C4 + G4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Intervalle über Grundton-Fläche (Streicher ➔ Klavier)</h5>\n          <p>Eine warme <strong>Streicher-Fläche</strong> legt den Grundton als Klangteppich aus. Nach einer kurzen Verzögerung spielt das <strong>Klavier</strong> den gesuchten Ton darüber – über die beiden Regler <strong>Grundton-Fläche</strong> (Standard 50 %) und <strong>Intervall</strong> passt du das Lautstärkeverhältnis jederzeit an.</p>\n        </div>\n      </div>\n\n      <h3>Weitere Übungen</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Intonation:</strong> Über einem gehaltenen Ton erklingt ein zweiter. Ist er zu tief, sauber oder zu hoch?</li>\n        <li><strong>Intervalle lesen:</strong> Zwei Noten stehen im Notensystem. Wähle das passende Intervall.</li>\n        <li><strong>Intervalle treffen:</strong> Der Ausgangston erklingt, du singst das angezeigte Intervall. Lauscher hört über das Mikrofon zu.</li>\n        <li><strong>Intervalle spielen:</strong> Spiele das angezeigte Intervall auf deinem Keyboard oder auf der Bildschirm-Klaviatur.</li>\n      </ul>\n\n      <h3>Stufenaufbau: Dur, Moll, Umfang, Chromatisch &amp; Freie Auswahl</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Einsteiger (Stufe 1 in Dur / Moll 1):</strong> Vier markante Dreiklangs-Anker (aufwärts, abwärts, gleichzeitig oder über Fläche): Prime (<code>P1</code>), große Terz (<code>M3</code> in Dur) bzw. kleine Terz (<code>m3</code> in Moll), reine Quinte (<code>P5</code>) und Oktave (<code>P8</code>).</li>\n        <li><strong>Untere Hälfte 1–4 (Stufe 2 in Dur / Moll 2):</strong> Der untere Tetrachord mit 4 Intervallen: Prime (<code>P1</code>), große Sekunde (<code>M2</code>), große bzw. kleine Terz (<code>M3</code> / <code>m3</code>) und reine Quarte (<code>P4</code>).</li>\n        <li><strong>Obere Hälfte 5–8 (Stufe 3 in Dur / Moll 3):</strong> Der obere Tetrachord mit 4 Intervallen: reine Quinte (<code>P5</code>), große bzw. kleine Sexte (<code>M6</code> / <code>m6</code>), große bzw. kleine Septime (<code>M7</code> / <code>m7</code>) und Oktave (<code>P8</code>).</li>\n        <li><strong>Alle Intervalle 1–8 (Stufe 4 in Dur / Moll 4):</strong> Alle 8 diatonischen Intervalle vom Ausgangston bis zur Oktave in Dur bzw. natürlichem Moll.</li>\n        <li><strong>Nach Umfang:</strong> Feste Auswahl ohne Prime, wie in vielen Prüfungen: erst bis zur Quinte, dann bis zur Oktave, zuletzt mit Tritonus.</li>\n        <li><strong>Stufe 5 – Chromatisch:</strong> Alle 15 Intervalle von der Prime bis zur großen None (<code>M9</code>) inklusive sämtlicher kleiner/großer Intervalle und Tritonus (<code>TT</code>).</li>\n        <li><strong>Freie Tonart &amp; Modi (Eigenes Intervall-Training):</strong> Wähle einen festen <strong>Grundton</strong> (<code>C</code> bis <code>H</code>) oder <strong>Zufall</strong>, eine <strong>Tonleiter bzw. Kirchentonart</strong> (<em>Dur/Ionisch</em>, <em>Natürlich/Harmonisch/Melodisch Moll</em>, <em>Dorisch</em>, <em>Phrygisch</em>, <em>Lydisch</em>, <em>Mixolydisch</em>, <em>Lokrisch</em>, <em>Chromatisch</em>), den <strong>Umfang</strong> (<em>Einsteiger</em>, <em>1–4</em>, <em>5–8</em>, <em>1–8</em>) oder stelle dir 2 bis 8 Intervalle selbst zusammen – von der Prime bis zur großen Dezime (<code>M10</code>). Grundton, Tonleiter und Umfang lassen sich auch live in der Übung über das Badge oben rechts wechseln.</li>\n      </ul>\n\n      <h3>Wie die Intervall-Kürzel funktionieren</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Buchstabe = Qualität (rein, groß, klein), Zahl = Tonschritt (<code>1</code>–<code>9</code>):</strong> Die Zahl zählt die Stammtöne vom Start- bis zum Zielton (z. B. <code>1</code> = Prime, <code>2</code> = Sekunde, <code>3</code> = Terz, … bis <code>9</code> = None). Der Buchstabe verrät die genaue Größe in Halbtönen.</li>\n        <li><strong><code>P</code> = Rein (engl. <em>Perfect</em>):</strong> Gilt für Prime (<code>P1</code>), Quarte (<code>P4</code>), Quinte (<code>P5</code>) und Oktave (<code>P8</code>). Diese Abstände gibt es nicht in „groß“ oder „klein“ – sie verschmelzen akustisch besonders stabil und klar.</li>\n        <li><strong><code>G</code> &amp; <code>k</code> (Deutsch) oder <code>M</code> &amp; <code>m</code> (International):</strong> Steht bei Sekunde (<code>2</code>), Terz (<code>3</code>), Sexte (<code>6</code>), Septime (<code>7</code>) und None (<code>9</code>):<br>\n          – <strong>Großbuchstabe <code>G</code></strong> (<em>Groß</em>) bzw. <strong><code>M</code></strong> (<em>Major</em>) markiert die größere, hellere Variante (z. B. <code>G3</code> / <code>M3</code> = große Terz, 4 Halbtöne).<br>\n          – <strong>Kleinbuchstabe <code>k</code></strong> (<em>klein</em>) bzw. <strong><code>m</code></strong> (<em>minor</em>) liegt genau <strong>1 Halbton enger</strong> und klingt weicher oder gespannter (z. B. <code>k3</code> / <code>m3</code> = kleine Terz, 3 Halbtöne). Achte in der internationalen Schreibweise besonders auf klein <code>m</code> vs. groß <code>M</code>!</li>\n        <li><strong><code>TT</code> = Tritonus:</strong> Der charakteristische 6-Halbton-Sprung genau zwischen Quarte (<code>P4</code>) und Quinte (<code>P5</code>).</li>\n      </ul>\n      <p><em>Schreibweise wechseln:</em> In den <strong>App-Einstellungen → Musikalische Schreibweise → Intervall-Namensgebung</strong> kannst du jederzeit zwischen <strong>Deutsch (P / G / k)</strong> und <strong>International (P / M / m)</strong> wählen.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Mitsingen, Vergleichen &amp; Prüfung</h4>\n        <p>Der Chip <strong>Mitsingen</strong> oben (mit optionaler Summ-Pause) hilft deiner Stimme, den Abstand zu erspüren. Unten spielt <strong>Ausgangston</strong> jederzeit den Startton; nach einem Irrtum spielen <strong>Deine Wahl</strong> und <strong>Gesucht</strong> beide Intervalle ab genau diesem Ausgangston und in derselben Richtung. Mit <strong>Loop</strong> wiederholst du die Aufgabe endlos (<strong>Auto-Weiter</strong> in den Einstellungen wechselt nach Treffer direkt zur nächsten), mit <strong>Nur hören</strong> läuft der Durchgang passiv mit Auflösung – und die <strong>Kategorie-Prüfung</strong> gibt es für Dur, Moll, beide gemischt, Chromatisch, nach Umfang und für deine freie Tonart.</p>\n      </div>\n    "},"chords":{"tagClass":"tag-sage","tag":"Anleitung • Akkorde","title":"So funktioniert das Akkordtraining","lead":"Trainiere Akkordfarben sowohl zerlegt als Arpeggio (aufwärts und abwärts) als auch als vollen Zusammenklang – und lerne gezielt zu hören, welcher Akkordton ganz unten im Bass liegt.","sections":"\n      <h3>Die Übungen</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Akkord-Arpeggio (Aufwärts ↗)</h5>\n          <p>Die Akkordtöne erklingen nacheinander von unten nach oben. So hörst du Terzen, Quinten und Septimen kristallklar heraus – nach Treffer fasst die App den Akkord als kurzen Vollklang zusammen.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Akkord-Arpeggio (Abwärts ↘)</h5>\n          <p>Der Akkord rollt von oben nach unten ab. Ideal, um Akkordstrukturen auch gegen die gewohnte Leserichtung sicher zu erkennen – nach der Lösung erklingt der komplette Akkord gleichzeitig.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Akkorde (Gleichzeitig)</h5>\n          <p>Drei bis fünf Töne klingen gleichzeitig als Vollklang. Du achtest auf den Gesamtcharakter – nach richtiger Antwort fächert ein Arpeggio alle Einzeltöne (z. B. <code>C4 · E4 · G4 · H4</code>) sauber auf.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Akkordumkehrungen</h5>\n          <p>Erkenne, welcher Akkordton ganz unten im Bass liegt: <code>Bass: 1</code> (Grundstellung), <code>Bass: 3</code> (1. Umkehrung), <code>Bass: 5</code> (2. Umkehrung) oder <code>Bass: 7</code> (3. Umkehrung). Der Basston bleibt dabei stets in einer mittleren Lage, damit du nach Farbe statt absoluter Tonhöhe entscheidest.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Akkordtyp + Stellung</h5>\n          <p>Bestimme beides zugleich: Tippe den Akkordtyp und die Stellung in beliebiger Reihenfolge – gewertet wird, sobald beides gewählt ist. Unmögliche Paare wie Dreiklang + 3. Umkehrung sind gesperrt; nach einem Fehler bleibt der richtige Teil gewählt.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Jazz-Voicings</h5>\n          <p>Höre Terz, Septime und Optionstöne in wechselnden Lagen und bestimme den Akkordtyp.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Akkorde greifen</h5>\n          <p>Greife den angezeigten Akkord auf deinem Keyboard oder auf der Bildschirm-Klaviatur, später auch mit Umkehrungen und Septakkorden.</p>\n        </div>\n      </div>\n\n      <h3>Schwierigkeitsstufen: Akkordtypen</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Einstieg – Dur oder Moll:</strong> Nur diese beiden Klangfarben, hell oder weich. Ideal, bevor Vermindert und Übermäßig dazukommen.</li>\n        <li><strong>Stufe 1 – Einfache Dreiklänge:</strong> Die vier Grundfarben Dur (<code>maj</code>), Moll (<code>m</code>), Vermindert (<code>dim</code>) und Übermäßig (<code>aug</code>).</li>\n        <li><strong>Stufe 2 – Sept &amp; Sus:</strong> Zusätzlich Quartvorhalt (<code>sus4</code>), Dominantseptakkord (<code>7</code>), Großer Septakkord (<code>maj7</code>) und Moll-Septakkord (<code>m7</code>).</li>\n        <li><strong>Stufe 3 – Erweiterte Vierklänge:</strong> Mit <code>sus2</code>, Halbvermindert (<code>m7♭5</code>), Vollvermindert (<code>°7</code>) und Moll-Major-7 (<code>m(maj7)</code>).</li>\n        <li><strong>Stufe 4 – Jazz &amp; Optionstöne:</strong> Alle 15 Akkordtypen bis hin zu farbigen Jazz-Spannungen wie <code>maj9</code>, <code>7♭9</code> und <code>7♯9</code>.</li>\n        <li><strong>Stufe 5 – Prüfungsnah vierstimmig:</strong> Dur, Moll, Übermäßig, <code>7</code>, <code>maj7</code>, <code>m7</code>, <code>°7</code> sowie Dur und Moll mit großer Sexte (<code>6</code>, <code>m6</code>, Sixte ajoutée) – in Grundstellung, vierstimmig in enger Lage zwischen g und c³.</li>\n      </ul>\n\n      <h3>Schwierigkeitsstufen: Akkordumkehrungen</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Stufe 1 – Dur-Dreiklang (3):</strong> Grundstellung (<code>Bass: 1</code>), Sextakkord / 1. Umkehrung (<code>Bass: 3</code>) und Quartsextakkord / 2. Umkehrung (<code>Bass: 5</code>).</li>\n        <li><strong>Stufe 2 – Dur &amp; Moll (3):</strong> Alle drei Stellungen sowohl mit hellen Dur- als auch mit weichen Moll-Dreiklängen.</li>\n        <li><strong>Stufe 3 – Septakkorde (4):</strong> Vierstimmige Septakkorde (<code>7</code>, <code>maj7</code>, <code>m7</code>) inklusive 3. Umkehrung mit der Septime im Bass (<code>Bass: 7</code>).</li>\n        <li><strong>Stufe 4 – Dur, Moll &amp; vermindert (3):</strong> Jetzt auch der verminderte Dreiklang. Übermäßig fehlt bewusst: Seine Umkehrungen klingen wie andere übermäßige Dreiklänge in Grundstellung.</li>\n        <li><strong>Stufe 5 – Vierstimmig, enge Lage:</strong> Bass plus drei Oberstimmen innerhalb einer Oktave; verdoppelt wird der Basston.</li>\n        <li><strong>Stufe 6 – Vierstimmig, weite Lage:</strong> Die Oberstimmen sind über mehr als eine Oktave gespreizt – wie im Chorsatz.</li>\n      </ul>\n\n      <h3>Schwierigkeitsstufen: Akkordtyp + Stellung</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Stufe 1 – Dreiklänge:</strong> Dur, Moll und vermindert in Grundstellung, 1. oder 2. Umkehrung.</li>\n        <li><strong>Stufe 2 – Dreiklänge vierstimmig:</strong> Dieselben Akkorde in enger und weiter Lage.</li>\n        <li><strong>Stufe 3 – Septakkorde:</strong> <code>7</code>, <code>maj7</code>, <code>m7</code> und <code>ø7</code> inklusive 3. Umkehrung.</li>\n        <li><strong>Stufe 4 – Drei- &amp; Vierklänge:</strong> Alle sieben Akkordtypen gemischt, in enger und weiter Lage.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Tipps für deine Übungsrunde</h4>\n        <p>Der Button <strong>Grundton</strong> spielt jederzeit den Grundton der aktuellen Aufgabe; nach einem Fehlversuch hörst du mit <strong>Deine Wahl</strong> und <strong>Gesucht</strong> beide Akkorde auf derselben Basis, und bei Umkehrungen isoliert <strong>Basston hören</strong> zusätzlich die tiefste Stimme. Nutze außerdem <strong>Loop</strong>, <strong>Nur hören</strong> und die <strong>Kategorie-Prüfung</strong>.</p>\n      </div>\n    "},"melody":{"tagClass":"tag-lilac","tag":"Anleitung • Melodien","title":"So funktioniert das Melodie-Training","lead":"Hier verbindest du dein Solfège-Gehör mit echtem Taktgefühl direkt im Notensystem: Nach einer kurzen Kadenz und einem Takt Einzähler hörst du eine Phrase und löst sie Ton für Ton. Dazu kommen Übungen zum Vergleichen, zum Heraushören einzelner Stimmen und zum Singen.","sections":"\n      <h3>Melodien nach Gehör lösen</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Kadenz, Einzähler &amp; echtes Notensystem:</strong> Eine Referenzkadenz (in Dur <code>I – vi – IV – V</code>, in Moll <code>i – VI – iv – V</code>) richtet dein Ohr auf die Tonart ein. Nach 1 Takt Einzähler erklingt eine kurze Phrase, sichtbar als Notenbild im 5-Linien-System.</li>\n        <li><strong>2. Wählbare Melodie-Stile:</strong> Auf der Auswahlseite wählst du zwischen <strong>Rhythmische Melodie</strong> (Notenwerte stehen bereits im System, Fokus auf Tonhöhe), <strong>Kombi-Diktat</strong> (Tonhöhe auf der Klaviatur <em>und</em> Notenwert <code>1/8</code>, <code>1/4</code>, <code>1/4.</code>, <code>1/2</code> darunter in beliebiger Reihenfolge lösen) und <strong>Gleichmäßig (Basis)</strong> (ruhige halbe Noten zum Einstieg).</li>\n        <li><strong>3. Schritt für Schritt im Notenbild lösen:</strong> Sobald ein Ton gelöst ist, erscheint seine Solfège-Silbe (oder Stufenzahl <code>1–7</code>) direkt unter der Note, und der Fokus wandert zum nächsten Fragezeichen weiter.</li>\n        <li><strong>4. Wiederholen &amp; einzelne Töne antippen:</strong> Mit <strong>▶ Abspielen</strong> hörst du die ganze Phrase ohne Fortschrittsverlust neu. <strong>Ton nochmal</strong> (oder das Antippen einer bereits gelösten/aktiven Note im System) spielt gezielt nur diesen Ton mit kurzem Vorpuls.</li>\n      </ul>\n\n      <h3>Stufen, Tonarten &amp; Steuerung</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Stufe 1 – Do–Fa:</strong> Kurze Phrasen aus dem unteren Tetrachord (<code>Do, Re, Mi, Fa</code>).</li>\n        <li><strong>Stufe 2 – Sol–Do:</strong> Kurze Phrasen aus dem oberen Raum bis zur Oktave (<code>Sol, La, Ti, Do</code>).</li>\n        <li><strong>Stufe 3 – Ganze Tonart:</strong> Alle sieben Solfège-Stufen (<code>Do</code> bis <code>Do</code>).</li>\n        <li><strong>Stufe 4 – Harmonisch Moll:</strong> Die Molltonleiter mit erhöhter 7. Stufe als Leitton (<code>Ti</code>).</li>\n        <li><strong>Stufe 5 &amp; 6 – Lange Phrasen:</strong> Mehr Töne und Dreiklangssprünge, erst in Dur, dann in harmonisch Moll.</li>\n        <li><strong>Tonart und Umfang:</strong> Über der Stufenliste wählst du <strong>C-Dur / c-Moll</strong> oder <strong>Zufallstonarten</strong> und <strong>1 Oktave</strong> oder <strong>Mehrere Oktaven</strong>. Der Fortschritt zählt für jede Kombination einzeln. „Auch geübt“ nennt an jeder Stufe die anderen Kombinationen, die du schon kennst.</li>\n        <li><strong>Helfer:</strong> Oben steuerst du <strong>Tonart</strong>, <strong>Puls: An/Aus</strong> und <strong>Tempo (BPM)</strong>; unten liegen <strong>Tonika (Do)</strong>, <strong>Auto-Weiter</strong> (links), <strong>Nur hören</strong> und die <strong>Kategorie-Prüfung</strong>.</li>\n      </ul>\n\n      <h3>Melodien vergleichen und beschreiben</h3>\n      <p><strong>Fehlerhören:</strong> Vergleiche A mit B. In Stufe 3 bilden je zwei Schläge einen Takt. In Stufe 5 hörst du nur eine Fassung. Zähle die Noten von links und finde den falschen Ton.</p>\n      <p><strong>Musikalische Merkmale:</strong> Wird die Phrase lauter oder leiser? Achte bei der Artikulation auf Lücken und beim Tempo auf die Abstände zwischen den Tonanfängen. Die Terz über dem Schlusston hilft dir, Dur und Moll zu unterscheiden.</p>\n\n      <h3>Mehrstimmig, Jazz und Singen</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Stimmen heraushören:</strong> Mehrere Stimmen erklingen zusammen. Wähle das Notenbild der angesagten Stimme.</li>\n        <li><strong>Zwei Hörfragen:</strong> Höre eine Phrase und beantworte beide Fragen, bevor du prüfst.</li>\n        <li><strong>Jazzphrasen:</strong> Kurze Jazzmotive, vom Erkennen über das Ergänzen bis zum Swing-Diktat.</li>\n        <li><strong>Eine Stimme nachsingen:</strong> Höre mehrere Stimmen und singe danach die gefragte allein. Nur die Tonfolge zählt.</li>\n        <li><strong>Melodien treffen:</strong> Lauscher spielt eine kurze Melodie vor, du singst sie nach. Über das Mikrofon bekommst du zu jedem Ton eine Rückmeldung.</li>\n      </ul>\n    "},"solfege":{"tagClass":"tag-sage","tag":"Anleitung • Solfège","title":"So funktioniert das Solfège-Training","lead":"Solfège schult das relative Gehör in Dur und Moll: Du lernst, jede Tonstufe (Do–Ti bzw. Do–Re–Me–Fa–Sol–Le–Te oder Stufenzahlen) an ihrer typischen Spannung und ihrem Auflösungsdrang innerhalb einer Tonart zu erkennen.","sections":"\n      <h3>Ablauf jeder einzelnen Aufgabe</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Kontext-Kadenz:</strong> Zu Beginn erklingt im gewählten Tempo eine Referenzkadenz – in Dur <code>I – vi – IV – V</code>, in Moll <code>i – VI – iv – V</code> –, damit sich dein Gehör sicher in der Tonart einrichtet.</li>\n        <li><strong>2. Gesuchter Einzelton:</strong> Nach einer deutlichen Pause hörst du genau eine Stufe aus dem aktiven Tonraum.</li>\n        <li><strong>3. Antwort auf der Klaviatur:</strong> Nur die aktiven Töne der jeweiligen Übung tragen ihre Beschriftung (Dur: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, Moll: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em> oder wahlweise <em>Stufenzahlen</em>), eingerahmt von je einer Randtaste; inaktive Tasten sind abgedunkelt.</li>\n        <li><strong>4. Rückmeldung &amp; Auflösung:</strong> Eine falsche Taste wird stumm als falsch markiert, damit deine Tonvorstellung stabil bleibt. Bei der richtigen Taste leuchtet sie auf und spielt automatisch die Auflösung zurück zur Tonika (<code>Do–Fa</code> abwärts, <code>Sol–Ti/Te</code> aufwärts).</li>\n      </ul>\n\n      <h3>Stufen treffen</h3>\n      <p>Hier singst du selbst: Nach der Kadenz erscheint eine Stufe, und du triffst sie mit der Stimme. Lauscher hört über das Mikrofon zu.</p>\n\n      <h3>Dur, Moll &amp; Eigene Tonart (Stufen-Aufbau)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Stufe 1 &amp; 2 – Tonleiter-Hälften (je 4 Töne):</strong> Sanfter Einstieg mit nur 4 aktiven Tasten: zuerst die untere Hälfte <code>Do–Fa</code>, dann die obere Hälfte <code>Sol–Do</code> in fester Grundtonart (<code>C-Dur</code> bzw. <code>c-Moll</code>).</li>\n        <li><strong>Stufe 3 &amp; 4 – Ganze Tonleiter (1 Oktave):</strong> Alle 7 Stufen in <code>C-Dur</code> / <code>c-Moll</code> (Stufe 3) bzw. in einer zufällig festgelegten anderen Tonart für die gesamte Sitzung (Stufe 4).</li>\n        <li><strong>Stufe 5 &amp; 6 – Mehrere Oktaven:</strong> Der Zielton springt auch in tiefere oder höhere Oktaven – fest in <code>C-Dur</code> / <code>c-Moll</code> (Stufe 5) bzw. in einer festen Zufallstonart (Stufe 6).</li>\n        <li><strong>Stufe 7 &amp; 8 – Tonartwechsel:</strong> Nach jeder richtigen Antwort wechselt die Tonart neu – erst innerhalb einer Oktave (Stufe 7), dann über mehrere Oktaven (Stufe 8).</li>\n        <li><strong>Komplett in Dur &amp; Moll:</strong> Alle Stufen stehen spiegelbildlich für Dur und Natürlich Moll bereit.</li>\n        <li><strong>Eigene Tonart (Dur &amp; Moll):</strong> Wähle Tongeschlecht (Dur/Moll), beliebige Tonart (alle 12 oder Zufall), Tonraum (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>Ganze Tonart</code>) und Oktavlage frei – vor dem Start oder jederzeit direkt über das klickbare Badge oben rechts in der Übung.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Hilfen, Mitsingen, Schreibweise &amp; Prüfung</h4>\n        <p>Oben lädt <strong>Mitsingen</strong> (optional mit Summ-Pause) zum Nachsingen zurück zum Do ein; rechts daneben passt du das <strong>Tempo (BPM)</strong> an. Über der Klaviatur stehen der <strong>Tonarten-Button</strong> (spielt den Dur- oder Moll-Tonika-Akkord an), <strong>Tonika (Do)</strong> und <strong>Ton nochmal</strong> bereit. Unten wiederholt der <strong>Loop-Button</strong> den Zielton alle 3 Sekunden, <strong>Nur hören</strong> löst automatisch mit Auflösung auf. Zwischen <strong>Silben</strong> und <strong>Stufenzahlen</strong> (<code>1–7</code> bzw. <code>♭3, ♭6, ♭7</code>) sowie <strong>Auto-Weiter</strong> wechselst du in den <strong>App-Einstellungen</strong> – und die <strong>Kategorie-Prüfung</strong> testet Dur, Moll, Hälften, Dur &amp; Moll im Wechsel sowie deine Eigene Tonart.</p>\n      </div>\n    "},"rhythm":{"tagClass":"tag-sage","tag":"Anleitung • Rhythmus","title":"So funktioniert das Rhythmus-Training","lead":"Trainiere Puls und Taktgefühl, Rhythmus-Diktat, Nachklopfen &amp; Vom-Blatt-Tappen sowie Groove-Timing – übersichtlich notiert im Einlinien-Notensystem und per Tempo (BPM) steuerbar.","sections":"\n      <h3>Die Übungen im Überblick</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Taktart &amp; Metrum erkennen:</strong> Höre zwei Takte Percussion (mit betonter <code>1</code>) und unterscheide <code>4/4</code> &amp; <code>3/4</code> (Stufe 1), <code>2/4</code> &amp; <code>6/8</code> (Stufe 2) sowie ungerade Takte <code>5/4</code> &amp; <code>7/8</code> (Stufe 3). Unten gibt <strong>Viertel-Puls</strong> jederzeit das Grundmetrum.</li>\n        <li><strong>Rhythmus-Diktat:</strong> Nach 1 Takt Vorzähler erklingt ein Rhythmus auf der Clave. Bis Stufe 4 löst du ein Muster Schlag für Schlag, von Vierteln, Achteln &amp; Pausen über Offbeats &amp; Triolen bis zu Sechzehnteln und Synkopen. Ab Stufe 5 hörst du mehrere Takte und wählst für jeden das passende Notenbild. Dabei helfen <strong>Metronom (1–4)</strong>, <strong>Schlag nochmal</strong> oder <strong>Takt nochmal</strong> und <strong>Auto-Weiter</strong>.</li>\n        <li><strong>Puls und Echo:</strong> Tippe im Puls mit, bis alle Felder voll sind. Später bestimmst du dazu den Takt oder tippst zwei Takte nach.</li>\n        <li><strong>Rhythmus nachklopfen:</strong> Du hörst Vorzähler und Vorgabe und klopfst den Rhythmus auf dem <strong>Tap-Pad</strong> (oder der <code>Leertaste</code>) nach. <strong>Klick: An/Aus</strong> und <strong>Vorspielen</strong> helfen dir, auf Stufe 4 (<em>Blindflug</em>) verstummt der Klick während deiner Runde.</li>\n        <li><strong>Rhythmus vom Blatt tappen:</strong> Hier entfällt das Vorspielen. Du liest den Rhythmus direkt vom Notensystem ab und tippst ihn nach 1 Takt Vorzähler zum Metronom (Stufe 4: <em>Ohne Metronom</em>).</li>\n        <li><strong>Zeitstrahl:</strong> Nach dem Klopfen und Tappen siehst du für jeden Schlag, ob er <code>exakt</code>, <code>knapp</code>, <code>verpasst</code> oder <code>zu viel</code> war.</li>\n        <li><strong>Groove, Akzente &amp; Mikro-Timing:</strong> Stufe 1 unterscheidet <em>Groove-Stile</em> (Marsch, Backbeat, Synkope, Swing, 3 vs. 2), Stufe 2 sucht den Cowbell-<em>Offbeat-Akzent</em> (<code>1</code>–<code>4+</code>), Stufe 3 trainiert <em>Mikro-Timing (±55 ms)</em> und Stufe 4 <em>Profi-Timing (±28 ms)</em> (zu früh, exakt „In the Pocket“ oder laid-back).</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Tipps zum Üben &amp; Kategorie-Prüfung</h4>\n        <p>Starte beim <strong>Tap-Pad</strong> mit eingeschaltetem <strong>Klick</strong> bei 80–95 BPM und schalte links unten bei Bedarf <strong>Auto-Weiter</strong> zu. Wenn dein innerer Puls sitzt, prüfe dich im <strong>Blindflug</strong>, beim <strong>Vom-Blatt-Tappen ohne Metronom</strong>, im <strong>Nur-Hören-Modus</strong> oder in der <strong>Kategorie-Prüfung</strong>.</p>\n      </div>\n    "},"production":{"tagClass":"tag-lilac","tag":"Anleitung • Produktion & Mixing","title":"So funktioniert das Produktions- & Mixing-Training","lead":"Schule dein Studio-Gehör von den Grundlagen bis in den Band-Mix: reine Sinustöne und Pink-Noise-EQ sowie Stereobild, EQ-Boost/Cut, Lautstärke-Balance, Halltiefe und Kompression auf echten Mehrspur-Grooves.","sections":"\n      <h3>Die Übungen</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Frequenzen erkennen (Sinuston):</strong> Höre einen ausgeglichenen Sinuston zwischen Subbass (<code>63 Hz</code>) und Air-Höhen (<code>12 kHz</code>) über <strong>5 Bänder</strong>, <strong>8 Oktavbänder</strong> oder <strong>12 Bänder</strong> und ordne ihn zu. Über <strong>„Ref: 1 kHz“</strong> kalibrierst du dein Ohr jederzeit neu.</li>\n        <li><strong>EQ-Boost im Pink Noise:</strong> Im <strong>freien Training</strong> startet das Rosa Rauschen sofort dauerhaft mit dem angehobenen Ziel-EQ (Stufe 1: Breiter EQ <code>+10 dB / Q 1,6</code>, Stufe 2: Oktav-EQ <code>+8,5 dB / Q 2,6</code>, Stufe 3: Chirurgisch <code>+7 dB / Q 4,2</code>). Über die obere Karte <strong>Neutral</strong> oder den Knopf <strong>„Neutral hören“</strong> schaltest du jederzeit auf neutrales Rauschen um. Im Modus <strong>Nur hören</strong> spielt die App erst kurz <em>neutrales Rauschen</em>, dann länger den <em>EQ-Boost</em> und zeigt nach kurzer Denkpause automatisch das Band.</li>\n        <li><strong>Stereobild &amp; Panorama:</strong> Höre kurze, mehrspurige Band-Arrangements (z. B. <em>Soul-Funk, Akustik-Pop, Jazz-Bossa, Chamber-Pop</em>) und orte das gesuchte Instrument zwischen Links und Rechts: <strong>Stufe 1</strong> fragt <strong>5 Zonen</strong> (<code>L 100 %</code> bis <code>R 100 %</code>), <strong>Stufe 2</strong> verfeinert auf <strong>7 Nuancen</strong>, <strong>Stufe 3</strong> nutzt einen <strong>stufenlosen Regler</strong> (<code>±15 %</code> Toleranz) und <strong>Stufe 4</strong> lässt dich <strong>3 Instrumente gleichzeitig</strong> auf der Bühne platzieren. Die <strong>Endlosschleife (Loop)</strong> ist automatisch aktiv; mit <strong>„L / R Test“</strong> prüfst du deine Kopfhörer-Seiten, und nach dem Lösen zeigen die <strong>Halbkreis-Bühne</strong> sowie <strong>„Vollmix“ / „Solo“</strong> den gesamten Mix.</li>\n        <li><strong>EQ im Band-Mix (Boost &amp; Cut):</strong> Höre parametrische EQ-Eingriffe direkt auf der Band-Summe oder auf einer Einzelspur – von <strong>5 Hauptbändern (+Boost)</strong> über <strong>Boost &amp; Cut</strong> und <strong>7 Bänder</strong> bis zur <strong>Einzelspur im Mix</strong> (mit Live-A/B-Umschalter gegen <strong>Neutral</strong> und Solo-Vergleich nach dem Lösen).</li>\n        <li><strong>Lautstärke-Balance:</strong> Schätze Pegel-Abweichungen eines Instruments in <strong>5 oder 7 dB-Zonen</strong> ein oder ziehe auf <strong>Stufe 3 und 4</strong> ein bzw. zwei Instrumente mit <strong>Live-Fadern</strong> exakt in die ausgewogene Referenz-Balance (<code>±1,5 dB</code> Toleranz).</li>\n        <li><strong>Halltiefe &amp; Raum:</strong> Erkenne die dritte Dimension im Mix – wie nah oder tief ein Instrument im Raum steht (<strong>3 oder 4 Tiefen-Ebenen</strong>), unterscheide <strong>Raumgrößen</strong> (<em>Trocken · Kleiner Raum · Platte · Großer Saal</em>) und ordne auf <strong>Stufe 4</strong> <strong>3 Instrumente</strong> von vorn nach hinten in den Raum ein.</li>\n        <li><strong>Kompression &amp; Dynamik:</strong> Trainiere Dynamik-Hören ohne Lautheits-Trick (mit automatischem Lautheitsausgleich): erkenne im <strong>A/B-Vergleich</strong> den komprimierten Mix, unterscheide <strong>Kompressions-Stärke</strong>, <strong>Attack-Zeit</strong> (<em>Schnell / weich</em> vs. <em>Langsam / knackig</em>) und <strong>Dynamik-Charakter</strong> (<em>Punchy · Weich · Pumpend</em>) – nach der Lösung mit Kennlinie und Live-Gain-Reduction-Meter.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Kopfhörer, Gehörschutz &amp; Prüfung</h4>\n        <p>Für <strong>Stereobild &amp; Panorama</strong> empfehlen sich geschlossene oder offene <strong>Kopfhörer</strong> (oder sauber ausgerichtete Studio-Monitore); die Band-Mix-Übungen sind zusätzlich so kalibriert, dass sie auch unterwegs auf Mobilgeräten klar hörbar bleiben. Ein -14 dBFS Schutz-Limiter, Lautheits-Ausgleich rund um 2–4 kHz und weiche Blenden verhindern ermüdende Spitzen. Nach Fehlversuchen helfen <strong>Warum? (mit Lösung)</strong>, direkter <strong>Neutral-Vergleich</strong> sowie im Stereobild ein sanftes <strong>Fokus-Anheben</strong> des gesuchten Instruments. Wenn du sicher bist, teste dich in der <strong>Kategorie-Prüfung</strong> – bis hin zu den Studio-Mix-Prüfungen <strong>Stufe 5 (EQ &amp; Balance)</strong> und <strong>Stufe 6 (Raum &amp; Dynamik)</strong>.</p>\n      </div>\n    "},"modes":{"tagClass":"tag-peach","tag":"Anleitung • Tonleitern & Modi","title":"So funktioniert das Training für Tonleitern & Modi","lead":"Statt trockener Intervall-Tabellen hörst du jede Kirchentonart in ihrer echten Klangfarbe – über denselben Grundton oder transponiert, auf Wunsch mit zuschaltbarer Grundton-Streicherfläche.","sections":"\n      <h3>Die Übungen im Überblick</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Modus / Tonleiter erkennen:</strong> Nach der neutralen <strong>Anker-Quinte</strong> (Grundton + Quinte ohne Terz) erklingt die 8-tönige Tonleiter aufwärts: Stufe 1 prüft die 4 Grund-Modi (<code>Ionisch, Äolisch, Dorisch, Mixolydisch</code>), Stufe 2 alle 7 Kirchentonarten in <code>C</code> und Stufe 3 alle 7 mit wechselndem Grundton.</li>\n        <li><strong>Charakterton &amp; Klangfarbe:</strong> Nach der Anker-Quinte fokussiert eine kurze Wendung den Charakterton (<code>♯4</code> Lydisch, <code>♭7</code> Mixolydisch, <code>♮6</code> Dorisch, <code>♭2</code> Phrygisch oder den Leitton <code>♮7</code> in <strong>Harmonisch Moll</strong>) – getrennt in Stufe 1 (Dur-Modi), Stufe 2 (Moll-Modi) und Stufe 3 (Alle 7 + Harmonisch Moll auf freien Grundtönen).</li>\n        <li><strong>Modale Kadenzen &amp; Akkordpendel:</strong> Pendel-Akkorde (z. B. <code>i – IV</code> Dorisch, <code>I – ♭VII</code> Mixolydisch, <code>I – II</code> Lydisch, <code>i – ♭II</code> Phrygisch) erst über 4 Standard-Akkordpendel in <code>C</code> (Stufe 1) und dann als alle 6 modalen Akkordpendel transponiert (Stufe 2). Ein Akkordpendel ist hier eine kurze Akkordfolge, die die Farbe des Modus hörbar macht.</li>\n        <li><strong>Tonleitern &amp; Modi spielen:</strong> Spiele die angezeigte Tonleiter Schritt für Schritt aufwärts, auf deinem Keyboard oder auf der Bildschirm-Klaviatur. Nach Dur und Moll kommen die Kirchentonarten, danach harmonisch und melodisch Moll und die Pentatonik.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Grundton-Fläche, Anker-Quinte &amp; Vergleichen</h4>\n        <p>Vergleiche Modi anfangs vom <strong>selben Grundton</strong> aus (z. B. <strong>C-Ionisch</strong> vs. <strong>C-Mixolydisch</strong>). Über den Button <strong>„Grundton-Fläche: An/Aus“</strong> unterlegst du jede Aufgabe mit einer durchgehenden Streicher-Fläche; ein Tipp auf <strong>„Anker-Quinte“</strong> (oder die linke Karte) ruft den neutralen Quintrahmen auf, und nach einem Irrtum hörst du mit <strong>Deine Wahl</strong> und <strong>Gesucht</strong> beide Modi über demselben Grundton. Auch <strong>Loop</strong>, <strong>Nur hören</strong> und die <strong>Kategorie-Prüfung</strong> stehen bereit.</p>\n      </div>\n    "},"warmup":{"tagClass":"tag-sage","tag":"Anleitung • Singen","title":"So funktioniert das Singen- & Stimmtraining","lead":"Ideal für Chorprobe, Einzelunterricht oder vor dem Üben: Wähle zunächst einen von 5 Stimmumfängen (SATB) und starte eines von 7 strukturierten Programmen – von intensiven Atemübungen und stufenlosen Sirenen bis zu Tonleitern, Arpeggios und Chorklang.","sections":"\n      <h3>Die 7 Programme &amp; 4 Phasen</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>7 Programme zur Wahl:</strong> Starte je nach Zeit und Ziel das <strong>Arpeggio &amp; Register-Training</strong>, <strong>Tonleitern (Dur &amp; Moll)</strong>, <strong>Atem &amp; Stütze</strong> (4–7–8 Entspannung, Farinelli-Atemleiter 4–10 s, langer Zisch-Ausatem bis 20 s &amp; Staccato-Stützstrom), <strong>Sirenen &amp; Register-Flow</strong> (stufenloses Gleiten mit Live-Kurve), das <strong>Kompakt-Warmup (ca. 3 Min.)</strong>, das <strong>5-Minuten Komplett-Einsingen</strong> oder <strong>Chor-Atem &amp; Intonation</strong>.</li>\n        <li><strong>Phase 1 – Atem &amp; Körper:</strong> Die animierte Atemkugel mit Live-Sekunden-Countdown führt dich sicher durch Bauchatmung, 4–7–8, Farinelli-Steigerung, Zisch-Ausdauer und Zwerchfell-Impulse.</li>\n        <li><strong>Phase 2 – Resonanz &amp; Sirenen:</strong> Sanftes Summen / Lippenflattern (<code>Mmm / Brrr</code>), stufenlose <strong>Sirenen-Kurven</strong> (Quinte, Oktave, Achterbahn-Welle) für geschmeidige Registerübergänge (Passaggio) und Seufzer-Abgänge öffnen weich den Resonanzraum.</li>\n        <li><strong>Phase 3 &amp; 4 – Tonleitern, Arpeggios &amp; Chorklang:</strong> Ganze Oktav-Tonleitern in <strong>Dur sowie natürlichem, harmonischem &amp; melodischem Moll</strong> und Dreiklangs-/Oktav-Arpeggios modulieren in Halbtonschritten passend für <strong>Chor-Mitte, Sopran, Alt, Tenor oder Bass</strong>, gefolgt von Vokal-Wandern (<code>U → O → A → E → I</code>) und einem schichtweisen SATB-Schlussakkord.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Live-Steuerung &amp; Klaviatur</h4>\n        <p>Über die Chips oben wechselst du jederzeit zwischen <strong>Tonumfang (SATB)</strong>, <strong>Klang</strong> (Klavier, Klavier + Stimme oder Stimme) und <strong>Tempo</strong>; über die <strong>Phasen-Pills</strong> springst du gezielt zu einzelnen Abschnitten. Unten lässt sich jede Übung per <strong>„−1 / +1 Halbton“</strong> und <strong>„Nochmal“</strong> direkt anpassen – oder du greifst auf der <strong>Live-Klaviatur</strong> einzelne Referenztöne direkt mit an.</p>\n      </div>\n    "},"notation":{"tagClass":"tag-sage","tag":"Anleitung • Notation & Notenlesen","title":"So funktioniert das Notenlesen-Training","lead":"Lies Noten, Intervalle und Akkorde in verschiedenen Schlüsseln, bilde sie selbst und schreibe nach Gehör auf, was du hörst.","sections":"\n      <h3>Noten lesen</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Einzelne Noten:</strong> Im <strong>Violin-</strong>, <strong>Bass-</strong>, <strong>Altschlüssel</strong>, <strong>Tenorschlüssel</strong> und bei <strong>Alle Schlüssel gemischt</strong> (wechselt alle 3 Noten mit kleinem Schlüsselsignal) sowie im zweizeiligen <strong>Doppelsystem</strong> (Violin- &amp; Bassschlüssel gemeinsam) leuchtet links die aktuelle Zielnote. Du tippst sie unten auf der Klaviatur an – bei Treffer rückt die Reihe flüssig weiter.</li>\n        <li><strong>Akkorde lesen:</strong> Gestapelte Dreiklänge &amp; Septakkorde erscheinen direkt im Notensystem. Statt Einzeltasten wählst du unten aus <strong>Akkordsymbol-Kacheln</strong> (z. B. <code>E, Em, E7, Esus4</code>): Stufe 1 im Violinschlüssel, Stufe 2 im Bassschlüssel, Stufe 3 mit Umkehrungen in beiden Schlüsseln und Stufe 4 mit allen Typen &amp; Septakkorden.</li>\n        <li><strong>Intervalle lesen:</strong> Melodisch stehen die Noten nebeneinander, harmonisch übereinander. Zähle beide Noten mit. Ab Stufe 3 zählt auch die Qualität. Im Zufallsmodus wechselt die Tonart nach acht Notenpaaren.</li>\n        <li><strong>Tonarten-Blattspiel:</strong> Lies ganze Phrasen mit Vorzeichen am Systemanfang.</li>\n        <li><strong>Vom Blatt singen:</strong> Du hörst den Startton und singst die Noten im eigenen Tempo. Das Mikrofon prüft die Tonhöhen.</li>\n        <li><strong>Irrtümer &amp; Überspringen:</strong> Falsche Tasten oder Kacheln werden als falsch markiert und stoppen die Reihe, damit du Position, Schlüssel oder Umkehrung ruhig prüfen kannst. Mit <strong>Überspringen</strong> siehst du die Lösung und rückst weiter.</li>\n      </ul>\n\n      <h3>Selbst bilden</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Intervalle bilden:</strong> Tippe die zweite Note ins System, wähle ihr Vorzeichen und prüfe sie.</li>\n        <li><strong>Akkorde bilden:</strong> Setze die fehlenden Töne in enger Lage über den Bass. Zum Ändern wählst du unten einen Ton aus.</li>\n        <li><strong>Tonleitern bilden:</strong> Die acht Noten stehen schon da. Setze die Kreuze und Bes, die noch fehlen, und höre dir deine Leiter vor dem Prüfen an.</li>\n      </ul>\n\n      <h3>Diktate</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Melodielücken:</strong> Höre die ganze Melodie, wähle eine Lücke und tippe die Tonhöhe ins System. Der Rhythmus ist vorgegeben.</li>\n        <li><strong>Rhythmus notieren:</strong> Schreibe jeden Takt frei auf die Rhythmuszeile, mit Notenwerten, Pausen, Punktierungen, Haltebögen und Triolen.</li>\n        <li><strong>Melodiediktat (frei):</strong> Wähle den Notenwert und tippe die Tonhöhe ins Notensystem. Hier schreibst du Rhythmus und Töne selbst.</li>\n        <li><strong>Zweistimmiges Diktat:</strong> Zwei Stimmen erklingen zusammen. Am Anfang notierst du eine davon, später beide.</li>\n      </ul>\n\n      <h3>Musiklehre und Tabulatur</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Tonart bestimmen:</strong> Lies die Tonart aus den Vorzeichen ab. Dieselbe Vorzeichnung kann für Dur oder Moll stehen.</li>\n        <li><strong>Tonleiter erkennen:</strong> Die Halbtonschritte verraten den Typ.</li>\n        <li><strong>Taktart lesen:</strong> Jede Klammer markiert einen Schlag. So erkennst du etwa zwei Halbe im 2/2-Takt (alla breve) und vier Viertel im 4/4-Takt.</li>\n        <li><strong>Symbole &amp; Spielanweisungen:</strong> Dynamik, Tempo, Artikulation, Verzierungen und Ablaufzeichen wie <strong>Segno</strong> und <strong>Coda</strong>. Zum Nachschlagen gibt es im Wissens-Hub <strong>Vortragszeichen &amp; Symbole</strong> mit Hörbeispielen.</li>\n        <li><strong>Tabulatur:</strong> Lies Zahlen und Akkorde für Gitarre und Bass, setze Griffe und schreibe Phrasen nach Gehör auf. Dazu gibt es eigene Anleitungen.</li>\n      </ul>\n\n      <h3>Schwierigkeitsstufen &amp; Generalvorzeichen</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Einzelne Noten:</strong> Stufe 1 (5 Linien &amp; 4 Zwischenräume), Stufe 2 (<code>±2 Hilfslinien</code>), Stufe 3 (<code>±3 Hilfslinien</code>) und Stufe 4 mit Versetzungszeichen (<code>♯</code>/<code>♭</code> bzw. Auflösungszeichen <code>♮</code> bei aktiver Tonart) – in deutscher (<code>H / B / Fis</code>) oder internationaler Schreibweise (<code>B / B♭ / F♯</code>).</li>\n        <li><strong>Generalvorzeichen (1–6 ♯/♭):</strong> Wähle oben auf der Auswahlseite oder live über den Button <strong>Tonart</strong> im Aufgabenkopf einzelne Tonarten oder rotierende Pools (Leicht, Mittel, Alle 12). Die Vorzeichen stehen wie im echten Notenheft am Systemanfang.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Audio-Steuerung, Nur hören &amp; Prüfung</h4>\n        <p>Über der Eingabe schaltet <strong>Notenton: An/Aus</strong> die Klangwiedergabe stumm, wenn du ganz lautlos vom Blatt lesen willst. Unten spielt <strong>▶ Ton anhören</strong> bzw. <strong>▶ Akkord anhören</strong> die linke Zielvorgabe als optionale Hörhilfe vor – in der <strong>Kategorie-Prüfung</strong> verwandelt sich der Button in <strong>▶ Ankerton</strong> (<code>g'</code> / <code>f</code> / <code>c'</code>), um die Lösung nicht zu verraten. Rechts startet <strong>Nur hören</strong> mit dem wählbaren <strong>Tempo</strong> (<em>Sehr langsam</em> bis <em>Sehr schnell</em>) den automatischen Lesedurchlauf.</p>\n      </div>\n    "},"tablature":{"tagClass":"tag-sage","tag":"Anleitung • Tabulatur","title":"So funktioniert „Tabs lesen“","lead":"Ein Tab zeigt dir, wo du greifst. Hier lernst du, dazu Saite und Ton zu nennen.","sections":"\n      <h3>So läuft eine Runde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Erste Zahl ansehen:</strong> Gefragt ist immer die erste, kräftige Zahl. Die blassen Zahlen dahinter kommen als Nächstes.</li>\n        <li><strong>2. Antworten:</strong> In Stufe 1 tippst du auf die Saite, ab Stufe 2 auf den Ton in der Klaviatur. Die Oktave spielt keine Rolle.</li>\n        <li><strong>3. Hören:</strong> Nach der richtigen Antwort klingt der Ton und die Reihe rückt nach. Mit <strong>Ton anhören</strong> hörst du ihn schon vorher.</li>\n        <li><strong>4. Fehler:</strong> Die Bühne zeigt dir, wie du zur Lösung zählst. Dieselbe Stelle kommt später noch einmal.</li>\n      </ul>\n\n      <h3>Die vier Stufen</h3>\n      <ul class=\"article-steps-list\">\n        <li data-tab-instrument=\"guitar\"><strong>Stufe 1, Linie und Saite:</strong> Oben liegt die hohe e-Saite, unten die tiefe E-Saite. Saite 1 ist die höchste.</li>\n        <li data-tab-instrument=\"bass\"><strong>Stufe 1, Linie und Saite:</strong> Oben liegt die hohe G-Saite, unten die tiefe E-Saite. Saite 1 ist die höchste.</li>\n        <li><strong>Stufe 2, Töne bis zum 3. Bund:</strong> Zähle von der leeren Saite aufwärts, jeder Bund ist ein Halbton.</li>\n        <li><strong>Stufe 3, erste Lage mit ♯ und ♭:</strong> Jetzt kommen alle Töne bis zum 4. Bund dazu.</li>\n        <li data-tab-instrument=\"guitar\"><strong>Stufe 4, Bünde 5 bis 12:</strong> Der 5. Bund klingt wie die nächsthöhere leere Saite, auf der G-Saite schon der 4. Bund. Im 12. Bund beginnt der Name der Saite von vorn.</li>\n        <li data-tab-instrument=\"bass\"><strong>Stufe 4, Bünde 5 bis 12:</strong> Der 5. Bund klingt wie die nächsthöhere leere Saite. Im 12. Bund beginnt der Name der Saite von vorn.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Ohne Ton üben</h4>\n        <p>Mit <strong>Notenton: An/Aus</strong> über den Antworten schaltest du den Ton nach der Antwort aus. <strong>Nur hören</strong> spielt die Zahlen nacheinander vor und nennt dir die Lösung.</p>\n      </div>\n    "},"tablature-ear":{"tagClass":"tag-sage","tag":"Anleitung • Tabulatur","title":"So funktioniert „Tab nach Gehör“","lead":"Du hörst eine kurze Phrase und prüfst, welcher Tab dazu passt. So merkst du auch bei Tabs aus dem Internet, ob eine Zahl nicht stimmt.","sections":"\n      <h3>So läuft eine Runde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Hören:</strong> Tippe auf <strong>Abspielen</strong>. Alle drei Tabs beginnen auf derselben Stelle. <strong>Startton</strong> spielt nur den ersten Ton, <strong>Phrase</strong> alles noch einmal.</li>\n        <li><strong>2. Vergleichen:</strong> Suche die Stellen, an denen sich die Tabs unterscheiden, und höre genau dort hin.</li>\n        <li><strong>3. Antworten:</strong> Tippe auf den passenden Tab. Danach klingt die Phrase noch einmal, und die Markierung läuft mit. Ein Tipp geht sofort weiter.</li>\n        <li><strong>4. Fehler:</strong> Die abweichende Zahl wird umrahmt. Mit <strong>Deine Wahl</strong> und <strong>Gesucht</strong> hörst du beide im Vergleich. Dieselbe Phrase kommt später noch einmal.</li>\n      </ul>\n\n      <h3>Die vier Stufen</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Stufe 1, Auf oder ab:</strong> Drei oder vier Töne. Entscheidend ist, wo die Melodie steigt und wo sie fällt.</li>\n        <li><strong>Stufe 2, Auf den Bund genau:</strong> Fünf Töne. Eine Zahl liegt ein bis zwei Bünde daneben, oder zwei Töne sind vertauscht.</li>\n        <li><strong>Stufe 3, Riffs mit Rhythmus:</strong> Ein Takt mit vier leisen Vorschlägen. Hälse und Balken zeigen, welche Töne kurz sind.</li>\n        <li><strong>Stufe 4, Fehler finden:</strong> Jetzt gibt es nur einen Tab, und eine Zahl darin ist falsch. Finde den Ton, der anders klingt. Der erste stimmt immer. Nach einem Fehler vergleichst du <strong>Wie im Tab</strong> mit <strong>Gespielt</strong>.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Zu schnell?</h4>\n        <p>Stell das Tempo niedriger ein. Mitsummen hilft: Wer einen Ton singt, merkt leichter, ob der nächste höher oder tiefer liegt.</p>\n      </div>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>Tiefe Töne gut hören</h4>\n        <p>Setz am besten Kopfhörer auf. Aus dem Handylautsprecher kommen tiefe Basstöne nur leise.</p>\n      </div>\n    "},"tablature-symbols":{"tagClass":"tag-lilac","tag":"Anleitung • Tabulatur","title":"So funktionieren „Spielzeichen“","lead":"Zahlen sagen, wo du greifst. Zeichen sagen, wie der Ton gespielt wird. Hier lernst du beide Formen: gedruckt und so, wie sie in Internet-Tabs stehen.","sections":"\n      <h3>So läuft eine Runde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Lesen:</strong> Mal siehst du ein Zeichen und suchst die Bedeutung, mal ist es umgekehrt. <strong>Hinweis</strong> gibt dir einen Tipp.</li>\n        <li><strong>2. Antworten:</strong> Danach steht der Name des Zeichens auf der Bühne, und du hörst, wie es klingt. Vorher würde beides die Lösung verraten.</li>\n        <li><strong>3. Fehler:</strong> Du erfährst, zu welchem Zeichen deine Wahl gehört, und kannst es noch einmal versuchen. Beide kommen später wieder.</li>\n      </ul>\n\n      <h3>Stufe 1: Grundzeichen</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Leersaite</strong> <code>0</code>: Du spielst die Saite, ohne sie zu greifen.</li>\n        <li><strong>Abgedämpfter Ton</strong> <code>x</code>: Die Greifhand berührt die Saite nur. Es klickt, ohne klaren Ton.</li>\n        <li><strong>Zahlen übereinander:</strong> Alle Töne werden gleichzeitig angeschlagen.</li>\n        <li><strong>Hammer-on</strong> <code>5h7</code>: Du schlägst nur den ersten Ton an. Für den zweiten schlägt ein Greiffinger auf die Saite.</li>\n        <li><strong>Pull-off</strong> <code>7p5</code>: Du ziehst den Finger ab, und der tiefere Ton klingt.</li>\n        <li><strong>Slide</strong> <code>5/7</code> und <code>7&#92;5</code>: Der Finger rutscht auf der Saite zur nächsten Zahl, hinauf oder hinunter.</li>\n        <li><strong>Bending</strong> <code>7b8</code>: Du ziehst die Saite zur Seite, bis der Ton steigt.</li>\n        <li><strong>Vibrato</strong> <code>7~</code>: Der Greiffinger bewegt die Saite leicht, der Ton bebt.</li>\n      </ul>\n\n      <h3>Stufe 2: Weitere Zeichen</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Halbton-Bending</strong> <code>7b8</code>: Der Pfeil trägt ½. Du ziehst einen Halbton hoch, so weit wie ein Bund.</li>\n        <li><strong>Ganzton-Bending</strong> <code>7b9</code>: Der Pfeil trägt „full“. Du ziehst einen Ganzton hoch, so weit wie zwei Bünde.</li>\n        <li><strong>Bending mit Release</strong> <code>7b9r7</code>: Du ziehst hoch und lässt die Saite wieder zurück.</li>\n        <li><strong>Palm Mute</strong> <code>PM---</code>: Der Handballen liegt am Steg leicht auf den Saiten. Es klingt kurz und dumpf. Die Strichlinie zeigt, wie lange.</li>\n        <li><strong>Let ring</strong> <code>let ring---</code>: Die Töne klingen weiter und überlappen sich.</li>\n        <li><strong>Flageolett</strong> <code>&lt;12&gt;</code>: Du berührst die Saite genau über dem Bundstäbchen und drückst sie nicht herunter. Der Ton klingt hell wie eine Glocke.</li>\n        <li><strong>Tapping</strong> <code>12t</code>: Ein Finger der Anschlagshand schlägt auf den Bund.</li>\n        <li><strong>Triller</strong> <code>5tr7</code>: Du wechselst schnell zwischen zwei Tönen.</li>\n        <li><strong>Abschlag</strong> <code>d</code>: Du schlägst nach unten an, zum Boden hin. Gedruckt ist das Zeichen eckig und unten offen.</li>\n        <li><strong>Aufschlag</strong> <code>u</code>: Du schlägst nach oben an. Gedruckt sieht das Zeichen aus wie ein V.</li>\n        <li><strong>Zahl in Klammern</strong> <code>(5)</code>: Der Ton klingt nur weiter, oder du spielst ihn leise. Was gemeint ist, steht in der Legende.</li>\n      </ul>\n\n      <h3>Stufe 3: Nach Gehör</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Hören:</strong> Alle Antworten beginnen auf demselben Bund. Hör genau hin und wähle das passende Zeichen.</li>\n        <li><strong>Aufwärts:</strong> Beim Hammer-on springt der zweite Ton ohne Anschlag hoch, beim Slide rutscht er Bund für Bund, beim Bending steigt er ohne Stufen.</li>\n        <li><strong>Abwärts:</strong> Hörst du ein zweites Zupfen? Dann sind es zwei Anschläge. Beim Pull-off springt der Ton direkt nach unten. Beim Slide hörst du kurz den Bund dazwischen.</li>\n        <li><strong>Ein Ton:</strong> Bleibt er stehen, bebt er, oder steigt er um einen oder zwei Bünde?</li>\n        <li><strong>Vergleichen:</strong> Nach einem Fehler spielst du mit <strong>Deine Wahl</strong> und <strong>Gesucht</strong> beide Klänge ab.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Keine feste Norm</h4>\n        <p>Tabs sind nicht einheitlich. Dasselbe Zeichen kann anders aussehen oder etwas anderes heißen. Oft steht am Anfang oder Ende eine Legende, und die gilt.</p>\n      </div>\n    "},"tablature-chords":{"tagClass":"tag-lilac","tag":"Anleitung • Tabulatur","title":"So funktioniert „Akkorde im Tab“","lead":"Ein Akkord steht im Tab als Zahlenbild. Hier lernst du, dieses Bild auf einen Blick zu erkennen, statt jede Zahl einzeln zu lesen.","sections":"\n      <h3>So läuft eine Runde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Ansehen:</strong> Zahlen übereinander schlägst du zusammen an, Zahlen nebeneinander nacheinander. Auf einer Linie ohne Zahl klingt die Saite nicht mit.</li>\n        <li><strong>2. Anhören, wenn du magst:</strong> <strong>Akkord anhören</strong> spielt den Griff. So hörst du auch, ob er nach Dur oder Moll klingt.</li>\n        <li><strong>3. Antworten:</strong> Tippe auf den passenden Namen. Danach nennt die Bühne die Töne des Griffs.</li>\n        <li><strong>4. Fehler:</strong> Die Bühne sagt dir, woran du deinen gewählten Akkord erkennen würdest. Mit <strong>Deine Wahl</strong> und <strong>Gesucht</strong> vergleichst du beide im Klang.</li>\n      </ul>\n\n      <h3>Die vier Stufen</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Stufe 1, offene Griffe:</strong> Acht Griffe mit leeren Saiten, zuerst zusammen, dann Ton für Ton.</li>\n        <li><strong>Stufe 2, Septakkorde:</strong> Acht offene Griffe mit Septime. Sie bringt Spannung in den Klang.</li>\n        <li><strong>Stufe 3, zerlegt:</strong> Griffe aus Stufe 1 und 2 als Zupfmuster. Setze die Zahlen im Kopf wieder zu einem Griff zusammen.</li>\n        <li><strong>Stufe 4, Barré und Powerchords:</strong> Hier kannst du die Form verschieben, der Name wandert mit. Ein Powerchord hat nur Grundton und Quinte, deshalb ist er weder Dur noch Moll.</li>\n      </ul>\n\n      <h3>Darauf kannst du achten</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Die unterste Zahl:</strong> Bei allen Griffen in dieser Übung ist der tiefste Ton der Grundton.</li>\n        <li><strong>Gleiche Zahlen, andere Saiten:</strong> E-Dur und a-Moll haben fast dasselbe Zahlenbild. Bei a-Moll liegt es eine Linie höher.</li>\n        <li><strong>Dur oder Moll:</strong> Der Unterschied ist eine einzige Zahl, einen Bund auseinander.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Ein Akkord, viele Griffe</h4>\n        <p>Jeden Akkord kann man an mehreren Stellen greifen. In den Stufen 1 bis 3 siehst du immer den gleichen Griff, in Stufe 4 manche Akkorde an zwei Stellen. Weitere findest du im Griffbrett unter „Werkzeuge“.</p>\n      </div>\n    "},"tablature-place":{"tagClass":"tag-lilac","tag":"Anleitung • Tabulatur","title":"So funktioniert „Griffe setzen“","lead":"Hier setzt du selbst: Du liest einen Ton oder Akkord und tippst auf dem Griffbrett auf Saite und Bund.","sections":"\n      <h3>So läuft eine Runde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Lesen:</strong> Die Bühne nennt einen Ton oder Akkord. Das Griffbrett liegt wie im Tab, die hohe Saite oben.</li>\n        <li><strong>2. Setzen:</strong> Tippe auf Saite und Bund. Jeder Ton klingt. Bei Akkorden macht ein zweiter Tipp aus dem Ton ein <strong>X</strong>: Diese Saite spielst du nicht. Der dritte Tipp leert das Feld wieder. Ein anderer Bund auf derselben Saite verschiebt den Finger.</li>\n        <li><strong>3. Werten:</strong> Töne zählen sofort. Bei Akkorden tippst du auf <strong>Prüfen</strong>, sobald dein Griff steht.</li>\n        <li><strong>4. Fehler:</strong> Markiert wird nur, was nicht passt. Mit <strong>Gesucht</strong> hörst du dann, wie der Akkord klingen soll. Mit <strong>Weiter</strong> löst du die Aufgabe auf.</li>\n      </ul>\n\n      <h3>Die fünf Stufen</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Stufe 1, ein Ton:</strong> Stammtöne bis zum 4. Bund. Eine richtige Stelle genügt, die Ringe zeigen danach die übrigen.</li>\n        <li><strong>Stufe 2, alle Stellen:</strong> Alle zwölf Töne in Ausschnitten bis zum 12. Bund. Hier suchst du jede Stelle, an der der Ton liegt.</li>\n        <li><strong>Stufe 3, offene Griffe:</strong> Acht Akkorde mit leeren Saiten.</li>\n        <li><strong>Stufe 4, Septakkorde:</strong> Acht offene Griffe mit Septime.</li>\n        <li><strong>Stufe 5, Barré und Powerchords:</strong> Verschiebbare Formen bis zum 9. Bund, ohne leere Saiten.</li>\n      </ul>\n      <p>Stufe 1 und 2 gibt es auch für den Bass, die Akkordstufen nur für die Gitarre.</p>\n\n      <h3>Wann ein Griff zählt</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nur Akkordtöne:</strong> Kein Ton gehört woandershin, und keiner fehlt. Bei Septakkorden darf die Quinte fehlen, wie im üblichen C7.</li>\n        <li><strong>Grundton unten:</strong> Der tiefste Ton ist der Grundton.</li>\n        <li><strong>Spielbar:</strong> Vier Finger reichen aus. Es muss nicht der bekannteste Griff sein, und drei Saiten genügen oft.</li>\n        <li><strong>Stumme Saiten:</strong> Eine Saite mit X und eine unberührte Saite zählen gleich, beide klingen nicht. Das X hilft dir beim Überlegen, Pflicht ist es nicht. Eine leere Saite, die mitklingt, trägt die 0.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Mit der Tastatur</h4>\n        <p>Die Pfeiltasten bewegen dich über das Griffbrett, Enter oder die Leertaste tippt auf das Feld, Entf leert die Saite. Sind Tastaturkürzel eingeschaltet, setzt eine Ziffer direkt den Bund auf der aktuellen Saite.</p>\n      </div>\n    "},"tablature-dictation":{"tagClass":"tag-lilac","tag":"Anleitung • Tabulatur","title":"So funktioniert „Tab-Diktat“","lead":"Du hörst eine kurze Phrase und schreibst sie Ton für Ton als Tab auf. So übst du, was du beim Heraushören eigener Lieder brauchst.","sections":"\n      <h3>So läuft eine Runde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Hören:</strong> Die Phrase klingt sofort. Mit <strong>Phrase anhören</strong> hörst du sie so oft, wie du magst. Eine Markierung läuft im Tab mit und zeigt, welcher Ton gerade klingt.</li>\n        <li><strong>2. Schreiben:</strong> Tippe auf dem Griffbrett auf Saite und Bund. Der Ton klingt, seine Zahl steht am markierten Platz im Tab, und der nächste Platz ist dran.</li>\n        <li><strong>3. Vergleichen:</strong> <strong>Mein Tab</strong> spielt, was du bisher geschrieben hast. Tippe im Tab auf einen Platz, um ihn zu hören und zu ändern. Die Löschtaste nimmt einen Ton wieder weg.</li>\n        <li><strong>4. Prüfen:</strong> Gewertet wird erst mit <strong>Prüfen</strong>. Was stimmt, bekommt ein Häkchen und bleibt stehen. Zum ersten falschen Ton erfährst du, ob er zu hoch oder zu tief ist.</li>\n      </ul>\n      <p>Mit <strong>Weiter</strong> löst du eine Aufgabe auf und siehst den ganzen Tab.</p>\n\n      <h3>Die vier Stufen</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Stufe 1, kurze Phrase:</strong> Drei oder vier Töne. Der erste steht schon da.</li>\n        <li><strong>Stufe 2, fünf Töne:</strong> Kleine Melodien. Der erste Ton steht schon da.</li>\n        <li><strong>Stufe 3, Riffs:</strong> Ein Takt. Der Rhythmus steht unter den Linien, du suchst die Töne. Vier leise Viertel zählen vor.</li>\n        <li><strong>Stufe 4, ohne Startton:</strong> Melodien und Riffs, bei denen du auch den ersten Ton selbst findest.</li>\n      </ul>\n\n      <h3>Wann ein Ton zählt</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Der Klang entscheidet:</strong> Viele Töne liegen auf mehreren Saiten. Jede Stelle, die genauso hoch klingt, ist richtig.</li>\n        <li><strong>Der Ausschnitt hilft:</strong> Alle Töne der Phrase liegen in den fünf Bünden, die du siehst.</li>\n        <li><strong>Der erste Versuch zählt:</strong> Danach darfst du in Ruhe verbessern.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>Für den Bass</h4>\n        <p>Setz am besten Kopfhörer auf. Aus dem Handylautsprecher kommen tiefe Basstöne nur leise.</p>\n      </div>\n\n      <div class=\"article-highlight-box\">\n        <h4>Mit der Tastatur</h4>\n        <p>Die Pfeiltasten bewegen dich über das Griffbrett, Enter oder die Leertaste schreibt den Ton, Entf löscht ihn. Sind Tastaturkürzel eingeschaltet, schreibt eine Ziffer direkt den Bund auf der aktuellen Saite.</p>\n      </div>\n    "}};
const RHYTHM_INSTRUMENTS_DATA = [{"category":"drumset","icon":"inst-kick","tag":"Schlagzeug • Tiefenfundament","tagClass":"tag-peach","name":"Bassdrum / Kick","role":"Schwerpunkt & Druck (Tieffrequenz ~50–120 Hz)","earTip":"Tiefer, trockener Brustkorb-Stoß auf den schweren Zählzeiten – bildet zusammen mit dem Bass das Fundament.","desc":"Die größte Trommel des Schlagzeugs wird mit dem Fußpedal gespielt. Sie verankert schwere Zählzeiten (oft 1 & 3 oder als durchgehender 4-on-the-Floor-Puls in Dance/House) und bildet gemeinsam mit dem Bass das Fundament.","rhythmKey":"inst-kick","btnLabel":"Kick-Fundament hören"},{"category":"drumset","icon":"inst-snare","tag":"Schlagzeug • Backbeat","tagClass":"tag-peach","name":"Snare Drum","role":"Klarer Akzent auf Zählzeit 2 & 4","earTip":"Kurzer, peitschender Teppich-Knall mitten im Frequenzbild – gibt fast jedem Pop- und Rock-Beat seinen Halt.","desc":"Unter dem Resonanzfell liegt ein gespannter Metall-Snareteppich. Er erzeugt beim Anschlag das scharfe, knackige Rauschen – ideal für den Pop/Rock-Backbeat, leise Ghost Notes und schnelle Wirbel.","rhythmKey":"inst-snare","btnLabel":"Snare-Schlag & Wirbel hören"},{"category":"drumset","icon":"inst-cymbals","tag":"Schlagzeug • Becken","tagClass":"tag-peach","name":"Hi-Hat & Becken (Ride / Crash)","role":"Feinste Unterteilung & Formteile","earTip":"Silbriges, helles Zischen ganz oben im Klangbild – geschlossen kurz und präzise, geöffnet rauschend-breit.","desc":"Zwei mit dem Pedal aufeinanderliegende Becken (Hi-Hat) zählen durchlaufende Achtel oder Sechzehntel. Ein großes Ride-Becken trägt oft den federnden Jazz-Puls, während das Crash-Becken dramatisch den neuen Refrain einläutet.","rhythmKey":"inst-hat","btnLabel":"Hi-Hat-Puls hören"},{"category":"drumset","icon":"inst-toms","tag":"Schlagzeug • Melodische Fills","tagClass":"tag-peach","name":"Toms (Hänge- & Standtom)","role":"Übergänge, Fills & Rollen","earTip":"Runde, hohle Trommelschläge ohne Rascheln, die in Stufen von hoch nach tief abfallen.","desc":"Mehrere unterschiedlich große Trommeln ohne Snareteppich. Sie erzeugen einen warmen, tonhaften Fall von hoch nach tief für Übergänge vor dem Refrain.","rhythmKey":"inst-toms","btnLabel":"Tom-Fill anhören"},{"category":"world","icon":"inst-cajon","tag":"Handpercussion • Allrounder","tagClass":"tag-lilac","name":"Cajón (Kistentrommel)","role":"Mobiles Mini-Schlagzeug für Akustik-Sets","earTip":"Wechsel aus warmem, holzigem Bass-Pochen (Mitte) und trockenem Holz-Snare-Klaps (oberer Rand).","desc":"Eine aus Peru stammende Holzkiste, auf der man sitzt: Schlägt man in die Mitte, entsteht ein tiefer Bassdruck wie bei der Kick; am oberen Rand rascheln eingebaute Saiten oder Teppiche wie eine Snare.","rhythmKey":"inst-cajon","btnLabel":"Cajón-Groove hören"},{"category":"world","icon":"inst-congas","tag":"Handpercussion • Latin & Pop","tagClass":"tag-lilac","name":"Congas & Bongos","role":"Rollende Grooves & Verzierungen","earTip":"Warme, klar erkennbare Tonhöhen-Paare aus der Handfläche – rollend und organisch statt metallisch.","desc":"Hohe, paarweise gespielte Handtrommeln aus der afro-kubanischen Musik. Congas liefern warme, singende Tumbao-Patterns; die kleineren Bongos setzen scharfe, hohe Akzente darüber.","rhythmKey":"inst-conga","btnLabel":"Conga-Tumbao hören"},{"category":"world","icon":"inst-timpani","tag":"Handpercussion & Orchester","tagClass":"tag-lilac","name":"Djembe, Darbuka & Pauken (Timpani)","role":"Dynamik von flüsterleise bis Orchesterdonner","earTip":"Peitschende Höhen neben sattem Tiefen-Boom; bei Pauken hörst du sogar eine eindeutige musikalische Tonhöhe.","desc":"Kelchtrommeln wie die westafrikanische Djembe verbinden extrem tiefe Bassschläge mit peitschenden Slaps. Im Sinfonieorchester geben stimmbare Kesselpauken rhythmischen Schlägen zusätzlich einen klaren musikalischen Ton.","rhythmKey":"inst-djembe-timpani","btnLabel":"Djembe & Pauken hören"},{"category":"world","icon":"inst-mallet","tag":"Stabspiele • Melodie-Percussion","tagClass":"tag-lilac","name":"Marimba, Xylophon, Vibraphon & Glockenspiel","role":"Rhythmus mit vollständiger Melodie & Akkorden","earTip":"Marimba klingt warm-holzig und kurz; Vibraphon schimmert metallisch-weich mit schwebendem Motor-Tremolo.","desc":"Wie eine Klaviatur angeordnete Holz- oder Metallplatten, meist mit Resonanzröhren darunter (das Glockenspiel kommt ohne aus). <strong>Marimba</strong> (tief, warm) und <strong>Xylophon</strong> (hell, trocken) bestehen aus Hartholz; <strong>Vibraphon</strong> (mit Haltepedal & Motor-Tremolo, beliebt im Jazz) und <strong>Glockenspiel</strong> aus Metall.","demos":[{"label":"Marimba (Holz-Arpeggio)","style":"marimba","notes":"C4,E4,G4,B4,C5,G4,E4,C4","dur":0.55,"step":155,"articulation":"arpeggio"},{"label":"Vibraphon (Jazz-Schimmer)","style":"vibraphone","notes":"F4,A4,C5,E5,G5","dur":1.55,"step":170,"articulation":"arpeggio"}]},{"category":"small","icon":"inst-claves","tag":"Taktgeber • Holz","tagClass":"tag-sage","name":"Claves & Woodblock","role":"Durchdringender Kompass-Klick","earTip":"Extrem trockener, hoher Holz-Klick ohne Nachhall, der selbst durch laute Bläsersätze schneidet.","desc":"Zwei trockene Hartholz-Stäbe, die aufeinandergeschlagen werden. Trotz winziger Größe schneidet ihr heller Klick durch jede volle Bigband – in Salsa und Latin bildet die berühmte 3–2 Son-Clave das Rückgrat des ganzen Songs.","rhythmKey":"inst-clave","btnLabel":"3–2 Son-Clave hören"},{"category":"small","icon":"inst-shaker","tag":"Kleinpercussion • Fluss","tagClass":"tag-sage","name":"Shaker, Maracas & Tamburin","role":"Bewegung, Tempo & Teppich-Gefühl","earTip":"Gleichmäßiges, feinkörniges Rascheln in den hohen Frequenzen – hält den Puls mühelos in Bewegung.","desc":"Mit Sand oder Körnern gefüllte Shaker und das Tamburin mit seinen Schellen im Rahmen erzeugen fortlaufende Sechzehntel-Wellen. Beide füllen Lücken zwischen Bassdrum und Snare und verleihen selbst langsamen Stücken sofort Zug nach vorn.","rhythmKey":"inst-shaker","btnLabel":"Shaker-Teppich hören"},{"category":"small","icon":"inst-cowbell","tag":"Kleinpercussion • Metall","tagClass":"tag-sage","name":"Cowbell, Agogô & Triangel","role":"Prägnante Offbeats & Glanzpunkte","earTip":"Heller, leicht gedämpfter Metall-Anschlag mit markantem Eigenklang – sofort heraushörbar.","desc":"Helle Metallinstrumente mit starker Durchsetzungskraft – berühmt für Funk-, Disco- und Latin-Riffs oder als zweitöniges Frage-Antwort-Spiel der Agogô-Glocken.","rhythmKey":"inst-cowbell","btnLabel":"Cowbell-Riff hören"},{"category":"small","icon":"inst-rhythm-section","tag":"Achtung Verwechslungsgefahr!","tagClass":"tag-sage","name":"E-Bass, Kontrabass & Rhythmusgitarre","role":"Die Brücke zwischen Rhythmus & Harmonie","earTip":"Tiefe Bassnoten rasten exakt auf die Kickdrum ein, während kurze Gitarren-Chords auf 2 & 4 wie eine zweite Snare wirken.","desc":"Rhythmus entsteht nicht nur auf Trommeln! Bass und Kickdrum bilden in fast jeder Band eine verschweißte Einheit, das Herz der „Rhythm Section“. Knackig abgedämpfte Akkorde auf Gitarre oder Clavinet wirken oft wie ein tonales Schlaginstrument.","ensembleKey":"ens-rhythm-section","btnLabel":"Rhythm Section im Verbund hören"}];
const INSTRUMENT_MODULES_DATA = {"strings":{"title":"Streichinstrumente","subtitle":"Akustik des Bogens, Orchesterfamilie, Tonumfänge & Spieltechniken","icon":"inst-strings","familyChart":true,"intro":{"tag":"Physik & Bauart","tagClass":"tag-peach","chip":"Helmholtz-Schwingung","heading":"Wie entsteht der Streicherklang?","body":"Ein Bogen aus Pferdehaaren wird mit <em>Kolophonium</em> (Baumharz) eingerieben. Dadurch entsteht beim Streichen ein winziger Haft-Gleit-Zyklus: Der Bogen zieht die Saite kurz mit, sie rutscht zurück, wird wieder gegriffen – Hunderte Male pro Sekunde. Der hölzerne <em>Steg</em> überträgt diese Schwingung auf die Fichtendecke des hohlen Resonanzkörpers, während im Inneren Stimmstock und Bassbalken für den charakteristischen Klang sorgen. Da Geige, Bratsche, Cello und Kontrabass keine Bünde haben, können sie absolut stufenlos und rein intonieren."},"items":[{"name":"Violine (Geige)","icon":"inst-violin","tag":"Sopran der Streicher","tagClass":"tag-peach","range":"g – a⁴","rangeMidi":[55,105],"tuning":"Quinten: g – d¹ – a¹ – e²","role":"Hauptmelodie, Brillanz & Virtuosität","earTip":"Strahlend, singend und wendig in der höchsten Streicherlage; schnelle Läufe sprechen federleicht an.","desc":"Das höchste und beweglichste Mitglied der Familie. Im Sinfonieorchester wird sie in Violine I (oft melodietragend in hoher Lage) und Violine II (zweite Stimme, harmonische Mitte) geteilt. Durch geringes Eigengewicht sprechen schnelle Läufe blitzschnell an.","demos":[{"label":"Violine gestrichen (Legato)","style":"violin","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":310,"articulation":"legato"},{"label":"Violine gezupft (Pizzicato)","style":"pizzicato","notes":"G4,B4,D5,G5,D5,B4","dur":0.45,"step":210}]},{"name":"Viola (Bratsche)","icon":"inst-viola","tag":"Alt der Streicher","tagClass":"tag-sage","range":"c – e³","rangeMidi":[48,88],"tuning":"Quinten: c – g – d¹ – a¹","role":"Harmonisches Herz & dunkle Gegenmelodie","earTip":"Weicher, samtiger und leicht gedeckt-melancholischer als die Geige – das warme Bindeglied in der Mitte.","desc":"Eine Quinte tiefer gestimmt als die Violine und im traditionellen <em>Altschlüssel</em> notiert. Ihr Korpus ist eigentlich etwas kleiner als für ihre tiefen Töne akustisch ideal wäre – genau das erzeugt den leicht gedeckten, samtigen, melancholisch-warmen Bratschenklang.","demos":[{"label":"Bratsche (samtiges Legato)","style":"viola","notes":"C3,E3,G3,A3,G3,D4","dur":1,"step":350,"articulation":"legato"}]},{"name":"Violoncello (Cello)","icon":"inst-cello","tag":"Tenor & Bariton","tagClass":"tag-lilac","range":"C – a²","rangeMidi":[36,81],"tuning":"Quinten: C – G – d – a","role":"Warmes Fundament & gesangliche Solokantilenen","earTip":"Kommt der menschlichen Gesangsstimme verblüffend nahe – tief sonor und knorrig, hoch warm und leidenschaftlich.","desc":"Klingt exakt eine Oktave tiefer als die Bratsche und kommt dem menschlichen Stimmumfang enorm nahe. Im Bass liefert es sonore Fülle, auf der obersten A-Saite singt es leidenschaftliche, fast tenoral-baritonale Solomelodien.","demos":[{"label":"Cello-Kantilene (Legato)","style":"cello","notes":"C2,G2,E3,D3,C3,G3","dur":1.05,"step":370,"articulation":"legato"}]},{"name":"Kontrabass","icon":"inst-double-bass","tag":"Tiefen-Fundament","tagClass":"tag-peach","range":"E₁ (bzw. C₁) – g¹ (klingend)","rangeMidi":[28,67],"tuning":"Quarten: E₁ – A₁ – D – G","role":"Orchester-Basis & Jazz Walking-Bass","earTip":"Tiefes, erdiges Grollen mit dem Bogen oder runder, holziger Puls im gezupften Jazz-Walking-Bass.","desc":"Wird wegen der großen Abstände für die linke Hand meist <em>in Quarten</em> statt Quinten gestimmt und klingt <strong>eine Oktave tiefer</strong> als notiert. Während er im Orchester meist mit dem Bogen tiefe Grundtöne trägt, dominiert im Jazz und Acoustic-Pop das gezupfte Pizzicato (Walking Bass).","demos":[{"label":"Kontrabass Arco (Orchester)","style":"contrabass","notes":"E1,A1,D2,G2","dur":1.05,"step":420,"articulation":"legato"},{"label":"Jazz Walking-Bass (Pizzicato)","style":"pizzicato","notes":"C2,E2,G2,A2,Bb2,A2,G2,E2","dur":0.42,"step":270}]},{"name":"Viola da Gamba, Hardangerfiedel & E-Geige","icon":"inst-string-modern","tag":"Historisch, Folk & Elektrisch","tagClass":"tag-sage","range":"A₁ – a⁴ (je nach Bauform)","rangeMidi":[33,105],"tuning":"Gamba: 6–7 Saiten mit Bünden • E-Geige: wie Violine","role":"Alte Musik, nordische Folktradition & Bühnen-Rock/Pop","earTip":"Gamben klingen silbrig-intim und zart; Resonanzsaiten der Hardangerfiedel erzeugen schimmernde Nachklang-Wolken; E-Geigen tragen Effekte wie eine E-Gitarre.","desc":"Vor der modernen Geigenfamilie dominierten <em>Gamben</em> mit 6–7 Darmsaiten und Bünden die Renaissance- und Barockmusik. In Norwegen bereichert die <em>Hardangerfiedel</em> den Klang über mitschwingende Resonanzsaiten. Moderne <em>E-Geigen</em> und <em>E-Celli</em> verzichten auf den Resonanzkasten und nutzen Tonabnehmer plus Hall, Delay oder Verzerrung.","demos":[{"label":"Ätherisches Flageolett hören","style":"strings-harmonics","notes":"E5,B5,E6","dur":1.25,"step":440,"articulation":"legato"}]}],"extraBox":{"heading":"Wichtige Spieltechniken der Streicher im Hörvergleich","facts":[{"title":"Arco vs. Pizzicato","text":"<em>Arco</em> bedeutet normal mit dem Bogen gestrichen (langer, tragender Ton). <em>Pizzicato</em> heißt mit dem Finger gezupft (kurz, perkussiv, rund)."},{"title":"Spiccato & Martelé","text":"Springender Bogen, der von der Saite abhebt, für leichte, perlend-schnelle Figuren vs. scharf akzentuierter Bogen-„Hammerschlag“."},{"title":"Tremolo & Sul ponticello","text":"Rasendes Hin- und Herstreichen erzeugt flirrende Spannung (Filmmusik). Streichen direkt am Steg (<em>sul ponticello</em>) klingt glasig und gespenstisch obertonreich."},{"title":"Flageolett & Con sordino","text":"Leichtes Aufsetzen des Fingers an Schwingungsknoten (Halbierung/Drittelung) isoliert reine, ätherische Obertöne. Ein Dämpfer (<em>Sordino</em>) auf dem Steg macht den Klang seidig-verhalten."}],"demos":[{"label":"Arco (gestrichen)","style":"violin","notes":"D4,F#4,A4,D5","dur":0.9,"step":300,"articulation":"legato"},{"label":"Spiccato (springend)","style":"violin","notes":"D4,F#4,A4,D5,A4,F#4","dur":0.4,"step":190,"articulation":"staccato"},{"label":"Tremolo (Spannung)","style":"strings","notes":"D4,F4,A4","dur":1.6,"step":0,"articulation":"tremolo"},{"label":"Con sordino (gedämpft)","style":"strings-sordino","notes":"D4,F#4,A4,D5","dur":0.95,"step":320,"articulation":"legato"}]},"toolLinks":[{"type":"ref","target":"intonation"},{"type":"tool","target":"tuner"}]},"woodwinds":{"title":"Holzblasinstrumente","subtitle":"Luftblatt, Einfach- & Doppelrohrblatt, Klangfarben & Saxophon","icon":"inst-woodwinds","familyChart":true,"intro":{"tag":"Akustik der Luftsäule","tagClass":"tag-sage","chip":"3 Anblasprinzipien","heading":"Warum das metallene Saxophon zu den Holzbläsern gehört","body":"Entscheidend für die Einordnung als Holzblasinstrument ist heute nicht das Material (Querflöten bestehen meist aus Silber/Gold, Saxophone aus Messing), sondern die <strong>Tonerzeugung und Überblastechnik über Tonlöcher</strong>: Entweder bricht sich ein Luftstrahl an einer scharfen Kante (Flöten), oder ein bzw. zwei elastische Rohrblätter aus Schilfrohr versetzen die Luftsäule im Inneren in Schwingung."},"items":[{"name":"Querflöte & Piccolo","icon":"inst-flute","tag":"Luftblatt (ohne Rohrblatt)","tagClass":"tag-peach","range":"c¹ – d⁴ (Piccolo d² – c⁵)","rangeMidi":[60,108],"tuning":"Klingend in C (Piccolo +1 Oktave)","role":"Silbrige Oberstimmen, Triller & Vogelstimmen","earTip":"Luftig-reiner, silbriger Ton mit sanftem Atemhauch und fast ohne scharfe Nebengeräusche – klarer als jedes Rohrblatt.","desc":"Der Luftstrom trifft auf die Kante des Mundlochs und schwingt hin und her. In der tiefen Lage klingt die Querflöte hauchig-weich und dunkel, in der dritten Oktave strahlend und scharf. Die winzige Piccoloflöte ist oft das höchste Instrument im ganzen Orchester.","demos":[{"label":"Querflöte (lyrisches Legato)","style":"flute","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":290,"articulation":"legato"}]},{"name":"Blockflöte & Panflöte","icon":"inst-recorder","tag":"Kernspalt- & Röhrenflöten","tagClass":"tag-sage","range":"f – d⁴ (Bass- bis Sopranblockflöte, klingend)","rangeMidi":[53,98],"tuning":"Meist C (Sopran/Tenor) oder F (Alt/Bass)","role":"Barocke Kammermusik, Folk & früher Einstieg","earTip":"Direkt, rein-holzig und geradlinig ohne Vibrato – klarer als die Querflöte mit leichtem Anblas-Puff.","desc":"Bei der <em>Blockflöte</em> lenkt ein fester Holzblock im Mundstück die Luft direkt auf die Schneidekante (Labium). Eine komplette Blockflötenfamilie reicht vom winzigen Sopranino bis zur mannshohen Subbass-Flöte. Bei der <em>Panflöte</em> hat jede Tonhöhe ihr eigenes unterschiedlich langes Rohr.","demos":[{"label":"Blockflöte (klarer Holzklang)","style":"recorder","notes":"C5,D5,E5,G5,E5,C5","dur":0.85,"step":260,"articulation":"legato"}]},{"name":"Oboe & Englischhorn","icon":"inst-oboe","tag":"Doppelrohrblatt (konisch)","tagClass":"tag-lilac","range":"b – a³ (Englischhorn in F: klingend e – c³)","rangeMidi":[58,93],"tuning":"Oboe in C • Kammerton a¹","role":"Stimmton-Geberin & ausdrucksvolle Solokantilenen","earTip":"Sofort erkennbar am fokussierten, leicht näselnden, seelenvoll-eindringlichen Kern, der dünn durchs ganze Orchester schneidet.","desc":"Zwei winzige, aufeinander gebundene Schilfblättchen vibrieren gegeneinander in einem eng-konischen Holzrohr. Das liefert ein extrem obertonreiches, leicht näselnd-eindringliches Timbre. Weil ihr Ton so durchdringend ist und sich ihre Stimmung spontan kaum anpassen lässt, stimmt sich das gesamte Sinfonieorchester auf das <strong>a¹ der Oboe</strong> ein. Das Englischhorn ist ihre große Alt-Schwester mit birnenförmigem Becher für wehmütige Soli.","demos":[{"label":"Oboe (Doppelrohrblatt-Legato)","style":"oboe","notes":"A4,C5,E5,D5,C5,A4","dur":0.95,"step":330,"articulation":"legato"}]},{"name":"Klarinette & Bassklarinette","icon":"inst-clarinet","tag":"Einfachrohrblatt (zylindrisch)","tagClass":"tag-sage","range":"d – b³ (klingend; Bassklarinette bis B₁)","rangeMidi":[50,94],"tuning":"Meist in B oder A (transponierend)","role":"Von samtiger Tiefe bis zu brillantem Jazz & Klezmer","earTip":"In der Tiefe samtig-hohl und holzig (fast nur ungerade Teiltöne), in der Höhe klar, rund und beweglich.","desc":"Ein einzelnes Rohrblatt schwingt gegen ein festes Mundstück auf einem zylindrischen Rohr. Akustische Besonderheit: Sie verhält sich wie ein einseitig geschlossenes Rohr! Daher klingen in ihrem dunklen, warmen <em>Chalumeau-Register</em> fast nur ungeradzahlige Teiltöne, und beim Überblasen springt sie nicht in die Oktave, sondern gleich um eine <strong>Duodezime</strong> (Oktave + Quinte) nach oben.","demos":[{"label":"Klarinette (Chalumeau → hell)","style":"clarinet","notes":"D3,F3,A3,C4,E4,A4","dur":0.95,"step":300,"articulation":"legato"}]},{"name":"Fagott & Kontrafagott","icon":"inst-bassoon","tag":"Doppelrohrblatt (Bass)","tagClass":"tag-peach","range":"B₁ – e² (Kontrafagott ab B₂)","rangeMidi":[34,76],"tuning":"Klingend in C (gefaltetes Rohr)","role":"Trockener Staccato-Bass & singender Tenor","earTip":"Kurz angestoßen trocken-knackig und verschmitzt; gebunden warm-holzig wie ein melancholischer Bariton.","desc":"Fast 2,60 m konische Röhre werden durch eine U-Krümmung handlich gefaltet. Tief angestoßen liefert das Fagott trockene, humorvoll-knackige Staccati; gebunden in der Mittellage singt es warm wie ein menschlicher Bariton. Das Kontrafagott klingt eine Oktave tiefer als notiert und reicht bis zum Subkontra-B (B₂) hinab.","demos":[{"label":"Fagott Staccato (trocken)","style":"bassoon","notes":"Bb1,F2,Bb2,D3,F3,D3","dur":0.5,"step":240,"articulation":"staccato"},{"label":"Fagott Legato (Tenor)","style":"bassoon","notes":"F2,A2,C3,D3,C3","dur":0.95,"step":340,"articulation":"legato"}]},{"name":"Saxophon-Familie (Sopran, Alt, Tenor, Bariton)","icon":"inst-saxophone","tag":"Moderne Holzbläser-Brücke","tagClass":"tag-lilac","range":"Je nach Typ ca. Des bis es³ (klingend)","rangeMidi":[37,87],"tuning":"Meist Es (Alt/Bariton) oder B (Sopran/Tenor)","role":"Jazz, Bigband, Funk, Soul & Pop-Solo","earTip":"Wärmer und kerniger als die Klarinette, runder als die Oboe – mit unverwechselbarem, gesanglichem Biss.","desc":"Um 1840 von Adolphe Sax erfunden als akustischer Hybrid: Es verbindet das Einfachrohrblatt der Klarinette mit einem weiten konischen Messingkorpus. Dadurch überbläst es normal in die Oktave, vereint bläserische Durchschlagskraft mit Holzbläser-Beweglichkeit und lässt sich vom hauchenden Subtone bis zum schreienden Growl extrem verbiegen.","demos":[{"label":"Alt-/Tenor-Saxophon (Blues-Phrase)","style":"sax","notes":"C4,Eb4,F4,F#4,G4,Bb4","dur":0.95,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Klangfarben-Vergleich & transponierende Blasinstrumente","facts":[{"title":"Derselbe Ton a¹, vier verschiedene Welten","text":"Hör unten direkt nacheinander denselben Ton <strong>a¹ (440 Hz)</strong>: Die <em>Flöte</em> bleibt luftig-rein, die <em>Oboe</em> fokussiert näselnd, die <em>Klarinette</em> rund-hohl und das <em>Saxophon</em> warm-kernig."},{"title":"Warum stehen B-, Es- oder F-Instrumente in den Noten?","text":"Damit Musiker zwischen verschiedenen Baugrößen (z. B. Alt- und Baritonsaxophon) exakt dieselben Fingersätze behalten! Steht ein geschriebenes <em>C</em> auf einem B-Instrument, klingt ein reales <em>B</em> (einen Ganzton tiefer)."},{"title":"Klangmischung im Orchester","text":"Da jedes Holzblasinstrument eine eigenwillige Obertonfarbe besitzt (anders als die einheitliche Streicherfamilie), mischt man sie gern: Flöte + Oboe ergibt Silberschimmer mit Kern; Klarinette + Horn verschmilzt zu warmem Samt."}],"demos":[{"label":"Flöte auf a¹","style":"flute","notes":"A4","dur":1.35,"step":0},{"label":"Oboe auf a¹ (Stimmton)","style":"oboe","notes":"A4","dur":1.35,"step":0},{"label":"Klarinette auf a¹","style":"clarinet","notes":"A4","dur":1.35,"step":0},{"label":"Saxophon auf a¹","style":"sax","notes":"A4","dur":1.35,"step":0}]},"toolLinks":[{"type":"tool","target":"transpose"}]},"brass":{"title":"Blechblasinstrumente","subtitle":"Naturtonreihe, Ventile, Züge & Dämpfer im Hörvergleich","icon":"inst-brass","familyChart":true,"intro":{"tag":"Lippenschwingung","tagClass":"tag-lilac","chip":"Naturtöne + Mechanik","heading":"Nicht das Metall erzeugt den Ton – sondern die Lippen!","body":"Bei Trompete, Horn, Posaune oder Tuba schwingen die zusammengepressten Lippen des Spielers direkt im Kessel- oder Trichtermundstück als schwingende Membran. Ohne Ventile kann ein Blechblasinstrument nur die jeweilige <strong>Naturtonreihe</strong> seiner Rohrlänge spielen (wie eine alte Signaltrompete). <strong>Ventile</strong> (Dreh- oder Pumpventile) oder ein <strong>Zug</strong> schalten in Sekundenbruchteilen zusätzliche Rohrschleifen zu und machen so alle 12 Halbtöne spielbar."},"items":[{"name":"Trompete & Flügelhorn","icon":"inst-trumpet","tag":"Hoch-Blech (zylindrisch vs. konisch)","tagClass":"tag-peach","range":"e – c³ (klingend)","rangeMidi":[52,84],"tuning":"Meist in B oder C","role":"Fanfaren, Bigband-Lead & glanzvolle Melodien","earTip":"Die Trompete strahlt hell, scharf und signalhaft; das Flügelhorn klingt bei denselben Tönen spürbar weicher, dunkler und samtiger.","desc":"Die Trompete hat auf fast 2/3 ihrer Länge ein eng-zylindrisches Rohr: Das macht den Klang bei Lautstärke scharf, strahlend und trompetend durchsetzungsfähig. Das verwandte <em>Flügelhorn</em> (weit-konisch) hat bei gleichem Tonumfang einen deutlich weicheren, dunkleren Jazz-Balladen-Klang.","demos":[{"label":"Trompeten-Fanfare (strahlend)","style":"trumpet","notes":"C4,G4,C5,E5","dur":0.95,"step":290,"articulation":"legato"},{"label":"Flügelhorn (weich & dunkel)","style":"flugelhorn","notes":"C4,G4,C5,E5","dur":1,"step":340,"articulation":"legato"}]},{"name":"Waldhorn (Horn in F / Doppelhorn)","icon":"inst-french-horn","tag":"Eng-konisch + Hand im Trichter","tagClass":"tag-sage","range":"H₁ – f² (klingend)","rangeMidi":[35,77],"tuning":"F / B Doppelhorn","role":"Epische Filmmusik-Melodien & warme Klangbrücke","earTip":"Weit, edel und rund mit weichem Einschwingen – wirkt wie ein goldener Glanz zwischen Holz- und Blechbläsern.","desc":"Entwickelt aus dem rund 3,7 Meter langen Jagdhorn und gewunden aufgewickelt. Weil es überwiegend eng-konisch in den hohen Naturtönen spielt, klingt es edel, weit und rund – es bildet die perfekte klangliche Brücke zwischen Holzbläsern und tiefem Blech. Mit der rechten Hand tief im Schalltrichter lassen sich die Höhen abrunden oder schmetternd <em>stopfen</em> (Cuivré).","demos":[{"label":"Horn-Ruf (Quinte & Terz)","style":"horn","notes":"F3,C4,F4,A4","dur":1.05,"step":380,"articulation":"legato"}]},{"name":"Posaune (Tenor- & Bassposaune)","icon":"inst-trombone","tag":"Stufenloser Zug (7 Positionen)","tagClass":"tag-lilac","range":"E – f² (mit Quartventil bis C, Bassposaune bis H₁)","rangeMidi":[40,77],"tuning":"Grundstimmung B, notiert klingend (nicht transponierend)","role":"Satter Akkordsatz, Glissando & Jazz-Soli","earTip":"Kraftvolle, klare tiefe Mitten – und unverwechselbar, sobald ein stufenloses Zug-Glissando von Ton zu Ton gleitet.","desc":"Statt Ventilen verlängert ein leichtgängiger U-Zug das zylindrische Rohr in 7 Halbton-Positionen. Vorteil: Posaunisten können Mikrointervalle völlig rein nach Gehör korrigieren und echte stufenlose <strong>Glissandi</strong> (gleitende Übergänge von Ton zu Ton) spielen.","demos":[{"label":"Posaune (tiefe Mitten)","style":"trombone","notes":"Bb2,F3,Bb3,D4","dur":1,"step":330,"articulation":"legato"},{"label":"Posaunen-Glissando (Zug)","style":"trombone-gliss","notes":"F3,Bb3","dur":1.2,"step":520}]},{"name":"Tuba & Euphonium","icon":"inst-tuba","tag":"Weit-konischer Bass","tagClass":"tag-peach","range":"D₁ – f¹ (Kontrabasstuba ab B₂)","rangeMidi":[26,65],"tuning":"In F, Es, C oder B","role":"Majestätisches Bassfundament & weicher Tiefenklang","earTip":"Satt, rund und samtig-tief ohne scharfes Schnarren – trägt das gesamte Blech wie ein weiches Fundament.","desc":"Rund 3,7 m (F-Tuba) bis 5,5 m (B-Tuba) weit-konisches Messingrohr sorgen für einen erstaunlich warmen, runden und fülligen Bass – völlig ohne das schneidende Scheppern engerer Blechinstrumente. Im Blasorchester liefert die Tuba (oft zusammen mit dem sanft-singenden <em>Euphonium</em>) das tragende Fundament.","demos":[{"label":"Tuba-Fundament (Oktave + Quinte)","style":"tuba","notes":"F1,C2,F2","dur":1.05,"step":420,"articulation":"legato"}]}],"extraBox":{"heading":"Klangverwandlung durch Dämpfer (Mutes) im Hörvergleich","facts":[{"title":"Straight Mute (Spitzdämpfer)","text":"Aus Metall oder Fiberglas: filtert die tiefen Anteile heraus und macht Trompete/Posaune metallisch-spitz und scharf (oft im Jazz & bei Schostakowitsch)."},{"title":"Harmon / Wah-Wah Mute","text":"Berühmt durch Miles Davis: verschließt den Schallbecher komplett und lässt den Klang nur durch eine kleine Röhre austreten – intim, näselnd und durch Öffnen/Schließen mit der Hand entsteht der „Wah-Wah“-Effekt. Miles Davis selbst ließ das Röhrchen weg."},{"title":"Cup Mute & Plunger","text":"Ein Becherdämpfer rundet schrille Höhen samtig ab; mit dem <em>Plunger</em> (einfache Gummisaugglocke!) „spricht“ ein Bigband-Bläser förmlich über das Instrument."}],"demos":[{"label":"Offene Trompete","style":"trumpet","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Straight Mute (spitz)","style":"brass-mute","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Harmon / Wah-Wah Mute","style":"brass-wah","notes":"G4,Bb4,C5,G4","dur":1.05,"step":340,"articulation":"legato"}]},"toolLinks":[{"type":"tool","target":"transpose"},{"type":"ref","target":"intonation"}]},"keyboards":{"title":"Tasteninstrumente","subtitle":"Hammer, Federkiel, Pfeifenluft, Elektromechanik & Balg","icon":"tool-keyboard","familyChart":true,"intro":{"tag":"Polyphone Alleskönner","tagClass":"tag-peach","chip":"Tasten-Steuerung","heading":"Eine Tastatur – völlig verschiedene Klangwelten","body":"Was Klavier, Cembalo, Kirchenorgel, Fender Rhodes und Akkordeon eint, ist allein das Interface: 12 Tasten pro Oktave (7 weiße, 5 schwarze) erlauben einem einzelnen Menschen, gleichzeitig Bass, vollständige Akkorde und Melodie zu spielen. Was unter der Haube beim Tastendruck passiert, unterscheidet sich physikalisch wie Tag und Nacht."},"items":[{"name":"Klavier & Konzertflügel","icon":"inst-grand-piano","tag":"Saiten angeschlagen (Hammermechanik)","tagClass":"tag-peach","range":"A₂ – c⁵ (88 Tasten • 27,5 – 4.186 Hz)","rangeMidi":[21,108],"tuning":"Gleichstufig temperiert (ca. 230 Saiten)","role":"Universal-Instrument in Klassik, Jazz, Pop & Komposition","earTip":"Klarer, dynamischer Hammer-Anschlag gefolgt von einem natürlichen, langen Ausklang – extrem variabel von flüsterleise bis kraftvoll.","desc":"Filzbezogene Hämmer <strong>schlagen</strong> gegen gespannte Stahlsaiten (im Diskant je 3 Chor-Saiten pro Ton!) und fallen sofort zurück, damit die Saite frei schwingt. Das rechte <em>Haltepedal</em> hebt alle Dämpfer gleichzeitig: ungespielte Saiten schwingen durch Obertöne sympathisch mit und schaffen ein leuchtendes Klangbad.","demos":[{"label":"Flügel-Klang (Pedal-Arpeggio)","style":"piano","notes":"C3,G3,E4,G4,B4,D5","dur":1.25,"step":210,"articulation":"arpeggio"}]},{"name":"Cembalo (Harpsichord)","icon":"inst-harpsichord","tag":"Saiten gezupft (Kiele / Plektren)","tagClass":"tag-sage","range":"F₁ – f³","rangeMidi":[29,89],"tuning":"Oft historische Temperierungen (Werckmeister/Vallotti)","role":"Barocke Basso-Continuo-Basis & silbriger Anschlag","earTip":"Metallisch-silbriges, rasches Zupfen mit kurzem Nachklang und kaum Lautstärkeunterschied – sofort barock.","desc":"Statt Hämmer zu werfen, zupft ein kleiner Federkiel (heute Delrin) beim Tastendruck die Saite an. Darum hat der Fingerdruck kaum Einfluss auf die Lautstärke: Dynamik entsteht beim Cembalo durch Registerzüge (4', 8', Koppeln) und durch dichte vs. lichte Akkorde und Verzierungen. Extrem obertonreich und rhythmisch prägnant.","demos":[{"label":"Cembalo-Silberklang","style":"cembalo","notes":"D4,F4,A4,D5,C#5,D5","dur":0.72,"step":195,"articulation":"arpeggio"}]},{"name":"Pfeifenorgel & Harmonium","icon":"inst-pipe-organ","tag":"Aerophon (Windladen & Register)","tagClass":"tag-lilac","range":"Pedal bis 32' (C₂ ≈ 16,4 Hz), Register bis 1'","rangeMidi":[21,108],"tuning":"Labial- & Lingualpfeifen in Fußlagen","role":"Monumentale Mehrstimmigkeit mit endlosem Sustain","earTip":"Der Ton verklingt nicht nach dem Anschlag, sondern steht gleichmäßig voll im Raum, bis die Taste losgelassen wird.","desc":"Der Organist steuert mit Händen (Manuale) und Füßen (Pedal) Ventile unter hunderten bis tausenden Metall- und Holzpfeifen. <em>Labialpfeifen</em> funktionieren wie Blockflöten, <em>Zungenpfeifen</em> schnarren wie Klarinetten/Trompeten. Ein Ton hält exakt so lange voll laut an, bis man den Finger hebt! Das <strong>Harmonium</strong> erzeugt den Ton dagegen mit durchschlagenden Metallzungen – verwandt mit Akkordeon und Mundharmonika.","demos":[{"label":"Pfeifenorgel (Vollklang)","style":"organ","notes":"C3,G3,C4,E4,G4","dur":2,"step":0}]},{"name":"Fender Rhodes & Stage Piano","icon":"inst-epiano","tag":"Elektromechanische Stimmzinken","tagClass":"tag-peach","range":"73 bis 88 Tasten (E₁ – e⁴)","rangeMidi":[28,100],"tuning":"Metall-Tines über Tonabnehmern","role":"Jazz, Neo-Soul, Pop-Balladen & Lo-Fi","earTip":"Glockig-warmer Anschlag (wie feines Metall-Pling) über weichem Grundton, oft mit sanft schwebendem Tremolo.","desc":"Das legendäre <strong>Fender Rhodes</strong> schlägt echte Metall-Stimmzinken (<em>Tines</em>) mit Filz-/Gummihämmern an, die wie bei einer E-Gitarre elektromagnetisch abgenommen werden. Leise gespielt klingt es kristallklar-samtig, fest angeschlagen entsteht der typische warme „Bark“-Biss. Moderne Stage Pianos bilden Rhodes, Wurlitzer und Konzertflügel portabel für die Bühne nach.","demos":[{"label":"Fender Rhodes (Neo-Soul-Voicing)","style":"rhodes","notes":"F3,A3,C4,E4,G4","dur":1.75,"step":110,"articulation":"arpeggio"}]},{"name":"Hammond B3 & Clavinet","icon":"inst-hammond","tag":"Tonräder, Zugriegel & Funk-Kult","tagClass":"tag-sage","range":"2 Manuale + Basspedal (C – c⁴)","rangeMidi":[36,96],"tuning":"9 Zugriegel (Drawbars) + Leslie-Kabinett","role":"Gospel, Soul, Jazz-Trio, Funk & Classic Rock","earTip":"Kurzer perkussiver Tasten-Klick bei jedem Anschlag, cremige Orgel-Obertöne und wirbelnder Leslie-Schimmer.","desc":"Die <strong>Hammond B3</strong> mischt per 9 <em>Zugriegeln (Drawbars)</em> elektromagnetisch von rotierenden Tonrädern erzeugte Sinustöne (in Orgel-Fußlagen!) und schickt sie durch einen rotierenden <em>Leslie-Lautsprecher</em>. Das ebenfalls elektromechanische <strong>Clavinet</strong> schlägt echte Saiten mit Gummistempeln gegen einen Metallamboss – der knallige Funk-Klassiker von Stevie Wonder.","demos":[{"label":"Hammond-Zugriegel (Jazz-Voicing)","style":"hammond","notes":"G3,B3,D4,F4,A4","dur":1.65,"step":0}]},{"name":"Akkordeon & Bandoneon","icon":"inst-accordion","tag":"Durchschlagende Zungen + Balg","tagClass":"tag-lilac","range":"f – a³ (Diskant; Bässe klingen tiefer)","rangeMidi":[53,93],"tuning":"Stimmzungen-Chöre (oft mit Schwebung/Musette)","role":"Tango, Chanson, Weltmusik, Folk & Neue Musik","earTip":"Warmer, atmender Balg-Klang mit feiner Schwebung (Tremolo) zwischen leicht verstimmten Zungenchören.","desc":"Durch Ziehen und Drücken des <em>Balgs</em> strömt Luft an dutzenden feinen Metall-Stimmzungen vorbei. Wie bei Streichern kann der Spieler den Ton während des Klingens anschwellen lassen (Crescendo auf einer gehaltenen Note!). Das in Deutschland erfundene <em>Bandoneon</em> trägt den sehnsüchtigen Klang des Tangos.","demos":[{"label":"Akkordeon (Musette-Melodie)","style":"accordion","notes":"A3,C4,E4,A4,G4,E4","dur":0.9,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Eine Taste, vier Physik-Welten im Direktvergleich","facts":[{"title":"Hüllkurve macht den Unterschied","text":"Spiele denselben C-Dur-Akkord auf allen vier Instrumenten unten: <em>Klavier</em> schlägt an und klingt langsam ab, <em>Cembalo</em> zupft hell und kurz, <em>Orgel</em> hält endlos voll durch, <em>Rhodes</em> singt glockig-weich."},{"title":"Dynamik über Finger vs. Luft","text":"Auf Klavier und Rhodes bestimmt die Anschlagsgeschwindigkeit die Lautstärke. Auf Cembalo und Pfeifenorgel ändern Registerzüge die Klangfülle, beim Akkordeon der Balgdruck."}],"demos":[{"label":"Klavier (C-Dur)","style":"piano","notes":"C4,E4,G4","dur":1.5,"step":0},{"label":"Cembalo (C-Dur)","style":"cembalo","notes":"C4,E4,G4","dur":1.2,"step":0},{"label":"Orgel (C-Dur)","style":"organ","notes":"C4,E4,G4","dur":1.6,"step":0},{"label":"Rhodes (C-Dur)","style":"rhodes","notes":"C4,E4,G4","dur":1.6,"step":0}]},"toolLinks":[{"type":"tool","target":"piano-guide"},{"type":"tool","target":"freeplay"}]},"plucked":{"title":"Zupf- & Gitarreninstrumente","subtitle":"Nylon, Stahl, Pickups, E-Bass, Harfe & Welt-Zupfinstrumente","icon":"inst-plucked","familyChart":true,"intro":{"tag":"Anzupfen der Saite","tagClass":"tag-sage","chip":"Steiler Attack & Ausklang","heading":"Anschlagsort verändert das Obertonspektrum","body":"Wird eine Saite mit Finger, Nagel oder Plektrum gezupft, entsteht ein starker Einschwing-Impuls (Attack), und hohe Obertöne klingen danach schneller aus als die Grundschwingung. Zupft man dicht am <strong>Steg</strong> (<em>sul ponticello</em>), klingt das Instrument hart, metallisch und brillant; zupft man mittig über dem <strong>Griffbrett</strong> (<em>sul tasto</em>), klingt derselbe Ton rund, glockig und warm."},"items":[{"name":"Konzertgitarre (Nylon) & Westerngitarre (Stahl)","icon":"inst-acoustic-guitar","tag":"Akustische Resonanzkörper","tagClass":"tag-peach","range":"E – h² (klingend • notiert +1 Oktave)","rangeMidi":[40,83],"tuning":"Standard: E – A – d – g – h – e¹","role":"Begleitung, Fingerpicking, Flamenco & Songwriting","earTip":"Nylon klingt weich, rund und holzig; Stahlsaiten glitzern deutlich heller, länger und metallisch-präsent.","desc":"Die klassische <em>Konzertgitarre</em> mit Nylonsaiten (und umwickelten Basssaiten) überzeugt durch runde Wärme, klare Stimmtrennung und weiches Vibrato. Die <em>Westerngitarre</em> mit Stahlsaiten steht unter deutlich höherem Zug und schneidet mit hellen, glitzernden Obertönen viel lauter durch ein Arrangement (Strumming/Akustik-Pop).","demos":[{"label":"Konzertgitarre (Nylon, warm)","style":"nylon","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"},{"label":"Westerngitarre (Stahl, brillant)","style":"guitar","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"}]},{"name":"E-Gitarre & Effektkette","icon":"inst-electric-guitar","tag":"Magnetische Tonabnehmer + Amp","tagClass":"tag-lilac","range":"E – e³ (klingend • notiert +1 Oktave; mit Bending & Harmonics)","rangeMidi":[40,88],"tuning":"E – A – d – g – h – e¹ (oft auch Drop-Tunings)","role":"Funk-Riffs, Clean-Chords, Rock-Riffs & singende Leads","earTip":"Clean perlt sie glasklar und direkt; mit Overdrive/Verzerrung verdichten Obertöne den Ton zu tragenden Rock-Riffs.","desc":"Eine Massivholz-E-Gitarre besitzt fast keinen akustischen Resonanzkörper: Magnetische Spulen (<em>Pickups</em>) wandeln die Saitenschwingung in Wechselstrom um. <strong>Single Coils</strong> (Strat/Tele) klingen klar, perlend und knackig; doppelspulige <strong>Humbucker</strong> (Les Paul) unterdrücken Brummen und liefern fette, cremige Mitten. Erst Verstärker, Overdrive/Verzerrung und Effekte machen den Ton komplett.","demos":[{"label":"E-Gitarre Clean (Quart-Voicing)","style":"eguitar-clean","notes":"A2,D3,G3,C4,E4","dur":1.35,"step":120,"articulation":"arpeggio"},{"label":"E-Gitarre Overdrive (Rock-Riff)","style":"eguitar-overdrive","notes":"E2,G2,A2,E2,G2,B2,A2","dur":0.55,"step":220,"articulation":"legato"}]},{"name":"E-Bass (4-, 5-Saiter & Fretless)","icon":"inst-electric-bass","tag":"Verbindung von Kick & Harmonie","tagClass":"tag-sage","range":"E₁ (oder H₂ beim 5-Saiter) – g¹ (klingend • notiert +1 Oktave)","rangeMidi":[28,67],"tuning":"E₁ – A₁ – D – G","role":"Groove-Anker mit Schlagzeug, Fundament aller Bandstile","earTip":"Fester, definierter Tiefen-Anschlag eine Oktave unter der Gitarre – verknüpft Rhythmus und Akkord-Grundtöne.","desc":"Akustisch eine Oktave tiefer als die Gitarre und identisch mit dem Kontrabass gestimmt – jedoch mit Bünden für exakte Intonation. Gespielt wird mit den Fingern (warm, rund), dem Plektrum (knackig mit starkem Attack im Rock/Punk) oder per <strong>Slap & Pop</strong> (Daumenschlag + Angerissenes für Funk). Der <em>Fretless-Bass</em> verzichtet auf Bünde und ermöglicht singendes Vibrato.","demos":[{"label":"E-Bass-Groove (Oktave & Quinte)","style":"ebass","notes":"E1,E1,G1,A1,B1,E2","dur":0.65,"step":260,"articulation":"legato"}]},{"name":"Konzertharfe (Doppelpedalharfe)","icon":"inst-harp","tag":"47 Saiten & 7 Doppelpedale","tagClass":"tag-peach","range":"Ces₁ – ges⁴ (über 6,5 Oktaven)","rangeMidi":[23,102],"tuning":"Diatonisch (rot = C, blau/schwarz = F)","role":"Schimmernde Glissandi, Arpeggien & Orchester-Glanz","earTip":"Schwereloses, glockig-fließendes Perlen mit langem Nachklang – unvergleichlich bei schnellen Harfen-Glissandi.","desc":"Jede der 47 Saiten einer Konzertharfe hat ihre eigene diatonische Tonstufe. Sieben Fußpedale mit je drei Einraststufen (♭, ♮, ♯) stimmen alle Oktaven eines Stammtons blitzschnell mechanisch um. So kann die Harfe sogar über alle Saiten hinweg ein schillerndes Glissando in exakt einem einzigen Akkord spielen.","demos":[{"label":"Harfen-Glissando (Pentatonik)","style":"harp","notes":"C3,D3,E3,G3,A3,C4,D4,E4,G4","dur":1.15,"step":115,"articulation":"arpeggio"}]},{"name":"Ukulele, Mandoline & Banjo","icon":"inst-banjo","tag":"Kompakte Folk- & Acoustic-Farben","tagClass":"tag-sage","range":"d – a³ (Banjo ab d, Mandoline ab g, Ukulele ab c¹)","rangeMidi":[50,93],"tuning":"Ukulele: g¹–c¹–e¹–a¹ • Mandoline: wie Violine","role":"Sonnige Begleitung, Bluegrass, Folk & Indie-Pop","earTip":"Ukulele leicht, hoch und sonnig; Mandoline silbrig mit doppelchörigem Tremolo; Banjo scharf-perkussiv dank Trommelfell.","desc":"Die hawaiianische <strong>Ukulele</strong> nutzt 4 weiche Nylonsaiten in rückläufiger Stimmung (die oberste Saite ist hoch gestimmt!). Die <strong>Mandoline</strong> hat vier doppelchörige Stahlsaitenpaare wie eine Geige. Beim <strong>Banjo</strong> überträgt der Steg die Schwingung auf ein gespanntes Trommelfell – daher sein extrem direkter, heller Twang.","demos":[{"label":"Ukulele (sonniges Zupfen)","style":"ukulele","notes":"G4,C4,E4,A4,G4,C5","dur":0.85,"step":150,"articulation":"arpeggio"},{"label":"Banjo (knackiger Twang)","style":"banjo","notes":"G4,D3,G3,B3,D4,B3","dur":0.55,"step":155,"articulation":"arpeggio"}]},{"name":"Welt-Zupfinstrumente: Oud, Sitar & Koto","icon":"inst-oud","tag":"Globale Saitentraditionen","tagClass":"tag-lilac","range":"Ca. D – g² (je nach Kulturkreis)","rangeMidi":[38,79],"tuning":"Oud: bundlos (Maqam) • Sitar: Resonanzsaiten","role":"Arabische Maqam-Musik, indische Ragas & japanische Klassik","earTip":"Oud klingt warm, rund und holzig ohne Bünde; Sitar schwirrt obertonreich über mitschwingenden Saiten.","desc":"Die bundlose arabische <strong>Oud</strong> ist die historische Vorfahrin unserer europäischen Laute – ihr glattes Griffbrett erlaubt feinste Vierteltöne und neutrale Terzen. Die indische <strong>Sitar</strong> besitzt bis zu 13 zusätzliche Resonanzsaiten, die einen schimmernden Oberton-Teppich tragen, während die japanische <strong>Koto</strong> 13 lange Seiden- oder Nylonsaiten über beweglichen Stegen zupft.","demos":[{"label":"Oud (warme Maqam-Figur)","style":"oud","notes":"D3,Eb3,F#3,G3,A3,G3,F#3,D3","dur":0.85,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Anschlagsort direkt hören: Sul tasto vs. Sul ponticello","facts":[{"title":"Sul tasto (über dem Griffbrett)","text":"Zupfst du nah an der Saitenmitte, dominieren Grundton und warme tiefe Obertöne – der Klang wird rund, glockig und weich."},{"title":"Sul ponticello (dicht am Steg)","text":"Direkt am Steg lassen sich vor allem hohe Obertöne anregen – derselbe Ton klingt plötzlich hell, metallisch, schlank und durchsetzungsfähig."}],"demos":[{"label":"Sul tasto (weich am Griffbrett)","style":"sul-tasto","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"},{"label":"Sul ponticello (brillant am Steg)","style":"sul-ponticello","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"}]},"toolLinks":[{"type":"tool","target":"fretboard"},{"type":"tool","target":"capo"},{"type":"tool","target":"tuner"}]},"electronic":{"title":"Moderne & Elektronische Instrumente","subtitle":"Synthesizer-Bausteine, FM, Sampler, Effekte & DAW","icon":"inst-electronic","intro":{"tag":"Klangdesign & Produktion","tagClass":"tag-sage","chip":"Elektrophon & Digital","heading":"Vom Naturinstrument zur freien Konstruktion der Klangwelle","body":"Bei akustischen Instrumenten gibt die Physik von Holz, Messing oder Fell die Klangfarbe weitgehend vor. Elektronische Klangerzeuger beginnen dagegen beim elektrischen Signal oder mathematischen Wellenformen: Du baust selbst, wie viele Obertöne vorhanden sind, wie schnell der Ton einschwingt und wie er sich im Raum bewegt."},"items":[{"name":"Subtraktive Synthesizer (Analog & Virtual-Analog)","icon":"inst-synth-analog","tag":"Oszillator + Filter + Hüllkurve","tagClass":"tag-sage","range":"Beliebig (Sub-Bass 20 Hz bis Ultra-Höhen)","tuning":"Volt/Oktave oder MIDI (inkl. Mikrotonalität)","role":"Fette Bässe, Sägezahn-Leads, warme Flächenpads","earTip":"Satter, obertonreicher Grundklang, der sich durch Öffnen und Schließen des Resonanz-Filters fließend von dumpf nach strahlend verwandelt.","desc":"Das berühmteste Prinzip seit dem Minimoog: <strong>1. Oszillator (VCO)</strong> erzeugt obertonreiche Grundwellen wie <em>Sägezahn</em> (alle Teiltöne – fett & streicherartig), <em>Rechteck/Puls</em> (Rechteck nur ungeradzahlige, schmaler Puls auch gerade – hohl bis nasal) oder <em>Dreieck/Sinus</em> (weich/sub). <strong>2. Filter (VCF)</strong> schneidet per <em>Cutoff</em> und <em>Resonanz</em> Obertöne ab („Wow“-Filterfahrten!). <strong>3. Hüllkurve (ADSR)</strong> regelt Attack, Decay, Sustain und Release.","demos":[{"label":"Sägezahn-Lead (Legato)","style":"synth-saw","notes":"C3,E3,G3,B3,C4","dur":0.85,"step":240,"articulation":"legato"},{"label":"Filter-Sweep (Cutoff + Resonanz)","style":"synth-filter","notes":"C2,G2,C3,E3","dur":2.2,"step":0},{"label":"Warmes Analog-Pad","style":"synth-pad","notes":"C3,G3,B3,D4,E4","dur":2.2,"step":0}]},{"name":"FM-, Wavetable- & Granular-Synthese","icon":"inst-synth-fm","tag":"Digitale Klangwelten","tagClass":"tag-lilac","range":"Ultra-flexibel bis zu geräuschhaften Texturen","tuning":"Digital exakt / frei stimmbar","role":"80er-Glocken-E-Pianos, EDM-Bässe & Film-Sounddesign","earTip":"Glasklare, glockige oder metallisch schimmernde Obertöne, die sich im Einschwingmoment blitzschnell verändern.","desc":"<strong>FM-Synthese</strong> (berühmt durch den Yamaha DX7) moduliert die Frequenz einer Welle mit einer zweiten Welle im Hörbereich – so entstehen komplexe metallische Glocken, crispe E-Pianos und zupfige Slap-Bässe ohne Filter. <strong>Wavetable-Synths</strong> morphen nahtlos zwischen gespeicherten Einzelwellenformen, während <strong>Granular-Synthese</strong> Aufnahmen in winzige Klangkörnchen („Grains“, 10–50 ms) zerlegt und neu schichtet.","demos":[{"label":"FM-Glocken / DX7-Charakter","style":"fm-bell","notes":"C5,G4,E5,B4,C5","dur":1.25,"step":260,"articulation":"arpeggio"},{"label":"Schwebendes Pad-Voicing","style":"synth-pad","notes":"A2,E3,G3,B3,D4","dur":2.2,"step":0}]},{"name":"Sampler, Mellotron & Drumcomputer (808 / 909 / MPC)","icon":"inst-drum-machine","tag":"Sampling & Step-Sequencing","tagClass":"tag-peach","range":"Volles Spektrum über Pitch-Shifting","tuning":"Chromatisch spielbar über Tastatur & Pads","role":"Hip-Hop, House, Techno, Pop-Beats & Orchester-Mockups","earTip":"Die 808-Sub-Bass-Linie hörst du als runden, tiefen Sinus-Druck mit kurzem Kick-Stoß ganz am Anfang.","desc":"Ein <strong>Sampler</strong> nimmt beliebige reale Klänge (Chöre, Schallplatten, Alltagsgeräusche) auf und macht sie chromatisch spielbar (Vorläufer war das analoge Tonband-<em>Mellotron</em>, bekannt u. a. durch die Beatles!). Legendäre <strong>Drumcomputer</strong> wie die Roland <em>TR-808</em> schufen ikonische elektronische Kicks, Claps und Cowbells – die abklingende 808-Kick-Sinuswelle dient im Hip-Hop und Trap heute direkt als spielbare Sub-Bass-Melodie!","demos":[{"label":"808-Sub-Bass-Linie hören","style":"sub-808","notes":"C2,C2,Eb2,G2,C2","dur":0.72,"step":310,"articulation":"legato"}]},{"name":"Effektgeräte & Klangformung (Hall, Delay, Chorus, Drive)","icon":"inst-effects-pedal","tag":"Raum, Bewegung & Sättigung","tagClass":"tag-lilac","range":"Hinter jedem Signal – akustisch oder elektronisch","tuning":"Dry / Wet-Mischverhältnis","role":"Räumliche Tiefe, rhythmische Echos & Klangcharakter","earTip":"Hall legt eine weiche Raumfahne um den Ton; Delay wiederholt ihn klar als rhythmisches Echo.","desc":"Effekte sind längst eigenständige Instrumente: <strong>Reverb (Hall)</strong> simuliert echte Räume von der Wohnzimmer-Kammer bis zur Kathedrale. <strong>Delay (Echo)</strong> erzeugt rhythmische Wiederholungen. <strong>Chorus & Phaser</strong> schweben durch winzige Zeit- und Phasenverschiebungen, während <strong>Saturation / Overdrive</strong> warme Obertöne hinzufügt.","demos":[{"label":"Trocken (Dry)","style":"fx-dry","notes":"A3,C4,E4,A4","dur":1,"step":140,"articulation":"arpeggio"},{"label":"+ Hall (Reverb)","style":"fx-reverb","notes":"A3,C4,E4,A4","dur":1.1,"step":140,"articulation":"arpeggio"},{"label":"+ Echo (Delay)","style":"fx-delay","notes":"A3,C4,E4,A4","dur":0.9,"step":160,"articulation":"arpeggio"}]},{"name":"DAW, Virtuelle Instrumente & Studio-Mix","icon":"inst-daw","tag":"Die moderne Studio-Werkbank","tagClass":"tag-sage","range":"Software-Umgebung (Studio am Rechner)","tuning":"Echtzeit-Pitch & Automation","role":"Komposition, Arrangement, Mixing & Mastering","earTip":"Gute Mixes wirken aufgeräumt, weil EQ, Kompression und Panorama jedem Klang seinen klaren Platz geben.","desc":"Heute ersetzt eine <em>Digital Audio Workstation (DAW)</em> ganze Bandmaschinen und Tonstudios: Über <strong>MIDI</strong> steuert man präzise Notenwerte und Dynamik an Software-Synthesizer oder gigantische Orchester-Sample-Libraries. Im Mix formen <strong>Equalizer (EQ)</strong> die Frequenzräume, <strong>Kompressoren</strong> bändigen Lautstärkesprünge, und <strong>Automation</strong> hält den Song lebendig.","demos":[{"label":"Warmes Synth-Layer hören","style":"synth-pad","notes":"F2,C3,A3,E4","dur":1.9,"step":0}]}],"extraBox":{"heading":"Die 4 Grundbausteine jedes Synthesizers","facts":[{"title":"1. Oszillator (OSC)","text":"Liefert die rohe Grundwelle (Sinus, Dreieck, Sägezahn, Rechteck) und bestimmt Tonhöhe und Ausgangs-Obertongehalt."},{"title":"2. Filter (VCF)","text":"Formt die Helligkeit wie ein Bildhauer: Ein Tiefpass nimmt Höhen weg, <em>Resonanz</em> betont die Grenzfrequenz."},{"title":"3. Hüllkurve (ADSR)","text":"Legt den zeitlichen Verlauf fest: <em>Attack</em> (Einschwingen), <em>Decay</em> (Abfall), <em>Sustain</em> (Haltepegel), <em>Release</em> (Ausklang)."},{"title":"4. LFO (Modulation)","text":"Ein unhörbar langsamer Oszillator (0,1–10 Hz), der Tonhöhe (Vibrato), Lautstärke (Tremolo) oder Filter rhythmisch bewegt."}]},"toolLinks":[{"type":"ref","target":"production"},{"type":"tool","target":"freeplay"}]},"ensembles":{"title":"Orchester, Band & Ensembles","subtitle":"Warum verschiedene Instrumente zusammen nicht im Klangbrei versinken","icon":"inst-ensembles","intro":{"tag":"Arrangement & Frequenzraum","tagClass":"tag-peach","chip":"Arbeitsteilung im Klang","heading":"Das Geheimnis guter Besetzungen: Frequenz + Rolle","body":"Wenn 80 Personen im Sinfonieorchester oder 5 Musiker einer Rockband gleichzeitig spielen, muss jedes Instrument seinen eigenen <strong>Frequenzbereich</strong> (Tiefen, Mitten, Höhen) und seine eigene <strong>rhythmische oder harmonische Aufgabe</strong> übernehmen. Genau danach sind historisch alle großen Besetzungen gewachsen."},"items":[{"name":"Das Sinfonieorchester (ca. 70–100 Musiker)","icon":"inst-orchestra","tag":"4 klassische Gruppen","tagClass":"tag-peach","range":"Kontra-Bass bis Piccolo-Höhe (ca. 29 Hz – > 4 kHz)","tuning":"Einheits-Kammerton a¹ = 440 bis 443 Hz","role":"Maximale Dynamik- & Klangfarbenpalette","earTip":"Breiter, tragender Streicher-Teppich als Basis, darüber gezielte Holzbläser-Farben und glanzvolle Blech-Höhepunkte.","desc":"Warum sitzen im Orchester über 50 Streicher neben nur je 2–4 Holz- und Blechbläsern? Weil eine einzige Trompete oder Posaune lauter schmettert als viele Violinen zusammen! Die großen Streichergruppen bilden das weiche, flächendeckende <em>Fundament</em>, während die individuell gefärbten Holzbläser Akzente setzen, das Blech glanzvolle Höhepunkte türmt und Pauke/Schlagwerk rhythmische Dramatik liefern.","demos":[{"label":"Streicher-Teppich + Blech-Fanfare","ensembleKey":"ens-orchestra"}]},{"name":"Kammermusik (Streichquartett & Bläserquintett)","icon":"inst-quartet","tag":"Solistische Transparenz","tagClass":"tag-sage","range":"4 bis 5 gleichberechtigte Stimmen","tuning":"Reine Intonation im Zusammenspiel","role":"Feines Wechselgespräch wie im Chorsatz","earTip":"Jede einzelne Stimme bleibt glasklar verfolgbar – wie ein Gespräch unter vier gleichberechtigten Personen.","desc":"Im klassischen <strong>Streichquartett</strong> (2 Violinen, Viola, Cello) bilden die vier Instrumente exakt das Gegenstück zum vierstimmigen SATB-Chor: homogen im Klang, maximal durchsichtig und beweglich. Im <strong>Bläserquintett</strong> (Flöte, Oboe, Klarinette, Fagott + Waldhorn!) reizt genau das Gegenteil: fünf völlig unterschiedliche Klangfarben verschmelzen durch das vermittelnde Horn.","demos":[{"label":"Streichquartett (4 Stimmen bauen auf)","ensembleKey":"ens-quartet"}]},{"name":"Bigband & Jazz-Combo","icon":"inst-bigband","tag":"Rhythmusgruppe vs. Horn-Section","tagClass":"tag-lilac","range":"Komplette Jazz-Satztechnik (Block-Voicings)","tuning":"Swing-Phrasierung & Call-and-Response","role":"Antrieb durch Walking Bass/Drums + Bläser-Riffs","earTip":"Durchlaufender Swing-Puls von Becken & Walking Bass unter präzisen, synkopierten Bläser-Einwürfen.","desc":"Eine klassische Bigband teilt sich klar auf: Die <strong>Rhythmusgruppe</strong> (Schlagzeug, Kontra-/E-Bass, Piano, Gitarre) liefert durchgehend Puls, Harmoniegerüst und Swing. Gegenüber steht die <strong>Horn-Section</strong> aus bis zu 5 Saxophonen, 4 Posaunen und 4 Trompeten, die sich in vollen, reibungsreichen Jazz-Akkorden (<em>Drop-2-Voicings</em>) musikalische Bälle zuwerfen.","demos":[{"label":"Bigband (Walking Bass + Horn-Section)","ensembleKey":"ens-bigband"}]},{"name":"Moderne Pop-, Rock- & Funkband","icon":"inst-rockband","tag":"Kompakte Rollenverteilung","tagClass":"tag-peach","range":"Sub-Fundament bis Präsenz-Vokalbereich","tuning":"Tightes Timing zwischen Kick & Bass","role":"Groove, eingängige Hooks & Gesangsfokus","earTip":"Kick & E-Bass schweißen den Boden zusammen, Snare markiert 2 & 4, Tasten/Gitarren füllen die Mitten mit Raum für Gesang.","desc":"<strong>Bassdrum + E-Bass (oder 808)</strong> teilen sich den Bassbereich (40–250 Hz) als gemeinsamer Motor. <strong>Snare & Hi-Hat</strong> spannen das rhythmische Netz. <strong>Gitarren, Klavier oder Synths</strong> besetzen den warmen Mittelbereich (300 Hz – 3 kHz) – und halten sich bei der Strophe oft zurück, um dem <strong>Gesang</strong> in der Präsenz-Mitte (1–4 kHz) Luft zu lassen.","demos":[{"label":"Band-Groove (Drums + Bass + Piano)","ensembleKey":"ens-rockband"}]},{"name":"Chor & Vokalensemble (SATB)","icon":"inst-choir-ensemble","tag":"Stimmen als Instrument","tagClass":"tag-lilac","range":"Bass E bis Sopran c³ (SATB)","tuning":"Flexible reine Intonation ohne feste Tasten","role":"Reine Akkordverschmelzung, Text & menschliche Wärme","earTip":"Nahtlose Verschmelzung von Sopran, Alt, Tenor und Bass – im A-cappella-Klang oft reiner und strahlender als Tasteninstrumente.","desc":"Ein gemischter Chor teilt sich wie ein Streichquartett in vier Lagen (<strong>Sopran, Alt, Tenor, Bass</strong>). Weil menschliche Stimmen Tonhöhen stufenlos angleichen können, rasten reine Terzen und Quinten schwebungsfrei ein – ein Effekt, den man besonders im Barbershop- und A-cappella-Gesang hört.","demos":[{"label":"SATB-Chor (Bass → Sopran)","ensembleKey":"ens-choir"}]}],"extraBox":{"heading":"Goldene Regeln für transparentes Zusammenspiel","facts":[{"title":"Jeder bekommt sein Frequenz-Stockwerk","text":"Spielen Bass, linke Klavierhand und Posaune gleichzeitig tiefe Akkorde unter 150 Hz, entsteht sofort Klangbrei. Gute Arrangements verteilen tief, mittel und hoch sauber."},{"title":"Frage und Antwort (Call & Response)","text":"Statt dass alle gleichzeitig spielen, wechseln sich Gruppen ab: Singt die Melodie, ruhen die Bläser – in der Gesangspause antwortet das Riff."},{"title":"Bühnen- & Stereo-Staffelung","text":"Im Konzertsaal sitzen leise Streicher vorn und lautes Blech/Schlagwerk hinten; im Studio verteilt das Stereo-Panorama Instrumente nach links, Mitte und rechts."}]},"toolLinks":[{"type":"ref","target":"vocals"},{"type":"ref","target":"arranging"}]}};
const MODES_ENCYCLOPEDIA = [{"id":"lydian","name":"Lydisch","family":"major","familyLabel":"Dur-Familie","brightness":"1 / 7 • Strahlend-schwebend","badgeClass":"badge-peach","rootLabel":"C","stammton":"4. Stufe der Stammtonreihe (wie C-Dur ab F)","formula":"1 · 2 · 3 · ♯4 · 5 · 6 · 7","steps":"G – G – G – H – G – G – H","charNote":"Übermäßige Quarte (♯4, z. B. fis über C)","vamp":"I – II (C – D)","desc":"Der hellste aller sieben diatonischen Modi. Weil die ♯4 den kritischen „Avoid-Note“-Halbton über der Dur-Terz vermeidet, klingt Lydisch schwebend, traumhaft und grenzenlos – ganz ohne Erdungsschwere.","usage":"<strong>Musikalische Funktion:</strong> Ideal für Filmmusik, Staunen und Sci-Fi (John Williams <em>E.T.</em>, das Titelthema der <em>Simpsons</em>, Danny Elfman), virtuosen Rock (Joe Satriani, Steve Vai) sowie im Jazz über stehende Maj7(♯11)-Akkorde.","notes":"C4,D4,E4,F#4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["D3","F#4","A4"]]},{"id":"ionian","name":"Ionisch (Dur)","family":"major","familyLabel":"Dur-Familie","brightness":"2 / 7 • Ausgewogen-offen","badgeClass":"badge-sage","rootLabel":"C","stammton":"1. Stufe der Stammtonreihe (C-Dur)","formula":"1 · 2 · 3 · 4 · 5 · 6 · 7","steps":"G – G – H – G – G – G – H","charNote":"Reine Quarte (4) + Leitton (große Septime, 7 → 1)","vamp":"I – IV – V – I","desc":"Unser klassisches Dur. Der Tritonus zwischen 4. und 7. Stufe löst sich sauber in Grundton und Terz auf – dadurch entsteht klares „Zuhause“-Gefühl, Stabilität und Zielstrebigkeit.","usage":"<strong>Musikalische Funktion:</strong> Das Rückgrat der abendländischen Funktionsharmonik, klassischer Sinfonik, Pop-Hymnen und Kinderlieder. Immer wenn Musik ein eindeutiges tonales Zentrum und freudige Auflösung sucht.","notes":"C4,D4,E4,F4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["F3","A4","C5"],["G3","B4","D5"],["C3","E4","G4"]]},{"id":"mixolydian","name":"Mixolydisch","family":"major","familyLabel":"Dur-Familie","brightness":"3 / 7 • Erdig-treibend","badgeClass":"badge-peach","rootLabel":"C","stammton":"5. Stufe der Stammtonreihe (wie C-Dur ab G)","formula":"1 · 2 · 3 · 4 · 5 · 6 · ♭7","steps":"G – G – H – G – G – H – G","charNote":"Kleine Septime (♭7, z. B. b über C)","vamp":"I – ♭VII (C – B)","desc":"Ein Dur-Modus, dem der klassische aufwärts ziehende Leitton fehlt. Stattdessen bringt die kleine Septime ♭7 entspannten Blues-, Rock- und Groove-Charakter mit Vorwärtsdrang.","usage":"<strong>Musikalische Funktion:</strong> Dominierender Modus in Classic Rock, Funk, Folk und Reggae (Beatles <em>Norwegian Wood</em>, AC/DC, Deep Purple) und Pflicht-Skala im Jazz über Dominantseptakkorde (V7).","notes":"C4,D4,E4,F4,G4,A4,Bb4,C5","vampChords":[["C3","E4","G4"],["Bb3","D4","F4"]]},{"id":"dorian","name":"Dorisch","family":"minor","familyLabel":"Moll-Familie","brightness":"4 / 7 • Samtig-groovy","badgeClass":"badge-lilac","rootLabel":"C","stammton":"2. Stufe der Stammtonreihe (wie C-Dur ab D)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · ♭7","steps":"G – H – G – G – G – H – G","charNote":"Große Sexte im Moll-Gewand (♮6, z. B. a über C)","vamp":"i – IV (Cm – F)","desc":"Die Balance-Mitte aller Kirchentonarten: Moll-Terz und kleine Septime treffen auf die aufgehellte große Sexte (♮6). Weder traurig-schwer noch kitschig – kühl, stilvoll und tanzbar.","usage":"<strong>Musikalische Funktion:</strong> Der unangefochtene Favorit für Funk, Soul, Modal-Jazz und Progressive Rock (Miles Davis <em>So What</em>, Santana <em>Oye Como Va</em>, Daft Punk <em>Get Lucky</em>, Pink Floyd) sowie keltische Folk-Balladen.","notes":"C4,D4,Eb4,F4,G4,A4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["F3","A4","C5"]]},{"id":"aeolian","name":"Äolisch (Natürliches Moll)","family":"minor","familyLabel":"Moll-Familie","brightness":"5 / 7 • Ernst-melancholisch","badgeClass":"badge-sage","rootLabel":"C","stammton":"6. Stufe der Stammtonreihe (wie C-Dur ab A)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"G – H – G – G – H – G – G","charNote":"Kleine Sexte (♭6, z. B. as) + kleine Septime (♭7)","vamp":"i – ♭VI – ♭VII (Cm – As – B)","desc":"Unser natürliches Moll. Durch die abgedunkelte kleine Sexte (♭6) über der Quinte entsteht sofort Weite, Pathos, Sehnsucht oder epische Nachdenklichkeit.","usage":"<strong>Musikalische Funktion:</strong> Allgegenwärtig in Rockballaden, Pop-Mollstücken (Adele, <em>All Along the Watchtower</em>), R&B und dramatischer Filmmusik. Im Gegensatz zu Dorisch zieht ♭6 gefühlvoll abwärts zur Quinte.","notes":"C4,D4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Ab3","C4","Eb4"],["Bb3","D4","F4"]]},{"id":"phrygian","name":"Phrygisch","family":"minor","familyLabel":"Moll-Familie","brightness":"6 / 7 • Düster-exotisch","badgeClass":"badge-lilac","rootLabel":"C","stammton":"3. Stufe der Stammtonreihe (wie C-Dur ab E)","formula":"1 · ♭2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"H – G – G – G – H – G – G","charNote":"Kleine Sekunde direkt am Anfang (♭2, z. B. des → c)","vamp":"i – ♭II (Cm – Des)","desc":"Ein Halbtonschritt direkt über dem Grundton sorgt für sofortige Spannung, Geheimnis und spanisch-orientalisches Temperament. Die ♭2 fällt magnetisch in den Grundton zurück.","usage":"<strong>Musikalische Funktion:</strong> Herzstück von Flamenco (dort oft mit Dur-Terz als <em>Phrygisch-Dominant</em>), Heavy Metal / Djent (Metallica), Dark-Trap-Beats und spannungsreichen Film-Thrillern.","notes":"C4,Db4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Db3","F4","Ab4"]]},{"id":"locrian","name":"Lokrisch","family":"minor","familyLabel":"Moll-Familie","brightness":"7 / 7 • Vermindert-instabil","badgeClass":"badge-lilac","rootLabel":"C","stammton":"7. Stufe der Stammtonreihe (wie C-Dur ab H)","formula":"1 · ♭2 · ♭3 · 4 · ♭5 · ♭6 · ♭7","steps":"H – G – G – H – G – G – G","charNote":"Verminderte Quinte (♭5, z. B. ges) + ♭2","vamp":"iø7 – ♭II (Cm7♭5 – Des)","desc":"Der einzige diatonische Modus ohne reine Quinte über dem Grundton. Statt Ruhe bildet der Grundakkord einen verminderten Dreiklang / halbverminderten m7♭5-Klang voller Reibung.","usage":"<strong>Musikalische Funktion:</strong> Selten als komplettes Song-Fundament (z. B. Björk <em>Army of Me</em>-Anklänge, Prog-Metal), dafür im Jazz das unverzichtbare Werkzeug über Halbvermindert (iiø7 in Moll-II-V-I-Kadenzen) und in Horror-/Suspense-Scores.","notes":"C4,Db4,Eb4,F4,Gb4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","Gb4","Bb4"],["Db3","F4","Ab4"]]},{"id":"harmonic-minor","name":"Harmonisch Moll (Praxis-Ergänzung)","family":"variant","familyLabel":"Moll-Variante","brightness":"Spannung • Klassik, Neo-Klassik & Orient","badgeClass":"badge-peach","rootLabel":"C","stammton":"Abgeleitet von Äolisch mit erhöhter 7. Stufe","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · 7","steps":"G – H – G – G – H – 1½ – H","charNote":"Leitton (große Septime, 7) + übermäßige Sekunde (♭6 → 7, 3 HS!)","vamp":"i – V7 (Cm – G7)","desc":"Verbindet die ernste ♭6 von Äolisch mit dem echten Dur-Leitton (7). Dazwischen klafft der berühmte anderthalb-Ton-Schritt (Hiatus ♭6–7), der sofort dramatisch oder barock-orientalisch klingt.","usage":"<strong>Musikalische Funktion:</strong> Schafft erst die echte Dur-Dominante V7 in Moll-Tonarten (Bach, Mozart, Tango, Neo-Classical Shredding wie Yngwie Malmsteen). Ihre 5. Stufe ergibt <em>Phrygisch-Dominant</em>.","notes":"C4,D4,Eb4,F4,G4,Ab4,B4,C5","vampChords":[["C3","Eb4","G4"],["G3","B4","D5","F5"]]},{"id":"melodic-minor","name":"Melodisch Moll (Jazz Minor)","family":"variant","familyLabel":"Moll-Variante","brightness":"Modern • Film-Noir, Jazz & Fusion","badgeClass":"badge-sage","rootLabel":"C","stammton":"Wie Dur, nur mit kleiner Terz (♭3) statt großer","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · 7","steps":"G – H – G – G – G – G – H","charNote":"♭3 kombiniert mit aufgehellter ♮6 und Leitton 7","vamp":"imMaj7 – IV7 (CmMaj7 – F7)","desc":"Klassisch wurde beim Aufwärtssingen sowohl die 6. als auch die 7. Stufe erhöht, um den Hiatus zu glätten (abwärts dann wieder natürlich). Im Jazz nutzt man diese Skala in beide Richtungen als eigenständige Klangwelt.","usage":"<strong>Musikalische Funktion:</strong> Der edel-geheimnisvolle „Detektiv-/Film-Noir“-Klang (imMaj7) und Mutter vieler Modern-Jazz-Modi wie Lydisch-Dominant (4. Stufe) oder Alterierter Skala (7. Stufe).","notes":"C4,D4,Eb4,F4,G4,A4,B4,C5","vampChords":[["C3","Eb4","G4","B4"],["F3","A4","C5","Eb5"]]}];
const KEYS_CIRCLE_DATA = [{"id":"key-0","group":"neutral","sigBadge":"0 Vorzeichen","majorName":"C-Dur","minorName":"a-Moll","rootMidi":60,"minorMidi":57,"accidentalList":"Keine Kreuz- oder Be-Vorzeichen (nur Stammtöne)","chords":"I C · ii Dm · iii Em · IV F · V G · vi Am · vii° H°","instrumentTip":"Standard-Einstieg auf Klavier, Blockflöte & für Gesangs-Übungen"},{"id":"key-1s","group":"sharp","sigBadge":"1 ♯","majorName":"G-Dur","minorName":"e-Moll","rootMidi":55,"minorMidi":52,"accidentalList":"1♯: fis (Leitton zu G)","chords":"I G · ii Am · iii Hm · IV C · V D · vi Em · vii° Fis°","instrumentTip":"Sehr beliebt bei Streichern (leere G/D/A/E-Saiten) & Akustikgitarre"},{"id":"key-2s","group":"sharp","sigBadge":"2 ♯","majorName":"D-Dur","minorName":"h-Moll","rootMidi":62,"minorMidi":59,"accidentalList":"2♯: fis, cis","chords":"I D · ii Em · iii Fism · IV G · V A · vi Hm · vii° Cis°","instrumentTip":"Brillante Orchester-Festtonart (Trompeten in D, Violine, Cello)"},{"id":"key-3s","group":"sharp","sigBadge":"3 ♯","majorName":"A-Dur","minorName":"fis-Moll","rootMidi":57,"minorMidi":54,"accidentalList":"3♯: fis, cis, gis","chords":"I A · ii Hm · iii Cism · IV D · V E · vi Fism · vii° Gis°","instrumentTip":"Offen, warm & brillant auf Gitarre und Streichinstrumenten"},{"id":"key-4s","group":"sharp","sigBadge":"4 ♯","majorName":"E-Dur","minorName":"cis-Moll","rootMidi":64,"minorMidi":61,"accidentalList":"4♯: fis, cis, gis, dis","chords":"I E · ii Fism · iii Gism · IV A · V H · vi Cism · vii° Dis°","instrumentTip":"Klassische E-Gitarren-, Blues- & Rock-Tonart (leere tiefe E-Saite)"},{"id":"key-5s","group":"sharp","sigBadge":"5 ♯ / 7 ♭","majorName":"H-Dur (= Ces-Dur)","minorName":"gis-Moll (= as-Moll)","rootMidi":59,"minorMidi":56,"accidentalList":"5♯: fis, cis, gis, dis, ais (enharmonisch: Ces-Dur mit 7♭)","chords":"I H · ii Cism · iii Dism · IV E · V Fis · vi Gism · vii° Ais°","instrumentTip":"Liegt durch alle 5 schwarzen Tasten erstaunlich bequem unter den Fingern am Klavier"},{"id":"key-6","group":"sharp","sigBadge":"6 ♯ / 6 ♭","majorName":"Fis-Dur / Ges-Dur","minorName":"dis-Moll / es-Moll","rootMidi":54,"minorMidi":51,"accidentalList":"6♯ (fis, cis, gis, dis, ais, eis) oder 6♭ (b, es, as, des, ges, ces)","chords":"I Fis/Ges · ii Gism/Asm · iii Aism/Bm · IV H/Ces · V Cis/Des · vi Dism/Esm · vii° Eis°/F°","instrumentTip":"Die Gegenüberstellung zu C-Dur im Zirkel (Tritonus-Pol!). Enharmonischer Brückenpunkt"},{"id":"key-5f","group":"flat","sigBadge":"5 ♭ / 7 ♯","majorName":"Des-Dur (= Cis-Dur)","minorName":"b-Moll (= ais-Moll)","rootMidi":61,"minorMidi":58,"accidentalList":"5♭: b, es, as, des, ges (enharmonisch: Cis-Dur mit 7♯)","chords":"I Des · ii Esm · iii Fm · IV Ges · V As · vi Bm · vii° C°","instrumentTip":"Beliebte romantische Klavier-, Soul- & Jazzballaden-Tonart (samtig durch schwarze Tasten)"},{"id":"key-4f","group":"flat","sigBadge":"4 ♭","majorName":"As-Dur","minorName":"f-Moll","rootMidi":56,"minorMidi":53,"accidentalList":"4♭: b, es, as, des","chords":"I As · ii Bm · iii Cm · IV Des · V Es · vi Fm · vii° G°","instrumentTip":"Sehr häufig in Jazz-Standards, Blasorchestern & Pop-Balladen"},{"id":"key-3f","group":"flat","sigBadge":"3 ♭","majorName":"Es-Dur","minorName":"c-Moll","rootMidi":63,"minorMidi":60,"accidentalList":"3♭: b, es, as","chords":"I Es · ii Fm · iii Gm · IV As · V B · vi Cm · vii° D°","instrumentTip":"Helden-Tonart (Beethoven Eroica), Heimat für Altsaxophon & B-/Es-Bläser"},{"id":"key-2f","group":"flat","sigBadge":"2 ♭","majorName":"B-Dur","minorName":"g-Moll","rootMidi":58,"minorMidi":55,"accidentalList":"2♭: b, es","chords":"I B · ii Cm · iii Dm · IV Es · V F · vi Gm · vii° A°","instrumentTip":"Die Parade-Tonart für Jazz, Bigband, Blaskapelle & B-Trompete/Klarinette"},{"id":"key-1f","group":"flat","sigBadge":"1 ♭","majorName":"F-Dur","minorName":"d-Moll","rootMidi":53,"minorMidi":62,"accidentalList":"1♭: b (aus h wird b)","chords":"I F · ii Gm · iii Am · IV B · V C · vi Dm · vii° E°","instrumentTip":"Warm-pastoraler Klang; Wohlfühltonart für Hörner, Flöten & Chöre"}];
registerKnowledgeBundle("de",{"data":{"intervalEncyclopedia":INTERVAL_ENCYCLOPEDIA,"cadenceEncyclopedia":CADENCE_ENCYCLOPEDIA,"chordsEncyclopedia":CHORDS_ENCYCLOPEDIA,"chordsReferenceCopy":CHORDS_REFERENCE_COPY_DE,"productionReferenceCopy":PRODUCTION_REFERENCE_COPY_DE,"melodyReferenceCopy":MELODY_REFERENCE_COPY_DE,"counterpointReferenceCopy":COUNTERPOINT_REFERENCE_COPY_DE,"intonationReferenceCopy":INTONATION_REFERENCE_COPY_DE,"tablatureReferenceCopy":TABLATURE_REFERENCE_COPY_DE,"solfegeSteps":SOLFEGE_STEPS,"solfegeStepsMinor":SOLFEGE_STEPS_MINOR,"knowledgeArticles":KNOWLEDGE_ARTICLES,"physicsWaveExplanations":PHYSICS_WAVE_EXPLANATIONS,"physicsOvertones":PHYSICS_OVERTONES,"categoryHelpGuides":CATEGORY_HELP_GUIDES,"rhythmInstruments":RHYTHM_INSTRUMENTS_DATA,"instrumentModules":INSTRUMENT_MODULES_DATA,"modesEncyclopedia":MODES_ENCYCLOPEDIA,"keysCircleData":KEYS_CIRCLE_DATA},"renderers":{"arranging":function() {

  return `
    <!-- 1. Was ist Arrangieren? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Was ist Arrangieren?</span>
        <span class="k-ratio-chip">Skizze → Gesamtwerk</span>
      </div>
      <h4>Die Kunst, aus einer Idee ein klangvolles Erlebnis zu bauen</h4>
      <p>
        Wenn die <strong>Komposition</strong> der Grundriss eines Songs ist (also Melodie, Grundakkorde und Text auf einem einfachen Blatt), dann ist das <strong>Arrangement</strong> die gesamte Architektur, Raumgestaltung, Beleuchtung und Farbgebung: <em>Wer spielt wann was, in welcher Oktave, mit welcher Rhythmik, Dynamik und Klangfarbe?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Besetzung &amp; Instrumentation</strong>
          Welche Instrumente oder Stimmen übernehmen Melodie, Bass, Harmonie-Polster und Rhythmus – und wie kombinieren sich ihre Klangfarben (Timbres)?
        </div>
        <div class="physics-fact-item">
          <strong>Form &amp; Spannungsbogen</strong>
          Wie wächst ein Stück vom intimen Intro über Strophe und Pre-Chorus bis zum großen Refrain, zur Bridge und zum Schluss?
        </div>
        <div class="physics-fact-item">
          <strong>Register &amp; Voicing</strong>
          Wie verteilt man Töne vom tiefen Bass bis in die glitzernden Höhen über das Frequenzspektrum, damit jedes Instrument Luft zum Atmen hat?
        </div>
        <div class="physics-fact-item">
          <strong>Dialog, Textur &amp; Pausen</strong>
          Wann spielen alle gemeinsam (<em>Tutti</em>), wann antwortet ein einzelnes Instrument in den Gesangspausen, und wann erzeugt Stille Gänsehaut?
        </div>
      </div>
    </article>

    <!-- 2. Wozu dient ein Arrangement – und wofür benutzt man es? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Zweck &amp; Einsatzgebiete</span>
        <span class="k-ratio-chip">Warum man arrangiert</span>
      </div>
      <h4>Wozu dient ein Arrangement – und wofür benutzt man es in der Musik?</h4>
      <p>
        Ein und dasselbe Lied mit exakt denselben vier Akkorden kann als <strong>zerbrechliche Klavier-Ballade</strong>, als <strong>treibender Funk-Track</strong>, als <strong>vierstimmiger A-cappella-Chorsatz</strong> oder als <strong>episches Filmmusik-Orchester</strong> erklingen. Erst das Arrangement entscheidet über Stil, Emotion und Wirkung:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Fokus lenken &amp; Platz für die Hauptbotschaft schaffen:</strong> Das menschliche Gehör kann maximal <strong>2 bis 3 gleichzeitige musikalische Ebenen</strong> bewusst verfolgen. Ein gutes Arrangement räumt der Hauptmelodie (oder dem Gesang) den Platz in der Mitte frei, statt sie unter zehn konkurrierenden Spuren zu begraben.
        </li>
        <li>
          <strong>2. Emotionen &amp; Genre-Charakter übersetzen:</strong> Warme Streicher-Flächen schaffen Weite und Sehnsucht, kurze Bläser-Einwürfe (<em>Brass Stabs</em>) sorgen für Punch, gezupfte Akustikgitarre für intime Nähe.
        </li>
        <li>
          <strong>3. Hör-Ermüdung verhindern (Das „Zwiebel-Prinzip“):</strong> Würden alle Instrumente von Sekunde 1 bis zum Ende durchgehend spielen, wäre das Ohr nach 30 Sekunden satt. Arrangieren heißt: Schichten gezielt auf- und wieder abbauen, damit Strophe 2 oder der letzte Refrain noch überraschen können.
        </li>
        <li>
          <strong>4. Musik auf konkrete Besetzungen maßschneidern:</strong> Ob Schulband, Streichquartett, Chor (SATB), Big Band, Orchester oder Solo-Gitarre – beim Arrangieren überträgt man einen Song genau auf die vorhandenen Instrumente, ihre Tonumfänge und die Stärken der Mitspielenden.
        </li>
        <li>
          <strong>5. Übergänge &amp; musikalischen „Klebstoff“ gestalten:</strong> Auftakte, Drum-Fills, Bass-Aufgänge, Steigerungen (<em>Crescendo / Swells</em>) oder plötzliche Stopps (<em>Breaks</em>) verbinden Strophe und Refrain so organisch, dass jeder Wechsel zwingend wirkt.
        </li>
      </ul>
    </article>

    <!-- 3. Die 4 musikalischen Rollen (Schichten-Modell) -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Das 4-Schichten-Modell</span>
        <span class="k-ratio-chip">Rollenverteilung</span>
      </div>
      <h4>Die 4 Bausteine jedes durchsichtigen Arrangements</h4>
      <p>
        Egal ob Pop-Produktion, Jazz-Combo oder Sinfonieorchester – fast jedes gelungene Arrangement verteilt seine Instrumente auf <strong>vier klar getrennte Aufgabenbereiche</strong>:
      </p>
      <ul class="k-physics-list">
        <li><strong>1. Lead / Fokus (Vordergrund):</strong> Gesang oder Soloinstrument. Trägt die Melodie und die emotionale Führung. Alles andere dient dieser Linie.</li>
        <li><strong>2. Fundament (Bass &amp; Groove):</strong> Bass (E-Bass, Kontrabass, Tuba, linke Klavierhand) und Schlagzeug/Percussion verschmelzen zum rhythmischen und harmonischen Boden. Der Bass bestimmt dabei über den tiefsten Ton, wie wir den gesamten Akkord darüber wahrnehmen!</li>
        <li><strong>3. Harmonie-Polster (Pad &amp; Comping):</strong> Gehaltene Streicher, Chöre, Orgel/Synth-Pads oder rhythmisches Gitarren-/Klavier-Comping füllen die harmonische Wärme in der Mittellage.</li>
        <li><strong>4. Gegenmelodie, Schmuck &amp; „Ear Candy“ (Fills &amp; Counterpoint):</strong> Kleine Melodie-Antworten, hohe Glanzpunkte oder Einwürfe – fast immer genau dort platziert, wo die Hauptmelodie gerade Luft holt.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Nackte Skizze (nur Melodie &amp; Grundton)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Ausarrangiert (Groove + Bass + Polster + Fill)</button>
      </div>
    </article>

    <!-- 4. Register, Voicing & Frequenz-Architektur -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Register &amp; Voicings</span>
        <span class="k-ratio-chip">Klarheit statt Matsch</span>
      </div>
      <h4>Warum manche Arrangements glasklar klingen – und andere „matschig“</h4>
      <p>
        Der häufigste Anfängerfehler beim Arrangieren: Klavier, Gitarre und Streicher spielen alle gleichzeitig volle Akkorde in exakt derselben mittleren Oktave (<code>C3–C4</code>). Die Obertöne überlagern sich und verdecken die Stimme.
      </p>
      <ul class="k-physics-list">
        <li><strong>Die Oberton-Regel (Unten weit, oben eng):</strong> Im tiefen Register unterhalb von <code>C3</code> fallen eng benachbarte Töne für unser Ohr in dieselbe Frequenzgruppe (kritische Bandbreite). Enge Terzen oder Sekunden im Bass klingen sofort trüb und dröhnend (<em>Low-Interval-Limit</em>). Deshalb gehören in den Keller nur <strong>Grundtöne, Oktaven und Quinten</strong> – während Terzen, Septimen und Optionstöne (<code>9, 11, 13</code>) in der Mittellage und Höhe strahlen!</li>
        <li><strong>Enge Lage (Close Voicing) vs. Weite Lage (Open / Drop-2 Voicing):</strong> Setzt man bei einem engen Vierklang den zweithöchsten Ton eine Oktave tiefer (<em>Drop-2</em>), öffnet sich der Akkord sofort breit, warm und durchsichtig für Bläser-, Streicher- oder Chorsätze.</li>
        <li><strong>Rhythmische Arbeitsteilung:</strong> Spielen zwei Instrumente im ähnlichen Register, sollten sie sich rhythmisch ergänzen – z. B. hält das Streicher-Pad ruhige ganze Noten, während die Akustikgitarre kurze Sechzehntel-Akzente setzt.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Matschig: Enge Terzen tief im Bass</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Glasklar: Offenes Studio-Voicing (unten weit, oben farbig)</button>
      </div>
    </article>

    <!-- 5. Dramaturgie, Dialog & Kontrapunkt -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Spannung &amp; Dialog</span>
        <span class="k-ratio-chip">Call &amp; Response • Drop</span>
      </div>
      <h4>Wie man einen Song über 3–4 Minuten lebendig hält</h4>
      <ul class="article-steps-list">
        <li>
          <strong>Call &amp; Response (Frage &amp; Antwort):</strong> Wenn der Gesang am Ende einer Zeile zwei Schläge Pause hat, antwortet genau in dieser Lücke ein kleines Bläser-, Gitarren- oder Klavier-Motiv. Statt gegeneinander anzuspielen, führen die Instrumente ein Gespräch.
        </li>
        <li>
          <strong>Gegenläufige Stimmführung (Kontrapunkt / Countermelody):</strong> Eine gute Nebenstimme läuft nicht stur parallel zur Hauptmelodie, sondern bewegt sich <em>entgegengesetzt</em> (steigt die Melodie, sinkt die Gegenstimme) oder hält ruhige Töne, während die Melodie springt.
        </li>
        <li>
          <strong>Kraft durch Weglassen (Das „Drop“-Prinzip):</strong> Der wirkungsvollste Moment eines Arrangements entsteht oft nicht durch <em>mehr</em> Instrumente, sondern durch plötzliches <strong>Ausdünnen</strong> – etwa wenn zu Beginn von Strophe 2 oder vor dem letzten Refrain plötzlich nur noch Bass und Gesang übrig bleiben, bevor die Band wieder voll einsteigt.
        </li>
        <li>
          <strong>Register-Öffnung im Refrain:</strong> Wenn im Refrain der Bass eine Oktave tiefer geht und gleichzeitig eine hohe Oktav-Stimme oder helle Becken hinzukommen, weitet sich das Klangbild wie ein Panorama.
        </li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Call &amp; Response (Melodie ruft, Begleitung antwortet)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Gegenläufiger Kontrapunkt (Stimmen öffnen sich)</button>
      </div>
    </article>

    <!-- 6. Reharmonisation & 5-Punkte-Praxischeck -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Reharmonisation &amp; Praxis-Check</span>
        <span class="k-ratio-chip">Neues Licht auf gleiche Töne</span>
      </div>
      <h4>Dieselbe Melodie in völlig neuem harmonischem Kleid</h4>
      <p>
        Eines der mächtigsten Werkzeuge beim Arrangieren ist die <strong>Reharmonisation</strong>: Die Melodie bleibt Ton für Ton identisch, aber man tauscht die Akkorde darunter aus – z. B. ersetzt man ein schlichtes <code>C-Dur (I)</code> durch ein warmes <code>Fmaj7 (IVmaj7)</code>, ein wehmütiges <code>f-Moll6 (iv6)</code> oder <code>a-Moll9 (vi9)</code>. Sofort erzählt dieselbe Melodie eine andere emotionale Geschichte.
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Melodie (E–D–C) über schlichtem Dur (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Exakt gleiche Melodie cineastisch reharmonisiert</button>
      </div>
      <div class="k-meta-box">
        <div><strong>Die 5-Fragen-Checkliste für jedes eigene Arrangement:</strong></div>
        <div>1. <strong>Wer hat gerade das Wort?</strong> Zu jedem Zeitpunkt sollte maximal <em>ein</em> Element im vollen Rampenlicht stehen.</div>
        <div>2. <strong>Wo sind die Atemlöcher?</strong> Platziere Fills und Gegenmelodien gezielt in die Pausen der Hauptmelodie.</div>
        <div>3. <strong>Ist der Tieftonbereich sauber?</strong> Unter <code>C3</code> keine engen Terzen schichten – dort regieren Grundton, Quinte und Oktave.</div>
        <div>4. <strong>Hört man den Unterschied zwischen Strophe und Refrain sofort?</strong> Nutze Kontraste in Registerhöhe, Rhythmik und Instrumentenanzahl.</div>
        <div>5. <strong>Der Stummschalt-Test (Mute-Test):</strong> Schalte eine Spur probeweise stumm. Fehlt dem Song nichts, war sie nur Füllmaterial – gib ihr eine klare Aufgabe oder lass sie mutig weg!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">Zu Orchester &amp; Bands →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">Zu Kadenzen &amp; Harmonien →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">Zu Physik &amp; Obertönen →</button>
      </div>
    </article>
  `;
},"circleOfFifthsTheory":function() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Die Grundidee</span>
        <span class="k-ratio-chip">Quinte 3:2 • 12 Zentren</span>
      </div>
      <h4>Was ist der Quintenzirkel – und warum schließt er sich zum Kreis?</h4>
      <p>
        Nach der Oktave (<code>2:1</code>) ist die <strong>reine Quinte (3:2)</strong> das engste akustische Verwandtschaftsverhältnis der Musik. Geht man von <strong>C</strong> aus Schritt für Schritt eine Quinte nach oben (<code>C → G → D → A → E → H → Fis…</code>), wird jedes Mal genau ein Ton um einen Halbton erhöht, um den neuen Leitton herzustellen – es kommt im Uhrzeigersinn je ein <strong>Kreuz (♯)</strong> hinzu. Geht man rückwärts in Quinten nach unten (gleichbedeutend mit Quarten nach oben: <code>C → F → B → Es → As → Des → Ges</code>), wird bei jedem Schritt ein Ton erniedrigt – es entsteht je ein <strong>Be (♭)</strong>.
      </p>
      <p>
        Nach je 6 Schritten in beide Richtungen treffen sich Kreuz- und B-Seite bei <strong>6 Uhr (Fis / Ges)</strong>, weil 6♯ und 6♭ in unserer gleichstufigen Stimmung exakt dieselben Tasten treffen. Nach 12 Quinten bist du wieder bei C (<strong>Enharmonische Verwechslung</strong>). Statt 12 isolierte Tonleitern auswendig zu lernen, erhältst du einen einzigen musikalischen Kompass!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Rechts herum (+1 ♯) • Quintschritt aufwärts</h5>
          <p><code>C → G → D → A → E → H → Fis</code><br>Der Klang öffnet und hellt sich auf. Merksatz Dur: <em>„Geh Du Alter Esel Hole Fisch“</em>. Reihenfolge der ♯: <code>fis – cis – gis – dis – ais – eis</code>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Links herum (+1 ♭) • Quartschritt aufwärts</h5>
          <p><code>C → F → B → Es → As → Des → Ges</code><br>Die Farbe wird weicher und entspannter. Merksatz Dur: <em>„Frische Brötchen Essen Asse Des Gesangs“</em>. Reihenfolge der ♭: <code>b – es – as – des – ges – ces</code>.</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. Bedienung &amp; Leselogik</span>
            <span class="k-ratio-chip">In 20 Sekunden lesen</span>
          </div>
          <h4>Wie liest und benutzt man den Quintenzirkel im Alltag?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Außenring = Dur, Innenring = Mollparallele:</strong> Jedes Tortenstück paart eine Dur-Tonart außen mit ihrer <strong>Mollparallele</strong> innen (<code>C / a</code>, <code>G / e</code>, <code>D / h</code>…). Beide teilen sich <em>exakt dieselben 7 Töne und Vorzeichen</em> – Moll ruht lediglich 3 Halbtöne tiefer (6. Stufe / <em>La</em>).</li>
          <li><strong>Der 1-Sekunden-Kreuz-Trick (♯):</strong> Nimm das <em>letzte Kreuz</em> in den Noten und gehe <strong>einen Halbton höher</strong> → schon hast du den Dur-Grundton (z. B. 2♯: <code>fis, cis</code> → eins über <code>cis</code> liegt <strong>D-Dur</strong>).</li>
          <li><strong>Der 1-Sekunden-Be-Trick (♭):</strong> Das <em>vorletzte Be</em> verrät direkt die Dur-Tonart! (z. B. 3♭: <code>b, es, as</code> → vorletztes ♭ = <strong>Es-Dur</strong>; nur <code>1♭ = F-Dur</code> merkt man sich einzeln).</li>
          <li><strong>Links, Mitte, Rechts wie eine Straßenkarte lesen:</strong> Dein gewählter Ausgangspunkt ist <code>I</code> (Tonika). Sein linker Nachbar ist immer die <strong>Subdominante (IV)</strong> und sein rechter Nachbar immer die <strong>Dominante (V)</strong>!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. Was es dir konkret bringt</span>
            <span class="k-ratio-chip">Der Praxis-Aha-Effekt</span>
          </div>
          <h4>Warum sich das Verständnis des Quintenzirkels sofort auszahlt</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. Alle 6 Song-Akkorde auf einen Blick</strong>
            Schau auf den markierten 3er-Nachbarblock oben im Rad: Deine Tonika plus linker und rechter Nachbar liefern sofort <strong>die sechs wichtigsten Akkorde der Tonart</strong> (außen <code>IV – I – V</code>, innen <code>ii – vi – iii</code>)! Unzählige Pop-, Rock-, Folk- und Filmstücke bewegen sich exakt in diesem Tortenblock.
          </div>
          <div class="physics-fact-item">
            <strong>2. Mühelos Transponieren &amp; Kapodaster nutzen</strong>
            Ist ein Song zu hoch zum Singen? Schiebe dein gesamtes 3er-Akkordpaket im Geist einfach ein oder zwei Felder weiter – die internen Beziehungen bleiben deckungsgleich (<code>C–G–Am–F</code> wird eins rechts zu <code>G–D–Em–C</code>, zwei links zu <code>B–F–Gm–Es</code>).
          </div>
          <div class="physics-fact-item">
            <strong>3. Natürliche Tonartwechsel (Modulation)</strong>
            Direkte Nachbarn im Zirkel teilen <strong>6 von 7 Tönen</strong> – ideal für unauffällige, fließende Übergänge in den Refrain oder die Bridge. Ein Sprung ans gegenüberliegende Zirkel-Ende (6 Schritte / Tritonus-Pol) sorgt dagegen für maximalen Kontrast-Effekt.
          </div>
          <div class="physics-fact-item">
            <strong>4. Gehörbildung &amp; Harmonie-Antizipation</strong>
            In berühmten Jazz- &amp; Pop-Ketten wie <code>iii – vi – ii – V – I</code> (<strong>Quintfallsequenz</strong>) wandern die Grundtöne Feld für Feld <em>gegen den Uhrzeigersinn</em> zur Tonika (<code>E → A → D → G → C</code>)! Dein Ohr lernt so die geometrische Schwerkraft von Akkordfolgen.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. Übungen &amp; Tricks</span>
            <span class="k-ratio-chip">Sofort ausprobieren</span>
          </div>
          <h4>4 effektive Praxis-Übungen mit dem Quintenzirkel</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Die „Nur C &amp; G“-Komfortzone sprengen:</strong> Übe ein neues Lick, eine Tonleiter oder Kadenz jeden Tag ein Zirkel-Feld weiter im Uhrzeigersinn (<code>C → G → D → A…</code>) oder durch die warmen Be-Tonarten (<code>F → B → Es → As</code>). Nach 12 Einheiten beherrschst du das gesamte Griffbrett oder alle Tasten.</li>
          <li><strong>Quintfall-Sog hören (<code>vi – ii – V7 – I</code>):</strong> Zähle gegen den Uhrzeigersinn zurück zur 12 Uhr: Jeder Akkord löst sich als Quinte abwärts in den nächsten auf – eines der stärksten Muster der Musikgeschichte.</li>
          <li><strong>Zwischendominante (V/V) verstehen:</strong> Willst du vor <code>G (V)</code> in C-Dur kurz strahlender nach rechts ziehen? Ein Abstecher ins rechte Nachbarfeld holt das <code>fis</code> herein und macht aus dem ruhigen <code>Dm (ii)</code> ein treibendes <code>D-Dur / D7</code> Richtung G!</li>
          <li><strong>Stimmungs-Kompass beim Songwriting:</strong> Schritte nach <strong>links (♭-Richtung)</strong> wirken weicher, ruhiger und erdender (Subdominante / IV), Schritte nach <strong>rechts (♯-Richtung)</strong> bringen Zug, Helligkeit und Vorwärtsdrang.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ Quintfall hören (Am–Dm–G7–C)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ Rechts-Schub hören (C–D (V/V)–G–C)</button>
        </div>
      </div>
    </details>
  `;
},"intervalNamingGuide":function() {
  const sym = k => (typeof formatIntervalSymbol === "function" ? formatIntervalSymbol(k) : k);
  const useGerman = typeof state !== "undefined" ? state?.profile?.intervalNotation !== "intl" : true;
  const activeSchemeLabel = useGerman ? "Aktiv: P / G / k" : "Aktiv: P / M / m";
  return `
    <details class="knowledge-card k-accordion" id="intervalNamingGuideAccordion" open>
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">Systematik &amp; Kürzel</span>
            <span class="k-ratio-chip">${activeSchemeLabel}</span>
          </div>
          <h4>Wie Intervalle benannt werden (Buchstabe + Zahl)</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <p>Jedes Intervall-Kürzel verrät dir zwei Dinge auf einmal: Die <strong>Zahl</strong> benennt den Schritt in der Tonleiter, der <strong>Buchstabe</strong> davor gibt die exakte Größe in Halbtönen an.</p>
        <ul class="k-physics-list">
          <li><strong>1. Die Zahl (<code>1</code>–<code>9</code>) zählt die Stammton-Schritte:</strong> Von <code>1</code> = Prime (selber Ton), <code>2</code> = Sekunde, <code>3</code> = Terz, <code>4</code> = Quarte, <code>5</code> = Quinte, <code>6</code> = Sexte, <code>7</code> = Septime, <code>8</code> = Oktave bis <code>9</code> = None.</li>
          <li><strong>2. Reine Intervalle (<code>P</code> = <em>Perfect</em>):</strong> <code>P1</code>, <code>P4</code>, <code>P5</code> und <code>P8</code> gibt es nur einmal – sie schwingen in einfachen Zahlenverhältnissen ohne „groß“ oder „klein“.</li>
          <li><strong>3. Große &amp; kleine Intervalle (<code>2</code>, <code>3</code>, <code>6</code>, <code>7</code>, <code>9</code>):</strong> Diese fünf Intervalle existieren jeweils in zwei Varianten mit genau <strong>1 Halbton Unterschied</strong>:<br>
            – <strong>Deutsch (<code>P / G / k</code>):</strong> großes <strong><code>G</code></strong> (<em>Groß</em>) für die weitere/hellere Form, kleines <strong><code>k</code></strong> (<em>klein</em>) für die einen Halbton engere Form (z. B. <code>G2</code> vs. <code>k2</code>, <code>G3</code> vs. <code>k3</code>).<br>
            – <strong>International (<code>P / M / m</code>):</strong> großes <strong><code>M</code></strong> (<em>Major</em>) vs. kleines <strong><code>m</code></strong> (<em>minor</em>) – hier entscheidet allein Groß- vs. Kleinschreibung über 1 Halbton und einen völlig anderen Charakter!</li>
          <li><strong>4. Tritonus (<code>TT</code>):</strong> Teilt die Oktave exakt bei <strong>6 Halbtönen</strong> zwischen <code>P4</code> und <code>P5</code> (übermäßige Quarte / verminderte Quinte).</li>
        </ul>
        <div class="k-meta-box">
          <div><strong>Aktive Schreibweise:</strong> Sekunde: <code>${sym("m2")}</code> (1 HT) vs. <code>${sym("M2")}</code> (2 HT) · Terz: <code>${sym("m3")}</code> (3 HT) vs. <code>${sym("M3")}</code> (4 HT)</div>
          <div><strong>Umschalten:</strong> In den <strong>App-Einstellungen → Musikalische Schreibweise → Intervall-Namensgebung</strong> kannst du jederzeit zwischen <strong>Deutsch (P / G / k)</strong> und <strong>International (P / M / m)</strong> wechseln.</div>
        </div>
      </div>
    </details>
  `;
},"keys":function(circleFilter = "all") {
  const keys = circleFilter === "all"
    ? KEYS_CIRCLE_DATA
    : circleFilter === "sharps-flats"
      ? KEYS_CIRCLE_DATA.filter(k => k.group === "sharp" || k.group === "flat")
      : KEYS_CIRCLE_DATA.filter(k => k.group === circleFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Fundament</span>
        <span class="k-ratio-chip">Tonalität &amp; Vorzeichen</span>
      </div>
      <h4>Tonleiter vs. Tonart: Was macht eine Tonart aus?</h4>
      <p>
        Eine <strong>Tonleiter</strong> ist die reine Sortierung von Tönen nach ihrer Tonhöhe (z. B. C–D–E–F–G–A–H–C). Eine <strong>Tonart</strong> beschreibt dagegen das gesamte <em>musikalische Beziehungsgeflecht</em> rund um ein Zentrum: Sie legt fest, welcher Ton unser Ruhepol (<strong>Grundton / Tonika</strong>) ist, ob das Geschlecht <strong>Dur</strong> (große Terz, hell-offen) oder <strong>Moll</strong> (kleine Terz, ernst-tief) trägt und welche Töne durch <strong>Vorzeichen</strong> dauerhaft erhöht (♯) oder erniedrigt (♭) werden.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Warum braucht es überhaupt Vorzeichen?</strong>
          Jede Dur-Tonleiter verlangt exakt dieselben Abstände: <code>G – G – H – G – G – G – H</code> (Halbtöne zwischen 3–4 und 7–8). Starten wir statt auf C auf <code>G</code>, sitzt der 7. Ton <code>F</code> einen Halbton zu tief – erst das Vorzeichen <code>Fis (♯)</code> stellt den echten Leitton her.
        </div>
        <div class="physics-fact-item">
          <strong>Generalvorzeichen vs. Versetzungszeichen</strong>
          <strong>Generalvorzeichen</strong> stehen direkt hinter dem Notenschlüssel und gelten fürs ganze Stück (bestimmen also die Tonart). Ein lokales <strong>Versetzungszeichen</strong> im Takt gilt nur für diesen Ton in derselben Oktave und nur bis zum nächsten Taktstrich.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>Visualisieren &amp; Anhören:</strong> Entdecke das interaktive Quintenzirkel-Rad mit Akkorden &amp; Modulationen.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Zum Quintenzirkel →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Die Logik des Quintenzirkels</span>
        <span class="k-ratio-chip">3:2 → 12 Zentren</span>
      </div>
      <h4>Warum sich alle 12 Tonarten im Kreis anordnen</h4>
      <p>
        Nach der Oktave (2:1) ist die <strong>reine Quinte (3:2)</strong> das stärkste akustische Verwandtschaftsverhältnis. Stapelt man immer neue Quinten übereinander (<code>C → G → D → A → E → H → Fis</code>), wandert man im <strong>Uhrzeigersinn</strong> des Quintenzirkels – bei jedem Schritt kommt ein einziges <strong>Kreuz (♯)</strong> hinzu. Wandert man rückwärts in Quarten (<code>C → F → B → Es → As → Des → Ges</code>), entsteht bei jedem Schritt ein neues <strong>Be (♭)</strong>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Rechts herum: Kreuz-Tonarten (♯)</h5>
          <p><strong>Merkspruch Dur:</strong> <em>„Geh Du Alter Esel Hole Fisch“</em> (G, D, A, E, H, Fis).<br><strong>Reihenfolge der ♯:</strong> <code>fis – cis – gis – dis – ais – eis</code> (immer eine Quinte höher; das neueste ♯ ist stets der 7. Ton / Leitton!).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Links herum: Be-Tonarten (♭)</h5>
          <p><strong>Merkspruch Dur:</strong> <em>„Frische Brötchen Essen Asse Des Gesangs“</em> (F, B, Es, As, Des, Ges).<br><strong>Reihenfolge der ♭:</strong> <code>b – es – as – des – ges – ces</code>. Trick: Das <strong>vorletzte ♭</strong> verrät direkt den Dur-Grundton!</p>
        </div>
      </div>
      <p class="k-tip"><strong>Pythagoreisches Komma &amp; Enharmonik:</strong> 12 reine Naturquinten (3:2) sind minimal höher als 7 Oktaven (ca. 23,46 Cent – das <em>Pythagoreische Komma</em>). Erst unsere heutige <strong>gleichstufige Stimmung</strong> verteilt diesen Winz-Fehler auf alle 12 Quinten, sodass <code>Fis-Dur</code> (6♯) und <code>Ges-Dur</code> (6♭) exakt denselben Tasten- und Klangort treffen.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. Der komplette Tonarten-Atlas</h2>
    </div>

    <div class="k-filter-row" aria-label="Tonarten nach Vorzeichen filtern">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">Alle 12 Zentren</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">C / a (0 Vz.)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">Kreuz (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">Be (♭)</button>
    </div>

    <div class="knowledge-list">
      ${keys.map(k => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${k.group === "sharp" ? "tag-peach" : k.group === "flat" ? "tag-lilac" : "tag-sage"}">${k.sigBadge}</span>
            <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
          </div>
          <h4>${k.majorName} &amp; Parallele ${k.minorName}</h4>
          <p><strong>Vorzeichen:</strong> ${k.accidentalList}</p>
          <p><strong>Leitereigene Akkorde:</strong> <code>${k.chords}</code></p>
          <p class="k-tip">${k.instrumentTip}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ Kadenz ${k.majorName.split(" ")[0]}</button>
            <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName.split(" ")[0]} (Moll)</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Die 3 Moll-Varianten</span>
        <span class="k-ratio-chip">Warum Moll 3 Skalen hat</span>
      </div>
      <h4>Natürlich, Harmonisch &amp; Melodisch Moll (am Beispiel a-Moll)</h4>
      <p>
        Während Dur immer exakt eine Gestalt hat, arbeitet europäische Musik im Moll gleich mit drei Varianten. Der Grund ist der fehlende Halbton-Leitton von der 7. zur 8. Stufe im natürlichen Moll (<code>G → A</code> ist ein Ganzton und zieht schwächer als <code>Gis → A</code>):
      </p>
      <ul class="k-physics-list">
        <li><strong>Natürliches (Reines) Moll:</strong> Benutzt strikt die Vorzeichen der parallelen Dur-Tonart (<code>a-h-c-d-e-f-g-a</code>). Weich, archaisch, volksliedhaft.</li>
        <li><strong>Harmonisches Moll:</strong> Erhöht die 7. Stufe (<code>g → gis</code>), damit auf der V. Stufe eine echte <strong>Dur-Dominante (E7)</strong> entsteht. Zwischen <code>f</code> und <code>gis</code> entsteht ein typisch dramatischer Anderthalbtonschritt.</li>
        <li><strong>Melodisches Moll:</strong> Glättet diesen Sprung für geschmeidige Gesangs- und Basslinien, indem aufwärts auch die 6. Stufe erhöht wird (<code>f → fis, g → gis</code>); klassisch geht es abwärts meist natürlich zurück. Im Jazz bleibt die erhöhte Form fest stehen.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ Natürlich a-Moll</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ Harmonisch a-Moll</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ Melodisch a-Moll</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Verwandtschaften &amp; Modulation</span>
        <span class="k-ratio-chip">Tonarten wechseln</span>
      </div>
      <h4>Wie Tonarten zusammenhängen und ineinander übergehen</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Paralleltonart (3 Halbtöne tiefer)</strong>
          Teilt exakt denselben Vorrat an Tönen und Vorzeichen: <code>C-Dur ↔ a-Moll</code>, <code>G-Dur ↔ e-Moll</code>. Der Übergang gelingt oft völlig unmerklich durch simple Schwerpunkt-Verlagerung.
        </div>
        <div class="physics-fact-item">
          <strong>Varianttonart (gleicher Grundton)</strong>
          Bleibt auf demselben Zentrum, wechselt aber Dur und Moll: <code>C-Dur ↔ c-Moll</code> (Unterschied: 3 Vorzeichen!). Starke emotionale Farbänderung (Aufhellung wie die „picardische Terz“ oder Eintrübung).
        </div>
        <div class="physics-fact-item">
          <strong>Quintverwandtschaft (Nachbarn im Zirkel)</strong>
          Tonarten genau links oder rechts im Zirkel (<code>C-Dur ↔ G-Dur</code> oder <code>F-Dur</code>) unterscheiden sich in nur einem einzigen Ton. Über gemeinsame Akkorde (z. B. <code>Am</code>) gelingen fließende Umdeutungs-Modulationen.
        </div>
        <div class="physics-fact-item">
          <strong>Mediantik &amp; Direktrückung</strong>
          Sprünge um eine Terz (z. B. <code>C-Dur → As-Dur</code> oder <code>E-Dur</code>) tauschen viele Vorzeichen gleichzeitig aus und erzeugen Kinomagie. Eine <em>Rückung</em> (+1 oder +2 Halbtöne am Songende) steigert schlagartig Energie.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ Variant C ↔ c</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ Mediantik C → As → C</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. Transponierende Instrumente &amp; Klang</span>
        <span class="k-ratio-chip">Praxis im Ensemble</span>
      </div>
      <h4>Warum Bläser andere Tonarten lesen als das Klavier</h4>
      <p>
        Während Klavier, Geige oder Querflöte <strong>in C (klingend)</strong> notieren, lesen viele Blasinstrumente transponiert, damit dieselbe Grifffolge auf unterschiedlich großen Bauformen denselben geschriebenen Ton bleibt:
      </p>
      <ul class="k-physics-list">
        <li><strong>B-Instrumente (Trompete, Klarinette, Tenorsaxophon):</strong> Ein geschriebenes <code>C</code> klingt wie ein klingendes <code>B (Bb)</code> – bei Trompete und Klarinette eine große Sekunde tiefer, beim Tenorsaxophon zusätzlich eine Oktave (große None). Klingt das Orchester in <code>B-Dur (2♭)</code>, liest der Trompeter bequem in <code>C-Dur (0 Vz.)</code>!</li>
        <li><strong>Es-Instrumente (Altsaxophon, Baritonsaxophon):</strong> Ein geschriebenes <code>C</code> klingt wie <code>Es (Eb)</code> (beim Altsaxophon eine große Sexte tiefer, beim Baritonsaxophon zusätzlich eine Oktave). Für klingendes <code>Es-Dur (3♭)</code> liest das Altsaxophon entspanntes <code>C-Dur</code>.</li>
        <li><strong>F-Instrumente (Waldhorn, Englischhorn):</strong> Ein geschriebenes <code>C</code> klingt als <code>F</code>, also eine reine Quinte tiefer als notiert.</li>
      </ul>
      <p class="k-tip"><strong>Klangcharakter von Tonarten:</strong> Vor der modernen gleichstufigen Stimmung klang jede Tonart durch leicht ungleiche Terzen und Quinten merklich anders (<em>Des-Dur samtig-weich</em>, <em>D-Dur strahlend</em>). Heute sind alle 12 Tonarten rechnerisch exakt gleich – ihren speziellen Charakter prägen aber weiterhin <strong>Stimm- und Instrumentenlagen</strong> (leere Saiten, Resonanzen und gewohnte Voicings).</p>
    </article>
  `;
},"modes":function(familyFilter = "all") {
  const list = familyFilter === "all"
    ? MODES_ENCYCLOPEDIA
    : MODES_ENCYCLOPEDIA.filter(m => m.family === familyFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Grundprinzip</span>
        <span class="k-ratio-chip">Zwei Arten zu vergleichen</span>
      </div>
      <h4>Was genau sind Modi (Kirchentonarten)?</h4>
      <p>
        Ein <strong>Modus</strong> entsteht, wenn wir denselben Tonvorrat verwenden, aber einen anderen Ton zum ruhenden <strong>Grundton (Tonzentrum)</strong> erklären. Auf den weißen Klaviertasten (C-Dur-Vorrat) ergibt sich so je nach Startton eine komplett andere Folge von Ganz- und Halbtonschritten: Ab <code>D</code> entsteht <em>Dorisch</em>, ab <code>E</code> <em>Phrygisch</em>, ab <code>F</code> <em>Lydisch</em>, ab <code>G</code> <em>Mixolydisch</em>, ab <code>A</code> <em>Äolisch</em> und ab <code>H</code> <em>Lokrisch</em>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Gleiche Tasten (relativ)</h5>
          <p>Gut für Theorie &amp; Griffbilder: „D-Dorisch benutzt exakt dieselben Töne wie C-Dur.“ Fürs Gehör aber tückisch, weil oft noch C im Ohr nachklingt.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Gleicher Grundton (Variante)</h5>
          <p><strong>Der Schlüssel fürs Gehör:</strong> Spiele alle 7 Modi von <code>C</code> aus! Dann zeigt ein einziger Charakterton sofort den Stimmungswechsel (z. B. <code>C → fis</code> = Lydisch, <code>C → b</code> = Mixolydisch).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Das Klang-Spektrum</span>
        <span class="k-ratio-chip">Hell → Dunkel</span>
      </div>
      <h4>Helligkeits-Reihenfolge (im Quintenzirkel)</h4>
      <p>
        Ordnet man die 7 Kirchentonarten nicht nach Stufen (1–7), sondern nach ihrer <strong>Helligkeit</strong>, ändert sich von Modus zu Modus jeweils exakt <strong>ein einziger Ton um einen Halbton nach unten</strong> – genau entlang des Quintenzirkels:
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. Lydisch (♯4)</span>
        <span class="mode-spec-chip">2. Ionisch</span>
        <span class="mode-spec-chip">3. Mixolydisch (♭7)</span>
        <span class="mode-spec-chip">4. Dorisch (♭3, ♭7)</span>
        <span class="mode-spec-chip">5. Äolisch (+♭6)</span>
        <span class="mode-spec-chip">6. Phrygisch (+♭2)</span>
        <span class="mode-spec-chip is-dark">7. Lokrisch (+♭5)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Modi filtern">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">Alle (${MODES_ENCYCLOPEDIA.length})</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">Dur-Familie (3)</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">Moll-Familie (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">Moll-Varianten (2)</button>
    </div>

    <div class="knowledge-list">
      ${list.map(m => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "minor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
            <span class="k-ratio-chip">${m.formula}</span>
          </div>
          <h4>${m.name} (Beispiel über ${m.rootLabel})</h4>
          <p class="k-char">${m.stammton}</p>
          <p><strong>Charakterton:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>Schrittfolge:</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
          <p>${m.desc}</p>
          <p>${m.usage}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-mode-scale="${m.id}">▶ Tonleiter (${m.rootLabel})</button>
            <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ Akkordpendel: ${m.vamp}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Kompositions-Praxis</span>
        <span class="k-ratio-chip">So bleiben Modi stabil</span>
      </div>
      <h4>Wie man modal komponiert, ohne ins normale Dur zu kippen</h4>
      <ul class="k-physics-list">
        <li><strong>Tritonus-Falle meiden:</strong> Im klassischen C-Dur bilden <code>F</code> und <code>H</code> zusammen den Tritonus des G7-Akkords, der hart nach C zieht. Vermeide in Dorisch (D) oder Mixolydisch (G) lange V7→I-Wendungen des Stamm-Dur-Akkords, sonst verliert dein Modus sein eigenes Zuhause.</li>
        <li><strong>Modale Akkordpendel nutzen:</strong> Statt komplexer 4-Akkord-Funktionsketten pendeln modale Stücke meist zwischen dem Grundakkord und genau dem Nachbarakkord, der den <strong>Charakterton</strong> trägt (z. B. <code>Cm – F</code> in C-Dorisch enthält das helle <code>A</code>).</li>
        <li><strong>Orgelpunkt (Drone):</strong> Ein liegender Grundton + Quinte im Bass verankert den Modus sofort – das Ohr hört jede Skalenstufe automatisch als Spannung relativ zu diesem Zentrum.</li>
      </ul>
    </article>
  `;
},"notation":function() {

  const staffFn = typeof buildNotationKnowledgeStaffSVG === "function" ? buildNotationKnowledgeStaffSVG : null;
  const trebleAnchorSvg = staffFn ? staffFn("treble", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const bassAnchorSvg = staffFn ? staffFn("bass", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const altoAnchorSvg = staffFn ? staffFn("alto", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const ledgerSvg = staffFn ? staffFn("treble", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const ledgerBassSvg = staffFn ? staffFn("bass", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const accSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 0 },
    { step: 1, accidental: 1 },
    { step: 2, accidental: -1 },
    { step: 4, accidental: 0 },
    { step: 4, accidental: -1 }
  ], { width: 320, showLabels: true }) : "";
  const keySigSharpSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 1 },
    { step: 5, accidental: 1 },
    { step: 1, accidental: 0 }
  ], { width: 300, keySignatureId: "D", showLabels: true }) : "";
  const keySigFlatSvg = staffFn ? staffFn("treble", [
    { step: 4, accidental: -1 },
    { step: 7, accidental: -1 },
    { step: 3, accidental: 0 }
  ], { width: 300, keySignatureId: "Eb", showLabels: true }) : "";
  const octaveBassSvg = staffFn ? staffFn("bass", [-4, 3, 10], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";
  const octaveTrebleSvg = staffFn ? staffFn("treble", [-2, 5, 12], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";

  return `
    <!-- 1. Aufbau des 5-Linien-Systems -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Das 5-Linien-System</span>
        <span class="k-ratio-chip">Linien &amp; Zwischenräume</span>
      </div>
      <h4>Wie Musik auf Papier sichtbar wird</h4>
      <p>
        Notenschrift funktioniert wie ein Koordinatensystem: Die <strong>senkrechte Achse</strong> bestimmt die Tonhöhe (weiter oben = höherer Ton, weiter unten = tieferer Ton), die <strong>waagerechte Achse</strong> liest man wie Text von links nach rechts durch die Zeit.
      </p>
      <ul class="k-physics-list">
        <li><strong>Immer von unten nach oben zählen:</strong> Das Standard-Notensystem besteht aus <strong>5 Notenlinien</strong> (1 = unterste Linie bis 5 = oberste Linie) und <strong>4 Zwischenräumen</strong> dazwischen.</li>
        <li><strong>Abwechselnd Linie – Raum – Linie:</strong> Jeder Schritt vom Zwischenraum auf die nächste Linie (oder umgekehrt) schreitet exakt <strong>einen Stammton</strong> im Alphabet weiter (<code>C → D → E → F → G → A → H</code>, international B).</li>
        <li><strong>Warum man einen Schlüssel braucht:</strong> Ohne Notenschlüssel sind Linien und Räume namenlos – erst der Schlüssel verankert <em>einen festen Bezugspunkt</em> auf einer bestimmten Linie.</li>
      </ul>
    </article>

    <!-- 2. Notennamen & Oktaven -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Notennamen &amp; Oktaven</span>
        <span class="k-ratio-chip" dir="ltr">C • c • c' • c''</span>
      </div>
      <h4>Welches C ist gemeint? Groß, klein &amp; „gestrichen“</h4>
      <p>
        Die sieben Stammtöne <code>C D E F G A H</code> wiederholen sich über die ganze Klaviatur. Der <strong>Tonname</strong> „C“ sagt deshalb nur, <em>welche</em> Taste im Muster gemeint ist – nicht, <em>wo</em> sie liegt. Erst der <strong>oktavgenaue Notenname</strong> legt genau eine Taste fest: <code>c'</code> ist nicht irgendein C, sondern das mittlere C der Klaviatur.
      </p>
      <ul class="k-physics-list">
        <li><strong>Eine Oktave beginnt immer bei C:</strong> Jeder Oktavbereich reicht von <code>C</code> bis <code>H</code>. Die Schreibweise wechselt erst beim nächsten C – das <code>h</code> liegt deshalb direkt <em>unter</em> dem <code>c'</code>, nicht darüber.</li>
        <li><strong>Groß = tief, klein = höher:</strong> Die <strong>große Oktave</strong> heißt so, weil man ihre Töne mit Großbuchstaben schreibt (<code>C D E … H</code>). Die Oktave darüber schreibt man klein (<code>c d e … h</code>) – das ist die <strong>kleine Oktave</strong>.</li>
        <li><strong>„Gestrichen“ heißt: Striche zählen.</strong> Ab dem mittleren C bekommt jede höhere Oktave einen Strich mehr: <code>c'</code> = <em>eingestrichenes c</em>, <code>c''</code> = <em>zweigestrichenes c</em>, <code>c'''</code> = <em>dreigestrichenes c</em>. Statt Strichen sieht man auch hochgestellte Zahlen (<code>c¹</code>, <code>c²</code>, <code>c³</code>). Die Namen stammen aus der alten deutschen Orgeltabulatur, in der man tatsächlich Striche über die Buchstaben zog.</li>
        <li><strong>Unter der großen Oktave:</strong> Nach unten folgen die <strong>Kontraoktave</strong> (<code>C₁</code>, auch <code>,C</code> geschrieben) und die <strong>Subkontraoktave</strong> (<code>C₂</code>). Dort liegen die tiefsten Töne von Klavier, Kontrabass und Orgel.</li>
        <li><strong>So spricht man es aus:</strong> <code>g'</code> = „eingestrichenes g“, <code>fis''</code> = „zweigestrichenes fis“, <code>a</code> = „kleines a“, <code>H</code> = „großes H“, <code>E₁</code> = „Kontra-E“.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>Bassschlüssel: großes C, kleines c, c'</h5>
          <p>Drei C im Oktavabstand: <code>C</code> auf der 2. Hilfslinie unten, <code>c</code> im 2. Zwischenraum und <code>c'</code> auf der 1. Hilfslinie oben.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ c</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ c'</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>Violinschlüssel: c', c'', c'''</h5>
          <p>Im Violinschlüssel geht es weiter: <code>c'</code> auf der 1. Hilfslinie unten, <code>c''</code> im 3. Zwischenraum und <code>c'''</code> auf der 2. Hilfslinie oben.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ c'</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ c''</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ c'''</button>
          </div>
        </div>
      </div>
      <p><strong>Alle Oktaven der Klaviatur im Überblick:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Subkontraoktave</strong> <code>C₂ – H₂</code> (international <code>C0 – B0</code>): nur die drei tiefsten Klaviertasten ab <code>A₂</code> (27,5 Hz).</li>
        <li><strong>Kontraoktave</strong> <code>C₁ – H₁</code> (<code>C1 – B1</code>): tiefste Basstöne, z. B. das <code>E₁</code> von Kontrabass und E-Bass (41 Hz).</li>
        <li><strong>Große Oktave</strong> <code>C – H</code> (<code>C2 – B2</code>): z. B. die tiefe C-Saite des Cellos und das tiefe <code>E</code> der Gitarre.</li>
        <li><strong>Kleine Oktave</strong> <code>c – h</code> (<code>C3 – B3</code>): Kernbereich der Männerstimmen; der tiefste Ton der Geige ist das <code>g</code>.</li>
        <li><strong>Eingestrichene Oktave</strong> <code>c' – h'</code> (<code>C4 – B4</code>): das mittlere C und der Kammerton <code>a'</code> = 440 Hz.</li>
        <li><strong>Zweigestrichene Oktave</strong> <code>c'' – h''</code> (<code>C5 – B5</code>): hohe Frauenstimmen, Flöte und Geige.</li>
        <li><strong>Dreigestrichene Oktave</strong> <code>c''' – h'''</code> (<code>C6 – B6</code>): Piccoloflöte und Spitzentöne im Sopran – die Königin der Nacht singt bis <code>f'''</code>.</li>
        <li><strong>Viergestrichene Oktave</strong> <code>c'''' – h''''</code> (<code>C7 – B7</code>), darüber nur noch das <code>c'''''</code> (<code>C8</code>) als höchste Klaviertaste.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>Zwei Schreibweisen, derselbe Ton:</strong> Im deutschsprachigen Raum sind Groß-/Kleinbuchstaben mit Strichen üblich (Helmholtz-Schreibweise). International zählt man die Oktaven stattdessen mit Zahlen, die ebenfalls bei C wechseln: <code>C = C2</code>, <code>c = C3</code>, <code>c' = C4</code>, <code>c'' = C5</code>. Faustregel für kleine Buchstaben: Anzahl der Striche + 3 = Oktavzahl.</div>
        <div><strong>In dieser App:</strong> Die Beschriftungen unter den Noten folgen deiner Einstellung „Notensystem“ in den App-Einstellungen: bei „Deutsch“ <code>c'</code>, <code>fis''</code>, <code>H</code>, bei „International“ <code>C4</code>, <code>F♯5</code>, <code>B2</code>.</div>
        <div><strong>Achtung bei Keyboards &amp; DAWs:</strong> Manche Programme und Instrumente (z. B. Ableton Live oder Yamaha-Keyboards) nennen das mittlere C nicht <code>C4</code>, sondern <code>C3</code>. Eindeutig ist die MIDI-Nummer: Das mittlere C ist immer Note 60.</div>
      </div>
    </article>

    <!-- 3. Die 3 wichtigsten Notenschlüssel (+ Spezialfälle) -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Notenschlüssel im Überblick</span>
        <span class="k-ratio-chip">Violin • Bass • Alt</span>
      </div>
      <h4>Drei Perspektiven auf dieselbe Klaviatur</h4>
      <p>
        Die orange markierte Linie zeigt jeweils den <strong>Referenz- oder Ankerton</strong> des Schlüssels. Von diesem einen bekannten Ton aus lässt sich jede andere Linie sekundenschnell ableiten.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>Violinschlüssel (G-Schlüssel)</h5>
          <p>Die Spirale umschließt die <strong>2. Linie von unten = g' (G4)</strong>. Standard für Melodieinstrumente (Geige, Flöte, Trompete), Gesang (Sopran/Alt) und die rechte Hand am Klavier.</p>
          <p><strong>Merkspruch Linien (unten → oben):</strong> <em>e' – g' – h' – d'' – f''</em> („Eine Gans Hat Dicke Füße“); Zwischenräume: <em>f' – a' – c'' – e''</em> (FACE).</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Anker g' (G4) hören</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>Bassschlüssel (F-Schlüssel)</h5>
          <p>Die beiden Punkte rahmen die <strong>4. Linie von unten = kleines f (F3)</strong> ein. Standard für linke Klavierhand, Cello, Kontrabass, E-Bass, Posaune, Fagott und tiefe Männerstimmen.</p>
          <p><strong>Merkspruch Linien (unten → oben):</strong> <em>G – H – d – f – a</em> („Gehört Hans Dieses Fahrrad Auch?“); Zwischenräume: <em>A – c – e – g</em> („Alle Clowns Essen Gemüse“).</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Anker f (F3) hören</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Altschlüssel (C-Schlüssel)</h5>
          <p>Die Mitte des Zeichens zeigt exakt auf die <strong>3. (mittlere) Linie = eingestrichenes c' (C4 / Schloss-C)</strong>. Der Hauptschlüssel der Bratsche (Viola) und früherer Chorsätze.</p>
          <p><strong>Symmetrie-Trick:</strong> Weil das mittlere <code>C4</code> exakt im Zentrum sitzt, liegen <em>c'</em> auf Linie 3, <em>e'</em> auf Linie 4, <em>g'</em> auf Linie 5 und nach unten <em>a</em> auf Linie 2 sowie <em>f</em> auf Linie 1.</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Anker c' (C4) hören</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>Dasselbe Schloss-C (C4) verbindet alle drei Systeme:</strong> Im <strong>Violinschlüssel</strong> liegt c' auf der 1. Hilfslinie <em>unten</em>, im <strong>Altschlüssel</strong> genau in der <em>Mitte (Linie 3)</em> und im <strong>Bassschlüssel</strong> auf der 1. Hilfslinie <em>oben</em>!</div>
        <div><strong>Weitere Spezialschlüssel (Ausblick):</strong> Der <strong>Tenorschlüssel</strong> setzt denselben C-Schlüssel eine Linie höher auf die 4. Linie (häufig für hohe Cello-, Fagott- oder Posaunenstellen). Oktavierende Schlüssel (Violinschlüssel mit kleiner 8 darunter oder darüber) verschieben Gitarre oder Piccolo bequem um eine ganze Oktave, ohne Hilfslinien-Chaos zu erzeugen.</div>
      </div>
    </article>

    <!-- 4. Bis zu 3 Hilfslinien oben & unten -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Hilfslinien sicher lesen</span>
        <span class="k-ratio-chip">Bis ±3 Hilfslinien</span>
      </div>
      <h4>Raus aus dem 5-Linien-Käfig – ohne Zählen</h4>
      <p>
        Sobald Töne höher als die 5. Linie oder tiefer als die 1. Linie klingen, verlängert man das System nur für diese Note mit kurzen <strong>Hilfslinien</strong>. In dieser App trainierst du bis zu <strong>3 Hilfslinien in beide Richtungen</strong> – genau der Bereich, der in Band-, Orchester- und Klavierliteratur täglich vorkommt.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>Violinschlüssel: 3 Hilfslinien unten bis oben</h5>
          <p>Die Abbildung zeigt links die 3., 2. und 1. Hilfslinie unten (<code>f – a – c'</code>), in der Mitte die Ziellinie <code>h'</code> und rechts die 1., 2. und 3. Hilfslinie oben (<code>a'' – c''' – e'''</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>Bassschlüssel: Tiefe Register &amp; hohe Lagen</h5>
          <p>Nach unten reichen 3 Hilfslinien über <code>E – C</code> bis zum Kontra-A (<code>A₁</code> = <code>A1</code>), nach oben über das Schloss-<code>c'</code> bis <code>e'</code> und <code>g'</code> für melodisches Cello- oder linke-Hand-Spiel.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Orientierungspunkt statt abzählen:</strong> Merke dir pro Richtung zwei feste „Bojen“ – im Violinschlüssel z. B. unten <code>c'</code> (1. Linie) &amp; <code>a</code> (2. Linie) und oben <code>a''</code> (1. Linie) &amp; <code>c'''</code> (2. Linie). Jeden Ton direkt darüber oder darunter liest du als direkten Nachbarschritt.</li>
        <li><strong>Linien- und Zwischenraum-Muster erkennen:</strong> Von <em>Linie zu Linie</em> oder <em>Raum zu Raum</em> ist es immer eine Terz (wie im Dreiklang!), von Linie zu Raum eine Sekunde. Das spart mindestens die Hälfte der Rechenzeit.</li>
      </ul>
    </article>

    <!-- 5. Vorzeichen & Schreibweisen -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Vorzeichen &amp; Schreibweise</span>
        <span class="k-ratio-chip">♯ • ♭ • H vs. B</span>
      </div>
      <h4>Schwarze Tasten, Enharmonik &amp; die deutsche H/B-Falle</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ F4</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ F♯4 / Fis</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ B♭4 / B</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>Kreuz (<code>♯</code>):</strong> Erhöht den Stammton um genau <strong>1 Halbton</strong> (eine Taste nach rechts). Aus <code>F</code> wird <code>Fis</code> / <code>F♯</code>.</li>
            <li><strong>Be (<code>♭</code>):</strong> Erniedrigt den Stammton um genau <strong>1 Halbton</strong> (eine Taste nach links). Aus <code>G</code> wird <code>Ges</code> / <code>G♭</code>.</li>
            <li><strong>Enharmonische Verwechslung:</strong> Auf der Klaviatur teilen sich z. B. <code>Fis (F♯)</code> und <code>Ges (G♭)</code> exakt dieselbe schwarze Taste – in den Noten sieht man aber je nach Tonart verschiedene Stufen!</li>
            <li><strong>Achtung Deutsch vs. International:</strong> Auf Deutsch heißt die weiße Taste unter C <strong>H</strong> und die erniedrigte schwarze Taste <strong>B</strong>. International (z. B. Englisch) heißt die weiße Taste <strong>B</strong> und die schwarze Taste <strong>B♭</strong> – im Französischen, Italienischen oder Spanischen dagegen <strong>si</strong> und <strong>si♭</strong>. Du kannst das jederzeit in den <em>App-Einstellungen</em> umschalten.</li>
          </ul>
        </div>
      </div>
    </article>

    <!-- 6. Generalvorzeichen & Tonarten vom Blatt -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Tonarten &amp; Generalvorzeichen</span>
        <span class="k-ratio-chip">Blattspiel mit ♮</span>
      </div>
      <h4>Wenn Vorzeichen für das ganze Stück gelten</h4>
      <p>
        Statt vor jeder einzelnen Note ein <code>♯</code> oder <code>♭</code> zu drucken, stehen die festen Vorzeichen der Tonart direkt <strong>am Anfang neben dem Notenschlüssel</strong>. Sie verändern diesen Ton Buchstabe für Buchstabe in <strong>allen Oktaven</strong>, solange kein Auflösungszeichen (<code>♮</code>) eingreift.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Kreuz-Tonarten (Reihenfolge: Fis – Cis – Gis – Dis – Ais – Eis)</h5>
          <p>In <strong>D-Dur (2♯)</strong> werden jedes <code>F</code> zu <code>Fis</code> und jedes <code>C</code> zu <code>Cis</code> – erst das <code>♮</code> vor der letzten Note macht das <code>F</code> wieder weiß!</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>Be-Tonarten (Reihenfolge: B – Es – As – Des – Ges – Ces)</h5>
          <p>In <strong>Es-Dur (3♭)</strong> stehen <code>B</code>, <code>Es</code> und <code>As</code> am Systemanfang und verwandeln jede entsprechende Note automatisch – bis ein <code>♮</code> auflöst (wie vor der letzten Note: a statt as).</p>
        </div>
      </div>
    </article>
  `;
},"physics":function() {
  return `
    <!-- 1. Wie Schall entsteht & was Sinuskurven sind -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Wie Schall &amp; Klänge entstehen</span>
        <span class="k-ratio-chip">ca. 343 m/s</span>
      </div>
      <h4>Vom Luftwackeln bis zur Sinuskurve</h4>
      <p>
        Zupfst du eine Gitarrensaite an oder summst los, wackelt etwas ganz schnell hin und her. Dieses Zittern schubst winzige Luftteilchen an – genau wie Wellen auf dem Wasser breitet sich eine Druckwelle mit rund <strong>343 Metern pro Sekunde</strong> aus. Kommt sie bei dir an, wackelt dein Trommelfell exakt im gleichen Takt mit, und dein Gehirn macht daraus Musik.
      </p>
      <p>
        Stell dir eine Schaukel vor, die völlig ruckfrei und gleichmäßig vor- und zurückschwingt: Zeichnest du diese sanfte Bewegung über die Zeit auf, entsteht eine <strong>Sinuskurve</strong>. Sie ist der Ur-Baustein jedes Klangs und hat genau <strong>eine einzige Frequenz</strong> ohne Extras. Echte Instrumente schwingen dagegen viel „knubbeliger“, weil sie viele Zusatzwellen gleichzeitig mischen.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Reine Sinuskurve (1 Frequenz)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Super runde S-Kurve ohne Zacken – klingt glatt und neutral, wie eine Stimmgabel oder leises Pfeifen.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Echter Klang (Grundton + Obertöne)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Viele Sinuskurven legen sich übereinander. Diese Zacken und Dellen verleihen jedem Instrument seinen Charakter.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Hertz (Hz) = Schwing-Tempo</strong>
          <span><code>65 Hz</code> (tiefes <code>C2</code>) schwingt 65-mal pro Sekunde – eine echte <strong>5,24 Meter</strong> lange Welle im Raum! <code>440 Hz</code> (<code>A4</code>) misst nur noch <strong>78 cm</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Oktave = Doppeltes Tempo</strong>
          <span>Unser Ohr denkt in Verhältnissen: Von <code>220 → 440 Hz</code> (+220 Hz) und <code>440 → 880 Hz</code> (+440 Hz) klingt der Sprung exakt gleich – beides ist 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Amplitude = Lautstärke</strong>
          <span>Wie stark die Welle ausschlägt (gemessen in Dezibel, dB), macht den Ton lauter oder leiser. Das Tempo (die Tonhöhe) bleibt davon unberührt.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Wellenform = Klangfarbe</strong>
          <span>Glatte Welle = weich wie eine Flöte. Zackige Welle = bissig und obertonreich wie eine verzerrte E-Gitarre oder Trompete.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Direkt reinhören – Oktavsprung &amp; verschiedene Wellenformen auf C4 (261,6 Hz):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Reine Sinuskurve</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Dreieck (weicher)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Sägezahn (bissig)</button>
        </div>
      </div>
    </article>

    <!-- 2. Das Frequenzspektrum -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Das Frequenzspektrum</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>Der Klang-Fingerabdruck: Was steckt in einem Ton?</h4>
      <p>
        Spielen ein Klavier und eine Gitarre genau denselben Ton <code>C4</code>, erkennst du sofort den Unterschied – obwohl die Hauptfrequenz identisch ist! Das Geheimnis liegt im <strong>Frequenzspektrum</strong>: Jeder natürliche Ton ist eigentlich ein ganzes Team aus vielen Sinuskurven gleichzeitig.
      </p>
      <p>
        Ein Spektrum (oder ein Visualizer im Musik-Player) zeigt wie ein Röntgenbild an, welche Frequenzen wie laut mitmischen: Ganz links steht der Grundton (<code>1×</code>), rechts daneben leuchten seine schnelleren Geschwister (Obertöne <code>2×</code> bis <code>10×</code>). Wähle einen Klang und hör sofort den Unterschied:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Reiner Sinuston:</strong> Nur ein einziger Balken bei 1× – null Obertöne. Klingt sehr glatt, fast steril, weil keine höheren Frequenzen mitfärben.">▶ Sinuston (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Klavier (Sample):</strong> Kräftiger Grundton, dazu runde untere Obertöne, die nach oben sanft ausfaden – deshalb klingt das Piano voll und warm.">▶ Klavier-Sample (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Gitarre (Sample):</strong> Die gezupfte Saite packt deutlich mehr Energie in die mittleren und oberen Balken – daher kommen Brillanz und Anschlags-„Pluck“.">▶ Gitarre-Sample (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Streicher (Sample):</strong> Der Bogen regt selbst hohe Obertöne (6×–10×) dauerhaft an. Darum schimmern Streicher seidig und setzen sich im Mix gut durch.">▶ Streicher-Sample (C4)</button>
        </div>

        <div class="freq-spec-bars">
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill" data-spec-bar style="height:100%"></div></div><span class="freq-spec-label">1×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">2×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">3×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">4×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">5×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">6×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">7×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">8×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">9×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">10×</span></div>
        </div>

        <div id="freqSpecCaption" class="freq-spec-caption">
          <strong>Reiner Sinuston:</strong> Nur ein einziger Balken bei 1× – null Obertöne. Klingt sehr glatt, fast steril, weil keine höheren Frequenzen mitfärben.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Sub &amp; Bass (20 – 250 Hz)</strong>
          <span>Kickdrum, E-Bass und Fundament. Diese langen Wellen spürst du oft zuerst in der Magengrube.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Mitten &amp; Wärme (250 Hz – 2 kHz)</strong>
          <span>Hier leben Gesang, Klavierkörper und Gitarrenakkorde. Zu viel davon klingt schnell „topfig“.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Präsenz &amp; Biss (2 – 6 kHz)</strong>
          <span>Konsonanten wie „T“ und „K“, Plektrum-Klick und Klarheit. Unser Ohr ist hier besonders sensibel.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Luft &amp; Glanz (6 – 20 kHz)</strong>
          <span>Becken-Schimmer, feines Atmen und seidiger Raumklang bis hoch zur menschlichen Hörgrenze.</span>
        </div>
      </div>
    </article>

    <!-- 3. Interaktives 3-Spur-Wellenlabor -->
    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Interaktives Wellen-Labor</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Welle anhalten</button>
      </div>
      <h4>Wellenlängen &amp; Mischwellen live beobachten</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        Die gestrichelten Linien markieren je <strong>1 volle Welle des Grundtons (grün)</strong>. Darunter schwingt der <strong>2. Ton (orange)</strong> – und ganz unten in Spur 3 siehst du die echte <strong>Summe beider Wellen</strong>, genau so wie sie an dein Trommelfell drückt.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Oktave (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Quinte (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Quarte (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">Gr. Terz (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">Kl. Terz (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">Gr. Sexte (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Tritonus (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">Kl. Sekunde (16:15)</button>
      </div>
    </div>

    <!-- 4. Stehende Wellen & erweiterte Obertonreihe (1-12) -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Das Naturgesetz der Musik</span>
        <span class="k-ratio-chip">1× bis 12× Grundton</span>
      </div>
      <h4>Stehende Wellen &amp; die Obertonreihe (1. bis 12. Teilton)</h4>
      <p>
        Zupfst du eine Saite an, die links und rechts festgespannt ist, bleibt sie an den Enden still stehen. Deshalb schwingt sie gleichzeitig als Ganzes, in Hälften (doppelt so schnell), in Dritteln (dreimal so schnell), Vierteln… So entsteht in jedem einzigen Ton von Natur aus eine ganze Leiter an versteckten Obertönen!
      </p>
      <p>
        Tipp auf die Kacheln! Besonders spannend sind die lila markierten Töne <strong>7</strong> und <strong>11</strong> (das „Alphorn-Fa“): Sie liegen <em>zwischen</em> zwei Klaviertasten (die 7 rund 31 Cent unter dem b) – unverfälschte Natur pur.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">${ot.num}. Teilton</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Warum Dur so selbstverständlich klingt:</strong> Die Teiltöne <strong>4 : 5 : 6</strong> ergeben automatisch einen strahlenden Dur-Dreiklang. Ein reiner Moll-Dreiklang taucht viel weiter oben erst bei <strong>10 : 12 : 15</strong> auf!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Ganze Reihe (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Dur-Kern (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Moll-Kern (10:12:15)</button>
      </div>
    </article>

    <!-- 5. Schwebung (Beats) -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Akustische Schwebung</span>
        <span class="k-ratio-chip">Abstand in Hz = Puls/Sek.</span>
      </div>
      <h4>Wenn Wellen „pumpen“: Stimmen nach Gehör</h4>
      <p>
        Klingen zwei Saiten fast gleich hoch, laufen ihre Wellenberge mal zusammen (doppelter Ausschlag, also lauter) und kurz darauf genau gegeneinander (kurz leise). Dieses hörbare Wabern („wau-wau-wau“) heißt <strong>Schwebung</strong>. Wie oft es pro Sekunde pulsiert, verrät exakt die <strong>Hertz-Differenz</strong>! Sind beide Saiten perfekt gestimmt, wird das Wabern komplett ruhig.
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · perfekt ruhig)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2x/Sek.)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · schnelles Flirren)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · rauer Reibungsklang)</button>
      </div>
    </article>

    <!-- 6. Reine Stimmung vs. Gleichstufige Klavier-Stimmung -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Stimmung &amp; Klavier-Kompromiss</span>
        <span class="k-ratio-chip">+23,5 Cent Lücke</span>
      </div>
      <h4>Warum kein Klavier der Welt „komplett rein“ gestimmt ist</h4>
      <p>
        Eine schräge Laune der Physik: Stapelt man 12 perfekte Quinten (3:2) übereinander, landet man ganz knapp zu hoch – um rund <strong>23,5 Cent</strong> höher als 7 exakte Oktaven! Würde ein Klavierbauer C-Dur absolut rein stimmen, klängen entfernte Tonarten wie Fis-Dur grauenhaft schief.
      </p>
      <p>
        Der clevere Kompromiss unserer modernen Musik heißt <strong>gleichstufige Stimmung</strong>: Die Oktave wird schlicht in 12 exakt gleich große Mini-Schritte geteilt. Jetzt funktioniert zwar jeder Song in jeder Tonart – aber dafür schwingt unsere große Terz (C–E) auf jedem Klavier um <strong>14 Cent höher</strong> als die reine Natur-Terz. Hör den Unterschied zwischen theoretischer Naturstimmung und einem echten Klavier-Sample:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Reine Naturstimmung (5:4)</h5>
          <p>Null Schwebung – schmilzt glatt zusammen, funktioniert aber nicht in allen Tonarten:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Reine Terz (5:4 · glatt)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Reiner C-Dur-Dreiklang</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Klavier / Gleichstufig (+14 ct)</h5>
          <p>Echte Studio-Klaviersamples: leichtes Schimmern – dafür in allen 12 Tonarten spielbar:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Klavier-Terz (Sample C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Klavier C-Dur (Sample)</button>
        </div>
      </div>
    </article>
  `;
},"rhythm":function() {
  return `
    <!-- 1. Puls & Taktarten -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Puls &amp; Taktarten</span>
        <span class="k-ratio-chip">Metrum</span>
      </div>
      <h4>Was ein Musikstück innerlich zusammenhält</h4>
      <p>
        Fast jede Musik besitzt einen gleichmäßigen Herzschlag, den <strong>Puls (Beat)</strong>. Wie schnell dieser Puls schlägt, gibt das <strong>Tempo in BPM</strong> (<em>Beats per Minute</em>, Schläge pro Minute) an. Eine <strong>Taktart</strong> fasst diese Schläge in wiederkehrende Gruppen zusammen – meistens hörbar an der betonten <strong>Eins</strong>.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>4/4-Takt (Der Standard)</strong>
          <span>Vier Viertel pro Takt (<strong>1</strong>–2–3–4). Das Zuhause fast aller Pop-, Rock-, Hip-Hop- und Funk-Songs.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>3/4-Takt (Walzertakt)</strong>
          <span>Drei Viertel pro Takt (<strong>1</strong>–2–3). Schwungvoll-kreisend (<em>An der schönen blauen Donau</em>, <em>Piano Man</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>6/8-Takt (Wiegetakt)</strong>
          <span>Sechs Achtel in zwei schnellen Dreiergruppen (<strong>1</strong>-2-3-<strong>4</strong>-5-6): Ideal für epische Balladen (<em>Nothing Else Matters</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>5/4-Takt (Ungerades Metrum)</strong>
          <span>Kombination aus 3 + 2 (oder 2 + 3), berühmt aus dem Jazzklassiker <em>Take Five</em> oder dem <em>Mission-Impossible</em>-Thema.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4-Takt</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4-Walzer</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8-Wiegetakt</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4-Takt (3+2)</button>
      </div>
    </article>

    <!-- 2. Notenwerte & Unterteilungen -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Notenwerte &amp; Subdivisions</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>Wie ein einzelner Herzschlag unterteilt wird</h4>
      <p>
        Während die tiefe Basstrommel exakt denselben Grundpuls hält, lassen sich Schläge dazwischen immer feiner aufteilen (<strong>Subdivision</strong>). Eine <strong>Punktierung</strong> (Punkt hinter der Note) verlängert außerdem ihren Wert um exakt die Hälfte – so entstehen typische „Lang-kurz“-Motive.
      </p>
      <ul class="k-physics-list">
        <li><strong>Ganze &amp; Halbe Noten:</strong> Klingende Flächen, die 4 bzw. 2 Schläge lang aushalten.</li>
        <li><strong>Viertelnoten:</strong> Genau 1 Ton pro Grundschlag (<em>1 – 2 – 3 – 4</em>).</li>
        <li><strong>Achtelnoten:</strong> 2 gleichmäßige Töne pro Schlag (<em>1-und – 2-und</em>).</li>
        <li><strong>Triolen:</strong> 3 gleichmäßige Töne in derselben Zeit (<em>1-er-lei – 2-er-lei</em>).</li>
        <li><strong>Sechzehntelnoten:</strong> 4 schnelle Töne pro Schlag (<em>1 e + a</em>) – der Motor für Funk und Rap-Hi-Hats.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ Viertel (1x)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ Achtel (2x)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ Triolen (3x)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Sechzehntel (4x)</button>
      </div>
    </article>

    <!-- 3. Das Rhythmus-Rad (interaktiv) -->
    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Das Rhythmus-Rad</span>
        <span class="k-ratio-chip">9 Figuren · 1 Schlag</span>
      </div>
      <h4>Alle Unterteilungen auf demselben Puls erleben</h4>
      <p>
        In der Mitte läuft der konstante Viertelpuls. Tippe außen eine Figur an, um sie nahtlos über demselben Puls zu hören – oder starte die <strong>Auto-Tour</strong> im Uhrzeigersinn.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <!-- 4. Backbeat, Synkope & Swing -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Groove &amp; Timing</span>
        <span class="k-ratio-chip">Onbeat vs. Offbeat</span>
      </div>
      <h4>Warum derselbe 4/4-Takt völlig anders grooven kann</h4>
      <p>
        Ob ein Stück steif marschiert oder sofort zum Kopfnicken einlädt, hängt davon ab, wo die Akzente sitzen:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Marsch vs. Backbeat (2 &amp; 4)</h5>
          <p>Betont die Snare <strong>1 &amp; 3</strong>, entsteht ein schwerer Marsch. Sobald die Snare auf <strong>2 &amp; 4</strong> wandert (<em>Backbeat</em>), entsteht moderner Pop, Rock &amp; Soul!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ Marsch (1 &amp; 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ Backbeat (2 &amp; 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Synkope &amp; Swing / Shuffle</h5>
          <p>Eine <strong>Synkope</strong> verlagert Akzente auf das unbetonte „und“ (Offbeat). Beim <strong>Swing</strong> werden Achtel ungleichmäßig federnd gespielt (ca. 2:1 statt 1:1).</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ Synkopen-Groove</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ Swing-Feeling</button>
        </div>
      </div>
    </article>

    <!-- 5. Polyrhythmik & Song-Anker -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Polyrhythmik &amp; Song-Anker</span>
        <span class="k-ratio-chip">3 gegen 2</span>
      </div>
      <h4>Zwei Zeitebenen gleichzeitig + bekannte Song-Beispiele</h4>
      <p>
        Bei der <strong>Polyrhythmik</strong> überlagern sich zwei gegensätzliche Puls-Raster gleichzeitig – am häufigsten <strong>3 gegen 2</strong> (der Holzblock zählt bis 3, während die Bassdrum im selben Taktraum 2 gleichmäßige Schläge setzt). Erinnerst du dich an Klang-Physik? Exakt dasselbe Verhältnis <code>3:2</code> klingt als Tonabstand wie eine reine Quinte!
      </p>
      <div class="k-meta-box">
        <strong>Taktarten mit bekannten Songs im Kopf behalten:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>4/4-Takt:</strong> „We Will Rock You“ (Queen) • „Billie Jean“ (Michael Jackson)</li>
          <li><strong>3/4-Takt:</strong> „Piano Man“ (Billy Joel) • klassischer Wiener Walzer</li>
          <li><strong>6/8-Takt:</strong> „Nothing Else Matters“ (Metallica) • „We Are the Champions“ (Queen)</li>
          <li><strong>5/4-Takt:</strong> „Take Five“ (Dave Brubeck) • „Mission Impossible“</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ Polyrhythmus „3 gegen 2“ anhören</button>
      </div>
    </article>
  `;
},"singAndPlay":function() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. Das Prinzip hinter der Koordination</span>
        <span class="k-ratio-chip">Autopilot &amp; Fokus</span>
      </div>
      <h4>Warum gleichzeitiges Singen &amp; Spielen anfangs stolpert</h4>
      <p>
        Sobald du spielst und singst, teilen sich zwei völlig verschiedene Systeme denselben Takt: deine <strong>Hände</strong> (Feinmotorik, Griffwechsel, Anschlag) und deine <strong>Stimme</strong> (Atmung, Tonhöhe, Text). Unser Arbeitsgedächtnis kann aber keine zwei <em>neuen</em> Abläufe gleichzeitig bewusst steuern.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Mindestens ein System auf Autopilot</strong>
          Immer wenn sich beide Stimmen „beißen“, denkt das Gehirn noch aktiv über beide nach. Lösung: Erst die Begleitung (oder erst den Gesang) so weit verinnerlichen, bis sie automatisch läuft wie Treppensteigen.
        </div>
        <div class="physics-fact-item">
          <strong>Rhythmus vor Tonhöhe trennen</strong>
          Die meisten Aussetzer sind rhythmischer Natur, keine falschen Töne! Sobald eine Silbe zwischen zwei Anschlägen liegt, stockt die Hand – außer das Timing wurde getrennt verknüpft.
        </div>
        <div class="physics-fact-item">
          <strong>Erst summen auf „La“ oder „Du“</strong>
          Liedtext bindet enorm viel Sprach-Rechenleistung. Wenn du eine Passage erst auf eine einzelne Silbe summst, bleibt volle Aufmerksamkeit für Intonation und Groove übrig.
        </div>
        <div class="physics-fact-item">
          <strong>Gemeinsamer Puls im Körper</strong>
          Ein sanft wippender Fuß oder ein inneres Metronom dient als gemeinsamer Dirigent – nicht die Stimme orientiert sich an der Hand oder umgekehrt, sondern <em>beide</em> am Puls.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Effektiv üben in 5 Schritten</span>
        <span class="k-ratio-chip">Praxis-Methode</span>
      </div>
      <h4>Die bewährte 5-Schritte-Methode für jeden Song</h4>
      <p>
        Statt einen ganzen Song immer wieder von vorn zu probieren und jedes Mal an derselben Stelle zu stolpern, zerlege das Zusammenspiel kurz in fünf klare Stufen:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Der Gesprächs-Test (Hand automatisieren):</strong> Spiele nur das Begleitmuster 1–2 Minuten am Stück, bis du dabei locker bis 20 zählen oder ein kurzes Gespräch führen kannst. Hakt die Hand beim Sprechen, braucht zuerst das Instrument allein noch 5 Minuten Ruhe.
        </li>
        <li>
          <strong>2. Rhythmus sprechen statt singen:</strong> Spiele deine Akkorde durch und <strong>sprich den Text im exakten Rhythmus</strong> auf einer bequemen Sprechtonhöhe dazu. Ohne Melodie-Ballast spürst du sofort, welche Silben auf und zwischen den Schlägen sitzen.
        </li>
        <li>
          <strong>3. Ankerpunkte markieren („Silbe trifft Schlag“):</strong> Schreibe oder denke dir klare Kopplungspunkte: <em>„Auf ‚Nacht‘ greife ich den Bass-Ton“</em> oder <em>„Die Silbe ‚frei‘ kommt genau auf dem Upstroke zwischen 2 und 3“</em>. Gehirne lernen über präzise Treffpunkte!
        </li>
        <li>
          <strong>4. Begleitung radikal vereinfachen &amp; 1-Takt-Loops bauen:</strong> Spiele zuerst nur <strong>einen einzigen Akkord auf Zählzeit 1</strong> und singe die Phrase komplett darüber. Erst wenn das mühelos gelingt, kommt Zählzeit 3 dazu, später das volle Anschlag-/Zupfmuster – stets nur über 1–2 Takte im Loop!
        </li>
        <li>
          <strong>5. Zeitlupe (60 %) &amp; „Ghost-Singing“:</strong> Spiele nur noch mit 60 % des Tempos. Bei kniffligen Gesangseinsätzen denke die Melodie einen Durchlauf lang nur stumm im Kopf mit, summe sie im nächsten leise und singe dann frei darüber.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. Konkrete Übungen für den Alltag</span>
        <span class="k-ratio-chip">Direkt nachmachen</span>
      </div>
      <h4>6 gezielte Koordinations- &amp; Unabhängigkeits-Übungen</h4>
      <p>
        Schon 5 bis 8 Minuten mit ein oder zwei dieser Übungen vor deinem eigentlichen Song wirken spürbar schneller als stumpfes Wiederholen:
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>Übung 1 – Der Reden- &amp; Zähl-Check:</strong> Spiele eine einfache Akkordfolge (<code>I – V – vi – IV</code>) im gleichmäßigen Schlag- oder Klaviermuster und lies dabei laut ein paar Zeilen oder zähle rückwärts von 20 bis 1. Ziel: Der Groove darf keinen Millimeter wackeln.
        </li>
        <li>
          <strong>Übung 2 – Eins-Akkord-Anker:</strong> Schlag jeden Akkord genau ein einziges Mal auf Zählzeit 1 an (als ganze Note) und singe deine Strophe frei auf die liegende Resonanz. Das gibt dir Raum für Ausdruck, Atmung und exakte Akkordwechsel ohne Zeitdruck.
        </li>
        <li>
          <strong>Übung 3 – Stehender Grundton (Drone-Training):</strong> Halte auf deinem Instrument nur den offenen Grundton/die Quinte (<code>C3 + G3</code>) fest und singe eine kleine Melodie oder Intervalle darüber. Perfekt, um Stimmsicherheit ohne Griffwechsel-Ablenkung zu eichen.
        </li>
        <li>
          <strong>Übung 4 – Die Vorzieher- &amp; Offbeat-Übung („4-und“-Falle):</strong> Im Pop und Soul setzt die Stimme oft einen halben Schlag <em>vor</em> der 1 ein (auf <code>4-und</code>), während Gitarre oder Klavier exakt auf der 1 wechseln. Klopfe gerade Viertel und sprich oder singe gezielt nur Phrasen, die auf „und“ starten.
        </li>
        <li>
          <strong>Übung 5 – Wandernder Bass vs. gehaltener Sington:</strong> Spiele im Bass eine ruhige Folge (z. B. <code>C – F – G – C</code>), während deine Stimme die ganze Zeit denselben Ankerton (<code>G</code>) stabil hält – über F reibt er kurz als None, genau diese Spannung gilt es zu halten – oder umgekehrt einen einzigen Akkord halten und dazu Tonleitertöne hoch und runter singen.
        </li>
        <li>
          <strong>Übung 6 – Die 20-Sekunden-Handyaufnahme:</strong> Nimm genau einen kurzen Loop mit dem Smartphone auf. Beim Zurückhören entlarvst du sofort Stellen, an denen ein Schlag heimlich verschluckt wird oder ein Einsatz verrutscht.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Übung 1: Akkordfolge zum Mitsprechen</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ Übung 3: Drone + Melodie</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ Übung 4: Puls vs. Vorzieher</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ Übung 5: Bass wandert, Ton bleibt</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Instrument-Tipps &amp; Stolperfallen</span>
        <span class="k-ratio-chip">Gitarre, Klavier &amp; Stimme</span>
      </div>
      <h4>Worauf es je nach Instrument besonders ankommt</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Gitarre: Das Pendel-Gesetz</strong>
          Deine Schlaghand ist ein mechanisches Pendel (<em>Ab – Auf – Ab – Auf</em>): Auch bei Gesangspausen oder Synkopen schwingt der Unterarm gleichmäßig im Raster durch – du lässt Saiten nur gezielt aus, statt anzuhalten.
        </div>
        <div class="physics-fact-item">
          <strong>Klavier: Schichtenweise aufbauen</strong>
          Beginne nur mit <em>linker Hand (Grundton auf 1) + Singen</em>. Nimm dann ruhige Dreiklänge der Rechten auf 1 und 3 hinzu. Komplexe Achtel-Grooves oder Gegenmelodien kommen ganz zum Schluss.
        </div>
        <div class="physics-fact-item">
          <strong>Die richtige Tonart wählen</strong>
          Musst du um hohe Töne kämpfen, bricht sofort die Handkoordination weg. Scheue dich nie vor einem <strong>Kapodaster</strong> oder Transponieren um ±2 Halbtöne, damit deine Stimme entspannt trägt.
        </div>
        <div class="physics-fact-item">
          <strong>Atempausen fest einkomponieren</strong>
          Oft stolpert man nicht am Takt <em>in</em> einer Zeile, sondern vor dem Einsatz der nächsten. Plane eine bewusste Viertel-Atmungs-Pause vor dem Refrain ein, während das Instrument sicher weiterträgt.
        </div>
      </div>
      <p class="k-tip"><strong>Lauscher-Tipp für zwischendurch:</strong> Kombiniere in Lauscher den Bereich <strong>Solfège</strong> oder <strong>Melodien</strong> bewusst damit, den gesuchten Zielton zuerst laut zu singen, bevor du tippst – so verknüpfen Ohr, Stimme und Griff direkt im Alltag.</p>
    </article>
  `;
},"vocals":function() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Menschliche Stimme</span>
        <span class="k-ratio-chip">Das erste Instrument</span>
      </div>
      <h4>Wie funktioniert die menschliche Stimme?</h4>
      <p>Die Stimme vereint drei mechanisch-akustische Systeme in einem einzigen Körper. Anders als bei einer Gitarre oder Flöte ist das „Gehäuse“ flexibel: Wir können innerhalb von Millisekunden Tonhöhe, Lautstärke, Obertongehalt und Sprachlaute (Vokale und Konsonanten) gleichzeitig verändern.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. Der Motor (Atmung &amp; Stütze)</strong>
          Beim Einatmen senkt sich das <em>Zwerchfell</em> kuppelabwärts und schafft Raum in der Lunge. Beim Singen steuern Bauch- und Zwischenrippenmuskulatur dosiert den <em>subglottalen Luftdruck</em> („Atemstütze“), statt den Hals zuzuschnüren.
        </div>
        <div class="physics-fact-item">
          <strong>2. Der Tonerzeuger (Kehlkopf &amp; Glottis)</strong>
          Im Kehlkopf spannen sich die zwei <em>Stimmlippen</em>. Der Luftdruck von unten drückt sie auf, ihre Spannkraft und der <em>Bernoulli-Effekt</em> schließen sie wieder (100–1000× pro Sekunde). Dabei entsteht ein obertonreiches Rohsignal.
        </div>
        <div class="physics-fact-item">
          <strong>3. Der Resonator (Vokaltrakt &amp; Formanten)</strong>
          Rachen, Mund- und Nasenraum filtern dieses Rohsignal. Durch Zunge, Kiefer, Lippen und Gaumensegel verschieben wir <em>Formanten</em> (Resonanzgipfel): So unterscheiden wir ein dunkles „U“ von einem hellen „I“.
        </div>
        <div class="physics-fact-item">
          <strong>4. Der Sängerformant (~3.000 Hz)</strong>
          Durch Weitung des tiefen Rachens bündeln geschulte klassische Stimmen Energie um 2,8–3,2 kHz. Da ein Orchester in diesem Frequenzband leiser wird, durchdringt eine Solo-Opernstimme 80 Instrumente völlig unverstärkt!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Vokalklang als Akkord hören</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Register &amp; Techniken</span>
        <span class="k-ratio-chip">Klangfarben</span>
      </div>
      <h4>Stimmregister &amp; Gesangstechniken</h4>
      <p>Je nachdem, welche Muskeln die Stimmlippen wie stark spannen und ob ihre ganze Muskelmasse oder nur die feinen Schleimhautränder schwingen, verändert sich der Stimmcharakter grundlegend:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Bruststimme (Modalregister, M1)</strong>
          Die gesamte Stimmlippenmasse schwingt voll mit. Resultat: warmer, geerdeter, obertonreicher Klang – unsere normale Sprechstimme und die Kraftbasis in tiefen und mittleren Lagen.
        </div>
        <div class="physics-fact-item">
          <strong>Kopfstimme &amp; Falsett (M2)</strong>
          Die Stimmlippen werden langgezogen und dünner; vor allem die feinen Randkanten schwingen. Klingt leichter, schwebender und flötenähnlicher (bei Männern abgesetzt als <em>Falsett</em>, bei Frauen nahtlos als lyrische Kopfstimme).
        </div>
        <div class="physics-fact-item">
          <strong>Mischstimme (Mix / Voix mixte)</strong>
          Überbrückt das <em>Passaggio</em> (Bruchstelle zwischen Brust- und Kopfregister). Durch balancierte Muskelspannung klingt der Übergang durchgängig stabil ohne plötzliches Kippen.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (Pop, Musical, Gospel)</strong>
          Verlängerte Bruststimm-Dominanz in die höhere Lage hinein mit starker Rumpfstütze und angepassten Vokalen – laut, direkt und voller Präsenz – meist bis etwa d²–f² (Frauen) bzw. a¹–c² (Männer).
        </div>
        <div class="physics-fact-item">
          <strong>Vibrato</strong>
          Natürliche, periodische Frequenz- und Lautstärkeschwankung von etwa 5–7 Hz bei entspannter Kehle. Verleiht langen Tönen Wärme und lässt eine Stimme im Ensemble leichter heraushören.
        </div>
        <div class="physics-fact-item">
          <strong>Scat &amp; Obertongesang</strong>
          <em>Scat</em> (Jazz) imitiert Bläser-Soli über rhythmische Silben („Shoo-be-doo“). Beim <em>Obertongesang</em> formt der Mundraum so spitze Resonanzen über einem tiefen Grundton, dass Obertöne als zweite Pfeif-Melodie hörbar werden!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Chorsatz (SATB)</span>
        <span class="k-ratio-chip">Stimmfächer &amp; Aufbau</span>
      </div>
      <h4>Wie ein Chor aufgeteilt ist: SATB &amp; Stimmlagen</h4>
      <p>Der Standard für gemischte Chöre weltweit heißt <strong>SATB</strong> – benannt nach den vier Hauptstimmen von oben nach unten. In größeren Chören wird jede dieser vier Gruppen oft nochmals in I (höher/heller) und II (tiefer/dunkler) aufgeteilt (achtstimmig: <em>SSAATTBB</em>).</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Sopran (S) • Umfang ca. c¹–c³</strong>
          Die höchste Frauen- oder Knabenstimme. Trägt meist die Hauptmelodie, führt Oberstimmen und sorgt für Strahlkraft und Glanz im Akkord.
        </div>
        <div class="physics-fact-item">
          <strong>Alt (A) • Umfang ca. f–e²</strong>
          Die tiefe Frauenstimme (oder tiefe Knaben-/Countertenor-Lage). Liefert das harmonische Herz (Terzen, Septimen, reibungsvolle Vorhalte) und dichtet den Klang unter dem Sopran ab.
        </div>
        <div class="physics-fact-item">
          <strong>Tenor (T) • Umfang ca. c–a¹</strong>
          Die hohe Männerstimme (klingt eine Oktave tiefer als oft im Violinschlüssel notiert!). Verbindet Männer- und Frauenregister, singt lyrische Gegenmelodien oder strahlende Spitzentöne.
        </div>
        <div class="physics-fact-item">
          <strong>Bass (B) • Umfang ca. E–e¹</strong>
          Die tiefste Männerstimme und das akustische Fundament des Chores. Der Bass gibt den harmonischen Grundton vor – intoniert der Bass sauber, rasten alle anderen Stimmen darüber ein.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzosopran, Bariton &amp; Countertenor</strong>
          Drei wichtige Zwischenfächer: <em>Mezzosopran</em> (a–a², warm zwischen Sopran und Alt), <em>Bariton</em> (G–g¹, häufigste Männerstimme zwischen Tenor und Bass) und <em>Countertenor</em> (männliche Alt-Lage per trainiertem Falsett).
        </div>
        <div class="physics-fact-item">
          <strong>Weitere Chorgattungen</strong>
          <em>Frauenchor (SSAA)</em> und <em>Männerchor (TTBB / Barbershop)</em> nutzen engere Lagen mit besonders dichten Oberton-Verschmelzungen. Im modernen <em>A-cappella-Pop</em> ersetzt eine Vocal-Percussion-Stimme (Beatbox) das Schlagzeug.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Sopran-Lage</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Alt-Lage</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Tenor-Lage</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Bass-Fundament</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Intonation &amp; Hören</span>
        <span class="k-ratio-chip">Reine Stimmung</span>
      </div>
      <h4>Warum ein A-cappella-Chor reiner klingt als ein Klavier</h4>
      <p>Ein Klavier ist <strong>gleichstufig temperiert</strong> gestimmt: Seine großen Terzen klingen etwa 14 Cent (etwa ein Siebtel Halbton) zu hoch, damit man in allen zwölf Tonarten spielen kann. Sängerinnen und Sänger sind jedoch nicht an feste Tasten gebunden.</p>
      <p>Singt ein Chor ohne Instrumente, passen sich die Stimmen automatisch den physikalischen <strong>reinen Frequenzverhältnissen</strong> (Oktave 2:1, Quinte 3:2, große Terz 5:4) an. Sobald eine Terz wirklich schwebungsfrei rein gesungen wird, verstärken sich die gemeinsamen Obertöne – der Chor klingt plötzlich ruhiger, voller und strahlender.</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Stimmaufbau (Bass → Sopran)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Voller SATB-Chorklang</button>
        <button class="btn-tool" data-open-warmup="true">▶ Bereich „Singen“ öffnen</button>
      </div>
    </article>
  `;
}}});
