/**
 * Lauscher • „Was ist neu?“ (kurze, vereinfachte Änderungsübersicht im Über-Fenster)
 *
 * Zeigt die letzten 5 Releases (LAUSCHER_WHATS_NEW_MAX_RELEASES) in schlichter, nutzerverständlicher
 * Sprache – Deutsch für „de“, Englisch für alle anderen App-Sprachen.
 *
 * Bei jedem Release pflegen (RELEASING.md):
 *  1. Neuen Eintrag ganz oben in LAUSCHER_WHATS_NEW_RELEASES ergänzen (3–5 kurze Punkte in DE & EN,
 *     verständlich für Lernende statt Entwickler-Notizen).
 *  2. version exakt wie in version.js (LAUSCHER_VERSION.name), date als JJJJ-MM-TT.
 *  3. Älteste Einträge kürzen, sodass höchstens LAUSCHER_WHATS_NEW_MAX_RELEASES (5) bleiben.
 * Der Projekt-Check prüft automatisch, dass der oberste Eintrag zu version.js passt.
 */

"use strict";

const LAUSCHER_WHATS_NEW_MAX_RELEASES = 5;

const LAUSCHER_WHATS_NEW_RELEASES = [
  {
    version: "0.71.0-beta",
    date: "2027-01-01",
    de: [
      "Sicherungen zusammenführen: Beim Laden eines Profils kannst du zwei Geräte verbinden. Fortschritte, Prüfungen, Meilensteine und eigene Themes bleiben von beiden erhalten, ohne dass etwas doppelt zählt.",
      "Geräte abgleichen auf lauscher.app: Über Konto → Lokal & Privat → „Geräte abgleichen“ hältst du deinen Lernstand per Code oder QR-Code auf Handy, Tablet und Computer synchron – freiwillig, ohne Konto und verschlüsselt.",
      "Neue Kontaktadresse: Nachrichten an den Entwickler gehen jetzt an info@lauscher.app (auch in Impressum, Datenschutz, Nutzungsbedingungen, Seite für Lehrkräfte und Barrierefreiheit)."
    ],
    en: [
      "Merge backups: when you load a backup, you can now combine it with the profile on this device. Progress, exams, milestones, and custom themes from both are kept without counting anything twice.",
      "Sync devices on lauscher.app: under Account → Local & Private → “Sync devices”, keep your progress in sync across phone, tablet, and computer with a code or QR code — optional, account-free, and encrypted.",
      "New contact address: messages to the developer now go to info@lauscher.app (updated in the legal notice, privacy policy, terms of use, teacher page, and accessibility statement)."
    ]
  },
  {
    version: "0.70.0-beta",
    date: "2027-01-01",
    de: [
      "Diktat wie in der echten Prüfung: In den Kombi-Prüfungen „Leistungsfach“ und „Hochschule · Grundlagen“ läuft jedes Diktat erst komplett, dann jeden Takt dreimal mit Schreibpause und zum Schluss noch einmal komplett.",
      "Neue Seiten und Übersicht: „Lauscher entdecken“ (lauscher.app/entdecken) mit sechs Hörvergleichen, eine eigene Seite für Lehrkräfte (lauscher.app/lehrkraefte) sowie „Was ist neu?“ direkt unter „Über Lauscher“.",
      "Einfachere Einführung und erste Übungen mit Zeichnungen zum Anhören, schnellerer App-Start und gezielter Paar-Vergleich am Anfang von „Gerade knifflig“.",
      "Neues Pride-Theme „Tutti Frutti“ (hell und dunkel sofort wählbar) sowie bessere Bedienbarkeit bei starkem Zoom, beim Notenlesen mit Screenreader und größeren Tippflächen.",
      "Große Fach- und Fehlerprüfung: sauberere Chorstimme, genauere Texte, Liedbeispiele und Tonnamen in allen 21 Sprachen sowie zuverlässiger Offline-Start schon nach dem ersten Besuch."
    ],
    en: [
      "Dictation like a real exam: in “Advanced School” and “College Foundations”, each dictation plays through once, then each bar three times with a pause to write, then once more in full.",
      "New pages and overview: “Discover Lauscher” (lauscher.app/entdecken) with six listening comparisons, a dedicated page for teachers (lauscher.app/teachers), and “What’s New” inside “About Lauscher”.",
      "Simpler welcome steps and first exercises with illustrated listening cards, faster startup, and a focused two-answer comparison at the start of “Tricky right now”.",
      "New Pride theme “Tutti Frutti” (light and dark from day one) plus accessibility improvements for high zoom, screen-reader note descriptions, and larger touch targets.",
      "Major accuracy and offline polish: better-tuned choir voice, more precise explanations, song examples and note names in all 21 languages, and reliable offline use right from the first visit."
    ]
  },
  {
    version: "0.69.0-beta",
    date: "2026-12-30",
    de: [
      "Lauscher als App unter lauscher.app: Schritt-für-Schritt-Anleitung für den Home-Bildschirm (mit Fortschritt-Übernahme) und neue Android-Downloadseite unter lauscher.app/android.",
      "Hausaufgaben mit Umfang („10 Aufgaben“ oder „5 Min.“), eigenem Hinweis und der neuen Karte „Für deine Stunde“ als kurze Übersicht für den Unterricht.",
      "Neue Pille „Auswahl“ in vielen Hörübungen: gezielt nur ausgewählte Antworten oder deine letzten Verwechslungen üben – auch direkt nach einem Fehler.",
      "„Noch nachhören“ nach dem ersten Übetag im Lernpfad, sanfterer Einstieg bei melodischen Intervallen und neue Schritte für eigene Songs und Notenlesen in Lernpfaden.",
      "Neues App-Icon sowie überarbeitete Bonus-Themes („Konzertsaal“ in Samt und Gold, „Analog-Studio“ in gebürstetem Metall)."
    ],
    en: [
      "Lauscher as an app at lauscher.app: browser-specific guide for adding it to your home screen (including bringing your progress along) and a new Android download page at lauscher.app/android.",
      "Homework now supports an amount (“10 tasks” or “5 min”), a short note, and the new “For your lesson” summary card.",
      "New “Answers” chip across many listening exercises: practice only the answers you choose or your recent mix-ups — also offered right after a mistake.",
      "“Listen a little longer” after your first day in a learning path, gentler starts for melodic intervals, and new own-song and reading-music steps in learning paths.",
      "Refreshed app icon and redesigned bonus themes (“Concert Hall” in velvet and gold, “Analog Studio” in brushed metal)."
    ]
  },
  {
    version: "0.68.0-beta",
    date: "2026-12-30",
    de: [
      "Neue Übungen: „Welcher Akkord passt?“ (Kadenzen), „Tonleitern bilden“ (Noten) und „Stell dir die Quinte vor“ fürs innere Hören ohne Mikrofon.",
      "Sanfter Einstieg und Wiedereinstieg: Beim ersten Start beginnt alles mit einem Klang; nach einer längeren Pause begrüßt dich Lauschebär mit drei leichten Aufgaben ohne Druck.",
      "Freiwillige Hörhilfen für Dur/Moll und Quarte/Quinte sowie eine neue Hörlektion für deine ersten vier Intervalle.",
      "„Nur hören“ klappt jetzt komplett ohne Hinsehen (mit klingender Lösung und aktivem Bildschirm), und der automatische Hörvergleich nach Fehlern ist standardmäßig an.",
      "Lernpfade zeigen jetzt anschaulich, wie Häkchen entstehen, und machen beim Weiterüben genau dort weiter, wo du aufgehört hast."
    ],
    en: [
      "New exercises: “Which chord fits?” (Cadences), “Writing scales” (Notation), and “Imagine the fifth” for inner hearing without a microphone.",
      "Gentle start and return: first launch begins with a sound right away, and after a longer break Lauschebär welcomes you back with three easy, no-pressure tasks.",
      "Voluntary listening comparisons for major/minor and fourths/fifths, plus a new listening lesson for your first four intervals.",
      "“Listen Only” now works without looking at the screen (with audible answers and screen wake lock), and automatic comparison after mistakes is on by default.",
      "Learning paths now explain visually how checkmarks work and pick up right where you left off."
    ]
  },
  {
    version: "0.67.0-beta",
    date: "2026-12-28",
    de: [
      "„Wechselndes Instrument“ unter Lautstärke spielt jede Aufgabe abwechselnd mit Klavier, Gitarre, Streichern, Blechbläsern oder Stimme; deine Instrumentenwahl bleibt beim Neustart erhalten.",
      "Schnelltests in Lernpfaden lassen dich bekannte Übungen einer Stufe abkürzen; bereits gemeisterte höhere Stufen zählen nun automatisch für leichtere mit.",
      "Neuer Wissensartikel zur Kodály-Methode mit Hörbeispielen, Handzeichen und Rhythmussilben.",
      "Neuer Hörvergleich nach Fehlern in den Einstellungen sowie eine größere Anzeige im Modus „Heute nur hören“.",
      "Einheitliche Übungsnamen in der gesamten App und eine übersichtlichere Tagesübersicht im Übe-Kalender."
    ],
    en: [
      "“Rotating Instrument” under Volume alternates each task across piano, guitar, strings, brass, and voice; your instrument selection is now saved across restarts.",
      "Quick tests in learning paths let you check off exercises you already know, and mastering a higher level now counts toward lower levels too.",
      "New Knowledge article on the Kodály Method with audio examples, hand signs, and rhythm syllables.",
      "New “Play comparison after mistakes” setting and larger sound labels in “Just listening today”.",
      "Consistent exercise names throughout the app and a cleaner day overview in the practice calendar."
    ]
  }
];

