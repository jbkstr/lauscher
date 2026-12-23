/**
 * Lauscher • Rechtstexte (Impressum, Datenschutzerklärung, Nutzungsbedingungen & Lizenzen)
 *
 * Einzige Textquelle für Impressum, Datenschutzerklärung, Nutzungsbedingungen und Open-Source-Lizenzen:
 * Alle vier werden in der App im Über-Fenster angezeigt (js/navigation.js → openAboutLegal) sowie auf den
 * öffentlichen Seiten imprint.html, privacy.html, terms.html und licenses.html.
 *
 * ⚠️ ENTWURF sind noch die Nutzungsbedingungen. Impressum und Datenschutz hat der Betreiber am 23.12.2026
 * freigegeben, ohne anwaltliche Prüfung. Offen und bei Änderungen zu beachten:
 *  - Bei Änderungen das Datum („Stand“) anpassen.
 *  - Ko-fi erst wieder beschreiben (DE + EN), wenn ABOUT_SUPPORT_ENABLED (js/navigation.js) an ist.
 *  - Nutzungsbedingungen: Haftungsklausel für unentgeltliche Überlassung (§§ 521, 523, 524 BGB)
 *    sowie Nutzungsumfang (privat / Musikunterricht) prüfen lassen; bei künftigen Spenden oder
 *    Käufen entsprechend ergänzen.
 *  - Lizenzen: Bei neuen Bibliotheken, Schriftarten, Plugins oder Klang-Samples nachpflegen.
 *  - Danach in LAUSCHER_LEGAL_DRAFT nur das geprüfte Dokument auf false setzen (Entwurfs-Hinweis aus).
 *  - Vor TestFlight, Play-Tests oder Store-Start: Absturzberichte beschreiben, mit Rechtsgrundlage und Frist.
 *  - Beim Verknüpfen von „App bewerten“ den jeweiligen App-Store ergänzen.
 *  - Impressumspflicht (§ 5 DDG) für App und Website mitklären lassen.
 *  - Store-Formulare (Play „Datensicherheit“, Apple „App-Datenschutz“): voraussichtlich
 *    „Keine Daten erhoben“ – gegen die aktuellen Definitionen prüfen.
 * Deutsch ist die maßgebliche Fassung; andere App-Sprachen zeigen die englische Übersetzung.
 */

"use strict";

// Entwurfs-Hinweis je Dokument: Eine Freigabe gilt nie für die anderen mit.
const LAUSCHER_LEGAL_DRAFT = { imprint: false, privacy: false, terms: true };
const LAUSCHER_IMPRINT_URL = "https://jbkstr.github.io/lauscher/imprint.html";
const LAUSCHER_PRIVACY_URL = "https://jbkstr.github.io/lauscher/privacy.html";
const LAUSCHER_TERMS_URL = "https://jbkstr.github.io/lauscher/terms.html";
const LAUSCHER_LICENSES_URL = "https://jbkstr.github.io/lauscher/licenses.html";
const LAUSCHER_LEGAL_URLS = {
  imprint: LAUSCHER_IMPRINT_URL,
  privacy: LAUSCHER_PRIVACY_URL,
  terms: LAUSCHER_TERMS_URL,
  licenses: LAUSCHER_LICENSES_URL
};

const LAUSCHER_MIT_BODY = `Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.`;

const LAUSCHER_OFL_DISPLAY_HEADER = `Lauscher Display — Customized heading derivative for Lauscher (2026)
Based on Ysabeau by Christian Thalmann / Catharsis Fonts (https://github.com/CatharsisFonts/Ysabeau),
licensed under the SIL Open Font License, Version 1.1.
Musical accidentals (sharp, flat, natural) derived from Lauscher Sans (Andika 7.000, SIL OFL 1.1).

Original copyright notice & full license text:

Copyright 2023 The Ysabeau Project Authors (https://github.com/CatharsisFonts/Ysabeau)`;

const LAUSCHER_OFL_1_1_TEXT = `Lauscher Sans — Customized derivative for Lauscher (2026)
Based on Andika 7.000 by SIL International (https://software.sil.org/andika/),
licensed under the SIL Open Font License, Version 1.1.
Reserved Font Names of the original typeface are not used in this modified version.

Original copyright notice & full license text:

Copyright (c) 2004-2025 SIL International (https://software.sil.org/andika/)
with Reserved Font Names "Andika" and "SIL".

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
https://openfontlicense.org

-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide development of collaborative font projects, to support the font creation efforts of academic and linguistic communities, and to provide a free and open framework in which fonts may be shared and improved in partnership with others.

The OFL allows the licensed fonts to be used, studied, modified and redistributed freely as long as they are not sold by themselves. The fonts, including any derivative works, can be bundled, embedded, redistributed and/or sold with any software provided that any reserved names are not used by derivative works. The fonts and derivatives, however, cannot be released under any other type of license. The requirement for fonts to remain under this license does not apply to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright Holder(s) under this license and clearly marked as such. This may include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the copyright statement(s).

"Original Version" refers to the collection of Font Software components as distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting, or substituting -- in part or in whole -- any of the components of the Original Version, by changing formats or by porting the Font Software to a new environment.

"Author" refers to any designer, engineer, programmer, technical writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining a copy of the Font Software, to use, study, copy, merge, embed, modify, redistribute, and sell modified and unmodified copies of the Font Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components, in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled, redistributed and/or sold with any software, provided that each copy contains the above copyright notice and this license. These can be included either as stand-alone text files, human-readable headers or in the appropriate machine-readable metadata fields within text or binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font Name(s) unless explicit written permission is granted by the corresponding Copyright Holder. This restriction only applies to the primary font name as presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font Software shall not be used to promote, endorse or advertise any Modified Version, except to acknowledge the contribution(s) of the Copyright Holder(s) and the Author(s) or with their explicit written permission.

5) The Font Software, modified or unmodified, in part or in whole, must be distributed entirely under this license, and must not be distributed under any other license. The requirement for fonts to remain under this license does not apply to any document created using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE FONT SOFTWARE.`;

const LAUSCHER_APACHE_2_0_NOTICE = `Copyright (c) The Android Open Source Project

Licensed under the Apache License, Version 2.0 (the "License"); you may not use these libraries except in compliance with the License. You may obtain a copy of the License at:

https://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.`;

