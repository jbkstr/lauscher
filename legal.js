/**
 * Lauscher • Rechtstexte (Impressum, Datenschutzerklärung, Nutzungsbedingungen & Lizenzen)
 *
 * Einzige Textquelle für Impressum, Datenschutzerklärung, Nutzungsbedingungen und Open-Source-Lizenzen:
 * Alle vier werden in der App im Über-Fenster angezeigt (js/navigation.js → openAboutLegal) sowie auf den
 * öffentlichen Seiten imprint.html, privacy.html, terms.html und licenses.html.
 *
 * ⚠️ ENTWURF (Datenschutz & Nutzungsbedingungen) – nicht rechtsgeprüft. Vor Veröffentlichung
 * juristisch prüfen lassen und:
 *  - Bei Änderungen das Datum („Stand“) anpassen.
 *  - Ko-fi erst wieder beschreiben (DE + EN), wenn ABOUT_SUPPORT_ENABLED (js/navigation.js) an ist.
 *  - Nutzungsbedingungen: Haftungsklausel für unentgeltliche Überlassung (§§ 521, 523, 524 BGB)
 *    sowie Nutzungsumfang (privat / Musikunterricht) prüfen lassen; bei künftigen Spenden oder
 *    Käufen entsprechend ergänzen.
 *  - Lizenzen: Bei neuen Bibliotheken, Schriftarten, Plugins oder Klang-Samples nachpflegen.
 *  - Danach LAUSCHER_LEGAL_DRAFT auf false setzen (blendet den Entwurfs-Hinweis bei Datenschutz
 *    und Nutzungsbedingungen aus).
 *  - Beim Verknüpfen von „App bewerten“ den jeweiligen App-Store ergänzen.
 *  - Impressumspflicht (§ 5 DDG) für App und Website mitklären lassen.
 *  - Store-Formulare (Play „Datensicherheit“, Apple „App-Datenschutz“): voraussichtlich
 *    „Keine Daten erhoben“ – gegen die aktuellen Definitionen prüfen.
 * Deutsch ist die maßgebliche Fassung; andere App-Sprachen zeigen die englische Übersetzung.
 */

"use strict";

const LAUSCHER_LEGAL_DRAFT = true;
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
<p>Angaben gemäß § 5 DDG für die App <strong>Lauscher</strong> (Web-Version unter <a href="https://jbkstr.github.io/lauscher/" target="_blank" rel="noopener">jbkstr.github.io/<wbr>lauscher</a> sowie Android- und iOS-App).</p>

<h3>Anbieter</h3>
<p>Jens Strauch<br>Merveldtstraße 255<br>45663 Recklinghausen<br>Deutschland</p>

<h3>Kontakt</h3>
<p>E-Mail: <a href="mailto:lauscher-app@proton.me">lauscher-app@proton.me</a></p>

<h3>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h3>
<p>Jens Strauch<br>Merveldtstraße 255<br>45663 Recklinghausen<br>Deutschland</p>

<h3>Verbraucherstreitbeilegung (§ 36 VSBG)</h3>
<p>Ich bin nicht verpflichtet und nicht bereit, an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>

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
<p>Information pursuant to Section 5 of the German Digital Services Act (DDG) for the <strong>Lauscher</strong> app (web version at <a href="https://jbkstr.github.io/lauscher/" target="_blank" rel="noopener">jbkstr.github.io/<wbr>lauscher</a>, as well as the Android and iOS apps).</p>

<h3>Provider</h3>
<p>Jens Strauch<br>Merveldtstraße 255<br>45663 Recklinghausen<br>Germany</p>

<h3>Contact</h3>
<p>Email: <a href="mailto:lauscher-app@proton.me">lauscher-app@proton.me</a></p>

<h3>Responsible for content (Section 18(2) MStV)</h3>
<p>Jens Strauch<br>Merveldtstraße 255<br>45663 Recklinghausen<br>Germany</p>

<h3>Consumer dispute resolution (Section 36 VSBG)</h3>
<p>I am neither obliged nor willing to participate in dispute resolution proceedings before a consumer arbitration board.</p>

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
<p>Diese Datenschutzerklärung gilt für die App <strong>Lauscher</strong>. Das umfasst die Android-App, die iOS-App und die Web-Version unter <a href="https://jbkstr.github.io/lauscher/" target="_blank" rel="noopener">jbkstr.github.io/<wbr>lauscher</a>. Sie erklärt, welche Daten anfallen, wo sie bleiben und welche Rechte du hast.</p>

<h3>Kurz gesagt</h3>
<ul>
  <li>Lauscher hat <strong>kein Benutzerkonto, keine Werbung, kein Tracking und keine Analyse-Werkzeuge</strong>.</li>
  <li>Lauscher betreibt <strong>keinen eigenen Server</strong>. Deine Einstellungen und dein Profil bleiben <strong>ausschließlich auf deinem Gerät</strong> (zum Geräte-Backup auf iPhone und iPad siehe Abschnitt 2). Ich als Entwickler habe darauf keinen Zugriff.</li>
  <li>Das <strong>Mikrofon</strong> wird nur im Stimmgerät (Tuner) und in den Singübungen („Intervalle treffen“, „Stufen treffen“, „Melodien treffen“, „Vom Blatt singen“, „Eine Stimme nachsingen“) genutzt, und nur, wenn du es startest. Der Ton wird in Echtzeit auf deinem Gerät ausgewertet, <strong>nicht aufgezeichnet, nicht gespeichert und nicht übertragen</strong>.</li>
  <li>Daten verlassen dein Gerät nur, wenn <strong>du</strong> es auslöst: wenn du eine Profil-Sicherung, einen Hausaufgaben-Link oder über „Lauscher teilen“ einen Hinweis auf die App weitergibst, mir eine E-Mail schreibst oder einen externen Link öffnest.</li>
</ul>

<h3>1. Verantwortlicher</h3>
<p>Jens Strauch<br>Merveldtstraße 255<br>45663 Recklinghausen<br>Deutschland</p>
<p>E-Mail: <a href="mailto:lauscher-app@proton.me">lauscher-app@proton.me</a></p>
<p>Einen Datenschutzbeauftragten gibt es nicht. Er ist hier gesetzlich nicht vorgeschrieben.</p>