function formatWhatsNewDate(isoDate, docLang) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDate || "").trim());
  if (!m) return String(isoDate || "");
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  if (docLang === "de") {
    return `${String(day).padStart(2, "0")}.${String(month).padStart(2, "0")}.${year}`;
  }
  try {
    const dt = new Date(Date.UTC(year, month - 1, day));
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      timeZone: "UTC"
    }).format(dt);
  } catch (_) {
    return `${year}-${m[2]}-${m[3]}`;
  }
}

/**
 * Liefert die aufbereiteten Änderungsnotizen in Deutsch (für „de“) oder Englisch (alle anderen Sprachen).
 */
function getWhatsNewData(lang = "de") {
  const useDe = lang === "de";
  const docLang = useDe ? "de" : "en";
  const releases = LAUSCHER_WHATS_NEW_RELEASES.slice(0, LAUSCHER_WHATS_NEW_MAX_RELEASES).map((entry) => {
    const items = useDe && Array.isArray(entry.de) && entry.de.length
      ? entry.de
      : (Array.isArray(entry.en) ? entry.en : []);
    return {
      version: String(entry.version || ""),
      date: String(entry.date || ""),
      dateLabel: formatWhatsNewDate(entry.date, docLang),
      items: items.slice()
    };
  });
  return {
    lang: docLang,
    showLangNotice: lang !== "de" && lang !== "en",
    releases
  };
}