const LAUSCHER_LEGAL_DOCS = {
  imprint: {
    de: {
      title: "Impressum",
      updated: "Stand: 23.12.2026",
      draftNotice: "Entwurf – noch nicht rechtlich geprüft.",
      html: `
<p>Dieses Impressum gilt für <strong>Lauscher</strong> (Web-Version unter <a href="https://jbkstr.github.io/lauscher/" target="_blank" rel="noopener">jbkstr.github.io/<wbr>lauscher</a>, Android-App und, sobald verfügbar, iOS-App).</p>

<h3>Anbieter und Verantwortlicher für die Inhalte</h3>
<p>Jens Strauch<br>Merveldtstraße 255<br>45663 Recklinghausen<br>Deutschland</p>
<p>Ich entwickle Lauscher als privates, nicht kommerzielles Hobbyprojekt. Die App ist kostenlos und werbefrei.</p>

<h3>Kontakt</h3>
<p>E-Mail: <a href="mailto:lauscher-app@proton.me">lauscher-app@proton.me</a></p>

<h3>Urheberrecht &amp; Lizenzen</h3>
<p>Inhalte, Texte, Grafiken, Gestaltung und Programmcode dieser App unterliegen dem Urheberrecht. Hinweise zu verwendeten Open-Source-Komponenten, Schriften und Klang-Samples findest du unter <a href="https://jbkstr.github.io/lauscher/licenses.html" data-legal-nav="licenses">Lizenzen</a>.</p>

<h3>Weitere rechtliche Hinweise</h3>
<ul>
  <li><a href="https://jbkstr.github.io/lauscher/privacy.html" data-legal-nav="privacy">Datenschutzerklärung</a></li>
  <li><a href="https://jbkstr.github.io/lauscher/terms.html" data-legal-nav="terms">Nutzungsbedingungen</a></li>
</ul>
`
    },
    en: {
      title: "Legal Notice (Imprint)",
      updated: "Last updated: 23 Dec 2026",
      draftNotice: "Draft – not yet legally reviewed.",
      langNotice: "The German version is legally binding; this English version is provided for convenience.",
      html: `
<p>This legal notice applies to the <strong>Lauscher</strong> app (web version at <a href="https://jbkstr.github.io/lauscher/" target="_blank" rel="noopener">jbkstr.github.io/<wbr>lauscher</a>, the Android app and, once available, the iOS app).</p>

<h3>Provider and person responsible for content</h3>
<p>Jens Strauch<br>Merveldtstraße 255<br>45663 Recklinghausen<br>Germany</p>
<p>I develop Lauscher as a personal, non-commercial hobby project. The app is free to use and has no ads.</p>

<h3>Contact</h3>
<p>Email: <a href="mailto:lauscher-app@proton.me">lauscher-app@proton.me</a></p>

<h3>Copyright &amp; Licenses</h3>
<p>Content, texts, artwork, design and source code of this app are protected by copyright. Information on open-source components, fonts and audio samples used can be found under <a href="https://jbkstr.github.io/lauscher/licenses.html?lang=en" data-legal-nav="licenses">Licenses</a>.</p>

<h3>Further legal information</h3>
<ul>
  <li><a href="https://jbkstr.github.io/lauscher/privacy.html?lang=en" data-legal-nav="privacy">Privacy Policy</a></li>
  <li><a href="https://jbkstr.github.io/lauscher/terms.html?lang=en" data-legal-nav="terms">Terms of Use</a></li>
</ul>
`
    }
  },

  privacy: {
    de: {
      title: "Datenschutzerklärung",
      updated: "Stand: 23.12.2026",
      draftNotice: "Entwurf – noch nicht rechtlich geprüft.",
      html: `
<p>Diese Datenschutzerklärung gilt für die App <strong>Lauscher</strong>. Das umfasst die Web-Version unter <a href="https://jbkstr.github.io/lauscher/" target="_blank" rel="noopener">jbkstr.github.io/<wbr>lauscher</a>, die Android-App und, sobald sie verfügbar ist, die iOS-App. Sie erklärt, welche Daten anfallen, wo sie bleiben und welche Rechte du hast.</p>

<h3>Kurz gesagt</h3>
<ul>
  <li>Lauscher hat <strong>kein Benutzerkonto, keine Werbung, kein Tracking und keine Analyse-Werkzeuge</strong>.</li>
  <li>Lauscher wertet deinen Lernstand auf deinem Gerät aus und wählt passende Aufgaben aus. Beim Üben erhalte ich dein Profil und deine Ergebnisse nicht. Auf iPhone und iPad können App-Daten im Geräte-Backup enthalten sein.</li>
  <li>Die <strong>Übungsstatistik</strong> ist freiwillig und zunächst ausgeschaltet. Erst wenn du sie einschaltest, erfasst Lauscher deine Übungstage und Übezeit auf deinem Gerät. Vorhandene Statistikdaten können in Profil- und Geräte-Backups enthalten sein.</li>
  <li>Das <strong>Mikrofon</strong> wird nur im Stimmgerät (Tuner) und in den Singübungen („Intervalle treffen“, „Stufen treffen“, „Melodien treffen“, „Vom Blatt singen“, „Eine Stimme nachsingen“) genutzt, und nur, wenn du es startest. Lauscher erkennt die Tonhöhe auf deinem Gerät. Es entsteht <strong>keine Tondatei</strong> und kein Ton wird verschickt.</li>
  <li>Beim Laden und Aktualisieren der Web-Version verarbeiten GitHub und Fastly Verbindungsdaten. Weitere Empfänger können Daten erhalten, wenn du eine Sicherung, eine Hausaufgabe oder die App teilst, einen Link öffnest oder mir schreibst.</li>
</ul>

<h3>1. Verantwortlicher</h3>
<p>Jens Strauch<br>Merveldtstraße 255<br>45663 Recklinghausen<br>Deutschland</p>
<p>E-Mail: <a href="mailto:lauscher-app@proton.me">lauscher-app@proton.me</a></p>

<h3>2. Lokale Daten auf deinem Gerät</h3>
<p><strong>Überblick</strong></p>
<ul>
  <li>Lauscher merkt sich Einstellungen, Profil und Lernstand auf deinem Gerät. Ich erhalte sie nicht.</li>
  <li>Einen Namen musst du nicht eingeben.</li>
  <li>Übungstage und Übezeit speichert Lauscher nur, wenn du die Übungsstatistik einschaltest.</li>
  <li>Du kannst deine Daten jederzeit löschen. Wie das geht, steht am Ende dieses Abschnitts.</li>
</ul>
<p><strong>Im Einzelnen</strong></p>
<p>Damit Lauscher deine Einstellungen behält, speichert die App Folgendes im lokalen Speicher deines Geräts (Web-Speicher „localStorage“ des Browsers bzw. der App). Die Android- und die iOS-App legen davon zusätzlich eine Kopie als Datei im geschützten Speicher der App ab (Darstellung und Sprache, Entdecker-Modus mit dem Prüfwert der PIN, Profil, eigene Farbschemata, Übe-Erinnerung und gegebenenfalls, dass du die Übungsstatistik ausgeschaltet hast), um deinen Stand wiederherzustellen, falls der Web-Speicher verloren geht. Lässt sich ein gespeichertes Profil nicht mehr vollständig lesen, behält die App eine Kopie davon, bis du sie löschst oder wiederherstellst. Die Web-Version bittet den Browser außerdem, diese Daten nicht von selbst zu löschen. Gespeichert werden:</p>
<ul>
  <li><strong>Darstellung und Sprache:</strong> gewähltes Farbschema, hell/dunkel, App-Sprache, ob die nächste Aufgabe automatisch startet, ob richtige Antworten nachklingen und ob du den Willkommens-Assistenten abgeschlossen hast.</li>
  <li><strong>Profil:</strong> optional ein Name oder Spitzname, mit dem dich die App anspricht; gewählte Instrumente bzw. Rollen und Trainingsschwerpunkte; Notations- und Anzeigeoptionen; Übungsdauer und Pausen-Erinnerung; Klavierklang, Raumklang und Mixer-Einstellungen; Metronom-Profile, gemerkte Übungen, eigene Übe-Mixe und Tuner-Einstellungen; eigene Farbschemata; die letzten Prüfungsergebnisse mit Zeitpunkt (höchstens 25 Einträge) sowie je bestandener Prüfungsstufe, wann sie bestanden wurde und wann eine freiwillige Wiederholung ansteht. Kombi-Prüfungen verwenden denselben lokal gespeicherten Prüfungsverlauf wie die Einzelprüfungen.</li>
  <li><strong>Hörvergleiche (Dur und Moll, kleine und große Terz):</strong> Lauscher speichert im Profil je Thema höchstens zwei vollständige Durchgänge. Für jeden Durchgang merkt sich die App den lokalen Kalendertag, die Version und Variante des Aufgabenplans, die Reihenfolge der Aufgaben und deine Antworten. Daraus berechnet sie das Ergebnis auf deinem Gerät. Es hat keinen Einfluss auf deine Übungsstatistik oder deinen Lernpfad. Das freiwillige Nachhören und der direkte Klangvergleich nach dem zweiten Durchgang werden nicht gespeichert und verändern weder den Vergleich noch deinen Übungsstand. Die App speichert dafür keine Tonaufnahmen. Ein neuer Vergleich ersetzt den bisherigen erst nach dem ersten vollständigen Durchgang. Beim Zurücksetzen des Profils werden die Vergleiche gelöscht.</li>
  <li>Der persönliche Tagesrückblick nutzt die Ergebnisse der Runde. Die musikalische Zugabe ist freiwillig. Deine Klangwahl wird nicht gespeichert.</li>
  <li><strong>Übungsstand:</strong> die zuletzt gewählte Übung sowie die gewählte Stufe und Optionen je Übung, damit du nach einem Neustart dort weitermachen kannst. Außerdem merkt sich Lauscher, welche Antworten dir zuletzt schwerfielen und womit du sie verwechselt hast (z. B. kleine mit großer Sexte), damit sie beim Üben etwas häufiger drankommen. Diese Angaben verblassen nach einigen Tagen von selbst. Je Übungsstufe zählt Lauscher außerdem die gelösten Aufgaben (höchstens bis 75) und die Tage, an denen du sie geübt hast (höchstens bis 2). Lauscher merkt sich den letzten dieser Tage, wie viele der letzten 20 Aufgaben auf Anhieb richtig waren, ob die Stufe als sicher gilt und wann sie wieder zum Auffrischen dran ist. Diese Angaben braucht die App, um deinen Lernfortschritt zu zeigen und passende Aufgaben auszuwählen. Sie werden unabhängig von der Übungsstatistik gespeichert. In Profilen aus älteren Versionen können höhere Zahlen stehen, bis du die bisherige Statistik löschst.</li>
  <li><strong>Meilensteine und Tagesrunde:</strong> freigeschaltete Meilensteine mit dem Zeitpunkt der Freischaltung und die Angaben, die sie auslösen: welche Übungsbereiche, Werkzeuge und Wissensartikel du schon genutzt hast, welche Prüfungsbereiche du bestanden hast und Zähler für einzelne Fähigkeiten, zum Beispiel deine längste Serie richtiger Antworten. Diese Zähler enden, sobald das höchste Ziel erreicht ist, spätestens bei 20. Dazu kommen der Tag der letzten Tagesrunde und der letzten Runde mit Auffrischung, die gewählte Rundenlänge, ein optionales Wochenziel sowie der gewählte Lernpfad und der Tag, an dem du ihn begonnen hast. Den Fortschritt im Lernpfad speichert Lauscher nicht, sondern berechnet ihn aus deinem Übungsstand. Die Tagesrunde nutzt den aktiven Lernpfad und den Übungsstand zur Auswahl passender Übungen.</li>
  <li><strong>Übungsstatistik (freiwillig):</strong> nur wenn du sie einschaltest. Welche Daten das sind, steht im nächsten Absatz.</li>
  <li><strong>Entdecker-Modus:</strong> ob der vereinfachte Modus für Kinder und Einsteiger aktiv ist und – falls du eine einrichtest – die 4-stellige Eltern-/Lehrkraft-PIN. Die PIN wird nicht im Klartext gespeichert, sondern nur als Prüfwert (Hash), mit dem die App die Eingabe vergleicht.</li>
  <li><strong>Gerätespezifisch:</strong> eine selbst eingemessene Tap-Latenz für Rhythmus-Übungen mit dem Zeitpunkt der Messung, die MIDI-Einstellungen einschließlich Kennung und Name des gewählten Instruments, die Vibrationseinstellung in der Android- und iOS-App, ob Tastenkürzel ausgeschaltet sind und ob du die Übungsstatistik ein- oder ausgeschaltet hast. Diese Angaben gehören nicht zur Profil-Sicherung.</li>
  <li><strong>Übe-Erinnerung (Android- und iOS-App):</strong> ob sie eingeschaltet ist, die gewählten Wochentage und die Uhrzeit. Ist sie eingeschaltet, plant die App die nächsten Erinnerungen im Voraus auf deinem Gerät. Deren Texte können deinen Profilnamen und Angaben zu deinem Übungsstand enthalten (z. B. sichere Stufen, bei eingeschalteter Übungsstatistik auch deine Übungstage) und erscheinen als Benachrichtigung, je nach Geräteeinstellung auch auf dem Sperrbildschirm.</li>
  <li><strong>Laufende Prüfung:</strong> Lauscher speichert Aufgaben und bisherige Antworten im Sitzungsspeicher („sessionStorage“), damit du nach einem Neuladen weitermachen kannst. Beim Abschluss oder Abbruch wird der Zwischenstand gelöscht. Ist er älter als zwölf Stunden, lässt sich die Prüfung damit nicht mehr fortsetzen. Die Web-Version merkt sich hier auch kurz den letzten Aktualisierungsvorgang, um wiederholtes Neuladen zu verhindern.</li>
</ul>
<p><strong>Freiwillige Übungsstatistik.</strong> Lauscher kann festhalten, an welchen Tagen und wie lange du geübt hast. Damit zeigt dir die App deinen Übungskalender mit Tagesrückblick, dein Wochenziel und die Meilensteine für Übungstage, Übezeit und Aufgabenzahl. Diese Statistik ist zu Beginn ausgeschaltet. Du kannst sie im Willkommens-Assistenten oder jederzeit in den App-Einstellungen über „Übungsstatistik speichern“ einschalten. Ist im Entdecker-Modus eine Eltern-PIN eingerichtet, fragt die App vor dem Einschalten nach dieser PIN; ausschalten lässt sich die Statistik jederzeit ohne PIN. Ohne sie kannst du alle Übungen, Prüfungen, Tagesrunden und Lernpfade nutzen, und dein Lernfortschritt bleibt erhalten. Bei eingeschalteter Statistik zeichnet Lauscher Folgendes auf:</p>
<ul>
  <li>deine Übungstage (höchstens 400) und deine längste Übezeit an einem Tag;</li>
  <li>für jeden der letzten 120 Übungstage die Zahl der gelösten Aufgaben, die aktive Übezeit, je Übung die Zahl der gelösten und der auf Anhieb richtigen Aufgaben, die Zahl der Einsingprogramme und ob du die Tagesrunde abgeschlossen hast;</li>
  <li>die Gesamtzahl gelöster Aufgaben und abgeschlossener Tagesrunden.</li>
</ul>
<p>Schaltest du die Statistik aus, endet die Aufzeichnung sofort. Bereits gespeicherte Daten bleiben, bis du sie in den App-Einstellungen über „Bisherige Statistik löschen“ entfernst. Direkt danach kannst du das Löschen kurz rückgängig machen. Lernfortschritt, Prüfungsergebnisse und freigeschaltete Meilensteine bleiben dabei erhalten. Schaltest du die Statistik später wieder ein, zählt sie ab diesem Zeitpunkt. Die Zeit dazwischen trägt Lauscher nicht nach.</p>
<p>Hast du Lauscher schon vor dieser Wahlmöglichkeit genutzt, ist die Aufzeichnung ebenfalls ausgeschaltet, bis du sie einschaltest. Deine bisherige Statistik löscht die App nicht von selbst. Die Übungsstatistik wird nicht an mich übermittelt.</p>
<p>Damit sich die Musik abwechselt, merkt sich Lauscher die zuletzt gespielten Schlussstücke und Hörpausen nur während der laufenden Sitzung im Arbeitsspeicher. Beim Neuladen oder Neustart beginnt die Auswahl ohne diesen Verlauf.</p>
<p>Darüber hinaus speichert Lauscher <strong>keinen</strong> Verlauf deiner einzelnen Antworten aus regulären Übungen und keine Protokolle einzelner Sitzungen. Bei Notendiktaten bleiben deine Entwürfe und die Schritte zum Rückgängigmachen nur im Arbeitsspeicher deines Geräts. Welche Aufgabe nach einem Fehler in derselben Sitzung noch einmal drankommt, merkt sich die App nur, solange sie geöffnet ist; die oben unter „Übungsstand“ genannten Verwechslungen bleiben dagegen gespeichert, bis sie verblassen.</p>
<p><strong>Hausaufgaben-Links und QR-Codes</strong> erstellt Lauscher auf deinem Gerät. Sie enthalten die Übung, Stufe und Optionen, den Übe-Mix oder den Lernpfad mit der gewählten Etappe sowie gegebenenfalls deinen eigenen Titel. Lauscher fügt keine Profildaten hinzu. Schreibe keine persönlichen Angaben in den Titel. Beim normalen Seitenaufruf sendet der Browser den Teil nach dem „#“ nicht an den Webserver. Wer den ganzen Link oder QR-Code erhält, kann diese Angaben lesen.</p>
<p><strong>Externe Links und „Lauscher teilen“</strong> öffnen die gewählte Seite oder App erst, wenn du darauf tippst. Schon beim Öffnen können Anbieter wie WhatsApp und Telegram deine IP-Adresse und Angaben aus dem Link erhalten, etwa den Empfehlungstext und die Download-Adresse. Ob du die Nachricht anschließend verschickst, entscheidest du selbst.</p>
<p><strong>Speichern und Auslesen auf deinem Gerät.</strong> Wenn du eine Sprache auswählst, eine Prüfung beginnst, deinen Lernstand behältst oder eine Übe-Erinnerung einrichtest, speichert Lauscher die dafür nötigen Angaben auf deinem Gerät. Soweit das Speichern oder Auslesen für eine von dir ausdrücklich gewünschte Funktion unbedingt erforderlich ist, gilt § 25 Abs. 2 Nr. 2 TDDDG. Das gilt auch für die Übungsstatistik: Lauscher zeichnet sie erst auf, wenn du sie einschaltest. Ohne diese Daten kann die App Übungskalender und Wochenziel nicht anzeigen. Du kannst sie jederzeit wieder ausschalten. Die Web-Version speichert außerdem Dateien für den Offline-Betrieb (Abschnitt 6).</p>
<p><strong>Profil und Backups.</strong> Beim Üben überträgt Lauscher dein Profil nicht an mich. Du kannst Sicherungen selbst weitergeben (Abschnitt 4). Die automatische Android-Datensicherung in dein Google-Konto ist für Lauscher abgeschaltet. Für den Umzug auf ein neues Gerät kannst du die Profil-Sicherung nutzen. Auf iPhone und iPad können App-Daten Teil eines iCloud-Backups oder einer Sicherung auf deinem Computer sein. Das steuerst du in den Geräteeinstellungen. Auf diese Backups habe ich keinen Zugriff.</p>
<p><strong>Speicherdauer und Löschung.</strong> Einstellungen und Lernstand bleiben grundsätzlich gespeichert, bis du sie änderst, zurücksetzt oder die App- bzw. Website-Daten löschst. Für einzelne Daten gelten die oben genannten Grenzen. Du kannst deine Daten selbst löschen:</p>
<ul>
  <li>für einzelne Übungsstufen oder eine gesamte Übung direkt über das Menü („Fortschritt verwalten“) in der jeweiligen Stufenauswahl (Übezeit, Kalender und Meilensteine bleiben erhalten);</li>
  <li>nur die Übungsstatistik in den <strong>App-Einstellungen über „Bisherige Statistik löschen“</strong>;</li>
  <li>in der App unter <strong>Konto → Lokal &amp; Privat → „Profil zurücksetzen“</strong> (schaltet auch die Übungsstatistik aus);</li>
  <li>in den <strong>App-Einstellungen über „App zurücksetzen“</strong> (löscht Profil, Übungsstand und alle Einstellungen der App; nicht gelöscht werden Sicherungsdateien, die du auf dem Gerät gespeichert oder geteilt hast, und die Programmdateien, die die Web-Version für die Offline-Nutzung ablegt);</li>
  <li>durch Deinstallieren der App bzw. Löschen der Website-Daten im Browser.</li>
</ul>

<h3>3. Mikrofon (Stimmgerät / Tuner und Singübungen)</h3>
<p>Wenn du im Werkzeug „Tuner“ auf Start tippst oder in einer Singübung („Intervalle treffen“, „Stufen treffen“, „Melodien treffen“, „Vom Blatt singen“, „Eine Stimme nachsingen“) die Aufgabe startest bzw. aufs Mikrofon-Feld tippst, fragt dein Gerät bei Bedarf nach der Mikrofonfreigabe. Sobald die Gerätefreigabe erteilt ist, wertet Lauscher das Mikrofonsignal <strong>in Echtzeit auf deinem Gerät</strong> aus, um die Tonhöhe anzuzeigen bzw. zu prüfen, ob du die gesuchten Töne getroffen hast.</p>
<ul>
  <li>Lauscher verarbeitet kurze Tonabschnitte im Arbeitsspeicher und überschreibt sie laufend. Es entsteht <strong>keine Tondatei</strong>. Dein Ton wird nicht verschickt. Ob du eine Aufgabe gelöst hast, kann in deinem Übungsstand stehen.</li>
  <li>Das Mikrofon schaltet sich aus, wenn du den Tuner stoppst oder verlässt, die Singübung verlässt oder die App in den Hintergrund wechselst. In den Singübungen bleibt es zwischen zwei Aufgaben eingeschaltet, auch wenn du eine Runde stoppst oder zur nächsten Aufgabe gehst. Beginnst du keine neue Runde, schaltet es sich spätestens nach 45 Sekunden aus. Der Tuner läuft bei Stille weiter.</li>
  <li>Für eine genauere Erkennung bevorzugt Lauscher das eingebaute Mikrofon. Dafür liest die App die Liste der verfügbaren Mikrofone. Sie speichert diese Liste nicht.</li>
  <li>Ohne Gerätefreigabe funktioniert die übrige App unverändert.</li>
  <li>Du kannst die Mikrofonfreigabe jederzeit in den Geräte- oder Browsereinstellungen entziehen.</li>
</ul>

<h3>4. Profil-Sicherung (Export und Import)</h3>
<p>Unter <strong>Konto → Lokal &amp; Privat → „Profil sichern“</strong> kannst du dein Profil als Datei („lauscher-profil-JJJJ-MM-TT.json“) sichern und später wieder laden. Die Datei enthält die in Abschnitt 2 genannten Daten (Darstellung und Sprache, Profil, Prüfungsergebnisse, Hörvergleiche, Übungsstand, Meilensteine, eine gespeicherte Übungsstatistik und Übe-Erinnerung sowie ob der Entdecker-Modus aktiv ist) und den Zeitpunkt der Sicherung mit der App-Version, damit du sie z. B. auf ein neues Gerät mitnehmen kannst. Die Eltern-/Lehrkraft-PIN und gerätespezifische Werte wie die Tap-Latenz oder deine Entscheidung zur Übungsstatistik sind nicht enthalten.</p>
<ul>
  <li><strong>Auf Gerät speichern:</strong> Die Datei wird auf deinem Gerät abgelegt. In der Android-App ist das der Ordner „Dokumente/Lauscher“, in der iOS-App der eigene Speicherbereich der App (er wird beim Deinstallieren mit gelöscht), im Browser der Download-Ordner. Auf älteren Android-Versionen (bis Android 10) fragt die App dafür nach der Speicher-Berechtigung.</li>
  <li><strong>Teilen:</strong> Wenn du „Teilen“ wählst, öffnet sich das Teilen-Menü deines Geräts. Du entscheidest selbst, wohin die Datei geht, z. B. in einen Cloud-Speicher, per Messenger oder per E-Mail. Für diese Weitergabe gelten die Datenschutzbestimmungen des jeweils gewählten Dienstes. Lauscher selbst überträgt dabei nichts an mich. Die Android- und die iOS-App legen die Datei dafür vorübergehend im Zwischenspeicher der App ab und löschen sie, sobald du die App nach mehr als einer Stunde wieder öffnest.</li>
  <li><strong>Laden:</strong> Beim Import liest die App nur die von dir ausgewählte Datei. Das Laden schaltet die Übungsstatistik nicht ein. Ist sie auf deinem Gerät ausgeschaltet, übernimmt die App eine Statistik aus der Sicherung nur, wenn du das beim Laden auswählst.</li>
</ul>
<p>Die Sicherungsdatei ist <strong>nicht verschlüsselt</strong>. Bewahre sie deshalb so auf, wie du es für deinen Namen und deine Einstellungen für angemessen hältst.</p>

<h3>5. Kontakt per E-Mail</h3>
<p>Über <strong>Info („Über Lauscher“) → „Nachricht an den Entwickler / Kontakt“</strong> öffnet sich dein E-Mail-Programm mit einer vorbereiteten Nachricht. Die Nachricht enthält eine Infozeile mit App-Version, Plattform (Android-App, iOS-App oder Browser) und App-Sprache. Du kannst sie vor dem Senden löschen. Erst wenn du die Nachricht abschickst, erhalte ich sie. Die Kontaktaufnahme ist freiwillig. Für eine Antwort brauche ich eine erreichbare E-Mail-Adresse.</p>
<ul>
  <li><strong>Verarbeitete Daten:</strong> deine E-Mail-Adresse, ggf. dein Name, der Inhalt deiner Nachricht und die Infozeile, falls du sie mitsendest.</li>
  <li><strong>Zweck und Rechtsgrundlage.</strong> Ich nutze deine Nachricht, um dir zu antworten, gemeldete Fehler zu untersuchen und die App anhand deiner Rückmeldung zu verbessern. Darin liegt mein berechtigtes Interesse nach Art. 6 Abs. 1 lit. f DSGVO.</li>
  <li><strong>E-Mail-Anbieter:</strong> Ich lese und beantworte deine Nachrichten direkt bei <strong>Proton Mail</strong> (Proton AG, Route de la Galaise 32, 1228 Plan-les-Ouates, Genf, Schweiz). Für die Schweiz liegt ein Angemessenheitsbeschluss der Europäischen Kommission nach Art. 45 DSGVO vor. Proton nennt Serverstandorte in der Schweiz, Deutschland und Norwegen und bewahrt Sicherungskopien nach eigenen Angaben bis zu 30 Tage auf. Weitere Informationen findest du in der <a href="https://proton.me/de/mail/privacy-policy" target="_blank" rel="noopener">Datenschutzerklärung von Proton</a>.</li>
  <li>Soweit Proton personenbezogene Daten in meinem Auftrag nach der DSGVO verarbeitet, gilt die <a href="https://proton.me/de/legal/dpa" target="_blank" rel="noopener">Vereinbarung zur Datenverarbeitung von Proton</a>.</li>
  <li><strong>Speicherdauer.</strong> Ich lösche den E-Mail-Verlauf, sobald ich ihn nicht mehr benötige, spätestens jedoch zwölf Monate nach Abschluss der jeweiligen Anfrage. Gelten gesetzliche Aufbewahrungspflichten, bewahre ich die davon betroffenen Unterlagen bis zum Ablauf der jeweiligen Frist auf.</li>
</ul>
<p><strong>Öffentliche Meldungen auf GitHub.</strong> Mit einem eigenen GitHub-Konto kannst du auf der <a href="https://github.com/jbkstr/lauscher" target="_blank" rel="noopener">Projektseite von Lauscher</a> auch eine Meldung („Issue“) schreiben. Alle können deinen GitHub-Namen und den Inhalt lesen. Schreibe dort deshalb nichts Persönliches und nutze dafür lieber die E-Mail. Ich verwende Meldungen, um Fehler zu untersuchen und die App zu verbessern (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO). Sie bleiben öffentlich, bis sie gelöscht werden. Du kannst mich jederzeit darum bitten. GitHub verarbeitet dabei Daten nach seiner eigenen Datenschutzerklärung (Abschnitt 6).</p>

<h3>6. Web-Version (Hosting über GitHub Pages)</h3>
<p>Ich veröffentliche die Web-Version über <strong>GitHub Pages</strong>. Beim Laden der Website und bei Aktualisierungen verarbeitet GitHub Verbindungsdaten wie deine IP-Adresse, den Zeitpunkt des Abrufs, die angeforderte Datei sowie Browser- und Systeminformationen. Ohne die nötigen Verbindungsdaten kann dein Browser die Dateien nicht abrufen. GitHub nennt in seinen Datenschutzhinweisen GitHub B.V. (Niederlande) und GitHub, Inc. (USA).</p>
<p>Ausgeliefert wird die Website über das Verteilnetz (Content Delivery Network) von <strong>Fastly</strong> (Fastly, Inc., USA), das GitHub in seiner <a href="https://docs.github.com/en/site-policy/privacy-policies/github-subprocessors" target="_blank" rel="noopener">Liste der Unterauftragsverarbeiter</a> nennt. Fastly verarbeitet dabei die für die Auslieferung nötigen Verbindungsdaten, darunter deine IP-Adresse.</p>
<ul>
  <li><strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO. Mein berechtigtes Interesse ist die zuverlässige und sichere Bereitstellung der Web-Version.</li>
  <li><strong>Serverprotokolle.</strong> GitHub <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages" target="_blank" rel="noopener">protokolliert IP-Adressen zu Sicherheitszwecken</a>. Das gilt auch, wenn du nicht bei GitHub angemeldet bist. Die öffentliche Dokumentation zu GitHub Pages nennt dafür keine feste Löschfrist.</li>
  <li><strong>Übermittlung in die USA.</strong> Verbindungsdaten können in den USA verarbeitet werden. GitHub, Inc. und <a href="https://www.fastly.com/data-privacy-framework" target="_blank" rel="noopener">Fastly, Inc.</a> geben an, am EU-US Data Privacy Framework teilzunehmen. Der Angemessenheitsbeschluss der EU-Kommission nach Art. 45 DSGVO gilt für Übermittlungen, die von einer aktiven Zertifizierung des jeweiligen Empfängers erfasst sind.</li>
  <li><strong>Weitere Informationen:</strong> in der <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">Datenschutzerklärung von GitHub</a> und der <a href="https://www.fastly.com/privacy" target="_blank" rel="noopener">Datenschutzerklärung von Fastly</a>.</li>
</ul>
<p>Die Web-Version lädt Schriften, Klänge und Programmteile von derselben Webadresse. Die installierten Apps enthalten diese Dateien bereits. Lauscher bindet weder Werbung noch Analysedienste ein.</p>
<p><strong>Offline-Nutzung und Updates.</strong> Damit du offline üben kannst, speichert die Web-Version bereits beim ersten Öffnen über einen Service Worker Programmdateien, Schriftarten und Klänge im Browser („Cache Storage“). Das geschieht automatisch und auch ohne Installation auf dem Startbildschirm. Lauscher ist als Web-App gebaut, die auch ohne Verbindung funktioniert, und braucht dafür diese Dateien. Soweit das Speichern dafür unbedingt erforderlich ist, gilt § 25 Abs. 2 Nr. 2 TDDDG. Dein Lernprofil gehört nicht zu diesen Dateien. Wenn du online bist, kann der Browser beim Öffnen und bei der Rückkehr zur App im Hintergrund auf GitHub Pages nach Updates suchen. Die App übernimmt ein geladenes Update, wenn auf der Startseite nichts läuft, oder beim nächsten Öffnen. Den Cache kannst du über die Website-Daten deines Browsers löschen.</p>

<h3>7. Android- und iOS-App</h3>
<p>Wenn du die Android-App als Installationsdatei (APK) über <strong>GitHub Releases</strong> herunterlädst, verarbeitet GitHub die für den Download nötigen Verbindungsdaten, darunter deine IP-Adresse. Ohne diese Angaben ist der Download nicht möglich. Mein berechtigtes Interesse ist die sichere Bereitstellung der Datei (Art. 6 Abs. 1 lit. f DSGVO). Für Downloads über GitHub Releases nennt GitHub in seinen allgemeinen Datenschutzhinweisen keine eigene feste Löschfrist für Verbindungsdaten. Eine so installierte App aktualisiert sich nicht automatisch.</p>
<p><strong>Hinweis zur älteren Android-APK 0.59.0-beta (Build 78).</strong> Wenn du sie noch nutzt, installiere am besten die neueste Version. Die in Build 78 mitgelieferten Hinweise vom 21.12.2026 sind teilweise veraltet. Auch „Eine Stimme nachsingen“ nutzt das Mikrofon. Der Tuner läuft bei Stille weiter. Die App legt zusätzlich eine lokale Kopie von Profil und Einstellungen an. Bis Android 11 fragt sie für die Bluetooth-MIDI-Suche nach der Standortberechtigung. Zusätzlich zur Tabelle unten enthält Build 78 die Berechtigung für exakte Alarme („Wecker und Erinnerungen“), gedacht für die Übe-Erinnerung. Den Unterstützungslink in den alten Hinweisen nutze ich für Lauscher nicht mehr. Er führt zu einer externen Seite. Beim Öffnen erhält der Anbieter Verbindungsdaten.</p>
<p>In dieser APK bleibt nach dem Teilen einer Profilsicherung eine Kopie im App-Cache. Anders als in Abschnitt 4 beschrieben gibt es in Build 78 dafür keine feste automatische Löschfrist. Du kannst den Cache in den Android-Einstellungen für Lauscher leeren. Kopien bei den Empfängern bleiben erhalten. In Build 78 lässt sich die Übungsstatistik noch nicht ausschalten.</p>
<p>Lauscher gibt es derzeit nicht in App-Stores. Sobald du die App über <strong>Google Play</strong> (Google Ireland Limited, Irland) oder den <strong>App Store</strong> (Apple Distribution International Limited, Irland) beziehen kannst, verarbeitet der jeweilige Betreiber die für Download, Installation und Updates benötigten Daten nach seinen Datenschutzbestimmungen.</p>
<p>Die Android-App fordert folgende Berechtigungen an:</p>
<div class="legal-table-wrap"><table>
  <thead><tr><th>Berechtigung</th><th>Wofür</th><th>Wann</th></tr></thead>
  <tbody>
    <tr><td>Mikrofon</td><td>Tonhöhenerkennung im Tuner und in den Singübungen</td><td>nur bei freigegebenem Mikrofon, wenn du die Funktion startest</td></tr>
    <tr><td>MIDI &amp;&nbsp;Bluetooth (Geräte in der Nähe)</td><td>Verbindung mit einem USB- oder Bluetooth-MIDI-Instrument (Digitalpiano/Keyboard) für lokale Eingaben</td><td>nur wenn du MIDI in den Einstellungen einschaltest bzw. nach Bluetooth-MIDI-Instrumenten suchst; Spielsignale werden nicht aufgezeichnet oder übertragen</td></tr>
    <tr><td>Standort (nur bis Android 11)</td><td>Von Android vorgeschrieben, um Bluetooth-Geräte in der Nähe zu suchen; Lauscher ermittelt und speichert keinen Standort</td><td>nur bei der Bluetooth-MIDI-Suche. Ohne Freigabe kannst du die übrigen Funktionen weiter nutzen.</td></tr>
    <tr><td>Vibration</td><td>Kurze Impulse als Rückmeldung auf Antworten</td><td>nur bei eingeschalteter Vibration in den App-Einstellungen, ohne zusätzliche Abfrage</td></tr>
    <tr><td>Benachrichtigungen (ab Android 13)</td><td>Freundliche Übe-Erinnerungen an deinen gewählten Tagen und Uhrzeiten – rein lokal auf dem Gerät geplant, ohne Server oder Push-Dienst</td><td>nur nach deiner Zustimmung, wenn du die Übe-Erinnerung in den Einstellungen einschaltest</td></tr>
    <tr><td>Start nach dem Einschalten des Geräts, Gerät kurz aktiv halten</td><td>Geplante Übe-Erinnerungen nach einem Neustart des Geräts wieder einrichten und anzeigen</td><td>wird nicht abgefragt; nur für die Übe-Erinnerung</td></tr>
    <tr><td>Speicher (nur bis Android 10)</td><td>Profil-Sicherung im Ordner „Dokumente/Lauscher“</td><td>nur beim lokalen Speichern einer Sicherung</td></tr>
    <tr><td>Audio-Einstellungen</td><td>Klangausgabe und Mikrofon-Betrieb für Tuner und Singübungen einrichten</td><td>wird nicht abgefragt</td></tr>
    <tr><td>Internet</td><td>Standard-Berechtigung des verwendeten App-Rahmens (Capacitor); Lauscher nutzt sie nicht, um Daten zu senden oder Inhalte nachzuladen</td><td>wird nicht abgefragt</td></tr>
  </tbody>
</table></div>
<p>Die iOS-App fragt bei Bedarf nach der Mikrofonfreigabe, wenn du den Tuner oder eine Singübung startest. Wenn du die Übe-Erinnerung einschaltest, fragt sie nach der Erlaubnis für Benachrichtigungen. Bluetooth und Standort nutzt sie nicht.</p>
<p>Beim Üben senden die installierten Apps weder Ton noch Lernprofil an mich.</p>

<h3>8. Wie Lauscher Aufgaben auswählt</h3>
<p>Lauscher wertet deinen Lernstand auf deinem Gerät aus und lässt dich zum Beispiel schwierige Aufgaben häufiger üben. Diese Auswahl hat keine rechtlichen oder ähnlich erheblichen Folgen für dich (Art. 22 DSGVO). Ich verkaufe keine Daten und erstelle keine Werbeprofile. Die App enthält keine Werbe-, Analyse- oder Tracking-Bibliotheken.</p>

<h3>9. Kinder</h3>
<p>Lauscher richtet sich gleichermaßen an Kinder, Jugendliche und Erwachsene.</p>
<p><strong>Für Kinder</strong></p>
<p>Du musst deinen echten Namen nicht eingeben. Du kannst auch ohne Übungsstatistik üben. Frag deine Eltern, bevor du sie einschaltest. Wenn du eine Sicherung verschickst, können andere deinen Namen und deine Ergebnisse lesen. Frag vorher deine Eltern. Frag sie bitte auch, bevor du mir schreibst.</p>
<p>Im Entdecker-Modus können Eltern eine PIN einrichten. Solange sie aktiv ist, fragt die App auch vor dem Einschalten der Übungsstatistik nach der PIN; ausschalten lässt sie sich jederzeit ohne PIN. Eltern können das Profil, den Übungsstand und die Einstellungen über „App zurücksetzen“ löschen. Bereits gespeicherte oder geteilte Sicherungen bleiben davon unberührt.</p>

<h3>10. Datensicherheit</h3>
<p>Eine Bildschirmsperre hilft, die Daten auf deinem Gerät zu schützen. Die Web-Version wird ausschließlich über eine verschlüsselte HTTPS-Verbindung ausgeliefert.</p>

<h3>11. Deine Rechte</h3>
<p>Wenn ich personenbezogene Daten von dir verarbeite, hast du unter den gesetzlichen Voraussetzungen folgende Rechte. Du kannst dich dafür an <a href="mailto:lauscher-app@proton.me">lauscher-app@proton.me</a> wenden.</p>
<ul>
  <li>Auskunft (Art. 15 DSGVO)</li>
  <li>Berichtigung (Art. 16 DSGVO)</li>
  <li>Löschung (Art. 17 DSGVO)</li>
  <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
  <li>Datenübertragbarkeit (Art. 20 DSGVO). Daten, die du mir bereitgestellt hast und die ich automatisiert aufgrund einer Einwilligung oder eines Vertrags verarbeite, kannst du in einem strukturierten, gängigen und maschinenlesbaren Format erhalten oder, soweit technisch möglich, direkt an einen anderen Verantwortlichen übertragen lassen.</li>
</ul>
<p>Du kannst eine Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen (Art. 7 Abs. 3 DSGVO). Die Rechtmäßigkeit der Verarbeitung bis zum Widerruf bleibt unberührt.</p>
<p>Auf Daten, die nur auf deinem Gerät liegen, habe ich keinen Zugriff. Wie du sie selbst verwaltest und löschst, steht in Abschnitt 2.</p>
<p>Du hast außerdem das Recht, dich bei einer Datenschutz-Aufsichtsbehörde zu beschweren (Art. 77 DSGVO), z. B. bei der für mich zuständigen Behörde: Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW), Kavalleriestraße 2–4, 40213 Düsseldorf.</p>

<h3>Dein Widerspruchsrecht nach Art. 21 DSGVO</h3>
<p>Wenn ich Daten aufgrund berechtigter Interessen verarbeite, etwa zur sicheren Bereitstellung der Website oder zur Bearbeitung allgemeiner Anfragen, kannst du aus Gründen deiner besonderen Situation jederzeit widersprechen. Schreibe dazu zum Beispiel an <a href="mailto:lauscher-app@proton.me">lauscher-app@proton.me</a>.</p>
<p>Ich beende dann diese Verarbeitung, es sei denn, ich kann zwingende schutzwürdige Gründe nachweisen, die deine Interessen, Rechte und Freiheiten überwiegen, oder ich benötige die Daten, um Rechtsansprüche geltend zu machen, auszuüben oder zu verteidigen.</p>

<h3>12. Änderungen dieser Datenschutzerklärung</h3>
<p>Ich passe diese Erklärung an, wenn sich die App oder die Rechtslage ändert. Eine bereits installierte App kann noch eine ältere Fassung enthalten. Die aktuelle Erklärung findest du unter <a href="https://jbkstr.github.io/lauscher/privacy.html" target="_blank" rel="noopener">jbkstr.github.io/<wbr>lauscher/<wbr>privacy.html</a>.</p>
`
    },
    en: {
      title: "Privacy Policy",
      updated: "Last updated: 23 December 2026",
      draftNotice: "Draft – not yet legally reviewed.",
      langNotice: "This is a translation. The German version is the legally binding one.",
      html: `
<p>This privacy policy applies to the app <strong>Lauscher</strong>. It covers the web version at <a href="https://jbkstr.github.io/lauscher/" target="_blank" rel="noopener">jbkstr.github.io/<wbr>lauscher</a>, the Android app and, once available, the iOS app. It explains what data is involved, where it stays and what rights you have.</p>

<h3>In short</h3>
<ul>
  <li>Lauscher has <strong>no user account, no ads, no tracking and no analytics tools</strong>.</li>
  <li>Lauscher uses your progress to select tasks on your device. I do not receive your profile or results when you practice. On iPhone and iPad, device backups may include app data.</li>
  <li><strong>Practice statistics</strong> are optional and off by default. Lauscher only starts recording your practice days and practice time on your device when you turn them on. Profile and device backups may include existing statistics.</li>
  <li>The <strong>microphone</strong> is used only by the tuner and the singing exercises (“Sing Intervals”, “Sing Degrees”, “Sing Melodies”, “Sight-Singing”, “Sing a voice back”), and only when you start them. Lauscher detects pitch on your device. It creates <strong>no audio file</strong> and sends no audio off your device.</li>
  <li>GitHub and Fastly process connection data when the web version loads or updates. Others may receive data when you share a backup, homework or the app, open a link or email me.</li>
</ul>

<h3>1. Controller</h3>
<p>Jens Strauch<br>Merveldtstraße 255<br>45663 Recklinghausen<br>Germany</p>
<p>Email: <a href="mailto:lauscher-app@proton.me">lauscher-app@proton.me</a></p>

<h3>2. Local data on your device</h3>
<p><strong>Overview</strong></p>
<ul>
  <li>Lauscher keeps your settings, profile and learning progress on your device. I do not receive them.</li>
  <li>You do not have to enter a name.</li>
  <li>Lauscher only saves practice days and practice time if you turn on the practice statistics.</li>
  <li>You can delete your data at any time. The end of this section explains how.</li>
</ul>
<p><strong>In detail</strong></p>
<p>So that Lauscher remembers your settings, the app stores the following in your device's local storage (the browser's or app's “localStorage”). The Android and iOS apps also keep a copy of it as a file in the app's protected storage (appearance and language, Explorer Mode with the check value of the PIN, profile, custom color themes, practice reminder and, if applicable, that you turned the practice statistics off) so that your data can be restored if the web storage is lost. If a stored profile can no longer be read completely, the app keeps a copy of it until you delete or restore it. The web version also asks the browser not to delete this data by itself. The following is stored:</p>
<ul>
  <li><strong>Appearance and language:</strong> chosen color theme, light/dark mode, app language, whether the next task starts automatically, whether correct answers play a sound and whether you have finished the welcome assistant.</li>
  <li><strong>Profile:</strong> optionally a name or nickname the app uses to address you; selected instruments or roles and training focuses; notation and display options; practice duration and break reminder; piano tone, room sound and mixer settings; metronome profiles, saved exercises, your own practice mixes and tuner settings; custom color themes; your most recent exam results with the time of each exam (at most 25 entries), and for each exam level you passed, when you passed it and when an optional repeat is due. Combined exams use the same locally stored exam history as individual exams.</li>
  <li><strong>Listening comparisons (major and minor, minor and major third):</strong> Lauscher saves up to two complete rounds per topic in your profile. For each round it keeps the local calendar date, task plan version and variant, task order and your answers. It calculates the score on your device. The score does not affect your practice statistics or learning path. Optional re-listening and side-by-side comparison after the second round are not stored and leave both the comparison and your practice progress unchanged. No audio recordings are saved for this comparison. A new comparison replaces the previous one only after you complete the first round. Resetting your profile deletes the comparisons.</li>
  <li>The personal daily recap uses the results of the round. The musical encore is optional. Your choice of ending is not stored.</li>
  <li><strong>Practice progress:</strong> the exercise you last chose, plus the level and options you chose for each exercise, so you can pick up where you left off after a restart. Lauscher also remembers which answers you recently found difficult and what you mixed them up with (e.g. a minor sixth with a major sixth), so they come up a little more often when you practice. This information fades by itself after a few days. For each exercise level, Lauscher also counts the tasks you solved (up to 75 at most) and the days on which you practised it (up to 2 at most). Lauscher remembers the last of these days, how many of the last 20 tasks you got right on the first try, whether the level counts as mastered and when it is due for a refresher. The app needs this information to show your learning progress and select suitable tasks. It is stored regardless of the practice statistics. Profiles from older versions may contain higher numbers until you delete the saved statistics.</li>
  <li><strong>Milestones and daily round:</strong> unlocked milestones with the time you unlocked them and the information that triggers them: which exercise areas, tools and knowledge articles you have already used, which exam areas you passed and counters for individual skills, for example your longest run of correct answers. These counters stop once the highest goal is reached, at 20 at the latest. In addition, the day of the last daily round and of the last round with a refresher, the chosen round length, an optional weekly goal, and the learning path you chose along with the day you started it. Lauscher does not store your progress along the learning path but calculates it from your practice progress. The daily round uses the active learning path and practice progress to select suitable exercises.</li>
  <li><strong>Practice statistics (optional):</strong> only if you turn them on. The next paragraph lists the data involved.</li>
  <li><strong>Explorer Mode:</strong> whether the simplified mode for kids and beginners is on and – if you set one up – the 4-digit parent/teacher PIN. The PIN is not stored in plain text, only as a check value (hash) the app compares your input against.</li>
  <li><strong>Device-specific:</strong> a tap latency you calibrated yourself for rhythm exercises with the time of the measurement, your MIDI settings, including the selected instrument’s ID and name, the vibration preference in the Android and iOS apps, whether keyboard shortcuts are turned off and whether you turned the practice statistics on or off. These settings are excluded from the profile backup.</li>
  <li><strong>Practice reminder (Android and iOS apps):</strong> whether it is turned on, the chosen weekdays and the time. When it is on, the app schedules the next reminders on your device in advance. Their texts may contain your profile name and details of your practice progress (e.g. mastered levels and, with practice statistics turned on, your practice days) and appear as notifications, depending on your device settings also on the lock screen.</li>
  <li><strong>Exam in progress:</strong> Lauscher keeps the questions and your answers in session storage (“sessionStorage”) so you can continue after reloading. Finishing or cancelling the exam deletes this record. You cannot resume an exam from a record more than twelve hours old. The web version also briefly stores update information here to prevent repeated reloads.</li>
</ul>
<p><strong>Optional practice statistics.</strong> Lauscher can keep track of the days on which you practised and for how long. The app uses this to show your practice calendar with a review of each day, your weekly goal and the milestones for practice days, practice time and number of tasks. These statistics are turned off at first. You can turn them on in the welcome assistant or at any time in the app settings via “Save practice statistics”. If a parent PIN is set in Explorer Mode, the app asks for this PIN before turning them on; you can turn the statistics off at any time without a PIN. Without them you can use all exercises, exams, daily rounds and learning paths, and your learning progress is kept. When turned on, this feature records the following:</p>
<ul>
  <li>your practice days (at most 400) and your longest practice time in a single day;</li>
  <li>for each of the last 120 practice days the number of tasks solved, the active practice time, the number of tasks solved and solved on the first try for each exercise, the number of warm-up programs and whether you completed the daily round;</li>
  <li>the total number of solved tasks and completed daily rounds.</li>
</ul>
<p>When you turn the statistics off, recording stops immediately. Data already saved stays until you remove it in the app settings via “Delete saved statistics”. You can undo the deletion for a short time right afterwards. Your learning progress, exam results and unlocked milestones are kept. If you turn the statistics on again later, they count from that point on. Lauscher does not fill in the time in between.</p>
<p>If you already used Lauscher before this choice existed, recording is also turned off until you turn it on. The app does not delete your earlier statistics by itself. The practice statistics are not sent to me.</p>
<p>To vary the music, Lauscher remembers recently played closing music and listening breaks only in memory during the current session. Reloading or restarting the app clears this history.</p>
<p>Beyond that, Lauscher keeps <strong>no</strong> history of your individual answers from regular exercises and no logs of individual sessions. During music dictation, your drafts and undo history stay only in your device’s working memory. Which task comes up again in the same session after a mistake is only remembered while the app is open; the mix-ups listed above under “Practice progress”, however, stay stored until they fade.</p>
<p>Lauscher creates <strong>homework links and QR codes</strong> on your device. They contain the exercise, level and options, the practice mix or the learning path and selected stage, plus any title you enter. Lauscher does not add profile data. Keep personal details out of the title. In a normal page request, the browser does not send the part after “#” to the web server. Anyone with the full link or QR code can read those details.</p>
<p><strong>External links and “Share Lauscher”</strong> open the selected site or app only when you tap them. As soon as you open a link, providers such as WhatsApp and Telegram may receive your IP address and details from the link, such as the recommendation text and download address. You decide whether to send the message afterwards.</p>
<p><strong>Storing and reading information on your device.</strong> When you select a language, start an exam, keep your learning progress or set a practice reminder, Lauscher stores the details needed for that feature on your device. Section 25(2) no. 2 of Germany’s TDDDG applies where storing or reading information is strictly necessary to provide a feature you expressly request. This also covers the practice statistics: Lauscher only records them once you turn them on. Without this data the app cannot show your practice calendar and weekly goal. You can turn them off again at any time. The web version also stores files for offline use (section 6).</p>
<p><strong>Profile and backups.</strong> Lauscher does not send me your profile when you practice. You can share backups yourself (section 4). Automatic Android backups to your Google account are disabled for Lauscher. You can use a profile backup to move to a new device. On iPhone and iPad, app data may be included in an iCloud backup or a backup on your computer. You control this in your device settings. I have no access to those backups.</p>
<p><strong>Retention and deletion.</strong> Your settings and progress generally remain stored until you change or reset them or clear the app or website data. The limits described above apply to individual records. You can delete data yourself:</p>
<ul>
  <li>for individual levels or an entire exercise directly via the “Manage progress” menu in the respective level picker (practice time, calendar and milestones remain unchanged);</li>
  <li>only the practice statistics in the <strong>app settings via “Delete saved statistics”</strong>;</li>
  <li>in the app under <strong>Account → Local &amp; Private → “Reset Profile”</strong> (also turns the practice statistics off);</li>
  <li>in the <strong>app settings via “Reset App”</strong> (deletes your profile, practice progress and all app settings; it does not delete backup files you saved on the device or shared, or the app files the web version stores for offline use);</li>
  <li>by uninstalling the app or clearing the website data in your browser.</li>
</ul>

<h3>3. Microphone (tuner and singing exercises)</h3>
<p>When you tap Start in the “Tuner” tool, or start a task or tap the microphone pad in a singing exercise (“Sing Intervals”, “Sing Degrees”, “Sing Melodies”, “Sight-Singing”, “Sing a voice back”), your device asks for microphone permission if needed. Once device permission is granted, Lauscher analyzes the microphone signal <strong>in real time on your device</strong> to display the pitch or to check whether you hit the target notes.</p>
<ul>
  <li>Lauscher processes short segments of sound in memory and continuously overwrites them. It creates <strong>no audio file</strong> and sends no audio off your device. Your practice progress may include whether you solved a task.</li>
  <li>The microphone turns off when you stop or leave the tuner, leave a singing exercise or put the app in the background. In the singing exercises it stays on between tasks, even if you stop a round or move on to the next task. If you do not start a new round, it turns off after 45 seconds at the latest. The tuner keeps running during silence.</li>
  <li>Lauscher prefers the built-in microphone because it is more accurate. To find it, the app reads the list of available microphones. It does not store this list.</li>
  <li>Without device permission, the rest of the app works as usual.</li>
  <li>You can turn off microphone access at any time in your device or browser settings.</li>
</ul>

<h3>4. Profile backup (export and import)</h3>
<p>Under <strong>Account → Local &amp; Private → “Back Up Profile”</strong> you can save your profile as a file (“lauscher-profil-YYYY-MM-DD.json”) and load it again later. The file contains the data listed in section 2 (appearance and language, profile, exam results, listening comparisons, practice progress, milestones, any saved practice statistics and practice reminder, as well as whether Explorer Mode is on) and the time of the backup with the app version, so you can take it to a new device, for example. The parent/teacher PIN and device-specific values such as the tap latency or your decision on practice statistics are not included.</p>
<ul>
  <li><strong>Save to Device:</strong> The file is stored on your device. In the Android app this is the folder “Documents/Lauscher”; in the iOS app it is the app's own storage area (which is deleted when you uninstall the app); in the browser it is your downloads folder. On older Android versions (up to Android 10) the app asks for storage permission for this.</li>
  <li><strong>Share:</strong> If you choose “Share”, your device's share menu opens. You decide where the file goes, e.g. to a cloud storage service, a messenger or email. The privacy terms of the service you choose apply to this. Lauscher itself does not send anything to me in the process. For this, the Android and iOS apps place the file temporarily in the app's cache and delete it as soon as you open the app again after more than an hour.</li>
  <li><strong>Load:</strong> When importing, the app only reads the file you select. Loading a backup does not turn on the practice statistics. If they are turned off on your device, the app adopts statistics from the backup only if you choose this when loading.</li>
</ul>
<p>The backup file is <strong>not encrypted</strong>, so keep it in a place you consider appropriate for your name and settings.</p>

<h3>5. Contact by email</h3>
<p>Via <strong>Info (“About Lauscher”) → “Message the Developer / Contact”</strong>, your email app opens with a prepared message. It contains an info line with the app version, platform (Android app, iOS app or browser) and app language, which you can delete before sending. I receive the message only when you send it. Contacting me is optional. I need a working email address to reply.</p>
<ul>
  <li><strong>Data processed:</strong> your email address, possibly your name, the content of your message and the info line if you include it.</li>
  <li><strong>Purpose and legal basis.</strong> I use your message to respond to you, investigate reported issues and improve the app based on your feedback. These are my legitimate interests under Art. 6(1)&#8288;(f) GDPR.</li>
  <li><strong>Email provider:</strong> I read and reply to your messages directly in <strong>Proton Mail</strong> (Proton AG, Route de la Galaise 32, 1228 Plan-les-Ouates, Geneva, Switzerland). Switzerland is covered by an adequacy decision of the European Commission under Art. 45 GDPR. Proton says it uses servers in Switzerland, Germany and Norway and keeps backups for up to 30 days. More information is available in <a href="https://proton.me/mail/privacy-policy" target="_blank" rel="noopener">Proton's privacy policy</a>.</li>
  <li>Where Proton processes personal data on my behalf under the GDPR, Proton’s <a href="https://proton.me/legal/dpa" target="_blank" rel="noopener">Data Processing Agreement</a> applies.</li>
  <li><strong>Retention.</strong> I delete the email correspondence as soon as I no longer need it and no later than twelve months after the individual inquiry is resolved. If the law requires me to keep particular records, I retain those records until the applicable period expires.</li>
</ul>
<p><strong>Public reports on GitHub.</strong> With your own GitHub account you can also write a report (“issue”) on the <a href="https://github.com/jbkstr/lauscher" target="_blank" rel="noopener">Lauscher project page</a>. Everyone can read your GitHub name and what you write, so leave out anything personal and use email for that instead. I use reports to investigate bugs and improve the app (legitimate interest, Art. 6(1)&#8288;(f) GDPR). They stay public until they are deleted. You can ask me to do that at any time. GitHub processes data under its own privacy statement (section 6).</p>

<h3>6. Web version (hosting via GitHub Pages)</h3>
<p>I publish the web version on <strong>GitHub Pages</strong>. When the website loads or checks for updates, GitHub processes connection data such as your IP address, the time of the request, the file requested and browser and system information. Your browser needs to send connection data to retrieve the files. GitHub’s privacy statement lists GitHub B.V. (Netherlands) and GitHub, Inc. (USA).</p>
<p>The website is delivered via the content delivery network of <strong>Fastly</strong> (Fastly, Inc., USA), which GitHub names in its <a href="https://docs.github.com/en/site-policy/privacy-policies/github-subprocessors" target="_blank" rel="noopener">list of subprocessors</a>. Fastly processes the connection data needed to deliver the files, including your IP address.</p>
<ul>
  <li><strong>Legal basis:</strong> Art. 6(1)&#8288;(f) GDPR; my legitimate interest is providing the web version reliably and securely.</li>
  <li><strong>Server logs.</strong> GitHub <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages" target="_blank" rel="noopener">logs IP addresses for security purposes</a>, even if you are not signed in to GitHub. The public documentation for GitHub Pages does not specify a fixed retention period for these logs.</li>
  <li><strong>Transfers to the US.</strong> Connection data may be processed in the US. GitHub, Inc. and <a href="https://www.fastly.com/data-privacy-framework" target="_blank" rel="noopener">Fastly, Inc.</a> state that they participate in the EU-US Data Privacy Framework. The European Commission’s adequacy decision under Art. 45 GDPR applies to transfers covered by the recipient’s active certification.</li>
  <li><strong>More information:</strong> in <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">GitHub's privacy statement</a> and <a href="https://www.fastly.com/privacy" target="_blank" rel="noopener">Fastly's privacy policy</a>.</li>
</ul>
<p>The web version loads fonts, sounds and code from the same website. The installed apps already include these files. Lauscher does not embed ads or analytics services.</p>
<p><strong>Offline use and updates.</strong> So you can practice offline, the web version uses a service worker as soon as you first open it to store app files, fonts and sounds in your browser (“Cache Storage”). This happens automatically and even if you have not installed the app on your home screen. Lauscher is built as a web app that also works without a connection and needs these files to do so. Section 25(2) no. 2 TDDDG applies where storing them is strictly necessary for this. These files do not include your learning profile. When you are online, your browser may check GitHub Pages for updates in the background when you open or return to the app. A downloaded update takes effect when the home screen is idle or the next time you open the app. You can clear the cache by deleting the website data in your browser.</p>

<h3>7. Android and iOS apps</h3>
<p>When you download the Android installation file (APK) from <strong>GitHub Releases</strong>, GitHub processes the connection data needed for the download, including your IP address. The download cannot proceed without this data. My legitimate interest is to make the file available securely (Art. 6(1)&#8288;(f) GDPR). GitHub’s general privacy statement does not specify a separate fixed retention period for connection data from GitHub Releases downloads. An app installed this way does not update automatically.</p>
<p><strong>Older Android APK 0.59.0-beta (build 78).</strong> If you still use it, please install the latest version. In build 78, some of the bundled information dated 21 December 2026 is outdated. “Sing a voice back” also uses the microphone. The tuner keeps running during silence. The app keeps an additional local copy of your profile and settings. On Android 11 and earlier it asks for location permission to scan for Bluetooth MIDI instruments. In addition to the table below, build 78 includes the permission for exact alarms (“Alarms & reminders”), intended for the practice reminder. I no longer use the support link in the old policy for Lauscher. It leads to an external site. Opening the link sends connection data to that provider.</p>
<p>In this APK, sharing a profile backup leaves a copy in the app cache. The automatic deletion rule in section 4 does not apply to build 78, which has no fixed deletion period for that copy. You can clear Lauscher’s cache in Android settings. Copies held by recipients are unaffected. Practice statistics cannot be turned off in build 78.</p>
<p>Lauscher is not available in app stores at the moment. Once you can get the app from <strong>Google Play</strong> (Google Ireland Limited, Ireland) or the <strong>App Store</strong> (Apple Distribution International Limited, Ireland), the store operator processes the data needed for download, installation and updates under its own privacy policy.</p>
<p>The Android app requests the following permissions:</p>
<div class="legal-table-wrap"><table>
  <thead><tr><th>Permission</th><th>Purpose</th><th>When</th></tr></thead>
  <tbody>
    <tr><td>Microphone</td><td>Pitch detection in the tuner and singing exercises</td><td>only when you start the feature and microphone access is enabled</td></tr>
    <tr><td>MIDI &amp;&nbsp;Bluetooth (Nearby devices)</td><td>Connecting a USB or Bluetooth MIDI instrument (digital piano/keyboard) for local input</td><td>only when you enable MIDI in settings or scan for Bluetooth MIDI instruments; played notes are never recorded or transmitted</td></tr>
    <tr><td>Location (up to Android 11 only)</td><td>Required by Android to search for nearby Bluetooth devices; Lauscher does not determine or store your location</td><td>only when scanning for Bluetooth MIDI instruments. Other features work without this permission.</td></tr>
    <tr><td>Vibration</td><td>Short pulses to give feedback on answers</td><td>only when you enable vibration in the app settings, without a separate prompt</td></tr>
    <tr><td>Notifications (Android 13+)</td><td>Gentle practice reminders on your chosen weekdays and time — scheduled locally on your device only, with no server or push service</td><td>only after your consent when you turn on practice reminders in settings</td></tr>
    <tr><td>Run at startup, keep device awake briefly</td><td>Setting up scheduled practice reminders again after the device restarts, and showing them</td><td>not requested; only for the practice reminder</td></tr>
    <tr><td>Storage (up to Android 10 only)</td><td>Saving a profile backup to “Documents/Lauscher”</td><td>only when you save a backup locally</td></tr>
    <tr><td>Audio settings</td><td>Setting up sound output and microphone operation for the tuner and the singing exercises</td><td>not requested</td></tr>
    <tr><td>Internet</td><td>Default permission of the app framework used (Capacitor); Lauscher does not use it to send data or load content</td><td>not requested</td></tr>
  </tbody>
</table></div>
<p>The iOS app requests microphone access if needed when you start the tuner or a singing exercise. It asks for permission to send notifications when you turn on practice reminders. It does not use Bluetooth or location.</p>
<p>When you practice, the installed apps send me neither audio nor your learning profile.</p>

<h3>8. How Lauscher selects tasks</h3>
<p>Lauscher uses your progress on your device to give you more practice with tasks you find difficult. This selection has no legal or similarly significant effects on you (Art. 22 GDPR). I do not sell data or create advertising profiles. The app contains no advertising, analytics or tracking libraries.</p>

<h3>9. Children</h3>
<p>Lauscher is designed equally for children, teenagers and adults.</p>
<p><strong>For children</strong></p>
<p>You do not need to enter your real name. You can practice without keeping statistics. Ask your parents before turning them on. If you send someone a backup, they can read your name and results. Ask your parents first. Please also ask them before emailing me.</p>
<p>In Explorer Mode, parents can set a PIN. While it is active, the app also asks for the PIN before turning on practice statistics; they can be turned off at any time without a PIN. Parents can delete the profile, practice progress and settings via “Reset App”. This does not remove backups already saved or shared.</p>

<h3>10. Data security</h3>
<p>A screen lock helps protect the data on your device. The web version is served exclusively over an encrypted HTTPS connection.</p>

<h3>11. Your rights</h3>
<p>When I process your personal data, you have the following rights subject to the applicable legal conditions. You can contact me at <a href="mailto:lauscher-app@proton.me">lauscher-app@proton.me</a> to exercise them.</p>
<ul>
  <li>Access (Art. 15 GDPR)</li>
  <li>Rectification (Art. 16 GDPR)</li>
  <li>Erasure (Art. 17 GDPR)</li>
  <li>Restriction of processing (Art. 18 GDPR)</li>
  <li>Data portability (Art. 20 GDPR). If I process data you provided to me by automated means on the basis of consent or a contract, you can receive that data in a structured, commonly used, machine-readable format or have it transferred directly to another controller where technically feasible.</li>
</ul>
<p>You can withdraw consent at any time (Art. 7(3) GDPR). Withdrawal does not affect the lawfulness of processing based on your consent before you withdrew it.</p>
<p>I cannot access data stored only on your device. Section 2 explains how to manage and delete it yourself.</p>
<p>You also have the right to lodge a complaint with a data protection supervisory authority (Art. 77 GDPR), for example the authority responsible for me: the State Commissioner for Data Protection and Freedom of Information of North Rhine-Westphalia (LDI NRW), Kavalleriestraße 2–4, 40213 Düsseldorf, Germany.</p>

<h3>Your right to object under Art. 21 GDPR</h3>
<p>When I process data based on legitimate interests, for example to provide the website securely or handle general inquiries, you can object at any time on grounds relating to your particular situation. You can do this by emailing <a href="mailto:lauscher-app@proton.me">lauscher-app@proton.me</a>.</p>
<p>I will stop that processing unless I can demonstrate compelling legitimate grounds that override your interests, rights and freedoms or I need the data to establish, exercise or defend legal claims.</p>

<h3>12. Changes to this privacy policy</h3>
<p>I update this policy when the app or the law changes. An app you have already installed may still contain an older version. The current policy is available at <a href="https://jbkstr.github.io/lauscher/privacy.html?lang=en" target="_blank" rel="noopener">jbkstr.github.io/<wbr>lauscher/<wbr>privacy.html</a>.</p>
`
    }
  },
  terms: {
    de: {
      title: "Nutzungsbedingungen",
      updated: "Stand: 23.12.2026",
      draftNotice: "Entwurf – noch nicht rechtlich geprüft.",
      html: `
<p>Diese Nutzungsbedingungen regeln die Nutzung der App <strong>Lauscher</strong>. Sie gelten für die Android-App und die iOS-App sowie für die Web-Version unter <a href="https://jbkstr.github.io/lauscher/" target="_blank" rel="noopener">jbkstr.github.io/<wbr>lauscher</a> (einschließlich der Einzeldatei-Fassung „lauscher-mobile.html“). Mit der Nutzung von Lauscher erklärst du dich mit diesen Bedingungen einverstanden.</p>

<h3>Kurz gesagt</h3>
<ul>
  <li>Lauscher ist <strong>kostenlos, werbefrei und ohne Benutzerkonto</strong> nutzbar.</li>
  <li>Du darfst die App frei zum eigenen Üben und Lernen sowie im nicht-kommerziellen Musikunterricht verwenden.</li>
  <li>Ich entwickle Lauscher als privates Hobbyprojekt und bitte dafür nicht um finanzielle Unterstützung. Die App ist derzeit eine <strong>Beta-Version</strong>. Funktionen und Inhalte können sich ändern. Es besteht kein Anspruch auf dauerhafte Verfügbarkeit.</li>
  <li>Schütze dein <strong>Gehör und deine Stimme</strong>: Starte Audio- und Einsingübungen stets mit moderater Lautstärke.</li>
  <li>Lauscher speichert deine Einstellungen auf deinem Gerät. Wie du dein Profil sicherst, erfährst du in Abschnitt 6.</li>
</ul>

<h3>1. Anbieter und Geltungsbereich</h3>
<p>Anbieter von Lauscher ist:</p>
<p>Jens Strauch<br>Merveldtstraße 255<br>45663 Recklinghausen<br>Deutschland</p>
<p>E-Mail: <a href="mailto:lauscher-app@proton.me">lauscher-app@proton.me</a></p>
<p>Diese Bedingungen gelten für alle Funktionen der Web-Version, der Android-App und der iOS-App (bezogen über GitHub-Releases oder, sobald verfügbar, über App-Stores wie Google Play und den App Store von Apple).</p>

<h3>2. Leistungsbeschreibung und Beta-Status</h3>
<p>Lauscher bietet Übungen zur Gehörbildung (einschließlich Fehlerhören, Jazz-Voicings, Jazzverbindungen und Jazzphrasen, Modulationen, kombinierter Hörfragen, Mittippen zur Musik, Bestimmen von Schlussart und Akkorden sowie Heraushören und Nachsingen einzelner Stimmen), Musiktheorie, zum Ergänzen von Melodielücken, zu freien ein- und zweistimmigen Diktaten, zum Akkordfolgen-Diktat mit Symbolen und Außenstimmen, zum Bilden von Intervallen und Akkorden sowie zum Notenlesen (einschließlich Intervallen, Tonarten, Tonleitern und Taktarten), Einsingen und Studio-Hören (Frequenzen &amp; EQ) sowie musikalische Werkzeuge (Metronom, chromatisches Stimmgerät, Freies Spiel und Gitarren-Griffbrett). Die Bereitstellung erfolgt unentgeltlich und ohne Registrierung oder Cloud-Speicher.</p>
<p>Die App befindet sich derzeit in der <strong>Beta-Phase</strong>. Sie wird im jeweils aktuellen Zustand („wie besehen“) bereitgestellt. Ich behalte mir vor, Funktionen, Übungsstufen, Klangbibliotheken oder das Design jederzeit zu ändern, zu ergänzen oder die App ganz oder teilweise einzustellen. Ein Anspruch auf bestimmte Funktionen, Fehlerfreiheit, Updates oder eine dauerhafte, unterbrechungsfreie Verfügbarkeit besteht nicht.</p>

<h3>3. Nutzungsrechte und erlaubte Nutzung</h3>
<p>Ich räume dir ein einfaches, nicht übertragbares, widerrufliches Recht ein, Lauscher kostenlos für private Zwecke sowie im nicht-kommerziellen Musikunterricht (z. B. in Schulen, Musikschulen, Chören oder im Einzelunterricht) zu nutzen.</p>
<p>Ohne meine vorherige schriftliche Zustimmung ist es nicht gestattet:</p>
<ul>
  <li>die App oder Teile davon zu verkaufen, zu vermieten oder als eigenes kommerzielles Produkt weiterzuverbreiten;</li>
  <li>Urheber-, Marken- oder Lizenzhinweise zu entfernen oder zu verändern;</li>
  <li>veränderte Installationsdateien (APKs) oder abgeänderte Fassungen unter dem Namen „Lauscher“ zu verbreiten.</li>
</ul>
<p>Soweit einzelne Bestandteile von Lauscher unter freien Open-Source-Lizenzen stehen (z. B. verwendete Bibliotheken oder die Schriftart Lauscher Sans auf Basis von Andika), gelten für diese Bestandteile vorrangig deren jeweilige Lizenzbedingungen (einsehbar unter <a href="https://jbkstr.github.io/lauscher/licenses.html" data-legal-nav="licenses">Lizenzen</a>).</p>

<h3>4. Urheberrecht und Inhalte</h3>
<p>Die Gestaltung, Texte, Übungslogik, Klang-Samples, Grafiken und das Maskottchen („Lauschebär“) sind urheberrechtlich geschützt, sofern sie nicht gesonderten Open-Source-Lizenzen unterliegen. Alle Rechte daran liegen bei mir bzw. den jeweiligen Rechteinhabern.</p>
<p>Lauscher speichert deinen Profilnamen, eigene Übe-Mixe und Farbschemata auf deinem Gerät. Sie können auch in Sicherungen enthalten sein (Abschnitt 6).</p>

<h3>5. Hinweise zu Gehör, Stimme und Werkzeugen</h3>
<ul>
  <li><strong>Gehörschutz:</strong> Lauscher erzeugt musikalische Klänge, Akkorde, reine Sinustöne und rosa Rauschen (insbesondere im Bereich Studio-Hören / Frequenzen &amp; EQ). Zwar begrenzt ein eingebauter Limiter Pegelspitzen, die tatsächliche Lautstärke hängt jedoch von deinem Gerät, deinem Betriebssystem und deinen Kopfhörern bzw. Lautsprechern ab. Prüfe vor dem Abspielen – besonders bei Kopfhörern – stets die eingestellte Lautstärke und beginne moderat.</li>
  <li><strong>Einsing-Helfer:</strong> Die Tonspur zeigt die vorgespielten Töne. Die sieben Einsingprogramme verwenden kein Mikrofon. Die Einsing-Übungen dienen der allgemeinen musikalischen Vorbereitung und ersetzen keine professionelle Gesangspädagogik, Logopädie oder medizinische Behandlung. Singe entspannt, lege Pausen ein und brich Übungen sofort ab, wenn sich deine Stimme angestrengt oder schmerzhaft anfühlt.</li>
  <li><strong>Stimmgerät und Metronom:</strong> Tuner und Metronom sind Übungshilfen und keine geeichten Messgeräte. Mikrofonqualität, Raumakustik, Hintergrundgeräusche und Geräte-Latenz können die Mess- und Zeitgenauigkeit beeinflussen.</li>
  <li><strong>Lernpfade zur Prüfungsvorbereitung:</strong> Einige Lernpfade orientieren sich an verbreiteten Musikprüfungen (z. B. den Leistungsabzeichen der Musikverbände, dem Musik-Abitur oder Aufnahmeprüfungen an Musikhochschulen). Lauscher ist ein unabhängiges Angebot und steht in keiner Verbindung zu Musikverbänden, Schulbehörden, Hochschulen oder Prüfungsorganisationen; die Pfade sind nicht von ihnen geprüft oder empfohlen. Genannte Prüfungsbezeichnungen dienen nur der Orientierung. Die Anforderungen unterscheiden sich je nach Verband, Bundesland und Hochschule – maßgeblich ist allein die jeweils gültige Prüfungsordnung. Ein Prüfungserfolg wird nicht zugesichert.</li>
</ul>

<h3>6. Lokale Daten und eigene Verantwortung für Sicherungen</h3>
<p>Deine Einstellungen, Übe-Mixe, eigenen Farbschemata und Prüfungsergebnisse werden auf deinem Gerät abgelegt. Lauscher selbst sichert sie nicht in einer Cloud. Auf iPhone und iPad können sie Teil des Geräte-Backups von Apple sein, wenn du es eingeschaltet hast.</p>
<p>Durch das Löschen von Browser-Daten, ein Zurücksetzen („App zurücksetzen“ oder „Profil zurücksetzen“), eine Deinstallation oder einen Gerätedefekt können lokale Daten verloren gehen. Für regelmäßige Sicherungen über <strong>Konto → Lokal &amp; Privat → „Profil sichern“</strong> bist du selbst verantwortlich.</p>

<h3>7. Bezug über GitHub-Releases und App-Stores</h3>
<p>Wenn du die Android-App als APK über die Releases-Seite auf GitHub herunterlädst, bist du selbst dafür verantwortlich, ausschließlich offizielle, signierte Veröffentlichungen unter <a href="https://github.com/jbkstr/lauscher/releases" target="_blank" rel="noopener">github.com/<wbr>jbkstr/<wbr>lauscher/<wbr>releases</a> zu installieren und Updates bei Bedarf selbst einzuspielen.</p>
<p>Wird Lauscher künftig zusätzlich über einen App-Store (z. B. Google Play oder den App Store von Apple) bereitgestellt, gelten für Download, Installation und Aktualisierung ergänzend die jeweiligen Nutzungsbedingungen des Store-Betreibers.</p>

<h3>8. Haftung</h3>
<p>Lauscher wird unentgeltlich zur Verfügung gestellt. Meine Haftung richtet sich nach den gesetzlichen Vorschriften:</p>
<ul>
  <li>Ich hafte unbeschränkt bei Vorsatz und grober Fahrlässigkeit sowie für Schäden aus der Verletzung des Lebens, des Körpers oder der Gesundheit und nach zwingenden gesetzlichen Vorschriften (insbesondere dem Produkthaftungsgesetz).</li>
  <li>Im Übrigen ist die Haftung bei unentgeltlicher Bereitstellung – insbesondere für leichte Fahrlässigkeit, mittelbare Schäden, entgangenen Nutzen oder den Verlust lokal gespeicherter Einstellungen – im gesetzlich zulässigen Umfang ausgeschlossen (insbesondere entsprechend §§ 521, 523, 524 BGB).</li>
</ul>
<p>Für Inhalte externer Websites, auf die in der App verlinkt wird (z. B. GitHub), sind ausschließlich deren jeweilige Betreiber verantwortlich.</p>

<h3>9. Datenschutz</h3>
<p>Informationen dazu, welche Daten anfallen und wie sie verarbeitet werden, findest du in der <a href="https://jbkstr.github.io/lauscher/privacy.html" data-legal-nav="privacy">Datenschutzerklärung</a>.</p>

<h3>10. Änderungen dieser Nutzungsbedingungen</h3>
<p>Ich kann diese Nutzungsbedingungen anpassen, wenn sich die App, der Funktionsumfang oder die Rechtslage ändert. Bereits installierte Apps können noch eine frühere Fassung enthalten. Die aktuelle Fassung findest du unter <a href="https://jbkstr.github.io/lauscher/terms.html" target="_blank" rel="noopener">jbkstr.github.io/<wbr>lauscher/<wbr>terms.html</a>.</p>

<h3>11. Anwendbares Recht und Schlussbestimmungen</h3>
<p>Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des UN-Kaufrechts (CISG). Wenn du Verbraucher mit gewöhnlichem Aufenthalt in einem anderen Staat der Europäischen Union bist, bleiben zwingende Verbraucherschutzvorschriften deines Wohnsitzstaates unberührt.</p>
<p>Sollten einzelne Bestimmungen dieser Nutzungsbedingungen ganz oder teilweise unwirksam sein oder werden, bleibt die Wirksamkeit der übrigen Bestimmungen davon unberührt.</p>
`
    },
    en: {
      title: "Terms of Use",
      updated: "Last updated: 23 December 2026",
      draftNotice: "Draft – not yet legally reviewed.",
      langNotice: "This is a translation. The German version is the legally binding one.",
      html: `
<p>These Terms of Use govern your use of the app <strong>Lauscher</strong>, including the Android app, the iOS app and the web version at <a href="https://jbkstr.github.io/lauscher/" target="_blank" rel="noopener">jbkstr.github.io/<wbr>lauscher</a> (including the single-file bundle “lauscher-mobile.html”). By using Lauscher, you agree to these terms.</p>

<h3>In short</h3>
<ul>
  <li>Lauscher is <strong>free, ad-free and requires no user account</strong>.</li>
  <li>You may freely use the app for personal practice and learning as well as in non-commercial music education.</li>
  <li>I develop Lauscher as a personal hobby and do not ask for financial support. The app is currently in <strong>beta</strong>. Features and content may change. Continued availability is not guaranteed.</li>
  <li>Protect your <strong>hearing and voice</strong>: always start audio and vocal warmup exercises at a moderate volume.</li>
  <li>Lauscher stores your settings on your device. Section 6 explains how to back up your profile.</li>
</ul>

<h3>1. Provider and scope</h3>
<p>Lauscher is provided by:</p>
<p>Jens Strauch<br>Merveldtstraße 255<br>45663 Recklinghausen<br>Germany</p>
<p>Email: <a href="mailto:lauscher-app@proton.me">lauscher-app@proton.me</a></p>
<p>These terms apply to all features of the web version, the Android app and the iOS app (whether obtained via GitHub Releases or, once available, via app stores such as Google Play and Apple's App Store).</p>

<h3>2. Description of the app and beta status</h3>
<p>Lauscher offers exercises for ear training (including spotting changes, recognizing jazz voicings, progressions and phrases, identifying modulations, answering paired listening questions, tapping along to music, identifying endings and chords, and picking out and singing back individual voices), music theory, filling in melody gaps, free one- and two-voice dictations, chord progression dictations with symbols and outer voices, writing intervals and chords, sight-reading (including intervals, keys, scales and meters), vocal warmup and studio listening (frequencies &amp; EQ), along with musical tools (metronome, chromatic tuner, free play and guitar fretboard). It is provided free of charge without registration or cloud storage.</p>
<p>The app is currently in <strong>beta</strong> and is provided “as is”. I reserve the right to modify, expand or discontinue features, difficulty levels, sound libraries or the design at any time, in whole or in part. There is no entitlement to specific features, error-free operation, updates or uninterrupted availability.</p>

<h3>3. License and permitted use</h3>
<p>I grant you a non-exclusive, non-transferable, revocable right to use Lauscher free of charge for personal purposes and in non-commercial music teaching (e.g. in schools, music schools, choirs or private lessons).</p>
<p>Without my prior written consent, you may not:</p>
<ul>
  <li>sell, rent or redistribute the app or parts of it as your own commercial product;</li>
  <li>remove or alter copyright, brand or license notices;</li>
  <li>distribute modified installation files (APKs) or altered builds under the name “Lauscher”.</li>
</ul>
<p>Where individual components of Lauscher are provided under open-source licenses (such as third-party libraries or the Lauscher Sans font derived from Andika), their respective license terms take precedence for those components (see <a href="https://jbkstr.github.io/lauscher/licenses.html?lang=en" data-legal-nav="licenses">Licenses</a>).</p>

<h3>4. Copyright and content</h3>
<p>The design, texts, exercise logic, audio samples, graphics and mascot (“Lauschebär”) are protected by copyright unless covered by separate open-source licenses. All rights remain with me or the respective rights holders.</p>
<p>Lauscher stores your profile name, custom practice mixes and color themes on your device. Backups can also include this information (section 6).</p>

<h3>5. Hearing, voice and tool safety</h3>
<ul>
  <li><strong>Hearing protection:</strong> Lauscher generates musical tones, chords, pure sine waves and pink noise (especially in the Studio / Frequency &amp; EQ module). Although a built-in limiter caps output peaks, actual loudness depends on your device, operating system and headphones or speakers. Always check your volume before playback – especially when wearing headphones – and start at a moderate level.</li>
  <li><strong>Vocal warmup:</strong> The pitch contour shows the notes played by the app. The seven warmup routines do not use the microphone. The warmup exercises are intended for general musical preparation and do not replace professional vocal coaching, speech therapy or medical advice. Sing comfortably, take breaks and stop immediately if your voice feels strained or painful.</li>
  <li><strong>Tuner and metronome:</strong> The tuner and metronome are practice aids, not calibrated measuring instruments. Microphone quality, room acoustics, ambient noise and device latency can affect pitch and timing accuracy.</li>
  <li><strong>Exam-preparation learning paths:</strong> Some learning paths are modelled on common music exams (e.g. German music association proficiency badges, upper secondary music exams or music college entrance exams). Lauscher is an independent project and is not affiliated with, reviewed or endorsed by any music association, school authority, university or examination board. Exam names are mentioned for orientation only. Requirements differ by association, region and institution – only the official, current exam regulations are authoritative. No exam success is guaranteed.</li>
</ul>

<h3>6. Local data and responsibility for backups</h3>
<p>Your settings, practice mixes, custom color themes and exam results are stored on your device. Lauscher itself does not back them up to a cloud. On iPhone and iPad, they may be part of Apple's device backup if you have turned it on.</p>
<p>Clearing browser data, performing a reset (“Reset App” or “Reset Profile”), uninstalling the app or device failure can result in the loss of local data. You are responsible for creating regular backups via <strong>Account → Local &amp; Private → “Back Up Profile”</strong>.</p>

<h3>7. Distribution via GitHub Releases and app stores</h3>
<p>If you download the Android APK manually from GitHub Releases, you are responsible for installing only official, signed releases from <a href="https://github.com/jbkstr/lauscher/releases" target="_blank" rel="noopener">github.com/<wbr>jbkstr/<wbr>lauscher/<wbr>releases</a> and installing updates yourself when available.</p>
<p>If Lauscher is also distributed via an app store (such as Google Play or Apple's App Store) in the future, the respective store operator's terms additionally apply to downloading, installing and updating the app.</p>

<h3>8. Liability</h3>
<p>Lauscher is provided free of charge. Liability is governed by statutory law:</p>
<ul>
  <li>I am fully liable for intent and gross negligence, for injury to life, body or health, and under mandatory statutory provisions (in particular the German Product Liability Act).</li>
  <li>In all other respects, liability for gratuitous provision – in particular for slight negligence, indirect damages, lost utility or loss of locally stored settings – is excluded to the extent permitted by law (in particular in accordance with Sections 521, 523, 524 of the German Civil Code, BGB).</li>
</ul>
<p>The operators of external websites linked from the app (such as GitHub) are solely responsible for their content.</p>

<h3>9. Privacy</h3>
<p>Information on what data is involved and how it is handled can be found in the <a href="https://jbkstr.github.io/lauscher/privacy.html?lang=en" data-legal-nav="privacy">Privacy Policy</a>.</p>

<h3>10. Changes to these terms</h3>
<p>I may update these Terms of Use when the app, its features or the legal situation changes. Previously installed apps may still contain an older version. The current version is available at <a href="https://jbkstr.github.io/lauscher/terms.html?lang=en" target="_blank" rel="noopener">jbkstr.github.io/<wbr>lauscher/<wbr>terms.html</a>.</p>

<h3>11. Governing law and final provisions</h3>
<p>The laws of the Federal Republic of Germany apply, excluding the UN Convention on Contracts for the International Sale of Goods (CISG). If you are a consumer habitually resident in another EU member state, mandatory consumer protection provisions of your country of residence remain unaffected.</p>
<p>If any provision of these Terms of Use is or becomes invalid in whole or in part, the validity of the remaining provisions remains unaffected.</p>
`
    }
  },
  licenses: {
    de: {
      title: "Lizenzen",
      updated: "Stand: 23.12.2026",
      html: `
<p>Alle von <strong>Lauscher</strong> verwendeten Open-Source-Komponenten gehören zum App-Paket. Die Web-Version lädt sie von derselben Adresse wie die App. Hier findest du die Komponenten mit ihren Lizenzhinweisen.</p>

<h3>Drittanbieter-Komponenten</h3>
<div class="legal-license-list">
  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">Lauscher Sans (Schriftart, abgeleitet von Andika 7.000)</strong>
      <span class="legal-license-badge">SIL OFL 1.1</span>
    </div>
    <p class="legal-license-meta">App-Schriftart (Regular, Medium, SemiBold, Bold + Kursiv, WOFF2) · Web, Android &amp; iOS</p>
    <p class="legal-license-copy">Abgeleitet von Andika 7.000, Copyright © 2004–2025 SIL International (<a href="https://software.sil.org/andika/" target="_blank" rel="noopener">software.sil.org/<wbr>andika</a>), mit geschützten Schriftartnamen „Andika“ und „SIL“ (in dieser angepassten Fassung nicht verwendet). <strong>Bearbeitet:</strong> Für Lauscher wurden ausgewählte Zeichenvarianten fest aktiviert, das Auflösungszeichen ♮ ergänzt, die Zeilenmetriken optisch zentriert und die Schnitte als WOFF2 komprimiert.</p>
    <details class="legal-license-details">
      <summary>Vollständigen Lizenztext anzeigen (SIL OFL 1.1)</summary>
      <div class="legal-license-text">${LAUSCHER_OFL_1_1_TEXT}</div>
    </details>
  </article>

  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">Lauscher Display (Überschriften-Schriftart, abgeleitet von Ysabeau)</strong>
      <span class="legal-license-badge">SIL OFL 1.1</span>
    </div>
    <p class="legal-license-meta">Überschriften-Schriftart (Bold, WOFF2) · Web, Android &amp; iOS</p>
    <p class="legal-license-copy">Abgeleitet von Ysabeau, Copyright © 2023 The Ysabeau Project Authors / Christian Thalmann (<a href="https://github.com/CatharsisFonts/Ysabeau" target="_blank" rel="noopener">github.com/<wbr>CatharsisFonts/<wbr>Ysabeau</a>), lizenziert unter der SIL Open Font License 1.1. <strong>Bearbeitet:</strong> Für Lauscher wurden der Schnitt bei Stärke 700 erzeugt, Versalziffern (<code>lnum</code>) fest aktiviert, Skalierung und Laufweite auf Lauscher Sans abgestimmt, die Musikvorzeichen ♯/♭/♮ ergänzt, die Zeilenmetriken zentriert und die Schrift als WOFF2 komprimiert.</p>
    <details class="legal-license-details">
      <summary>Lizenzhinweis anzeigen (SIL OFL 1.1)</summary>
      <div class="legal-license-text">${LAUSCHER_OFL_DISPLAY_HEADER}</div>
    </details>
  </article>

  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">Accurate-Salamander Grand Piano (Klavier-Samples)</strong>
      <span class="legal-license-badge">CC BY 3.0</span>
    </div>
    <p class="legal-license-meta">Klang des Klaviers · Web, Android &amp; iOS</p>
    <p class="legal-license-copy">„Accurate-Salamander Grand Piano“ von Chisato Yamauchi (<a href="https://www.ir.isas.jaxa.jp/~cyamauch/AccurateSalamander/" target="_blank" rel="noopener">Accurate-Salamander Project</a>), auf Grundlage von „Salamander Grand Piano“ von Alexander Holm, lizenziert unter <a href="https://creativecommons.org/licenses/by/3.0/deed.de" target="_blank" rel="noopener">Creative Commons Namensnennung 3.0 (CC BY 3.0)</a>. <strong>Bearbeitet:</strong> Für Lauscher wurden einzelne Töne in drei Anschlagstärken aufgenommen, gekürzt, ausgeblendet, in der Lautstärke angeglichen und als AAC kodiert.</p>
  </article>

  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">Meta Steel Guitar (Gitarren-Samples)</strong>
      <span class="legal-license-badge">CC0 1.0</span>
    </div>
    <p class="legal-license-meta">Klang der Gitarre · Web, Android &amp; iOS</p>
    <p class="legal-license-copy">„Meta Steel Guitar“ aus <a href="https://github.com/facebookincubator/Meta-open-sound" target="_blank" rel="noopener">Meta Open Sound</a> vom Creative Audio Team von Meta Platforms, Inc., gemeinfrei gestellt unter <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.de" target="_blank" rel="noopener">CC0 1.0 Universal</a>. Eine Namensnennung ist nicht erforderlich; sie erfolgt hier als Dank. <strong>Bearbeitet:</strong> Für Lauscher wurden einzelne Töne in drei Anschlagstärken ausgewählt, gekürzt, ausgeblendet, zu Mono zusammengeführt, in der Lautstärke angeglichen und als AAC kodiert.</p>
  </article>

  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">Capacitor &amp; Plugins</strong>
      <span class="legal-license-badge">MIT</span>
    </div>
    <p class="legal-license-meta">App-Rahmen &amp; native Schnittstellen · Android- und iOS-App</p>
    <p class="legal-license-copy">Verwendete Pakete: <em>@capacitor/core</em> 8.6.2, <em>@capacitor/android</em> 8.6.2, <em>@capacitor/ios</em> 8.6.2 (Copyright © 2017–heute Drifty Co.), <em>@capacitor/app</em> 8.1.2, <em>@capacitor/haptics</em> 8.0.2, <em>@capacitor/local-notifications</em> 8.3.1, <em>@capacitor/share</em> 8.0.3 (Copyright © 2020–heute Ionic) und <em>@capacitor/filesystem</em> 8.1.5 (Copyright © 2025 Ionic) – <a href="https://capacitorjs.com/" target="_blank" rel="noopener">capacitorjs.com</a>.</p>
    <details class="legal-license-details">
      <summary>Vollständigen Lizenztext anzeigen (MIT)</summary>
      <div class="legal-license-text">MIT License

Copyright (c) 2017-present Drifty Co. (@capacitor/core, @capacitor/android, @capacitor/ios)
Copyright 2020-present Ionic (@capacitor/app, @capacitor/haptics, @capacitor/local-notifications, @capacitor/share)
Copyright (c) 2025 Ionic (@capacitor/filesystem)

${LAUSCHER_MIT_BODY}</div>
    </details>
  </article>

  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">AndroidX / Android Jetpack</strong>
      <span class="legal-license-badge">Apache 2.0</span>
    </div>
    <p class="legal-license-meta">Android-Systembibliotheken (AppCompat, CoordinatorLayout, Core SplashScreen) · Android-App</p>
    <p class="legal-license-copy">Copyright © The Android Open Source Project (<a href="https://developer.android.com/jetpack/androidx" target="_blank" rel="noopener">developer.android.com/<wbr>jetpack/<wbr>androidx</a>).</p>
    <details class="legal-license-details">
      <summary>Lizenzhinweis anzeigen (Apache 2.0)</summary>
      <div class="legal-license-text">${LAUSCHER_APACHE_2_0_NOTICE}</div>
    </details>
  </article>
</div>

<h3>Lauscher – Eigene Inhalte &amp; Klang-Samples</h3>
<p>Quellcode, Übungslogik, Texte, Übersetzungen, Gestaltung, Grafiken, das Maskottchen („Lauschebär“) sowie die übrigen eingebetteten Instrumenten- und Perkussions-Samples stammen aus dem Projekt Lauscher (© 2026 Jens Strauch). Alle Rechte vorbehalten, soweit nicht anders angegeben; die oben genannten Klavier-Samples stehen unter CC BY 3.0, die Gitarren-Samples unter CC0 1.0. Einzelheiten zur erlaubten Nutzung findest du in den <a href="https://jbkstr.github.io/lauscher/terms.html" data-legal-nav="terms">Nutzungsbedingungen</a>.</p>
<p>Vielen Dank an alle Entwicklerinnen, Entwickler und Gemeinschaften hinter den oben genannten freien Projekten.</p>
`
    },
    en: {
      title: "Licenses",
      updated: "Last updated: 23 December 2026",
      langNotice: "Original license texts of third-party components are binding in their English wording.",
      html: `
<p>All open-source components used by <strong>Lauscher</strong> are bundled with the app. The web version loads them from the same website as the app. They are listed below with their license notices.</p>

<h3>Third-party components</h3>
<div class="legal-license-list">
  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">Lauscher Sans (Font, derived from Andika 7.000)</strong>
      <span class="legal-license-badge">SIL OFL 1.1</span>
    </div>
    <p class="legal-license-meta">App typeface (Regular, Medium, SemiBold, Bold + Italic, WOFF2) · Web, Android &amp; iOS</p>
    <p class="legal-license-copy">Derived from Andika 7.000, Copyright © 2004–2025 SIL International (<a href="https://software.sil.org/andika/" target="_blank" rel="noopener">software.sil.org/<wbr>andika</a>), with Reserved Font Names “Andika” and “SIL” (not used in this modified version). <strong>Modified:</strong> for Lauscher, selected stylistic alternates were baked in as defaults, the musical natural sign ♮ was added, vertical metrics were optically centered and weights were subsetted and compressed as WOFF2.</p>
    <details class="legal-license-details">
      <summary>Show full license text (SIL OFL 1.1)</summary>
      <div class="legal-license-text">${LAUSCHER_OFL_1_1_TEXT}</div>
    </details>
  </article>

  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">Lauscher Display (Heading Font, derived from Ysabeau)</strong>
      <span class="legal-license-badge">SIL OFL 1.1</span>
    </div>
    <p class="legal-license-meta">Heading typeface (Bold, WOFF2) · Web, Android &amp; iOS</p>
    <p class="legal-license-copy">Derived from Ysabeau, Copyright © 2023 The Ysabeau Project Authors / Christian Thalmann (<a href="https://github.com/CatharsisFonts/Ysabeau" target="_blank" rel="noopener">github.com/<wbr>CatharsisFonts/<wbr>Ysabeau</a>), licensed under the SIL Open Font License 1.1. <strong>Modified:</strong> for Lauscher, a static weight-700 cut was instantiated with lining numerals (<code>lnum</code>) baked in, optical scale and tracking matched to Lauscher Sans, musical accidentals ♯/♭/♮ added, vertical metrics centered and the subset compressed as WOFF2.</p>
    <details class="legal-license-details">
      <summary>Show license notice (SIL OFL 1.1)</summary>
      <div class="legal-license-text">${LAUSCHER_OFL_DISPLAY_HEADER}</div>
    </details>
  </article>

  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">Accurate-Salamander Grand Piano (piano samples)</strong>
      <span class="legal-license-badge">CC BY 3.0</span>
    </div>
    <p class="legal-license-meta">Piano sound · Web, Android &amp; iOS</p>
    <p class="legal-license-copy">“Accurate-Salamander Grand Piano” by Chisato Yamauchi (<a href="https://www.ir.isas.jaxa.jp/~cyamauch/AccurateSalamander/" target="_blank" rel="noopener">Accurate-Salamander Project</a>), based on “Salamander Grand Piano” by Alexander Holm, licensed under <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">Creative Commons Attribution 3.0 (CC BY 3.0)</a>. <strong>Modified:</strong> for Lauscher, single notes were rendered at three velocities, trimmed, faded out, level-matched and encoded as AAC.</p>
  </article>

  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">Meta Steel Guitar (guitar samples)</strong>
      <span class="legal-license-badge">CC0 1.0</span>
    </div>
    <p class="legal-license-meta">Guitar sound · Web, Android &amp; iOS</p>
    <p class="legal-license-copy">“Meta Steel Guitar” from <a href="https://github.com/facebookincubator/Meta-open-sound" target="_blank" rel="noopener">Meta Open Sound</a> by the Creative Audio team at Meta Platforms, Inc., dedicated to the public domain under <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener">CC0 1.0 Universal</a>. Attribution is not required; it is given here as a thank-you. <strong>Modified:</strong> for Lauscher, single notes were selected at three velocities, trimmed, faded out, mixed down to mono, level-matched and encoded as AAC.</p>
  </article>

  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">Capacitor &amp; Plugins</strong>
      <span class="legal-license-badge">MIT</span>
    </div>
    <p class="legal-license-meta">Native app container &amp; plugins · Android and iOS apps</p>
    <p class="legal-license-copy">Packages used: <em>@capacitor/core</em> 8.6.2, <em>@capacitor/android</em> 8.6.2, <em>@capacitor/ios</em> 8.6.2 (Copyright © 2017–present Drifty Co.), <em>@capacitor/app</em> 8.1.2, <em>@capacitor/haptics</em> 8.0.2, <em>@capacitor/local-notifications</em> 8.3.1, <em>@capacitor/share</em> 8.0.3 (Copyright © 2020–present Ionic) and <em>@capacitor/filesystem</em> 8.1.5 (Copyright © 2025 Ionic) – <a href="https://capacitorjs.com/" target="_blank" rel="noopener">capacitorjs.com</a>.</p>
    <details class="legal-license-details">
      <summary>Show full license text (MIT)</summary>
      <div class="legal-license-text">MIT License

Copyright (c) 2017-present Drifty Co. (@capacitor/core, @capacitor/android, @capacitor/ios)
Copyright 2020-present Ionic (@capacitor/app, @capacitor/haptics, @capacitor/local-notifications, @capacitor/share)
Copyright (c) 2025 Ionic (@capacitor/filesystem)

${LAUSCHER_MIT_BODY}</div>
    </details>
  </article>

  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">AndroidX / Android Jetpack</strong>
      <span class="legal-license-badge">Apache 2.0</span>
    </div>
    <p class="legal-license-meta">Android support libraries (AppCompat, CoordinatorLayout, Core SplashScreen) · Android app</p>
    <p class="legal-license-copy">Copyright © The Android Open Source Project (<a href="https://developer.android.com/jetpack/androidx" target="_blank" rel="noopener">developer.android.com/<wbr>jetpack/<wbr>androidx</a>).</p>
    <details class="legal-license-details">
      <summary>Show license notice (Apache 2.0)</summary>
      <div class="legal-license-text">${LAUSCHER_APACHE_2_0_NOTICE}</div>
    </details>
  </article>
</div>

<h3>Lauscher – Original content &amp; audio samples</h3>
<p>Source code, exercise logic, texts, translations, visual design, artwork, the mascot (“Lauschebär”) and the other embedded instrument and percussion samples are part of the Lauscher project (© 2026 Jens Strauch). All rights reserved unless stated otherwise; the piano samples listed above are licensed under CC BY 3.0 and the guitar samples under CC0 1.0. For permitted uses, see the <a href="https://jbkstr.github.io/lauscher/terms.html?lang=en" data-legal-nav="terms">Terms of Use</a>.</p>
<p>Many thanks to all developers and communities behind the free and open-source projects listed above.</p>
`
    }
  }
};

/**
 * Liefert ein Rechtsdokument in der passenden Sprache.
 * Deutsch für „de“, sonst Englisch (inkl. Hinweis, dass Deutsch maßgeblich ist).
 */
function getLegalDocument(kind = "privacy", lang = "de") {
  const doc = LAUSCHER_LEGAL_DOCS[kind];
  if (!doc) return null;
  const useDe = lang === "de" || !doc.en;
  const entry = useDe ? doc.de : doc.en;
  const onlineUrl = (typeof LAUSCHER_LEGAL_URLS === "object" && LAUSCHER_LEGAL_URLS[kind]) || "";
  return {
    ...entry,
    kind,
    lang: useDe ? "de" : "en",
    isDraft: Boolean(LAUSCHER_LEGAL_DRAFT[kind] && entry.draftNotice),
    onlineUrl
  };
}