<h3>2. Daten, die nur auf deinem Gerät gespeichert werden</h3>
<p>Damit Lauscher deine Einstellungen behält, speichert die App Folgendes im lokalen Speicher deines Geräts (Web-Speicher „localStorage“ des Browsers bzw. der App). Die Android- und die iOS-App legen davon zusätzlich eine Kopie als Datei im geschützten Speicher der App ab (Darstellung, Profil, eigene Farbschemata und Übe-Erinnerung), um deinen Stand wiederherzustellen, falls der Web-Speicher verloren geht. Lässt sich ein gespeichertes Profil nicht mehr vollständig lesen, behält die App eine Kopie davon, bis du sie löschst oder wiederherstellst. Die Web-Version bittet den Browser außerdem, diese Daten nicht von selbst zu löschen. Gespeichert werden:</p>
<ul>
  <li><strong>Darstellung und Sprache:</strong> gewähltes Farbschema, hell/dunkel, App-Sprache.</li>
  <li><strong>Profil:</strong> optional ein Name oder Spitzname, mit dem dich die App anspricht; gewählte Instrumente bzw. Rollen und Trainingsschwerpunkte; Notations- und Anzeigeoptionen; Übungsdauer und Pausen-Erinnerung; Klavierklang, Raumklang und Mixer-Einstellungen; Metronom-Profile, gemerkte Übungen, eigene Übe-Mixe und Tuner-Einstellungen; eigene Farbschemata; die letzten Prüfungsergebnisse (höchstens 25 Einträge) sowie je bestandener Prüfungsstufe, wann sie bestanden wurde und wann eine freiwillige Wiederholung ansteht. Kombi-Prüfungen verwenden denselben lokal gespeicherten Prüfungsverlauf wie die Einzelprüfungen.</li>
  <li><strong>Hörvergleiche (Dur und Moll, kleine und große Terz):</strong> Lauscher speichert im Profil je Thema höchstens zwei vollständige Durchgänge. Für jeden Durchgang merkt sich die App den lokalen Kalendertag, die Version und Variante des Aufgabenplans, die Reihenfolge der Aufgaben und deine Antworten. Daraus berechnet sie das Ergebnis auf deinem Gerät. Es hat keinen Einfluss auf deine Übungsstatistik oder deinen Lernpfad. Das freiwillige Nachhören und der direkte Klangvergleich nach dem zweiten Durchgang werden nicht gespeichert und verändern weder den Vergleich noch deinen Übungsstand. Die App speichert dafür keine Tonaufnahmen. Ein neuer Vergleich ersetzt den bisherigen erst nach dem ersten vollständigen Durchgang. Beim Zurücksetzen des Profils werden die Vergleiche gelöscht.</li>
  <li>Der persönliche Tagesrückblick nutzt die Ergebnisse der Runde. Die musikalische Zugabe ist freiwillig. Deine Klangwahl wird nicht gespeichert.</li>
  <li><strong>Übungsstand:</strong> die zuletzt gewählte Übung sowie die gewählte Stufe und Optionen je Übung, damit du nach einem Neustart dort weitermachen kannst. Außerdem merkt sich Lauscher, welche Antworten dir zuletzt schwerfielen und womit du sie verwechselt hast (z. B. kleine mit großer Sexte), damit sie beim Üben etwas häufiger drankommen. Diese Angaben verblassen nach einigen Tagen von selbst. Je Übungsstufe zählt Lauscher außerdem, wie viele Aufgaben du gelöst hast, an wie vielen Tagen du sie geübt hast und wie viele der letzten 20 auf Anhieb richtig waren, und merkt sich, ob die Stufe als sicher gilt und wann sie wieder zum Auffrischen dran ist.</li>
  <li><strong>Meilensteine:</strong> freigeschaltete Meilensteine und die Zähler, die sie auslösen (z. B. Anzahl gelöster Aufgaben, Übungstage, bestandene Prüfungsbereiche) und daraus abgeleitete Meilensteine für abgeschlossene Lernpfad-Etappen und Lernpfade, die Zahl abgeschlossener Tagesrunden, der Tag der letzten Tagesrunde, die gewählte Rundenlänge, ein optionales Wochenziel sowie der gewählte Lernpfad und der Tag, an dem du ihn begonnen hast (der Fortschritt im Pfad wird nicht gespeichert, sondern aus deinem Übungsstand berechnet). Die Tagesrunde nutzt den aktiven Lernpfad und den Übungsstand zur Auswahl passender Übungen.</li>
  <li><strong>Übungskalender und Rückblick:</strong> deine Übungstage (höchstens 400) und deine längste Übezeit an einem Tag. Für jeden der letzten 120 Übungstage außerdem die Zahl der gelösten Aufgaben, die aktive Übezeit, je Übung die Zahl der gelösten und der auf Anhieb richtigen Aufgaben, die Zahl der Einsingprogramme und ob du die Tagesrunde abgeschlossen hast.</li>
  <li><strong>Entdecker-Modus:</strong> ob der vereinfachte Modus für Kinder und Einsteiger aktiv ist und – falls du eine einrichtest – die 4-stellige Eltern-/Lehrkraft-PIN. Die PIN wird nicht im Klartext gespeichert, sondern nur als Prüfwert (Hash), mit dem die App die Eingabe vergleicht.</li>
  <li><strong>Gerätespezifisch:</strong> eine selbst eingemessene Tap-Latenz für Rhythmus-Übungen, die MIDI-Einstellungen, die Vibrationseinstellung in der Android- und iOS-App, ob Tastenkürzel ausgeschaltet sind; außerdem, welche Schlussmusik nach einer Tagesrunde oder einem Mix und welche Hörpausen zuletzt erklangen, damit sie wechseln – nur auf diesem Gerät, nicht Teil der Profil-Sicherung.</li>
  <li><strong>Übe-Erinnerung (Android- und iOS-App):</strong> ob sie eingeschaltet ist, die gewählten Wochentage und die Uhrzeit. Ist sie eingeschaltet, plant die App die nächsten Erinnerungen im Voraus auf deinem Gerät. Deren Texte können deinen Profilnamen und Angaben zu deinem Übungsstand enthalten (z. B. deine Übungstage) und erscheinen als Benachrichtigung, je nach Geräteeinstellung auch auf dem Sperrbildschirm.</li>
  <li><strong>Laufende Prüfung:</strong> Während einer Prüfung legt die App den aktuellen Stand (Aufgaben und bisherige Antworten) im Sitzungsspeicher („sessionStorage“) ab, damit ein versehentliches Neuladen die Prüfung nicht abbricht. Dieser Zwischenstand wird beim Beenden oder Abbrechen der Prüfung gelöscht und verschwindet spätestens, wenn der Tab bzw. die App geschlossen wird. Die Web-Version merkt sich im Sitzungsspeicher außerdem kurz, dass sie sich gerade aktualisiert hat.</li>
</ul>
<p>Darüber hinaus speichert Lauscher <strong>keinen</strong> Verlauf deiner einzelnen Antworten aus regulären Übungen und keine Protokolle einzelner Sitzungen. Bei Notendiktaten bleiben deine Entwürfe und die Schritte zum Rückgängigmachen nur im Arbeitsspeicher deines Geräts. Welche Aufgabe nach einem Fehler in derselben Sitzung noch einmal drankommt, merkt sich die App nur, solange sie geöffnet ist; die oben unter „Übungsstand“ genannten Verwechslungen bleiben dagegen gespeichert, bis sie verblassen.</p>
<p><strong>Hausaufgaben-Links und QR-Codes:</strong> Wenn du eine Übung, einen Übe-Mix oder einen Lernpfad bzw. eine Etappe teilst, erzeugt die App einen Link bzw. QR-Code auf deinem Gerät. Er enthält nur die Übung, Stufe, Optionen bzw. den Lernpfad und die Etappe sowie einen optionalen Titel – keine Profildaten. Die Angaben stehen im Teil nach dem „#“ des Links, den Browser nicht an den Server übertragen. Wohin du den Link schickst (z. B. per Messenger), entscheidest du selbst; dafür gelten die Datenschutzbestimmungen des jeweiligen Dienstes.</p>
<p><strong>Zweck und Rechtsgrundlage:</strong> Die Speicherung ist technisch erforderlich, damit die von dir genutzten Funktionen so arbeiten, wie du sie eingestellt hast. Grundlage ist § 25 Abs. 2 Nr. 2 TDDDG und, soweit personenbezogene Daten betroffen sind (etwa dein freiwillig eingegebener Name), Art. 6 Abs. 1 lit. b DSGVO.</p>
<p><strong>Empfänger:</strong> keine. Diese Daten werden nicht an mich oder Dritte übertragen. Auch die automatische Android-Datensicherung in dein Google-Konto ist für Lauscher abgeschaltet; zum Umzug auf ein neues Gerät nutzt du die Profil-Sicherung (Abschnitt 4). Auf iPhone und iPad können die Daten der App Teil des Geräte-Backups von Apple sein (iCloud-Backup oder Backup auf deinem Computer), wenn du es eingeschaltet hast. Das steuerst du in den Einstellungen deines Geräts; ich habe auf diese Backups keinen Zugriff.</p>
<p><strong>Löschung:</strong> Du kannst die Daten jederzeit selbst löschen:</p>
<ul>
  <li>für einzelne Übungsstufen oder eine gesamte Übung direkt über das Menü („Fortschritt verwalten“) in der jeweiligen Stufenauswahl (Übezeit, Kalender und Meilensteine bleiben erhalten);</li>
  <li>in der App unter <strong>Konto → Lokal &amp; Privat → „Profil zurücksetzen“</strong>;</li>
  <li>in den <strong>App-Einstellungen über „App zurücksetzen“</strong> (löscht Profil, Übungsstand und alle Einstellungen der App; nicht gelöscht werden Sicherungsdateien, die du auf dem Gerät gespeichert oder geteilt hast, und die Programmdateien, die die Web-Version für die Offline-Nutzung ablegt);</li>
  <li>durch Deinstallieren der App bzw. Löschen der Website-Daten im Browser.</li>
</ul>

<h3>3. Mikrofon (Stimmgerät / Tuner und Singübungen)</h3>
<p>Wenn du im Werkzeug „Tuner“ auf Start tippst oder in einer Singübung („Intervalle treffen“, „Stufen treffen“, „Melodien treffen“, „Vom Blatt singen“, „Eine Stimme nachsingen“) die Aufgabe startest bzw. aufs Mikrofon-Feld tippst, fragt dein Gerät nach der Erlaubnis für das Mikrofon. Mit deiner Erlaubnis wertet Lauscher das Mikrofonsignal <strong>in Echtzeit auf deinem Gerät</strong> aus, um die Tonhöhe anzuzeigen bzw. zu prüfen, ob du die gesuchten Töne getroffen hast.</p>
<ul>
  <li>Es findet <strong>keine Aufnahme</strong> statt. Das Signal wird <strong>nicht gespeichert und nicht übertragen</strong>.</li>
  <li>Das Mikrofon wird beendet, sobald du den Tuner stoppst oder verlässt, die Singübung verlässt oder die App in den Hintergrund geht. In den Singübungen endet es außerdem, wenn du eine Weile nicht singst; der Tuner läuft, bis du ihn stoppst.</li>
  <li>Ohne Erlaubnis funktioniert die übrige App unverändert.</li>
  <li>Du kannst die Erlaubnis jederzeit in den Einstellungen deines Geräts bzw. Browsers widerrufen.</li>
</ul>
<p>Rechtsgrundlage ist deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG), die du über die Berechtigungsabfrage erteilst.</p>

<h3>4. Profil-Sicherung (Export und Import)</h3>
<p>Unter <strong>Konto → Lokal &amp; Privat → „Profil sichern“</strong> kannst du dein Profil als Datei („lauscher-profil-JJJJ-MM-TT.json“) sichern und später wieder laden. Die Datei enthält die in Abschnitt 2 genannten Daten (Darstellung und Sprache, Profil, Prüfungsergebnisse, Hörvergleiche, Übungsstand, Meilensteine und Übe-Erinnerung sowie ob der Entdecker-Modus aktiv ist) und den Zeitpunkt der Sicherung mit der App-Version, damit du sie z. B. auf ein neues Gerät mitnehmen kannst. Die Eltern-/Lehrkraft-PIN und gerätespezifische Werte wie die Tap-Latenz sind nicht enthalten.</p>
<ul>
  <li><strong>Auf Gerät speichern:</strong> Die Datei wird auf deinem Gerät abgelegt. In der Android-App ist das der Ordner „Dokumente/Lauscher“, in der iOS-App der eigene Speicherbereich der App (er wird beim Deinstallieren mit gelöscht), im Browser der Download-Ordner. Auf älteren Android-Versionen (bis Android 10) fragt die App dafür nach der Speicher-Berechtigung.</li>
  <li><strong>Teilen:</strong> Wenn du „Teilen“ wählst, öffnet sich das Teilen-Menü deines Geräts. Du entscheidest selbst, wohin die Datei geht, z. B. in einen Cloud-Speicher, per Messenger oder per E-Mail. Für diese Weitergabe gelten die Datenschutzbestimmungen des jeweils gewählten Dienstes. Lauscher selbst überträgt dabei nichts an mich. Die Android- und die iOS-App legen die Datei dafür vorübergehend im Zwischenspeicher der App ab und löschen sie, sobald du die App nach mehr als einer Stunde wieder öffnest.</li>
  <li><strong>Laden:</strong> Beim Import liest die App nur die von dir ausgewählte Datei.</li>
</ul>
<p>Die Sicherungsdatei ist <strong>nicht verschlüsselt</strong>. Bewahre sie deshalb so auf, wie du es für deinen Namen und deine Einstellungen für angemessen hältst.</p>

<h3>5. Kontakt per E-Mail</h3>
<p>Über <strong>Info („Über Lauscher“) → „Nachricht an den Entwickler / Kontakt“</strong> öffnet sich dein E-Mail-Programm mit einer vorbereiteten Nachricht. Die Nachricht enthält eine Infozeile mit App-Version, Plattform (Android-App, iOS-App oder Browser) und App-Sprache. Du kannst sie vor dem Senden löschen.</p>
<ul>
  <li><strong>Verarbeitete Daten:</strong> deine E-Mail-Adresse, ggf. dein Name, der Inhalt deiner Nachricht und die genannte Infozeile.</li>
  <li><strong>Zweck:</strong> Bearbeitung deiner Anfrage, Fehlerbehebung und Verbesserung der App.</li>
  <li><strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO. Mein berechtigtes Interesse liegt darin, Anfragen zu beantworten.</li>
  <li><strong>E-Mail-Anbieter:</strong> Die Kontaktadresse wird über den Dienst <strong>Proton Mail</strong> der Proton AG, Route de la Galaise 32, 1228 Plan-les-Ouates, Genf, Schweiz betrieben. Für die Schweiz liegt ein Angemessenheitsbeschluss der Europäischen Kommission nach Art. 45 DSGVO vor. Weitere Informationen findest du in der <a href="https://proton.me/legal/privacy" target="_blank" rel="noopener">Datenschutzerklärung von Proton</a>.</li>
  <li><strong>Speicherdauer:</strong> Ich lösche deine E-Mail, sobald deine Anfrage erledigt ist und keine gesetzlichen Aufbewahrungspflichten bestehen, spätestens nach 12 Monaten.</li>
</ul>

<h3>6. Web-Version (Hosting über GitHub Pages)</h3>
<p>Die Web-Version von Lauscher wird über <strong>GitHub Pages</strong> bereitgestellt. Anbieter ist die GitHub B.V., Prins Bernhardplein 200, 1097 JB Amsterdam, Niederlande, eine Tochter der GitHub, Inc., USA. Beim Aufruf der Website verarbeitet GitHub technisch notwendige Verbindungsdaten, insbesondere deine <strong>IP-Adresse</strong>, Datum und Uhrzeit, die aufgerufene Datei sowie Browser- und Systeminformationen. Diese Daten dienen der Auslieferung und Sicherheit der Website; die IP-Adresse speichert GitHub nach eigenen Angaben zu Sicherheitszwecken.</p>
<p>Ausgeliefert wird die Website über das Verteilnetz (Content Delivery Network) von <strong>Fastly</strong> (Fastly, Inc., USA), das GitHub in seiner <a href="https://docs.github.com/en/site-policy/privacy-policies/github-subprocessors" target="_blank" rel="noopener">Liste der Unterauftragsverarbeiter</a> nennt. Dabei werden dieselben Verbindungsdaten auch auf Servern von Fastly verarbeitet.</p>
<ul>
  <li><strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO. Mein berechtigtes Interesse ist die zuverlässige und sichere Bereitstellung der Web-Version.</li>
  <li><strong>Drittlandübermittlung:</strong> Eine Übermittlung in die USA ist möglich. GitHub ist nach dem EU-US Data Privacy Framework zertifiziert; Fastly nimmt nach eigenen Angaben ebenfalls daran teil.</li>
  <li><strong>Weitere Informationen:</strong> in der <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">Datenschutzerklärung von GitHub</a> und der <a href="https://www.fastly.com/privacy" target="_blank" rel="noopener">Datenschutzerklärung von Fastly</a>.</li>
</ul>
<p>Lauscher lädt <strong>keine</strong> externen Inhalte nach: keine Schriftarten von Drittanbietern, keine Skripte von fremden Adressen, keine Werbung, keine Analyse. Alle Schriften, Klänge und Programmteile werden von derselben Adresse geladen bzw. sind in der App enthalten.</p>
<p><strong>Offline-Nutzung (PWA / Service Worker):</strong> Damit die Web-Version auch ohne Internetverbindung funktioniert und auf dem Startbildschirm installiert werden kann, speichert ein lokaler Service Worker die Programmdateien, Schriftarten und Klang-Samples im Browser-Cache („Cache Storage“) deines Geräts. Dabei werden keine personenbezogenen Daten gespeichert. Wenn eine Internetverbindung besteht, prüft dein Browser beim Öffnen im Hintergrund, ob auf GitHub Pages eine neuere Version vorliegt; ist sie geladen, wird sie wirksam, sobald du auf der Startseite bist und nichts läuft (die App lädt sich dann einmal neu und zeigt einen kurzen Hinweis), sonst beim nächsten Öffnen. Über das Löschen der Website-Daten in deinem Browser kannst du diesen Cache jederzeit entfernen.</p>

<h3>7. Android- und iOS-App</h3>
<p>Die Android-App kann als Installationsdatei (APK) über die <strong>Releases-Seite auf GitHub</strong> heruntergeladen werden (GitHub B.V., siehe Abschnitt 6). Beim Download verarbeitet GitHub wie beim Aufruf der Website technisch notwendige Verbindungsdaten, insbesondere deine IP-Adresse; Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Eine so installierte App aktualisiert sich nicht automatisch und meldet sich nicht bei mir.</p>
<p>Wird die App künftig (auch) über <strong>Google Play</strong> (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland) vertrieben, gelten für Download, Installation und Updates die Datenschutzbestimmungen von Google; darauf habe ich keinen Einfluss. Beziehst du die iOS-App über den <strong>App Store</strong> (Apple Distribution International Limited, Hollyhill Industrial Estate, Hollyhill, Cork, Irland), gelten dafür entsprechend die Datenschutzbestimmungen von Apple.</p>
<p>Hast du in den Einstellungen deines Geräts der Übermittlung von Diagnosedaten zugestimmt, können Google bzw. Apple mir <strong>anonymisierte bzw. zusammengefasste</strong> Absturz- und Stabilitätsberichte in der Google Play Console bzw. in App Store Connect bereitstellen. Daraus kann ich keine einzelnen Personen erkennen.</p>
<p>Die Android-App fordert folgende Berechtigungen an:</p>
<div class="legal-table-wrap"><table>
  <thead><tr><th>Berechtigung</th><th>Wofür</th><th>Wann</th></tr></thead>
  <tbody>
    <tr><td>Mikrofon</td><td>Tonhöhenerkennung im Tuner und in den Singübungen</td><td>nur nach deiner Zustimmung beim ersten Start des Tuners bzw. einer Singübung</td></tr>
    <tr><td>MIDI &amp;&nbsp;Bluetooth (Geräte in der Nähe)</td><td>Verbindung mit einem USB- oder Bluetooth-MIDI-Instrument (Digitalpiano/Keyboard) für lokale Eingaben</td><td>nur wenn du MIDI in den Einstellungen einschaltest bzw. nach Bluetooth-MIDI-Instrumenten suchst; Spielsignale werden nicht aufgezeichnet oder übertragen</td></tr>
    <tr><td>Standort (nur bis Android 11)</td><td>Von Android vorgeschrieben, um Bluetooth-Geräte in der Nähe zu suchen; Lauscher ermittelt und speichert keinen Standort</td><td>nur wenn du nach Bluetooth-MIDI-Instrumenten suchst</td></tr>
    <tr><td>Vibration</td><td>Kurze Impulse als Rückmeldung auf Antworten</td><td>nur bei eingeschalteter Vibration in den App-Einstellungen, ohne zusätzliche Abfrage</td></tr>
    <tr><td>Benachrichtigungen (ab Android 13)</td><td>Freundliche Übe-Erinnerungen an deinen gewählten Tagen und Uhrzeiten – rein lokal auf dem Gerät geplant, ohne Server oder Push-Dienst</td><td>nur nach deiner Zustimmung, wenn du die Übe-Erinnerung in den Einstellungen einschaltest</td></tr>
    <tr><td>Start nach dem Einschalten des Geräts, Gerät kurz aktiv halten</td><td>Geplante Übe-Erinnerungen nach einem Neustart des Geräts wieder einrichten und anzeigen</td><td>wird nicht abgefragt; nur für die Übe-Erinnerung</td></tr>
    <tr><td>Speicher (nur bis Android 10)</td><td>Profil-Sicherung im Ordner „Dokumente/Lauscher“</td><td>nur beim lokalen Speichern einer Sicherung</td></tr>
    <tr><td>Audio-Einstellungen</td><td>Klangausgabe und Mikrofon-Betrieb für Tuner und Singübungen einrichten</td><td>wird nicht abgefragt</td></tr>
    <tr><td>Internet</td><td>Standard-Berechtigung des verwendeten App-Rahmens (Capacitor); Lauscher nutzt sie nicht, um Daten zu senden oder Inhalte nachzuladen</td><td>wird nicht abgefragt</td></tr>
  </tbody>
</table></div>
<p>Die iOS-App fragt nach dem Mikrofon (Tuner und Singübungen, beim ersten Start) und nach Benachrichtigungen (wenn du die Übe-Erinnerung einschaltest). Bluetooth und Standort nutzt sie nicht.</p>
<p>Beide Apps senden keine Daten an mich.</p>

<h3>8. Keine Weitergabe, kein Verkauf, keine Profilbildung</h3>
<p>Ich gebe keine Daten an Dritte weiter, verkaufe keine Daten und erstelle keine Nutzerprofile. Lauscher enthält keine Werbe-, Analyse- oder Tracking-Bibliotheken von Drittanbietern. Es findet keine automatisierte Entscheidungsfindung im Sinne von Art. 22 DSGVO statt.</p>

<h3>9. Kinder</h3>
<p>Lauscher eignet sich auch für Kinder (etwa ab 8 Jahren). Die App erhebt keine Daten über Kinder, die an mich oder Dritte übermittelt werden. Ein im Profil eingetragener Name bleibt auf dem Gerät. Eltern können Profil, Übungsstand und Einstellungen jederzeit über „App zurücksetzen“ löschen. Kinder sollten mir nur mit Zustimmung ihrer Eltern schreiben.</p>

<h3>10. Datensicherheit</h3>
<p>Da Lauscher keine Daten an mich überträgt, liegt der Schutz deiner lokalen Daten vor allem beim Schutz deines Geräts, etwa durch eine Bildschirmsperre. Die Web-Version wird ausschließlich verschlüsselt über HTTPS ausgeliefert.</p>

<h3>11. Deine Rechte</h3>
<p>Soweit ich personenbezogene Daten von dir verarbeite, praktisch also nur bei E-Mail-Anfragen, hast du folgende Rechte:</p>
<ul>
  <li>Auskunft (Art. 15 DSGVO)</li>
  <li>Berichtigung (Art. 16 DSGVO)</li>
  <li>Löschung (Art. 17 DSGVO)</li>
  <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
  <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
  <li><strong>Widerspruch</strong> gegen Verarbeitungen auf Grundlage berechtigter Interessen (Art. 21 DSGVO)</li>
  <li>Widerruf erteilter Einwilligungen mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO), z. B. der Mikrofon-Berechtigung</li>
</ul>
<p>Daten, die nur auf deinem Gerät liegen, kann ich weder einsehen noch löschen. Diese verwaltest du selbst (siehe Abschnitt 2).</p>
<p>Du hast außerdem das Recht, dich bei einer Datenschutz-Aufsichtsbehörde zu beschweren (Art. 77 DSGVO), z. B. bei der für mich zuständigen Behörde: Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW), Kavalleriestraße 2–4, 40213 Düsseldorf.</p>

<h3>12. Änderungen dieser Datenschutzerklärung</h3>
<p>Ich passe diese Erklärung an, wenn sich die App oder die Rechtslage ändert. Es gilt die jeweils aktuelle Fassung, die in der App und unter <a href="https://jbkstr.github.io/lauscher/privacy.html" target="_blank" rel="noopener">jbkstr.github.io/<wbr>lauscher/<wbr>privacy.html</a> abrufbar ist.</p>
`
    },
    en: {
      title: "Privacy Policy",
      updated: "Last updated: 23 December 2026",
      draftNotice: "Draft – not yet legally reviewed.",
      langNotice: "This is a translation. The German version is the legally binding one.",
      html: `
<p>This privacy policy applies to the app <strong>Lauscher</strong>, including the Android app, the iOS app and the web version at <a href="https://jbkstr.github.io/lauscher/" target="_blank" rel="noopener">jbkstr.github.io/<wbr>lauscher</a>. It explains what data is involved, where it stays and what rights you have.</p>

<h3>In short</h3>
<ul>
  <li>Lauscher has <strong>no user account, no ads, no tracking and no analytics tools</strong>.</li>
  <li>Lauscher runs <strong>no server of its own</strong>. Your settings and your profile stay <strong>on your device only</strong> (see section 2 for device backups on iPhone and iPad). As the developer, I have no access to them.</li>
  <li>The <strong>microphone</strong> is used only by the tuner and the singing exercises (“Sing Intervals”, “Sing Degrees”, “Sing Melodies”, “Sight-Singing”, “Sing a voice back”), and only when you start them. The sound is analyzed in real time on your device and is <strong>not recorded, not stored and not transmitted</strong>.</li>
  <li>Data only leaves your device when <strong>you</strong> trigger it: when you share a profile backup, a homework link or, via “Share Lauscher”, a note about the app, send me an email or open an external link.</li>
</ul>

<h3>1. Controller</h3>
<p>Jens Strauch<br>Merveldtstraße 255<br>45663 Recklinghausen<br>Germany</p>
<p>Email: <a href="mailto:lauscher-app@proton.me">lauscher-app@proton.me</a></p>
<p>There is no data protection officer; one is not legally required here.</p>

<h3>2. Data stored only on your device</h3>
<p>So that Lauscher remembers your settings, the app stores the following in your device's local storage (the browser's or app's “localStorage”). The Android and iOS apps also keep a copy of it as a file in the app's protected storage (appearance, profile, custom color themes and practice reminder) so that your data can be restored if the web storage is lost. If a stored profile can no longer be read completely, the app keeps a copy of it until you delete or restore it. The web version also asks the browser not to delete this data by itself. The following is stored:</p>
<ul>
  <li><strong>Appearance and language:</strong> chosen color theme, light/dark mode, app language.</li>
  <li><strong>Profile:</strong> optionally a name or nickname the app uses to address you; selected instruments or roles and training focuses; notation and display options; practice duration and break reminder; piano tone, room sound and mixer settings; metronome profiles, saved exercises, your own practice mixes and tuner settings; custom color themes; your most recent exam results (at most 25 entries), and for each exam level you passed, when you passed it and when an optional repeat is due. Combined exams use the same locally stored exam history as individual exams.</li>
  <li><strong>Listening comparisons (major and minor, minor and major third):</strong> Lauscher saves up to two complete rounds per topic in your profile. For each round it keeps the local calendar date, task plan version and variant, task order and your answers. It calculates the score on your device. The score does not affect your practice statistics or learning path. Optional re-listening and side-by-side comparison after the second round are not stored and leave both the comparison and your practice progress unchanged. No audio recordings are saved for this comparison. A new comparison replaces the previous one only after you complete the first round. Resetting your profile deletes the comparisons.</li>
  <li>The personal daily recap uses the results of the round. The musical encore is optional. Your choice of ending is not stored.</li>
  <li><strong>Practice progress:</strong> the exercise you last chose, plus the level and options you chose for each exercise, so you can pick up where you left off after a restart. Lauscher also remembers which answers you recently found difficult and what you mixed them up with (e.g. a minor sixth with a major sixth), so they come up a little more often when you practice. This information fades by itself after a few days. For each exercise level, Lauscher also counts how many tasks you solved, on how many days you practised it and how many of the last 20 you got right on the first try, and remembers whether the level counts as mastered and when it is due for a refresher.</li>
  <li><strong>Milestones:</strong> unlocked milestones and the counters that trigger them (e.g. number of solved tasks, practice days, passed exam areas), milestones derived from completed learning path stages and paths, the number of completed daily rounds, the day of the last daily round, the chosen round length, an optional weekly goal, and the learning path you chose along with the day you started it (progress along the path is not stored but calculated from your practice data). The daily round uses the active learning path and practice progress to select suitable exercises.</li>
  <li><strong>Practice calendar and review:</strong> your practice days (at most 400) and your longest practice time in a single day. For each of the last 120 practice days also the number of tasks solved, the active practice time, the number of tasks solved and solved on the first try for each exercise, the number of warm-up programs and whether you completed the daily round.</li>
  <li><strong>Explorer Mode:</strong> whether the simplified mode for kids and beginners is on and – if you set one up – the 4-digit parent/teacher PIN. The PIN is not stored in plain text, only as a check value (hash) the app compares your input against.</li>
  <li><strong>Device-specific:</strong> a tap latency you calibrated yourself for rhythm exercises, the MIDI settings, the vibration preference in the Android and iOS apps, whether keyboard shortcuts are turned off; also which closing music after a daily round or a mix and which listening breaks you last heard, so that they vary — on this device only, not part of the profile backup.</li>
  <li><strong>Practice reminder (Android and iOS apps):</strong> whether it is turned on, the chosen weekdays and the time. When it is on, the app schedules the next reminders on your device in advance. Their texts may contain your profile name and details of your practice progress (e.g. your practice days) and appear as notifications, depending on your device settings also on the lock screen.</li>
  <li><strong>Running exam:</strong> during an exam, the app keeps the current state (questions and answers so far) in session storage (“sessionStorage”) so that an accidental reload does not cancel the exam. This interim state is deleted when you finish or cancel the exam and disappears at the latest when the tab or app is closed. The web version also briefly notes in session storage that it has just updated itself.</li>
</ul>
<p>Beyond that, Lauscher keeps <strong>no</strong> history of your individual answers from regular exercises and no logs of individual sessions. During music dictation, your drafts and undo history stay only in your device’s working memory. Which task comes up again in the same session after a mistake is only remembered while the app is open; the mix-ups listed above under “Practice progress”, however, stay stored until they fade.</p>
<p><strong>Homework links and QR codes:</strong> When you share an exercise, a practice mix or a learning path or stage, the app creates a link or QR code on your device. It only contains the exercise, level, options or the learning path and stage, and an optional title – no profile data. This information sits in the part of the link after the “#”, which browsers do not send to the server. Where you send the link (e.g. via a messenger) is up to you; that service's privacy policy applies.</p>
<p><strong>Purpose and legal basis:</strong> This storage is technically necessary so that the features you use work the way you set them up. The legal basis is Section 25(2) no. 2 TDDDG (German Telecommunications Digital Services Data Protection Act) and, where personal data is involved (such as a name you choose to enter), Art. 6(1)&#8288;(b) GDPR.</p>
<p><strong>Recipients:</strong> none. This data is not transmitted to me or to third parties. Android’s automatic backup to your Google account is also switched off for Lauscher; to move to a new device, use the profile backup (section 4). On iPhone and iPad, the app's data may be part of Apple's device backup (iCloud Backup or a backup on your computer) if you have turned it on. You control this in your device settings; I have no access to these backups.</p>
<p><strong>Deletion:</strong> You can delete this data yourself at any time:</p>
<ul>
  <li>for individual levels or an entire exercise directly via the “Manage progress” menu in the respective level picker (practice time, calendar and milestones remain unchanged);</li>
  <li>in the app under <strong>Account → Local &amp; Private → “Reset Profile”</strong>;</li>
  <li>in the <strong>app settings via “Reset App”</strong> (deletes your profile, practice progress and all app settings; it does not delete backup files you saved on the device or shared, or the app files the web version stores for offline use);</li>
  <li>by uninstalling the app or clearing the website data in your browser.</li>
</ul>

<h3>3. Microphone (tuner and singing exercises)</h3>
<p>When you tap Start in the “Tuner” tool, or start a task or tap the microphone pad in a singing exercise (“Sing Intervals”, “Sing Degrees”, “Sing Melodies”, “Sight-Singing”, “Sing a voice back”), your device asks for microphone permission. With your permission, Lauscher analyzes the microphone signal <strong>in real time on your device</strong> to display the pitch or to check whether you hit the target notes.</p>
<ul>
  <li>There is <strong>no recording</strong>. The signal is <strong>neither stored nor transmitted</strong>.</li>
  <li>The microphone is switched off as soon as you stop or leave the tuner, leave the singing exercise or the app goes to the background. In the singing exercises, it is also switched off when you have not sung for a while; the tuner runs until you stop it.</li>
  <li>Without permission, the rest of the app works as usual.</li>
  <li>You can revoke the permission at any time in your device or browser settings.</li>
</ul>
<p>The legal basis is your consent (Art. 6(1)&#8288;(a) GDPR, Section 25(1) TDDDG), which you give through the permission prompt.</p>

<h3>4. Profile backup (export and import)</h3>
<p>Under <strong>Account → Local &amp; Private → “Back Up Profile”</strong> you can save your profile as a file (“lauscher-profil-YYYY-MM-DD.json”) and load it again later. The file contains the data listed in section 2 (appearance and language, profile, exam results, listening comparisons, practice progress, milestones and practice reminder, as well as whether Explorer Mode is on) and the time of the backup with the app version, so you can take it to a new device, for example. The parent/teacher PIN and device-specific values such as the tap latency are not included.</p>
<ul>
  <li><strong>Save to Device:</strong> The file is stored on your device. In the Android app this is the folder “Documents/Lauscher”; in the iOS app it is the app's own storage area (which is deleted when you uninstall the app); in the browser it is your downloads folder. On older Android versions (up to Android 10) the app asks for storage permission for this.</li>
  <li><strong>Share:</strong> If you choose “Share”, your device's share menu opens. You decide where the file goes, e.g. to a cloud storage service, a messenger or email. The privacy terms of the service you choose apply to this. Lauscher itself does not send anything to me in the process. For this, the Android and iOS apps place the file temporarily in the app's cache and delete it as soon as you open the app again after more than an hour.</li>
  <li><strong>Load:</strong> When importing, the app only reads the file you select.</li>
</ul>
<p>The backup file is <strong>not encrypted</strong>, so keep it in a place you consider appropriate for your name and settings.</p>

<h3>5. Contact by email</h3>
<p>Via <strong>Info (“About Lauscher”) → “Message the Developer / Contact”</strong>, your email app opens with a prepared message. It contains an info line with the app version, platform (Android app, iOS app or browser) and app language, which you can delete before sending.</p>
<ul>
  <li><strong>Data processed:</strong> your email address, possibly your name, the content of your message and the info line mentioned above.</li>
  <li><strong>Purpose:</strong> handling your request, fixing bugs and improving the app.</li>
  <li><strong>Legal basis:</strong> Art. 6(1)&#8288;(f) GDPR; my legitimate interest is answering requests.</li>
  <li><strong>Email provider:</strong> The contact address is hosted via <strong>Proton Mail</strong>, provided by Proton AG, Route de la Galaise 32, 1228 Plan-les-Ouates, Geneva, Switzerland. Switzerland is covered by an adequacy decision of the European Commission under Art. 45 GDPR. More information is available in <a href="https://proton.me/legal/privacy" target="_blank" rel="noopener">Proton's privacy policy</a>.</li>
  <li><strong>Retention:</strong> I delete your email once your request has been dealt with and no legal retention obligations apply, at the latest after 12 months.</li>
</ul>

<h3>6. Web version (hosting via GitHub Pages)</h3>
<p>The web version of Lauscher is served via <strong>GitHub Pages</strong>, provided by GitHub B.V., Prins Bernhardplein 200, 1097 JB Amsterdam, Netherlands, a subsidiary of GitHub, Inc., USA. When you visit the website, GitHub processes technically necessary connection data, in particular your <strong>IP address</strong>, date and time, the requested file, and browser and system information, in order to deliver and secure the website; according to GitHub, the IP address is stored for security purposes.</p>
<p>The website is delivered via the content delivery network of <strong>Fastly</strong> (Fastly, Inc., USA), which GitHub names in its <a href="https://docs.github.com/en/site-policy/privacy-policies/github-subprocessors" target="_blank" rel="noopener">list of subprocessors</a>. The same connection data is therefore also processed on Fastly's servers.</p>
<ul>
  <li><strong>Legal basis:</strong> Art. 6(1)&#8288;(f) GDPR; my legitimate interest is providing the web version reliably and securely.</li>
  <li><strong>Transfers to third countries:</strong> Data may be transferred to the USA. GitHub is certified under the EU-US Data Privacy Framework; Fastly states that it also participates.</li>
  <li><strong>More information:</strong> in <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">GitHub's privacy statement</a> and <a href="https://www.fastly.com/privacy" target="_blank" rel="noopener">Fastly's privacy policy</a>.</li>
</ul>
<p>Lauscher does <strong>not</strong> load any external content: no third-party fonts, no scripts from other addresses, no ads, no analytics. All fonts, sounds and code are loaded from the same address or are included in the app.</p>
<p><strong>Offline use (PWA / Service Worker):</strong> So that the web version works without an internet connection and can be installed to your home screen, a local service worker stores the app files, fonts and audio samples in your browser's local cache (“Cache Storage”). No personal data is stored in this cache. When an internet connection is available, your browser checks GitHub Pages in the background on launch for a newer version; once it has loaded, it takes effect as soon as you are on the home screen and nothing is running (the app then reloads once and shows a short notice), otherwise the next time you open it. You can remove this cache at any time by clearing the website data in your browser.</p>

<h3>7. Android and iOS apps</h3>
<p>The Android app can be downloaded as an installation file (APK) from the <strong>Releases page on GitHub</strong> (GitHub B.V., see section 6). As with visits to the website, GitHub processes technically necessary connection data during the download, in particular your IP address; the legal basis is Art. 6(1)&#8288;(f) GDPR. An app installed this way does not update itself automatically and does not report back to me.</p>
<p>If the app is (also) distributed via <strong>Google Play</strong> (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland) in the future, Google's privacy terms apply to downloading, installing and updating the app; I have no influence on them. If you get the iOS app from the <strong>App Store</strong> (Apple Distribution International Limited, Hollyhill Industrial Estate, Hollyhill, Cork, Ireland), Apple's privacy terms apply accordingly.</p>
<p>If you have allowed diagnostic data to be sent in your device settings, Google or Apple may provide me with <strong>anonymized or aggregated</strong> crash and stability reports in the Google Play Console or App Store Connect. These do not allow me to identify individual people.</p>
<p>The Android app requests the following permissions:</p>
<div class="legal-table-wrap"><table>
  <thead><tr><th>Permission</th><th>Purpose</th><th>When</th></tr></thead>
  <tbody>
    <tr><td>Microphone</td><td>Pitch detection in the tuner and the singing exercises</td><td>only after your consent when you first start the tuner or a singing exercise</td></tr>
    <tr><td>MIDI &amp;&nbsp;Bluetooth (Nearby devices)</td><td>Connecting a USB or Bluetooth MIDI instrument (digital piano/keyboard) for local input</td><td>only when you enable MIDI in settings or scan for Bluetooth MIDI instruments; played notes are never recorded or transmitted</td></tr>
    <tr><td>Location (up to Android 11 only)</td><td>Required by Android to search for nearby Bluetooth devices; Lauscher does not determine or store your location</td><td>only when you scan for Bluetooth MIDI instruments</td></tr>
    <tr><td>Vibration</td><td>Short pulses to give feedback on answers</td><td>only when you enable vibration in the app settings, without a separate prompt</td></tr>
    <tr><td>Notifications (Android 13+)</td><td>Gentle practice reminders on your chosen weekdays and time — scheduled locally on your device only, with no server or push service</td><td>only after your consent when you turn on practice reminders in settings</td></tr>
    <tr><td>Run at startup, keep device awake briefly</td><td>Setting up scheduled practice reminders again after the device restarts, and showing them</td><td>not requested; only for the practice reminder</td></tr>
    <tr><td>Storage (up to Android 10 only)</td><td>Saving a profile backup to “Documents/Lauscher”</td><td>only when you save a backup locally</td></tr>
    <tr><td>Audio settings</td><td>Setting up sound output and microphone operation for the tuner and the singing exercises</td><td>not requested</td></tr>
    <tr><td>Internet</td><td>Default permission of the app framework used (Capacitor); Lauscher does not use it to send data or load content</td><td>not requested</td></tr>
  </tbody>
</table></div>
<p>The iOS app asks for the microphone (tuner and singing exercises, on first use) and for notifications (when you turn on the practice reminder). It does not use Bluetooth or location.</p>
<p>Neither app sends any data to me.</p>

<h3>8. No sharing, no selling, no profiling</h3>
<p>I do not pass data on to third parties, do not sell data and do not build user profiles. Lauscher contains no third-party advertising, analytics or tracking libraries. There is no automated decision-making within the meaning of Art. 22 GDPR.</p>

<h3>9. Children</h3>
<p>Lauscher is also suitable for children (from about age 8). The app does not collect any data about children that is transmitted to me or to third parties. A name entered in the profile stays on the device. Parents can delete the profile, practice progress and settings at any time via “Reset App”. Children should only write to me with their parents' permission.</p>

<h3>10. Data security</h3>
<p>Since Lauscher does not transmit any data to me, protecting your local data mainly means protecting your device, e.g. with a screen lock. The web version is served exclusively over encrypted HTTPS.</p>

<h3>11. Your rights</h3>
<p>Insofar as I process your personal data, which in practice only happens with email requests, you have the following rights:</p>
<ul>
  <li>Access (Art. 15 GDPR)</li>
  <li>Rectification (Art. 16 GDPR)</li>
  <li>Erasure (Art. 17 GDPR)</li>
  <li>Restriction of processing (Art. 18 GDPR)</li>
  <li>Data portability (Art. 20 GDPR)</li>
  <li><strong>Objection</strong> to processing based on legitimate interests (Art. 21 GDPR)</li>
  <li>Withdrawal of consent with effect for the future (Art. 7(3) GDPR), e.g. for the microphone permission</li>
</ul>
<p>I can neither see nor delete data that is stored only on your device; you manage it yourself (see section 2).</p>
<p>You also have the right to lodge a complaint with a data protection supervisory authority (Art. 77 GDPR), for example the authority responsible for me: the State Commissioner for Data Protection and Freedom of Information of North Rhine-Westphalia (LDI NRW), Kavalleriestraße 2–4, 40213 Düsseldorf, Germany.</p>

<h3>12. Changes to this privacy policy</h3>
<p>I update this policy when the app or the legal situation changes. The current version always applies; it is available in the app and at <a href="https://jbkstr.github.io/lauscher/privacy.html" target="_blank" rel="noopener">jbkstr.github.io/<wbr>lauscher/<wbr>privacy.html</a>.</p>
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
  <li>Lauscher ist derzeit eine <strong>Beta-Version</strong> und ein privates Projekt: Funktionsumfang und Inhalte können sich jederzeit ändern, ohne Anspruch auf dauerhafte Verfügbarkeit.</li>
  <li>Schütze dein <strong>Gehör und deine Stimme</strong>: Starte Audio- und Einsingübungen stets mit moderater Lautstärke.</li>
  <li>Alle Einstellungen bleiben <strong>lokal auf deinem Gerät</strong> – erstelle bei Bedarf selbst eine Profil-Sicherung.</li>
</ul>

<h3>1. Anbieter und Geltungsbereich</h3>
<p>Anbieter von Lauscher ist:</p>
<p>Jens Strauch<br>Merveldtstraße 255<br>45663 Recklinghausen<br>Deutschland</p>
<p>E-Mail: <a href="mailto:lauscher-app@proton.me">lauscher-app@proton.me</a></p>
<p>Diese Bedingungen gelten für alle Funktionen der Web-Version, der Android-App und der iOS-App (bezogen über GitHub-Releases oder App-Stores wie Google Play und den App Store von Apple).</p>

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
<p>Daten, die du selbst in der App anlegst (z. B. dein Profilname, eigene Übe-Mixe oder eigene Farbschemata), bleiben ausschließlich bei dir auf deinem Gerät.</p>

<h3>5. Hinweise zu Gehör, Stimme und Werkzeugen</h3>
<ul>
  <li><strong>Gehörschutz:</strong> Lauscher erzeugt musikalische Klänge, Akkorde, reine Sinustöne und rosa Rauschen (insbesondere im Bereich Studio-Hören / Frequenzen &amp; EQ). Zwar begrenzt ein eingebauter Limiter Pegelspitzen, die tatsächliche Lautstärke hängt jedoch von deinem Gerät, deinem Betriebssystem und deinen Kopfhörern bzw. Lautsprechern ab. Prüfe vor dem Abspielen – besonders bei Kopfhörern – stets die eingestellte Lautstärke und beginne moderat.</li>
  <li><strong>Einsing-Helfer:</strong> Die Tonspur zeigt die vorgespielten Töne. Die sieben Einsingprogramme verwenden kein Mikrofon. Die Einsing-Übungen dienen der allgemeinen musikalischen Vorbereitung und ersetzen keine professionelle Gesangspädagogik, Logopädie oder medizinische Behandlung. Singe entspannt, lege Pausen ein und brich Übungen sofort ab, wenn sich deine Stimme angestrengt oder schmerzhaft anfühlt.</li>
  <li><strong>Stimmgerät und Metronom:</strong> Tuner und Metronom sind Übungshilfen und keine geeichten Messgeräte. Mikrofonqualität, Raumakustik, Hintergrundgeräusche und Geräte-Latenz können die Mess- und Zeitgenauigkeit beeinflussen.</li>
  <li><strong>Lernpfade zur Prüfungsvorbereitung:</strong> Einige Lernpfade orientieren sich an verbreiteten Musikprüfungen (z. B. den Leistungsabzeichen der Musikverbände, dem Musik-Abitur oder Aufnahmeprüfungen an Musikhochschulen). Lauscher ist ein unabhängiges Angebot und steht in keiner Verbindung zu Musikverbänden, Schulbehörden, Hochschulen oder Prüfungsorganisationen; die Pfade sind nicht von ihnen geprüft oder empfohlen. Genannte Prüfungsbezeichnungen dienen nur der Orientierung. Die Anforderungen unterscheiden sich je nach Verband, Bundesland und Hochschule – maßgeblich ist allein die jeweils gültige Prüfungsordnung. Ein Prüfungserfolg wird nicht zugesichert.</li>
</ul>

<h3>6. Lokale Daten und eigene Verantwortung für Sicherungen</h3>
<p>Deine Einstellungen, Übe-Mixe, eigenen Farbschemata und Prüfungsergebnisse werden ausschließlich lokal im Speicher deines Geräts abgelegt. Lauscher selbst sichert sie nicht in einer Cloud. Auf iPhone und iPad können sie Teil des Geräte-Backups von Apple sein, wenn du es eingeschaltet hast.</p>
<p>Durch das Löschen von Browser-Daten, ein Zurücksetzen („App zurücksetzen“ oder „Profil zurücksetzen“), eine Deinstallation oder einen Gerätedefekt gehen diese Daten unwiderruflich verloren. Für regelmäßige Sicherungen über <strong>Konto → Lokal &amp; Privat → „Profil sichern“</strong> bist du selbst verantwortlich.</p>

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
<p>Ich kann diese Nutzungsbedingungen anpassen, wenn sich die App, der Funktionsumfang oder die Rechtslage ändert. Es gilt jeweils die aktuelle Fassung, abrufbar in der App sowie unter <a href="https://jbkstr.github.io/lauscher/terms.html" target="_blank" rel="noopener">jbkstr.github.io/<wbr>lauscher/<wbr>terms.html</a>.</p>

<h3>11. Anwendbares Recht und Schlussbestimmungen</h3>
<p>Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des UN-Kaufrechts (CISG). Wenn du Verbraucher mit gewöhnlichem Aufenthalt in einem anderen Staat der Europäischen Union bist, bleiben zwingende Verbraucherschutzvorschriften deines Wohnsitzstaates unberührt.</p>
<p><strong>Hinweis nach § 36 VSBG:</strong> Ich bin weder verpflichtet noch bereit, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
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
  <li>Lauscher is currently a <strong>beta version</strong> and a private project: features and content may change at any time, with no guarantee of continuous availability.</li>
  <li>Protect your <strong>hearing and voice</strong>: always start audio and vocal warmup exercises at a moderate volume.</li>
  <li>All settings stay <strong>locally on your device</strong> – you are responsible for backing up your own profile.</li>
</ul>

<h3>1. Provider and scope</h3>
<p>Lauscher is provided by:</p>
<p>Jens Strauch<br>Merveldtstraße 255<br>45663 Recklinghausen<br>Germany</p>
<p>Email: <a href="mailto:lauscher-app@proton.me">lauscher-app@proton.me</a></p>
<p>These terms apply to all features of the web version, the Android app and the iOS app (whether obtained via GitHub Releases or via app stores such as Google Play and Apple's App Store).</p>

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
<p>Data that you create yourself within the app (such as your profile name, custom practice mixes or custom color themes) remains solely with you on your device.</p>

<h3>5. Hearing, voice and tool safety</h3>
<ul>
  <li><strong>Hearing protection:</strong> Lauscher generates musical tones, chords, pure sine waves and pink noise (especially in the Studio / Frequency &amp; EQ module). Although a built-in limiter caps output peaks, actual loudness depends on your device, operating system and headphones or speakers. Always check your volume before playback – especially when wearing headphones – and start at a moderate level.</li>
  <li><strong>Vocal warmup:</strong> The pitch contour shows the notes played by the app. The seven warmup routines do not use the microphone. The warmup exercises are intended for general musical preparation and do not replace professional vocal coaching, speech therapy or medical advice. Sing comfortably, take breaks and stop immediately if your voice feels strained or painful.</li>
  <li><strong>Tuner and metronome:</strong> The tuner and metronome are practice aids, not calibrated measuring instruments. Microphone quality, room acoustics, ambient noise and device latency can affect pitch and timing accuracy.</li>
  <li><strong>Exam-preparation learning paths:</strong> Some learning paths are modelled on common music exams (e.g. German music association proficiency badges, upper secondary music exams or music college entrance exams). Lauscher is an independent project and is not affiliated with, reviewed or endorsed by any music association, school authority, university or examination board. Exam names are mentioned for orientation only. Requirements differ by association, region and institution – only the official, current exam regulations are authoritative. No exam success is guaranteed.</li>
</ul>

<h3>6. Local data and responsibility for backups</h3>
<p>Your settings, practice mixes, custom color themes and exam results are stored solely in your device's local storage. Lauscher itself does not back them up to a cloud. On iPhone and iPad, they may be part of Apple's device backup if you have turned it on.</p>
<p>Clearing browser data, performing a reset (“Reset App” or “Reset Profile”), uninstalling the app or device failure will permanently erase this data. You are responsible for creating regular backups via <strong>Account → Local &amp; Private → “Back Up Profile”</strong>.</p>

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
<p>I may update these Terms of Use when the app, its features or the legal situation changes. The current version always applies and is available in the app and at <a href="https://jbkstr.github.io/lauscher/terms.html?lang=en" target="_blank" rel="noopener">jbkstr.github.io/<wbr>lauscher/<wbr>terms.html</a>.</p>

<h3>11. Governing law and final provisions</h3>
<p>The laws of the Federal Republic of Germany apply, excluding the UN Convention on Contracts for the International Sale of Goods (CISG). If you are a consumer habitually resident in another EU member state, mandatory consumer protection provisions of your country of residence remain unaffected.</p>
<p><strong>Notice under Section 36 VSBG:</strong> I am neither obliged nor willing to participate in dispute resolution proceedings before a consumer arbitration board.</p>
<p>If any provision of these Terms of Use is or becomes invalid in whole or in part, the validity of the remaining provisions remains unaffected.</p>
`
    }
  },
  licenses: {
    de: {
      title: "Lizenzen",
      updated: "Stand: 23.12.2026",
      html: `
<p><strong>Lauscher</strong> kommt mit sehr wenigen externen Bestandteilen aus und lädt keine Bibliotheken, Schriftarten oder Dienste von fremden Servern nach. Alle genutzten Open-Source-Komponenten sind vollständig lokal eingebunden und unten mit ihren Lizenzhinweisen aufgeführt.</p>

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
<p><strong>Lauscher</strong> relies on very few external components and never loads libraries, fonts or services from third-party servers. All open-source components used are bundled locally and listed below with their license notices.</p>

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
    isDraft: Boolean(LAUSCHER_LEGAL_DRAFT && entry.draftNotice),
    onlineUrl
  };
}
