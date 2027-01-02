# Changelog

All released versions of Lauscher. New sections are created by `python3 scripts/bump-version.py`.

## Unreleased

**Added**
- Shortcuts on the app icon: press and hold the Lauscher icon to jump straight to the daily round, the tuner or the metronome, in the Android and iOS apps and in the web app installed from Chrome or Edge.
- Vibration on answers now also works in browsers on Android (Settings, off by default).
- iOS app: the tuner uses the microphone in iOS measurement mode, with as little system processing as possible. If that fails, it falls back to the previous way.

**Changed**
- iOS app: your data is no longer included in iCloud or computer backups, as in the Android app. To move to a new iPhone, use “Sync devices” or “Back Up Profile”.
- Daily round: without a learning path, “Something new” now stays with the same new level until you have solved 20 tasks there, instead of usually moving on the next day. If you skip that whole part, the next round picks a different new level. With a learning path, nothing changes.

**Improved**
- The screen now stays on while the metronome, rhythm wheel, drone or warm-up is running, for up to an hour. In the apps this no longer depends on the browser engine.
- iOS app: the launch screen uses Lauscher’s own background color in light and dark mode, and permission prompts appear in your language (all 21).
- `lauscher.app` sends a `Permissions-Policy` header that blocks device features Lauscher does not use.
- “Rhythm Tap-Back”: after a round with mistakes on levels 1 and 2, word cues such as “Drum” and “Cof-fee” appear above the notes and stay there for your next try, so you can say them as you tap (German and English for now).

**Fixed**
- Firefox: scrolling in windows such as the settings or “About Lauscher” no longer stutters. The blurred background looks the same as before.
- Knowledge, “Modes & Scales” and “Chords”: the scale degree you play keeps its color for major, minor or diminished and gets a clear ring, instead of every degree turning the same dark (or, in dark mode, green) color.
- On narrow phones, the arrow in names such as “Chord Arpeggio (Ascending ↗)” no longer slips onto a line of its own.
- iPhone and iPad: starting the microphone for singing exercises or the tuner can no longer cancel itself. If a Bluetooth microphone disconnects, listening now ends properly instead of going on silently. In the Android app, leaving and restarting quickly no longer stops the new recording.
- Listening examples with several instruments play every note to the end; the second guitar chord in the rhythm section and the second violin in the string quartet used to be cut off. The “Reverb” effect example can be heard even when the room is set to “Dry”.
- After a short time offline, percussion, the changing instruments and other recordings load again without reloading the app.
- “Sync devices”: changes made while a sync is running are sent right afterwards, also when you leave the app. “End sync everywhere” no longer shows an error when another tab syncs at the same moment, and a profile that is too large is reported as such instead of as “no connection”.
- With several tabs open, an update waits while another tab in the background is in the middle of an exercise or exam, and resetting Lauscher in one tab now applies to all of them.
- lauscher.app: the music symbols page lists all 75 symbols instead of 4, addresses with a trailing slash such as `/lehrkraefte/` open the right page for returning visitors, the sitemap names real change dates, and the licenses of the Japanese and Korean fonts are published with them.

## 0.75.0-beta (Build 95) – 2027-01-02

**Added**
- Pull-to-refresh across all overview screens (Home, Category, Learning Paths, Tools overview, Knowledge overview and Account), supporting both touch and desktop mouse wheel / trackpad with momentum protection and a slow, polished glass-capsule animation. Pulling down syncs connected devices right away and checks for updates: the web app installs new versions directly and keeps your overview screen, while the Android app checks `lauscher.app/android` for a newer APK and offers a download link.
- “Sync devices”: “Scan QR code” opens the camera right inside Lauscher and connects the device as soon as it sees the code, also during setup. The image is read on your device and never stored or sent. Entering the code still works. In the Android and iOS apps, the camera is asked for only when you tap the button.

**Changed**
- “Sync devices”: background polling while the app stays open now runs every ten minutes instead of every five minutes, saving requests while pull-to-refresh lets you sync on demand anytime.

**Improved**
- SEO polish: linked `/nachschlagewerk`, `/werkzeuge`, `/ueben` (and `/en/reference`, `/en/tools`, `/en/practice`) directly from the start pages; eliminated all 34 truncated `…` page titles across DE, EN and 14 further languages (fixing `&amp;` length counting and adding concise localized search titles in `knowledge-pages/pages.json`); rendered the full drums & percussion reference cards statically on `/nachschlagewerk/schlagwerk-und-percussion` and `/en/reference/drums-and-percussion`; and added generated `/llms.txt` plus automated post-deploy IndexNow pings for Bing, DuckDuckGo, Ecosia and ChatGPT Search.
- Security headers on `lauscher.app`: added `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Strict-Transport-Security` (1 year, `includeSubDomains`, `preload`), `Cross-Origin-Opener-Policy: same-origin` (exempting `/index.html` so cross-origin progress transfer from the legacy address via `window.opener` keeps working) and an HTTP `Content-Security-Policy` header including `frame-ancestors 'none'`.
- Setup, “What would you like to learn?”: the notes now sit centred between the headphones and inside the magnifying glass.

**Fixed**
- Windows such as the settings or your account open and close reliably right after the app starts, even while the exercises are still loading.

## 0.74.1-beta (Build 94) – 2027-01-02

**Added**
- All 34 knowledge articles now have dedicated static pages across all 21 languages (`/wissen/…` and `/<lang>/knowledge/…`) with RTL support, script-specific fonts, curated cross-links and practice CTAs for every article.
- Dedicated German and English reference pages (`/nachschlagewerk`, `/en/reference`, 27 guides covering music theory, instruments and the notation symbols glossary), 10 online music tool landing pages (`/werkzeuge`, `/en/tools`) and 8 practice & exam guides (`/ueben`, `/en/practice`), plus full `#go=tool/…`, `#go=category/…` and `#go=ref/…` deep-link support in web and native apps.
- Static prerendered legal pages in German and English (`/en/imprint`, `/en/privacy`, `/en/terms`, `/en/licenses`) and section-specific 1200×630 share preview images.
- The 34 knowledge articles now also have their own pages in German and English, at `lauscher.app/wissen` and `lauscher.app/en/knowledge`, so search engines can find them and you can share a single article. Tap a listening example to open the same spot in Lauscher, or go straight to the matching exercise. In the app, the articles stay where they are and still work offline.
- Dedicated English addresses for all public pages (`/en/android`, `/en/teachers`, `/en/discover`, `/en/knowledge`) with `301` redirects from `/teachers`, `/knowledge`, and trailing-slash URLs, plus a bilingual `404.html` page.
- “Give Feedback” in “About Lauscher” and in the settings: choose “Bug”, “Idea” or “Something Else”, and your email app opens with a prepared message to `feedback@lauscher.app`. Lauscher shows you which details go along (version, device, browser and language), and you can delete them before sending.

**Improved**
- Performance, startup & iOS memory (N-07): on iOS and low-RAM devices, idle non-piano instrument samples and cached studio reverb IRs are now evicted via LRU (and reloaded smoothly from local cache on demand), studio track/closing-music audio nodes are fully disconnected on stop, and HD mascot downloads respect Save-Data. Native Android and iOS apps no longer block cold startup on the 47 lazy exercise scripts, and Knowledge loads its lazy figure modules in parallel.
- Mobile & desktop startup performance (PageSpeed Insights audit, 4 waves): eliminated forced reflows on boot and exercise stage updates; deferred piano/audio/SW/exercise-script preloads on first-run Step 1 until language selection (with an automatic 6.5 s idle fallback for offline readiness); unblocked first paint with 3 critical CSS stylesheets, `media="(forced-colors: active)"`, on-demand theme CSS (`cvd`, `tuttifrutti`), `defer` on all non-lazy scripts, lazy loading for `mascot-start-bundle.js`, `lang-en.js`, and 13 additional exercise scripts; replaced the blocking Base64 splash bundle with four ~33 KiB binary WebP poses with explicit dimensions (still inlined as data URIs in `lauscher-mobile.html`); split `Lauscher Sans` into lossless Latin-Core (~20 KiB), Extended Latin, Cyrillic, and compact language-list subsets plus 1-year `immutable` caching for fonts and icons; and added dependency-free deploy-time HTML & CSS minification (`scripts/minify-site.py`) in `_site/` while preserving `no-transform`.
- Fretboard tool: while a scale plays, all notes that are not part of the run step back, so you can see at a glance which shape you are hearing. When the scale ends, every note lights up again.
- SEO & Core Web Vitals: single-language deployed HTML on `/lehrkraefte`, `/android`, `/entdecken` and their `/en/…` counterparts, crawlable `<a href>` language links and `<noscript>` fallback on start pages, sharper `<h1>` and `<title>` tags, static Android gallery & release metadata, complete JSON-LD (`FAQPage`, `HowTo`, `ItemList`, `DefinedTermSet`, `BreadcrumbList`), full `hreflang` + real `<lastmod>` in `sitemap.xml`, external hash-cached stylesheet for knowledge/content pages, font preloads, `/android/*.part*` `noindex`, and further lazy-loaded exercise scripts plus 5 non-blocking stylesheets on first load.
- “How it works” is now something you try instead of something you read. For intervals, chords, cadences, melody, solfège, rhythm, modes, notation, production and all tablature exercises, a small sample task lets you listen, answer and compare. Pictures show what each level adds, and the buttons look just like they do in the exercise. The singing guide lets you hear the four warmup phases and compare the vocal ranges, and every playing symbol in the tablature guide can be tapped and heard, as far as it makes a sound of its own.
- Search console and SEO hygiene: mutual footer links across all public pages, localized intro copy and crawlable site links on the first-run language screen across all 21 language start pages, path-based language routing without `navigator.language` overrides for crawlers, static overview of all six listening comparisons on `/entdecken` and `/en/discover`, enriched `Article`/`WebApplication`/`MobileApplication` structured data, tighter snippet lengths, browser caching for static page assets, and leaner font preloading.
- Lauscher opens faster in the browser. Lauschebär appears sooner on slow connections, and setup and the home screen are ready earlier on a first visit. Files only needed for exercises load right afterwards. If you tap before they arrive, Lauscher remembers the tap and carries on.
- Lauscher is easier to find and to share. The page title now says what the app is for, search engines get a description and a sitemap, and links sent in a messenger show a preview picture with Lauschebär.
- Each language now has its own address, such as `lauscher.app/en` or `lauscher.app/fr`. On a first visit, the app starts in that language, and links you share show a preview in yours. Your own language setting always comes first.

## 0.74.0-beta (Build 93) – 2027-01-01

**Added**
- With practice statistics and progress hints enabled, a warm ripple reveals new notes on the home screen after 1, 5 and 15 minutes of active practice each day. With reduced motion, the notes appear immediately.
- Already using Lauscher on another device? You can now connect a new one right during setup, just after choosing your language. Enter the code from your other device and your progress is there, without answering the setup questions.

**Changed**
- The staff on the home screen flows gently behind Lauschebär. A faint reflection occasionally passes over the lines and notes. Tap for a new thought to send a stronger ripple along the lines. Concert Hall adds broader, slower waves and a champagne sheen. Analog Studio adds a subtle pulse, a soft echo on tap and an amber reflection. Reduced motion keeps the staff still.
- In Midnight Jazz, the lines swing gently under a honey-coloured reflection. In Sound Cosmos, an aurora glides across the drifting lines and new notes glow first in ice blue, then in gold.

**Improved**
- “Reading tabs”, level 1, is clearer: the string in question is highlighted, the question asks for its name, and every number is 0. The note you hear now always has the same name as the string. Fretted notes start at level 2.
- The theory pages “Intervals”, “Solfège & Scale Degrees” and “Modes & Scales” explain more with pictures and less with text. See both notes of an interval vibrate and where their peaks meet, pair every interval with its inversion, follow each scale degree home on a staircase, move Do to another key, watch one note after another sink from Lydian to Locrian and hear modal chord loops with a moving or a held bass.
- The “Chords” theory page explains more with pictures and less with text. Tap to compare how major, minor, diminished and augmented triads are stacked, look up 19 chord types on a keyboard, watch a note move to the top in each inversion, see the chords of a key and compare leaps with smooth voice leading. Every picture can be heard.
- The “Cadences”, “Melody” and “Counterpoint” theory pages now show their ideas as pictures you can tap and hear. See where a cadence builds and releases tension, follow the voices of 19 chord progressions, watch a motif change shape, and compare the four kinds of motion, the five species, canon and fugue voice by voice.
- The “Keys & Signatures” and “Circle of Fifths” theory pages now explain through ten interactive pictures. See why a scale needs sharps or flats, how far an accidental reaches, how a signature reveals its key, how the three minor scales differ and how many notes two keys share. Walk around the circle step by step, slide the block of six chords from key to key and follow progressions as paths.
- The theory pages on rhythm, notation, expression marks and tablature explain more with pictures and less with text. Compare meters, note values and grooves on a beat grid, switch between four clefs, find every octave on the keyboard, see what each of 75 expression marks does to pitch, length and volume, follow repeats and jumps as they play, and read tabs next to a fretboard with playing techniques, drop D tuning and capo.
- The “Voice & Singing”, “Sing & Play” and “Arranging” theory pages now show what they describe. Tap a vowel to see and hear its overtones change, compare piano tuning with a choir’s pure tuning, follow syllables and strumming hand on one timeline, hear the same song in four arrangements, and see why close chords turn muddy in the bass.
- The theory pages “Physics & Sound”, “Intonation” and “Production & Mixing” also show more and say less. See how air moves for low, high, soft and loud tones, step through the partials of a vibrating string, watch beats slow down as a note gets in tune, find out why a pure third locks in, and compare filter curves, panorama, reverb, ratio and attack before you hear them. New in “Production & Mixing”: mono and stereo side by side, the stereo triangle with its sweet spot, and surround from 5.1 to 7.1.4, which you can hear in every direction on headphones.

## 0.73.0-beta (Build 92) – 2027-01-01

**Added**
- Open shared links where you want: in the Android app, a new switch under Settings → App & Data decides whether homework, settings and device sync links open in the app or in your browser. If a link opens in the browser on Android, its card now has an “Open in the app” button.
- Devices now sync regularly: while Lauscher is open, it picks up changes from your other devices about every five minutes, never in the middle of an exercise, an exam or while you type. A new switch “Sync automatically” under Account → Local & Private → “Sync devices” turns this off for each device, then it only syncs when you tap “Sync now”.

## 0.72.0-beta (Build 91) – 2027-01-01

**Added**
- Sync devices in the installed apps: “Sync devices” under Account → Local & Private now also works in the Android and iOS apps, so the app on your phone and lauscher.app on your computer share the same progress. As before, it is optional, off by default and encrypted on your devices.

## 0.71.0-beta (Build 90) – 2027-01-01

**Added**
- Use Lauscher on more than one device: when you load a backup, you can now merge it with the profile on this device. Levels, exams, milestones, mixes, saved exercises, metronome presets and custom themes from both are kept, and your settings stay as they are. Practice time and solved tasks from different devices add up, and loading the same backup again never counts anything twice. “Replace” works as before.
- Sync devices on lauscher.app: keep your progress the same on your phone, tablet and computer without an account. Start under Account → Local & Private → “Sync devices” and connect the others with a code or QR code. Your devices encrypt everything themselves, so nobody else can read it. Syncing is optional and off by default. You can end it at any time, which deletes the data on the server.

**Improved**
- New contact address: messages to the developer now go to `info@lauscher.app`. It is updated in “About Lauscher”, the legal notice, privacy policy, terms of use, the page for teachers and the accessibility statement.

## 0.70.0-beta (Build 89) – 2027-01-01

**Added**
- Dictation as in a real exam: in the combined exams “Advanced School” and “College Foundations”, the replay limit now has a third choice. You hear everything first, then each bar three times, then everything once more, with a bar of rest to write in between. There are no extra replays. “Stop” only pauses, and the screen stays on while it plays.
- Discover Lauscher at `/entdecken` in German and English. Six swipeable listening comparisons with synchronized cues lead into practice or appearance settings. Links are available on the Android page and in About.
- A page for teachers at lauscher.app/teachers (German: lauscher.app/lehrkraefte): three ready-made homework tasks for the D1 exam, grade 6 and choir with link and QR code, your own homework in three steps, privacy in five sentences to pass on to your school, and answers to common classroom questions. You also find it in “About Lauscher” under “For teachers”.
- The Android download page now shows six swipeable examples with full-size screenshots, light and dark themes, and portrait and landscape layouts.
- “Tutti Frutti”, a Pride theme with berry tones and fine rainbow borders, available next to Metal in light and dark mode from day one.
- “What’s New” in “About Lauscher”: a short, plain-language summary of the last five releases in German and English, updated with every release.

**Improved**
- Screen readers describe the current notes by their staff positions and printed accidentals. Key signatures, scale patterns and rhythmic groups can also be read without naming the answer.
- Exercises at high zoom keep feedback and answers accessible above the playback bar. On narrow screens the content stacks in a single column.
- Larger touch targets for exercise controls, the metronome, tuner, warmups, chord tools and other tools. Holding Enter on the sight-reading keyboard no longer submits the next answer.
- Long instrument names, beat labels and cadence descriptions stay readable on narrow screens. Playback buttons move to a new row when their labels need more room.
- Combined exams on phones: the status bar is shorter, so the notes no longer slide under the stage on very small screens.
- “Discover Lauscher” now uses a compass icon and matches the other buttons in About.
- “Tricky right now” starts with the direct comparison: in the listening exercises where you can choose your answers, the first four tasks offer only the two sounds you mixed up. The other four bring back every answer of the level, with your pair still coming up more often. The first part doesn’t count toward “Mastered”.
- The welcome steps are much easier to follow if music is new to you. You choose what you would like to learn from four drawings with one short sentence each, without technical terms. The “Building Blocks of Music” are now four simple questions, such as “Close or far apart?”, each with two drawings you tap to hear the difference. The last pair compares a plain scale with the “Ode to Joy”. There is a separate choice for children, and loading a backup has moved below the questions.
- Your first exercise on the home screen now says in plain words what it is about, for example “Major or minor? Does it sound bright or soft?” It keeps that name when you come back, until you move on to the next level. The exercise cards have simpler descriptions, too.
- The first exercises are easier to understand if music is new to you: “Major or minor?”, the first solfège notes, the first notes on the staff and the first tab numbers. One card with small drawings you can listen to replaces three pages of explanations, and tasks and answers use plain words. From the next level on, everything works as before.
- Your first visit to lauscher.app in Chrome is much faster: the language list appears right away instead of after a long wait, and you can choose while the rest is still loading.
- Lauscher opens faster: the start screen disappears as soon as the app is ready, and most of the small Lauschebär pictures load in the background. Your account is drawn when you open it, not during startup.
- A new version no longer reloads the home screen while you are looking at it. It arrives while the app is in the background or the next time you open it.

**Fixed**
- “Do you play an instrument?” no longer has the piano preselected. Without an answer, Lauscher assumes no instrument, so the bass clef stays optional in the learning paths. Existing profiles keep their choice.
- Each welcome step now starts at the top. If you had scrolled down before, the next step used to open with its heading cut off.
- If you picked a learning path and a different first exercise in the welcome tour, the home screen ignored the exercise. There is now only one choice.
- Opening or reloading the web app offline while a new version was waiting could leave the page empty.
- Offline from the first visit: sounds, your language and the fonts are now saved the first time you open Lauscher in the browser. Previously they could be missing if you went offline before opening it a second time. On iPhone and iPad, every instrument is saved, not just the ones you have already used.
- Firefox on Windows: the installation guide now shows how to add Lauscher to the taskbar right from Firefox, instead of sending you to Chrome or Edge.
- Safari: reloading Lauscher during the very first visit could stop it from finding new versions and from saving files for offline use. That no longer happens.
- Descending intervals: the levels are now called “All Major Intervals” and “All Minor Intervals”. “Major Scale” was wrong there, because a major third below C is A♭. In “Custom Key & Modes” the notes below the root now really belong to the scale you chose.
- “Play Intervals” exams ask exactly the intervals they announce, and the first cadence exams now also ask for the sixth degree. “Sing Intervals” tells you that any register counts for octaves and ninths.
- “Why does it sound like that?” for cadences now explains what each chord does in the key and plays it with the right bass note. The voices move as they should: in a deceptive cadence the bass rises by one step and a leading tone in the top voice resolves upward.
- Reading notes: a natural sign now appears when an earlier accidental on the same line or space would otherwise still seem to apply. “Chord Reading” no longer offers two names that are both right.
- “Writing intervals” accepts every third as a third in the first two levels. Jazz phrases accept both common spellings of a chromatic note, such as D♯ and E♭.
- Keys and chords use their common names: C♯ and G♯ minor instead of D♭ and A♭ minor, and D♯° instead of E♭° on the fretboard and piano. Where an exercise needs a double flat, the name of the piano key follows in brackets. One scale in “Writing scales” showed the wrong key.
- What you see now matches what you hear in one rhythm tile of “Rhythm Dictation” and for staccatissimo, tremolo and “al Fine” in “Symbols & Markings”. Two phrases in “Two-Voice Dictation” no longer leave a dissonance unresolved.
- “EQ in Band Mix”, level 4, only changes frequencies you can actually hear in the mix. “Compression & Dynamics” now states about 25 dB for heavy compression instead of 15.
- Aeolian phrases and chord loops can no longer be mistaken for Phrygian.
- “Intonation”, level 4: the minor sixth now sounds over root, minor third and octave instead of root, fifth and octave. The beating of an out-of-tune sixth is much easier to hear, and an in-tune sixth sounds calm.
- The choir voice is in tune. Some of its recordings were up to 20 cents flat.
- Song examples for intervals, cadences and chord loops really contain what they stand for, and tunes that start on a repeated note now say where the leap is. “Ode to Joy” replaces “Yesterday” for the half cadence.
- Note names follow your language and notation setting in every tool. With German note names, the Nashville chart, the tuner, MIDI and the circle of fifths now say Es, As and Fis like the piano does, and scales read “gis-Moll harmonisch”.
- Exams describe what they really ask, for example the frequency bands and filter settings in “Production”, the scales in “Scales & Modes” and the tap tolerance in “Rhythm”.
- The metronome uses the same tempo ranges as the tempo cards: Allegro now starts at 122 BPM. “Vivace” and “Allegro” no longer share a description in “Symbols & Markings”.
- “Compression & Dynamics” says which time is the attack and which is the release. “Reverb Depth & Space” gives the same reverb times in the answers and in the explanation.
- “Keys & Signatures” lists all seven chords of a key. Relative and parallel keys are no longer mixed up in the circle of fifths and the Nashville article.
- Many explanations and articles are more precise, among others on neutral intervals, beating, ledger lines, slides, trills and the ranges of trombone and viol.

## 0.69.0-beta (Build 88) – 2026-12-30

**Added**
- Lauscher works best as an app, and the web version now helps you get there. After your first round of practice on a phone or tablet, Lauscher asks once whether you’d like a short guide for adding it to your home screen, with steps that match your browser. On iPhone and iPad, it also shows you how to bring your progress along. “Later” asks one more time at most, “No thanks” never again, and the guide always stays in “About Lauscher”.
- New download page for Android at lauscher.app/android, in German and English: the current APK, step-by-step installation, help with common warnings, updates and how to bring your progress from the browser. “Get the App” in “About Lauscher” now leads there.
- Lauscher’s web app is moving to lauscher.app, and a card on the home screen of the old address tells you so. “Take progress with me” hands your profile from the old address to the new one directly in your browser, without a server, and asks before anything is replaced.
- “For your lesson”: after homework with an amount, Lauscher sums up what you practiced, how many tasks were right on the first try and what is still tricky, for example “major 3rd ↔ perfect 4th”. Tap “Save for my lesson” and the card waits on the home screen for your next lesson. It works without practice statistics, contains no dates or practice times and stays on your device.
- Homework with an amount and a note: when you share an exercise, you can now add “10 tasks” or “5 min” and a short sentence such as “Hum along first, then answer”. Lauscher counts along, ends by itself with “Homework done!” and restores the previous settings afterwards. Learning paths can carry a note, too. Links you have already shared keep working.
- Practice only the answers you choose: the new “Answers” chip in intervals, chords, inversions, cadences, scale degrees, scales and modes, meter, groove, intonation and frequencies lets you tap two, three or more answers. Only these come up and only these are shown, each equally often. Your most recent mix-ups are one tap away. After a mistake, “Why does it sound like that?” offers “Practice just these two”. These tasks are easier, so they don’t count toward “Mastered”, and the next time you open the exercise all answers are back.
- “Listen a little longer” after your first day of practice in a learning path: Lauscher lets the same sounds play on in Listen Only for as long as you practiced (3 to 10 minutes) and stops by itself. Nothing is scored. “Why Do My Mistakes Keep Coming Back?” now suggests the same for any exercise.
- If “Major or minor” is still mostly guesswork after 20 tasks (fewer than 15 right on the first try), Lauscher says once that many people find this hard at first and suggests practicing melodies or rhythm before coming back. You can also just keep going.

**Improved**
- The Android app now downloads directly from lauscher.app/android instead of GitHub, and the page always offers the latest version.
- Links and QR codes for homework and settings now lead to lauscher.app, no matter which address or app you share them from. Links you have already shared keep working.
- “Share Lauscher” now sends the web app at lauscher.app, which runs right in the browser on any device, instead of the Android download.
- On your first visit to the web app, the piano now loads earlier. If it is still on its way when you tap play, Lauscher briefly waits and tells you so instead of starting with a substitute tone.
- If you open Lauscher for the first time through a homework link, the task now comes right after choosing a language. The rest of the welcome follows the next time you open the app, or first if you prefer.
- “Songs by Ear” now leads to your own songs: four optional articles at the end of stages 2 to 5 each finish with a small task on a song you choose, from tapping along with the bass to finding the key. Everything you have already completed stays checked.
- “Choir Singer Ready” now includes reading music: optional steps for treble and bass clef, followed by the first three levels of “Sight-Singing”. Your progress stays as it is.
- Lauscher’s app icon now shows a more defined ear on a soft sage-green background across iOS, Android and the web. Maskable web icons have extra room around the ear to keep the fur tips visible.
- Ascending and descending intervals now start gently: the first 5 tasks all begin on C, the next 10 on C, F or G, and only then on any note. The listening lesson for the first four intervals follows the same steps. If you have practiced further than that, nothing changes, and neither do exams or your own interval training.
- The beginner’s tour now recommends 5 to 10 calm minutes on several days a week instead of 5 minutes every few days. It also says that telling major from minor is hard for many people at first, and what to listen for.
- *Midnight Jazz* is now the first bonus theme, unlocked with 5 milestones, and *Concert Hall* follows with 10. If you already have Concert Hall, you keep it.
- *Concert Hall* has a new look: velvet curtain folds behind your exercises, burgundy and gold, and spotlights that grow brighter while music plays. Dark mode is a gala evening in red velvet, light mode a matinee in champagne. When you unlock it, the curtain opens and a spotlight falls on a grand piano.
- The icon in browser tabs and bookmarks is now a squircle, like the app icon, instead of a circle. The icon files have new names, so browsers load the current ear instead of keeping an older one.
- *Analog Studio* has a calmer new look: finely brushed metal in silver or graphite, soft light and no more signal dots. The stage glows warmly while music plays. When you unlock it, a metal dial clicks into place three times, once for each chord.
- *Analog Studio* is now earned in production: any 3 of the 5 production milestones unlock it, and the list in your account shows which ones count. *Sound Cosmos* now follows with 25 milestones instead of 32. If you already have Analog Studio, you keep it.
- New milestone “Mix Master” for a mastered level in all four band-mix exercises.

**Fixed**
- If you install Lauscher from Firefox on Android, the status and navigation bars now follow your theme instead of always staying light. After you switch themes, Firefox picks up the new color a little later, when you reopen the app.
- Adding Lauscher to the home screen from Firefox on Android more than once no longer leaves you with a generic Android icon.
- Installed from Chrome on Android, Lauscher no longer asks for a light navigation bar, so the bar can follow your phone’s light or dark mode.
- Going back after starting a homework link no longer reopens the start card.
- Listening arcs stay clear of the ears on four poses and remain visible at the edge of the exercise stage. Loading HD artwork no longer interrupts a listening pose or changes the raccoon's expression during feedback.
- The guitar on the Metal raccoon's back now shows the back of the neck and tuning machines in both the small and HD illustrations.
- Kept the stern sheet-music pose out of incorrect-answer feedback, moved the listening arcs clear of the ears on the tuning fork and metronome poses, and softened the steam above the Metal raccoon's mug.
- Restored fur details and clean edges around the raccoon's tail, barrier, instrument case and guitar. The small listening pose in Metal now matches the larger one. The laughing pose with open arms appears when celebrating, never after a mistake.
- Closed transparent gaps in the raccoon's sheet music, belly, hourglass, vest, eyebrow and book, and removed a stray fragment beside the studded wristband.

## 0.68.0-beta (Build 87) – 2026-12-30

**Added**
- A friendly return after a longer break: if you haven’t practiced for a week or more, Lauschebär welcomes you back once on the home screen and offers three easy tasks from a level you already know. There is nothing to catch up on, and the length of the break is never mentioned.
- “Which chord fits?” in Cadences: listen to a four-bar melody and choose a chord for each bar. Often more than one is right, and all of them count. Play always includes the chords you have already chosen, so you can hear how they fit before you check. If one doesn’t, Lauscher names the notes that are not in it, and once you are done you can listen to another accompaniment. Four levels go from two chords in major to five chords and minor.
- Your first sound comes before the first question: right after choosing a language, Lauscher plays two notes and asks whether they go up or down. Afterwards you can compare both directions. You can skip it, and nothing is scored or stored.
- “Writing scales” in Reading Music: eight notes are already on the staff, and you add the sharps and flats that turn them into the scale you’re asked for. Listen to your draft at any time before you check it. If a note is wrong, Lauscher names the step it should be, such as “A semitone comes after D”. Six levels cover major, natural minor, harmonic and melodic minor (ascending and descending), the church modes and the bass clef.
- Compare major and minor in the Piano Guide: switch a chord from major to minor or back, then flip between “Before” and “Now” in the same position. A diamond marks the note that changed on the key, in the note list and on the staff, and a short sentence says which notes stayed. Switching between major and minor now also keeps the chosen inversion.
- “First Year on an Instrument” now offers the voluntary major/minor comparison from “Songs by Ear” if you keep mixing the two up, and its listening steps tell you when only a second day of practice is missing for the checkmark.
- “Imagine the fifth” in Intervals trains your inner ear without a microphone: hear a single starting note, imagine or softly hum the fifth above it for as long as you like, then compare with one note and decide whether it was the fifth. Afterwards you hear the fifth and, if it was different, the note you were given. Six tasks per round from changing starting notes, nothing is scored or stored.
- Listening lesson for your first intervals: the introduction to “Melodic (Ascending)” level 1 now lets you hear unison, major third, fifth and octave before you name them. Compare two at a time, then all four, and pick out six hidden examples from changing starting notes. Nothing counts toward your progress, and you can start right away at any point. It also opens when you come from a learning path.
- Learning support for “Theory & Ear · Foundation”: if you keep mixing up fourths and fifths in “up to the fifth”, Lauscher offers a voluntary comparison. Hear both from the same starting note, hear which of the two notes is at rest, and try three short tasks that don’t count. “Tricky right now” on the home screen opens it for rising fourths and fifths, too. The listening steps of this path now also tell you when only a second day of practice is missing for the checkmark.
- Hear the opening third for yourself: once “up to the fifth” is done, the minor/major third encore offers “Try it myself” with eight newly composed melody openings. Nothing is scored or stored.
- Hear the last chord for yourself: once the block triads of “Songs by Ear” (level 1) are done, the major/minor encore offers “Try it myself”. Eight newly composed phrases in different keys and styles each end on a major or minor chord, and nothing before it gives the answer away. Afterwards you can compare both endings, hear just the changed third or replay the whole phrase. Nothing is scored or stored.
- Listening help for major and minor: if you keep mixing them up in the “Songs by Ear” starter, Lauscher offers a voluntary comparison. Hear both chords broken from the same root, then just the first two notes, and try three short tasks on other roots. They don’t count toward your progress, and “Keep practicing” returns to your unchanged exercise. “Tricky right now” on the home screen opens the same comparison before its practice round.

**Improved**
- The staff behind Lauschebär on the home screen now runs across the full width on tablets and in the web app, instead of stopping halfway below the speech bubble. Phones look the same as before.
- “Play comparison after mistakes” is now on by default: after a wrong answer you hear your pick and then the target sound without tapping. You can turn it off in the settings, and if it was already saved as off on your device, it stays off. “Identify the scale” and “Read the meter” stay silent until you tap a button.
- “Listen Only” now works without looking at the screen: after the pause to think, you hear the answer. Intervals, cadences, modulations, modes, melodies and rhythms ring on in their key or groove, jazz voicings are played note by note, and intonation tasks always end with the in-tune version. A short silence then sets the next task apart. The screen stays on for up to an hour, so your phone no longer locks and cuts the sound off. “Sound on correct answers” in the settings turns the added answers off.
- Learning paths now show how checkmarks work in pictures instead of a long paragraph: “How to earn checkmarks” at the end of a path opens a window with an example over two practice days, plus exams, articles and shortcuts.
- Rising, falling and block chords no longer stay on C, from the major/minor starter up to the highest level: the first five tasks use C, the next ten switch between C, F and G, and after that every root comes up. A short note announces the change. If you’ve practiced before, you start where you left off. The root menu now offers “Automatic” and a fixed C for these exercises, and roots you choose yourself stay as they are.
- Longer notes at the top of the screen use the available width instead of breaking into many short lines.
- Learning paths no longer lose the thread: “Keep practicing” on the home screen (and the Android widget) resumes an open path step inside the path, the next step is always named with its level, the “Step done” prompt returns after a theme unlock, and articles opened from a path end with the next required step.
- The “Songs by Ear” major/minor starter now explains when a second practice day is needed and offers a choice to finish, return to the path, or keep practicing.
- Faster startup and lower initial memory footprint: walkthrough tutorial recipes, standalone tools (tuner, metronome, free play, piano guide, drone, capo, transpose, Nashville numbers, rhythm wheel), vocal warmups, the knowledge hub, the custom theme editor and exam results/history now load lazily on first use instead of at cold start, while remaining cached offline via the service worker and fully inlined in the standalone mobile bundle.
- Internal architecture: audio, timer, and microphone sessions now register themselves in a central session registry (`js/session-registry.js`) that feeds both background/interruption cleanup and PWA update blocking; outside-click and Escape dismissal for menus and popovers now shares a common helper (`bindOutsideDismiss`).
- Consolidated overlapping CSS layers across exercises, warmup, mixer, exams, account, settings, categories, knowledge, and tools (−2,345 lines) without changing visual appearance, themes, landscape layout, or accessibility.

**Fixed**
- Refined the raccoon's proportions, paws and striped tail across Standard and Metal poses, keeping the gestures and how the raccoon holds each instrument.
- Matched the raccoon's eyes, facial markings and forehead fur across Standard and Metal poses while keeping each expression and gesture.
- Corrected the raccoon's counting paw and restored both ears in the Metal pose with the pencil and sheet music.
- Restored opaque eyes and teeth on affected raccoon poses, preserved fine musical notes and corrected inconsistent sizing in six poses.
- On narrow phones, long instrument names in the range comparison no longer break in the middle of a word. The name now sits above its bar, so the bars are wider and easier to compare, too.
- In the piano accompaniment article, the labels for the right and left hand no longer break in the middle of a word in Spanish, Ukrainian and Greek.
- In Japanese, labels in knowledge articles and exercise prompts no longer split katakana words across two lines.
- In Arabic and Urdu, the second line on the studio answer tiles is no longer cut off at the bottom.
- The Rhythm Wheel’s accessible name includes the visible center label. Holding Enter or Space no longer toggles playback repeatedly.
- Restored neutral backgrounds on idle bar cards and the highlighted target in rhythm dictation.
- Restored spacing in the mix and theme editors and list indentation in knowledge references, including right-to-left layouts.
- With high contrast or the color vision themes, the hint after a mistake in the writing and dictation exercises is no longer covered by a dashed line.
- Two-voice dictation keeps its full-size prompt on tablets with enough space and 44 px touch controls even at the first compact layout level.
- Tool controls now appear once they are ready, so opening scales on the fretboard no longer throws an error and the metronome responds to the first tap. If a view fails to load, you can retry in place, including on the exam results page.
- In “Pulse and echo”, the groove after a solved round starts on the beat even if your last tap was slightly early.
- “Which chord fits?” no longer repeats the same melody right after you solved or skipped it.
- Less delay after each correct answer if you have practiced many levels: learning path progress is now worked out about ten times faster.
- Drone now uses and saves the reference pitch even when opened before the tuner.
- Web updates no longer reuse older tool and knowledge scripts from the browser cache. This also repairs affected offline copies and restores background stopping for the metronome.
- Importing a profile backup that enables Explorer Mode now also switches away from themes that are hidden in Explorer Mode (such as Metal).
- MIDI scale step and notation match evaluation no longer treats an explicit `null` anchor or target field as MIDI note `0`.
- In Urdu and Arabic, the root buttons in the Piano Guide now show the accidental after the note name (E♭ instead of ♭E).

## 0.67.0-beta (Build 86) – 2026-12-28

**Added**
- “The Kodály Method” introduces movable-do solfège, Curwen hand signs, rhythm syllables (Ta, Ti-ti, Tiri-tiri), and inner hearing, with audio examples for So–Mi, the pentatonic and major scales, transposition across keys, and spoken rhythm patterns.
- Quick tests in learning paths: “Know this already? Take a quick test” below a stage checks its open exercises with a few tasks each and marks off what you get right almost every time. Exercises you don’t pass stay open and can be retested the next day. “Mastered” is still earned only by practicing. The wording of the link varies from stage to stage.
- An accessibility statement in the GitHub repository ([ACCESSIBILITY.md](ACCESSIBILITY.md), English and German) says what works with keyboard, screen readers, color blindness and zoom, lists known limitations and explains how to report a barrier.
- “Rotating Instrument” under Volume plays every task with a different instrument: piano, guitar, strings, brass or voice. Replays, comparisons after mistakes and the sound after a correct answer keep the instrument of the task. It applies to interval, chord, solfège, cadence and melody listening exercises. Exams and everything else use the piano. Piano stays the default.
- “Play comparison after mistakes” in the settings: after a wrong answer, your pick and then the target sound play automatically, and the matching button is outlined while it sounds. Any new answer or playback stops it. Off by default, never in exams, and included in backups and shared settings.

**Improved**
- Rotating Instrument balances loudness across registers, playing styles and correct-answer sounds. It preserves chord spacing, inversions and all chord tones on guitar, including comparisons after mistakes.
- “Just listening today” and the listening breaks in the daily round now show the name of the sound twice as large, with a smaller Lauschebär above it.
- Screenshot library 3.2 adds the band mixing overview, four solved studio exercises and the three layers of the Shepard scale. The melody dictation example now shows feedback for the second of four bars.
- Learning paths now recognize what you already know: once you’ve mastered a higher level that includes everything from a lower level of the same exercise, the lower step counts as done too. For example, mastering “Identify the modulation”, level 4, also completes levels 1 to 3.
- Every exercise now has one name everywhere. The practice overview, mixes, homework, exams and saved exercises use the same name as the exercise page, for example “Frequency Recognition” instead of “Isolated Frequencies”. Saved exercises with an old default name are renamed automatically, names you chose yourself stay.
- German: the Tuner is now called “Stimmgerät” everywhere in the app, in the theory article on temperament and in the privacy policy.

**Fixed**
- Your choice of instruments under Volume now survives a restart. Until now, the app went back to solo piano every time. It is also part of your profile backup.
- Cadences played by strings, brass or voice alone now include the bass note, as the piano already did.
- The day overview in your practice calendar now shows the proper name for every exercise. 23 of them, such as “Two listening questions”, appeared under an internal key like “aural-features”. Cadence endings count toward Cadences instead of Intervals, also for days already saved, and minor cadences are listed separately from now on. In Explorer Mode, areas that are hidden can no longer be opened from there. The recap after a practice mix no longer shows internal IDs of jazz motifs. Combined exams no longer repeat their name in the day overview, the exam history and the result.
- “Connect keyboard …” in exercises and the keyboard button in Free Play now open “Keyboard & digital piano” directly, where you can turn on MIDI, instead of the settings overview.
- EQ, volume balance, reverb and compression now show their own task, mix style and level instead of a harmonic interval question. In portrait mode on phones, the depth label sits below the instrument name so both remain readable. Holding Enter after a correct answer no longer starts the comparison playback.

## 0.66.0-beta (Build 85) – 2026-12-28

**Added**
- Danish for the interface, ear training, theory articles and Android widgets, with H/B note names, Danish key names and movable-do solfège.
- Finnish for the interface, ear training, theory articles and Android widgets, with H/B note names, Finnish key names (C-duuri, a-molli), interval symbols such as p3 and s3, and mnemonics written for Finnish.
- Brazilian Portuguese for the interface, ear training, theory articles and Android widgets, with Brazilian music terms, note names (Dó, Ré, Mi), interval symbols such as 3m, 3M and 5J, function symbols Tr and Ta, song examples from Brazil and mnemonics written for Portuguese.
- Japanese (`ja`, 日本語) for the interface, ear training, theory articles and Android widgets. Solfège uses movable do in katakana with ラ as the minor tonic, keys are named as in Japanese schools (ハ長調, 嬰ヘ短調), rhythms are counted タン and タタ, and mnemonics are the ones used in Japan. A rounded Japanese typeface (Lauscher Sans JP, based on Zen Maru Gothic) loads only when Japanese text is shown.
- Czech for the interface, ear training, theory articles and Android widgets, with H/B note names, Czech key names (C dur, a moll), interval symbols such as v3, m3 and č5, Czech songs for recognizing intervals, and mnemonics written for Czech.
- Hungarian (`hu`, Magyar) for the interface, ear training, theory articles and Android widgets. Terms follow Hungarian music teaching: movable do after Kodály (dó, ré, mi) with lá as the minor tonic, rhythms spoken tá and ti-ti, note names such as Cisz, Esz and H, interval abbreviations T5, N3 and k3, and Hungarian memory phrases for keys and strings. The Rhythm Wheel opens with Kodály syllables.
- Korean (`ko`, 한국어) for the interface, ear training, theory articles and Android widgets. Solfège uses movable do (도 레 미) with 라 as the minor tonic, keys are named as in Korean schools (다장조, 올림바단조), rhythms are spoken 타 and 티티, and particles such as 은/는 follow the word before them. A rounded Korean typeface (Lauscher Sans KR, based on NanumSquareRound) loads only when Korean text is shown.

**Improved**
- Revised Danish ear training and theory texts, including cadence recognition, rhythmic grouping, intonation, singing, tablature and studio exercises. Corrected Norwegian wording and added Danish glossary checks.
- The privacy policy no longer contains the note about the old Android version 0.59.0-beta (Build 78), which is being removed from the downloads.

**Fixed**
- Improved touch targets in compact exercise layouts and volume settings. Drone interval volume controls open in a dedicated popover; long transposition labels wrap as complete buttons, and rhythm-entry titles avoid automatic hyphenation.
- Dutch: chord names now match the chords. Sixteen of the seventeen names were shifted by one, so a minor triad was labeled “Majeurdrieklank”.
- Japanese: long instrument names in the range charts under “Knowledge” no longer run into the bars. Arabic: the answers in “Compression & Dynamics”, level 4, now fit their buttons.
- Dutch: the question in “Identify the key” no longer touches the Demo button on narrow phones.
- Finnish, Portuguese and Greek: the minor buttons in the key atlas now play the minor cadence instead of the major one.
- Finnish and Greek: the examples in “Hearing jazz voicings” now play the exact voicing described in the text.
- Android: returning to the app after a while no longer leaves an empty gray screen until you touch it. The app now redraws itself, and the background behind it uses Lauscher’s own light or dark color instead of gray.

## 0.65.0-beta (Build 84) – 2026-12-27

**Added**
- Four new studio ear-training exercises built directly on the multi-track band grooves in Production & Mixing: **EQ in Band Mix (Boost & Cut)**, **Volume Balance** (including live 1-track and 2-track fader matching), **Reverb Depth & Space** (depth layers, room sizes, and 3-instrument depth stage), and **Compression & Dynamics** (A/B detection, amount, attack time, and dynamics character with transfer curve and gain-reduction meter), plus two new Production exam levels (**Level 5: EQ & Balance**, **Level 6: Space & Dynamics**) and the **Mixing Desk Ear** milestone.
- “Why can I hear the note but miss it when I sing?” lets you hum back a note, compare two pairs that end on the same pitch and hear the difference between a slight pitch change and an octave, all without a microphone.
- Eight musical motifs on the home screen with a gentle ripple when you ask Lauschebär for a new thought. With practice statistics and progress hints enabled, the staff starts with one note and gains another after 1, 5 and 15 minutes of active practice each day. Reduced motion keeps the staff still.
- “The scale that never ends” lets you hear a Shepard scale in both directions, isolate its three layers and compare the first and last sounds.
- “Why do I only hear the melody?” lets you follow the bass, drums and piano from a solo into the same full band mix.
- “How do you find the key by ear?” invites you to hum the missing home note in two phrases and compare major and minor endings.
- “Where’s beat one?” lets you find the downbeat in two grooves that start mid-bar, then check your count with a moving beat marker and a woodblock accent.
- “Why can’t I recognize intervals in songs?” lets you find a major third in a short melody, sing the missing note and compare two phrases starting on a different pitch.
- Android home screen widgets that look like the app: **Home Hub**, **Practice Overview**, **Continue Practicing**, **Daily Round** and **Learning Path**. They use the Lauscher font and the colors of your theme, follow the light or dark setting of your device, and fill their space edge to edge with clean rounded corners. Touch and hold a widget to open its settings, where you can fix it to light or dark and make its background more transparent, with a live preview on your wallpaper. The practice overview shows the month calendar from your account with practice days, exams and your weekly goal, and adapts from a small tile to a full-size card. The widgets are available in all 14 languages, respect optional practice statistics and progress hints, move on to the new day without opening the app, and jump straight to the matching view without interrupting a running exercise, exam, tuner or metronome.
- “The note that isn’t there” lets you hear the missing fundamental, pick out individual overtones and compare two sounds with the same lowest frequency.
- “Why can a major key sound sad?” lets you compare three versions of the same chord progression and hear how tempo and melody shape its mood.

**Improved**
- Level 3 of “Playing Symbols” now includes descending pairs. Listen for two plucks, a pull-off or a downward slide and compare your choice with the target after a mistake.
- "Melody dictation", level 5, now has tasks in which a note is held across the bar line, in 4/4, 3/4 and 6/8. The introduction explains how to write them, and the tie is drawn as one smooth curve across the bar line, also in "Two-voice dictation".
- "Melody dictation" has larger, clearer notation at every level. On phones, four bars now sit on two lines of two bars, and the staff grows into the free space on the screen. The staff lines also stay visible in the selected bar, in checked bars and behind the selected note.
- Fresh installations now start with a master volume of 85%. Changes to the master volume are saved locally on the device so restarts and app updates keep your volume setting, while existing installations keep their previous 67% level until you adjust the slider.

**Fixed**
- In the "Why? (with answer)" window, long labels on the button that leads to Knowledge now wrap onto two lines instead of running past its edge, for example in Norwegian, Swedish and Ukrainian. In Ukrainian, the arrow in "Neutral → Boosted" no longer sits on a line of its own, and a sentence about half cadences in Dutch now breaks in the right place.

## 0.64.0-beta (Build 83) – 2026-12-26

**Added**
- You can now share app settings by QR code or link, for example as a teacher for parents and children. Under Settings, "App & data", "Share settings" lets you put together Explorer Mode, instruments, focus, learning path, daily round, learning aids, note names and the break reminder. Your own app stays as it is. The other person sees what will change, decides, and can undo it. If a parent PIN is active, Lauscher asks for it first. On the very first start, the shared settings replace the questions about profile and starting point.
- "Paste link" in the settings opens shared settings, homework and learning paths directly in the installed app, because scanned links open in the browser.
- Norwegian (`no`, Norsk / Bokmål) is now available as the 13th app language, including all UI texts, exercises, tools, milestones, quotes, and the complete Knowledge section.
- Dutch (`nl`, Nederlands) is now available as the 11th app language, including all UI texts, exercises, tools, milestones, quotes, and the complete Knowledge section.
- Swedish (`sv`, Svenska) is now available as the 12th app language, including all UI texts, exercises, tools, milestones, quotes, and the complete Knowledge section. Note names follow current Swedish teaching (B and B♭, in Knowledge texts B and Bess); the traditional H and B with Swedish forms such as Fiss and Ess can be selected in the settings.
- Greek (`el`, Ελληνικά) is now available as the 14th app language, including all UI texts, exercises, tools, milestones, quotes, and the complete Knowledge section. Keys are named Ντο μείζονα or Λα ελάσσονα, chord symbols keep their letters (C, Am), and the memory phrases for lines, spaces and strings are written for Greek note names. The app font now includes Greek letters.
- New article "Piano: from chord sheet to song" under "Knowledge" for everyone who knows the chords but doesn't sound like the song yet. The same four chords grow layer by layer: bass line, open-sounding chords, a groove shared by both hands, early chord changes, fills, verse and chorus, plus four typical song types. Every example has a small keyboard and a beat chart that follow along while you listen.
- New article "Why Do We Get Earworms?" under "Knowledge" explaining how repetition, musical expectation, and the inner listening loop keep melodies spinning in your head, with listening comparisons for catchy hooks vs. meandering lines and open vs. resolved endings, plus practical tips for ear training and letting stuck tunes go.

**Improved**
- "Why? (with answer)" now also explains inversions, meters, grooves, rhythm dictation, frequencies, stereo placement and solfège. After a wrong answer, it shows what you heard and what you picked side by side, says in one sentence what to listen for, and plays both with the same sounds as the exercise. In "Type + Position" it also helps when only the position was wrong.
- Interval exercises and listening examples now balance the two notes using the actual instrument recordings. Sustained notes swell and taper, and the same interval keeps its phrasing when replayed. Chords, arpeggios, scales, cadences and Knowledge examples now use instrument-specific phrasing. Dictations keep their written timing, with softer accents to avoid sudden jumps in volume.
- Correct answers in the melody and rhythm exercises now ring on as well. A solved melody is played once more in full with a quiet piano accompaniment, and if it ends on an open note it takes one last step home. A solved rhythm returns as a short groove with piano and percussion, using exactly the pattern you recognised or tapped, while the matching tiles light up. This also covers Hear Errors, phrase features, meters, grooves, and Pulse and Echo. The next task waits until the music has faded; tap the stage to move on at once. It follows the "Sound after correct answer" setting and stays out of exams and Listen Only.
- On the Home screen the raccoon sits on the left edge of the practice card, facing a speech bubble above a curved line of notes. The layout mirrors for right-to-left languages. Short listening and practice tips follow the exercise shown. Tap the raccoon or the circular arrow at the bottom of the bubble for another thought. The app no longer inserts names or schedules recurring reminders about lessons.
- The floating navigation bar and the playback controls in exercises and warm-ups now share a taller capsule with more room to tap.
- The navigation bar softly refracts scrolling content at its edges while the icons stay sharp. Dark Folk has a deeper graphite background. Selected segments pick up the theme color, and volume sliders have a satin grip.
- Compact exercise layouts leave room for answer keys and feedback on short screens. Rhythm dictation keeps beat labels available to screen readers in landscape. Notation examples in settings have stronger contrast and the Nashville matrix has larger tap targets.
- In the chord levels of "Find the frets", tapping a note again now turns it into an X, as in chord diagrams: you don't play this string. A third tap clears the spot. An X and an untouched string count the same, and an open string still shows the 0.
- The menus for tuning and bass note on the fretboard, for your own setup in the exams and for the template in the theme designer now have the same look as the rest of the app and follow your theme, instead of opening the system's own list.
- "Listen again" and the other repeat buttons in the exercise introductions now show a clear circular arrow in the style of the other icons, with proper spacing to the text.
- The Terms of Use now say that distributing modified versions of Lauscher needs permission even under a different name. Practicing and teaching with the app stay allowed as before.

**Fixed**
- The Lauschebär sticker on the exercise stage now always sits above the task module card above it, so the card's bottom edge no longer clips or covers the sticker in portrait, tablet or landscape layouts, while open option menus and hint bubbles still appear above the sticker.
- In Urdu, "chord" is now spelled کورڈ everywhere instead of the word for "card". Difficulty levels are always called لیول, the first note of an interval is no longer called the root, and spellings of cadence, drone, triad and tritone are consistent.
- Milestones now have one name throughout the app in French, Spanish, Polish and Turkish. In the mix editor, "Exercise" is no longer called "exercise module" in eight languages.
- The French texts now address you with the informal "tu" throughout. Before, about one in four of the texts that speak to you used "vous", including the first steps, many exercise hints and most of Knowledge.
- English now uses the American names for cadences everywhere: authentic, half, deceptive and plagal. The exercises used to say perfect, imperfect and interrupted while Knowledge used the American names.
- In Ukrainian, the leading tone is now "ввідний тон" everywhere. In Dutch, semitones are now always "halve tonen".
- Norwegian music terms have been reviewed for teaching. The leading tone is now "ledetone", note names use the Norwegian spelling (Fiss, Ess, Ass), beats are "svevning", chord spacing is "tett leie" and "spredt leie", and transposing instruments are in B and Ess. Difficulty levels are now called "nivå", so they no longer get mixed up with scale degrees ("trinn").
- In Norwegian, more than 400 texts that still appeared in English are now translated, including the whole vocal warm-up, all exam levels, the interactive circle of fifths and the names of chords, modes and tunings. Exercises now have the same name on the tile, in lists and in the instructions.
- The "Solfège" heading in exercises and exams now appears in your language, as it already did on the Home screen, for example "Solfeo" in Spanish and "Solfeggio" in Italian.
- In Norwegian, intervals now use the international short forms (m3, M3) by default, and the vowel exercise in the vocal warm-up uses Norwegian vowels.
- In Dutch, the same 400+ texts that still appeared in English are now translated, and the vowel exercise in the vocal warm-up uses Dutch vowels.
- After you closed the card for a homework link with "Later", it no longer opens again right away.
- In the welcome assistant, the step counter ("Step 2 of 5") now appears in the language you chose instead of staying in English.
- In Urdu and Arabic, the arrows on buttons and links, for example "Next question" or the links to Knowledge, now point in the reading direction. The same goes for arrows between steps in instructions.
- On very narrow phones, "Up next" on the learning path page now sits below the title, so long names no longer break in the middle of a word. On the Polish home page, the text below the suggested exercise is no longer cut off.
- In Ukrainian, the listening comparison no longer shows two periods after the date.
- The text on wide main buttons is now centered everywhere, for example "Open stage" for a shared learning path stage, "Practice Next" after an exam, "Start Exam" and "Keep practicing". It used to sit on the left.

## 0.63.0-beta (Build 82) – 2026-12-25

**Added**
- New starter level "Major or minor" for the three chord exercises that ask for the chord type. It comes before level 1 and asks for these two colors only, while level 1 also mixes in diminished and augmented. The learning paths "Songs by Ear" and "First Year on an Instrument", the daily round and the recommended starting points now begin with it. Your progress stays as it is, and anyone who has mastered a higher level doesn't have to go back.
- "Rhythm dictation", "Melody dictation" and "Two-voice dictation" can now handle ties across the bar line: you hear one continuous note, the curve appears on both sides of the line, and accidentals carry over. Level 5 of "Rhythm dictation" and "Two-voice dictation" has tasks with such ties, "Melody dictation" has none yet.
- New switch "Reduce transparency" under "Appearance & Themes" in the settings makes the glass bar at the bottom and the small glass menus solid. Lauscher also follows your system settings for reduced transparency and higher contrast where the browser reports them.
- The iOS app now works with MIDI keyboards on iPhone, iPad and Macs with Apple silicon, over USB and Bluetooth. You pair Bluetooth keyboards right in the app, and Lauscher can turn off the keyboard's own sound if the keyboard supports it.

**Improved**
- The bottom bar is now a floating glass capsule in the colors of your theme, and pages scroll beneath it. In exercises and warm-ups the same capsule stays exactly in place and only its buttons change. On Android it sits clear of the system navigation. On iPhones with a home indicator, exercises gain a little height.
- The buttons in the header, all back and close buttons at the top of windows, sliders and switches now match the glass capsule. Buttons swell slightly when pressed and spring back. Sliders fill in your theme color up to the knob, and while you drag, the knob grows into a glass lens. With reduced motion, the springy animation stays off.
- Pages now fade out softly beneath the header while you scroll instead of being cut off. In switches with a few choices, such as "Light / Dark / System", the selection is a glass pill that glides to your new choice.
- The search fields under "Knowledge" and on the notation page now look the same: a glass pill with a magnifying glass and a × to clear it.
- The small menus in exercises and warm-ups, for example for key and tempo, are now made of glass too, so the exercise stays faintly visible behind them.
- Lauscher starts faster, especially on mobile connections, and updates download less. Instrument sounds, Knowledge articles, legal notices and the large raccoon pictures of the Metal theme now load after the start or when you need them, and unchanged files are kept. Failed sound downloads are retried once you are back online.
- Updates of the web app now also wait while closing music, a tutorial, an open info window, Listen-Only mode or an "Undo" message is active.
- The third step of the welcome assistant now asks just one question first: "How would you like to start?" "I'm just starting out" leads to the Beginner Tour and easy learning paths, "I know what I want to practice" to your focus and matching paths. You see up to three paths that fit your instrument and focus instead of the whole list, the others are one tap away. The tour can now be skipped on its first page.
- Until your first exercise, the main button on the home page now shows and starts the first step of the learning path you chose. Without a path, it follows the focus areas from the welcome assistant, such as chords for "Chords & Harmony". It used to offer intervals to everyone.
- The "Notation" page is now sorted by what you do: reading music, writing notes, dictation, music theory, and guitar and bass. Below the dictations, links lead to the ones in other categories: "Rhythm Dictation", "Full Dictation", "Swing dictation" and "Chord Progression Dictation".
- Two cards now say what is behind them: "Notation" on the home page names dictation and tablature, and "Fretboard" under "Tools" says that it also writes chords and scales as a tab.
- The "Tablature" page now explains each of its six exercises in one sentence, even with "Details" turned off, and tells similar ones apart: "Listening" is about choosing, "Dictation" about writing. If you chose bass, "Symbols" and "Chords" say that they show a guitar.
- Exercises, fretboard and Knowledge now lead to each other: the "Tablature" page links to the fretboard for looking things up, and the fretboard links to "Find the frets" and, next to the tab, to the Knowledge page about tablature.
- "Steady", "Rhythmic Melody" and "Full Dictation" now show six levels instead of 24 tiles. Two switches above the list choose the key (C or random keys) and the range (one or several octaves). Your progress still counts for each combination, and every level also names the other combinations you have already practiced.
- "Chord Progression Dictation" (all levels) and "Free melody dictation" (levels 1 to 5) now play the tonic before the first run, so you know the key before you start writing. Repeats play only the task. The stage names the key while the tonic sounds, and the tonic button plays the same chord whenever you need it again.
- After a mistake, every exercise now shows the same headline, "Not quite", followed by the answer it wasn't. There used to be seven different ones, from "Close!" to "Listen again".
- Mistakes now tell you what to do next. Reading notes marks the line the clef points to and counts the steps from there. Tapping rhythms says whether you were early, late, missed a beat or tapped too often. "Two Listening Questions" and "Endings and Chords" say what to listen for.
- The exam review shows rhythms as notes instead of a list of names, for exams taken from this version on.
- The exam result now says whether you passed: "Passed" from 80 %, otherwise "Not passed yet" with the goal, the same limit your learning path uses. The title "Sharp Listener" starts there too, "New Best!" appears from your second attempt on, and the result counts "Solved" instead of "Points".
- "Music college ear training" now begins with listening: intervals, rhythm and melodic dictation come first, reading clefs moves to stage 4. A free melody dictation (level 4) is now a required step. If you had already finished everything else, the path stays complete. Links to a single stage that were shared before this version now open the stage that has this number today.
- "Choir Singer Ready" offers optional singing steps and "Hear voices", and "Songs by Ear" an optional interval step. Steps now say what a level practices, such as "Level 4 (Jazz & Tritone)" instead of just "Level 4", and so do mixes, homework and saved exercises.
- In "First Year on an Instrument", the bass clef and the exam that asks for it are now required only if your profile lists piano or bass. For everyone else, such as violin or flute, both are optional.
- In "Learn to Read Tabs", "Playing Symbols" is now optional because it shows a guitar and the path is for bass players too. The path ends with two new optional steps in which you place notes and write a short phrase yourself: "Find the frets" and "Tab dictation". Finished paths stay finished.
- The learning path page now explains exactly when an exercise earns its checkmark and when it loses it again.
- The "Singing" page now also leads to the five singing exercises from the other categories, below the warm-ups.
- Minor melodies and dictations are easier to sing: the melody no longer jumps between the sixth step and the raised seventh (F and G♯ in A minor). The raised leading tone is still part of the tasks. This applies to the melody exercises, "Melody gaps", "Free melody dictation" and "Two-Voice Dictation".
- In the cadence exercises, the second line of every tile now explains the symbol above it instead of repeating it: V/V says "Secondary dominant", ♭II7 "Tritone substitution", and inversions name the note in the bass. Longer names wrap onto two lines instead of ending in "…".
- "Reading tabs" now counts in frets instead of semitones and says that each fret is one key on the keyboard.
- "Rhythm Tap-Back" and "Tap Rhythms from Notation" no longer show the tolerance in milliseconds on levels 1 and 2.
- If you turn off "Progress hints", the streak ("5 in a row") and its praise now disappear too. In the singing exercises, the button that plays the target no longer warns you about losing your streak.
- The tablature exercises now load their guitar or bass sounds as soon as you open them, and muted notes (x) can be heard even while the guitar is still loading.
- The "How it works" guides describe all exercises again, including jazz, singing, playing and dictation, and use the button names from the app. They no longer mention numbers that change with new exercises.
- The Beginner Tour now has one name throughout and uses the names you find in the app.
- One name for one thing: intervals have a "Starting Note" and chords their own replay label, "Listen Only" and "Home" are spelled the same everywhere, the studio exercises call the unprocessed sound "Neutral", and "Why?" says that it shows the answer. English texts use American spelling throughout and count semitones. "Playing Signs" is now called "Playing Symbols".
- With only two possible answers, a mistake no longer gives away the next answer.
- In Explorer Mode, the home page only mentions what is available there: the learning path invitation, the chord card and the notation card. "1 Levels" is now "1 Level".
- Hints about the space bar only appear on devices with a mouse or trackpad.
- The Android app no longer asks for location access. Searching for Bluetooth MIDI keyboards in the app now needs Android 12 or later. USB keyboards and keyboards paired in the system settings still work on Android 11 and earlier. The privacy policy is updated.
- In the iOS app, "Back Up Profile" now opens the Share menu directly, including "Save to Files". Before, the backup could end up in the app's own storage, which is deleted when you uninstall the app. The privacy policy describes this.
- If Lauscher is open in several browser tabs, changes to your profile now appear in all of them, and progress is merged instead of overwritten.
- Your progress and weak spots are now kept for more exercises, and mastered levels are the last to be dropped.

**Fixed**
- MIDI keyboards no longer play through Lauscher after you leave the Android app or switch to another browser tab, and keys pressed meanwhile no longer count as answers or practice time. The keyboard's own sound comes back on while you are away, also for a keyboard you connect during that time. When you return, everything plays as before.
- Note names now follow the rules of music theory: every note of an interval, chord or scale sits on its own letter. "Play Scales & Modes" spells E Aeolian as E–F♯–G instead of E–G♭–G, "Play Chords" shows B minor as B–D–F♯, and a minor third is never written as a second. The same goes for the interval exercises and their distance help, the small keyboard that "Help" shows in the chord exercises, the target notes in the drone tool, the singing exercises (F♯–A♯, not F♯–B♭), melodies in harmonic minor and the review of the solfège exam. When Lauscher picks the key, it takes the simpler one, such as C♯ minor instead of D♭ minor.
- Fretboard, piano keyboard and Sound Lab now spell chords and scales correctly in the text, on the dots and keys, and in the small staff: C7 has a B♭ and G harmonic minor ends on F♯. A root you choose yourself keeps its name, with double sharps or flats where needed, so C♯ no longer turns into D♭. The staff now shows accidentals for scales too, including the natural sign in blues scales.
- Scale degrees and chord symbols now have real ♭ and ♯ signs everywhere, in the exercises as well as in the guides and Knowledge articles: ♭VII and ♯4 instead of bVII and #4. In Urdu and Arabic the sign no longer slips behind the number, and scale formulas run from left to right.
- The German cadence names now match the function symbols, separately for major and minor. ii, iii and vi are the "Parallelen" of subdominant, dominant and tonic, so ii and iv no longer share a name, and in minor III, VI and VII get their function names too. Saved progress is not affected.
- After a wrong key, "Play Intervals" now names the interval you played and its direction, such as "Minor 3rd ↘". It used to count semitones. The "Why?" card for inversions names the bass note only once.
- After a wrong answer, three listening exercises started their prompt with "Correct …", which sounded like praise. They now say "Try again – …" and "Check chord 1".
- In the dictations you write down (melody, rhythm, two voices and chord progressions), the marker that follows the music now disappears when you press Stop. The main button in "Free melody dictation" says "Play" instead of "Hear Note".
- The stage in "Two-voice dictation", "Chord Progression Dictation" and "Hear voices" now keeps its own text after the introduction and after you press Stop. It used to show the instructions for sight-reading, or only "Ready". "Jazz voicings" keeps its listening tip as well.
- "Find the frets" (level 2) no longer asks for "every D" when the section has only one spot for it, which happened with a third of the notes on bass.
- After the listening comparison for major and minor, "Keep practicing" now starts with "Major or minor", where only these two chords appear. It used to open level 1, which adds diminished and augmented chords. If you have already moved past the starter level, it still opens level 1.
- If you skip a question in the solfège exam, the review now names the note instead of showing empty brackets.
- Several exam titles and descriptions (cadence types, inversions, stereo image) and a few names, such as "Augmented", appeared in English in the eight other languages. They are now translated.
- The introduction to tapping rhythms now says in German that the practice pad is not scored ("ohne Wertung"). It used to say "fehlerfrei", which means the opposite: without mistakes.
- In "Play Chords" and "Play Scales & Modes", the raccoon now stays inside its card on small phones, even while changing its pose.
- In high contrast mode, the small keyboard that "Help" shows now fills only the notes it is about. Before, all other white keys were filled as well.
- Introductions now work with the keyboard from start to finish: they receive the focus when they open, and it no longer gets lost between steps or after the example. Each new step starts at the top of its card, and after the last one the focus moves on to the exercise.
- In the introductions to "Two-voice dictation", "Tab by ear", "Chords in tabs", "Tab dictation" and "Playing Symbols", "Next" now becomes the main button once you have heard the example.
- Screen readers now announce the languages in the welcome assistant as buttons. They used to read them as plain list items.
- Voice control now finds the bar buttons in "Two-voice dictation" by the text they show, such as "B.1".
- Quick double taps and a late sound start no longer play an outdated task or use up a replay in an exam.
- In the singing exercises, restarting the microphone right after stopping it no longer shows an error.
- "Soundstage" now remembers your weak spots correctly, "MIDI Intervals" records your progress, and homework links keep the guided option of "Rhythm dictation".
- Search in Knowledge now highlights all matching words correctly.
- On narrow phones, the title "Color vision themes" in the settings no longer breaks in the middle of a word in German and Ukrainian.
- In the Arabic version of "Your Mistakes Are Your Plan", a check mark no longer stands alone on its own line.
- Going back from "Combined Exams" now returns to the exam overview you came from instead of the exercise overview.
- In the iOS app, Siri, alarms and calls now stop everything that is running cleanly, such as the metronome, drone, tuner, singing microphone and warm-ups. When you return, sound works again.
- In the iOS app, an accidental back swipe or pinch no longer gets in the way on the fretboard of "Find the frets" and "Tab dictation".
- In the Android app, the microphone and the connection to MIDI keyboards are more reliable, for example when you leave the app or another app takes over the microphone.
- When the Android or iOS app restores your saved data, the language, practice reminders and practice statistics are now up to date right away.
- Going back in the account and practice mix windows now closes an open menu first. Tapping a practice reminder no longer interrupts a running tuner, drone, metronome, singing exercise or tutorial. The greeting at the end of the welcome assistant pauses while the app is in the background.

## 0.62.0-beta (Build 81) – 2026-12-24

**Added**
- Playing techniques in guitar tabs now have their own sound. Hammer-ons, pull-offs, slides, bends, bend and release, vibrato and trills are played with a single pluck while the pitch moves, and palm mutes, muted notes and harmonics sound the way they do on a guitar. Everything is made from the guitar samples already in the app.
- "Playing Signs" has a new level 3, "By ear": hear a technique and pick the matching sign from four that all start on the same fret. After a mistake you can compare your pick with the target.
- In the Knowledge module "Tablature", each of the seven playing signs now has a "Listen" button with a marker that follows the sound.
- New exercise "Playing Signs": see a sign on a guitar tab and pick its meaning, or the other way round. Level 1 covers open strings, muted notes, stacked numbers, hammer-ons, pull-offs, slides, bends and vibrato. Level 2 adds bend amounts, bend and release, palm mute, let ring, harmonics, tapping, trills, pick strokes and numbers in brackets. Every sign appears as printed and the way it looks in internet tabs. The name follows after your answer, and "Hint" helps without giving it away. You find it under "Notation", "Tablature", "Signs", along with a short guide. It also works in practice mixes, saved exercises and homework links, and it is hidden in Explorer Mode.
- New exercise "Chords in tabs": see a chord as guitar tablature and pick its name from eight tiles. Level 1 covers open chords, level 2 seventh chords, level 3 shows both as picking patterns, and level 4 moves on to power chords and to barre chords on every natural note as well as B♭ and F♯. The task starts silently, and "Hear Chord" plays it with a marker that follows along. After a mistake, the stage tells you how to spot the chord you picked, and you can compare "Your pick" with "Target". Chords whose notes are all part of another chord, such as Am and Am7, never appear side by side as answers. You find it under "Notation", "Tablature", "Chords", along with a short guide. It also works in practice mixes, saved exercises and homework links, and it is hidden in Explorer Mode.
- New exercise "Find the frets": read a note or chord and place it on a fretboard yourself. The board is laid out like a tab and always shows five frets, so nothing scrolls. Level 1 asks for one note, level 2 for every spot of a note up to fret 12, level 3 covers open chords, level 4 seventh chords and level 5 the same barre and power chords as in "Chords in tabs". Any playable shape counts, as long as it has the right notes and the root at the bottom. Every tap sounds and the string vibrates, as on the fretboard under "Tools". After a mistake only the notes that don't fit are marked, never the spot you are looking for. Levels 1 and 2 also work for bass. You find it under "Notation", "Tablature", "Frets", along with a short guide. It also works in practice mixes, saved exercises and homework links, and it is hidden in Explorer Mode.
- New exercise "Tab dictation": hear a short phrase and write it down as a tab, note by note. Every tap on the fretboard sounds and adds the next number, "My tab" plays what you have written so far, and nothing counts until you tap "Check". Correct notes stay, and for the first wrong one you learn whether it is too high or too low, never which fret it should be. Level 1 has three or four notes, level 2 five, level 3 riffs with the rhythm given, and level 4 leaves out the first note. Any spot with the same pitch counts. Works for guitar and bass. You find it under "Notation", "Tablature", "Dictation", along with a short guide. It also works in practice mixes, saved exercises and homework links, and it is hidden in Explorer Mode.
- "Reading tabs" and "Tab by ear" now also work for bass. Choose "Guitar" or "Bass" on the Tablature page: bass tabs have four lines, their own string names and 36 new phrases written for Lauscher, played with the bass sound. If your profile lists bass but no guitar, bass is selected from the start, and your last choice is remembered. Progress counts for both instruments together, while mistakes come back separately for each. Practice mixes, saved exercises and homework links keep the instrument. A short tip recommends headphones, because phone speakers play low notes only quietly.
- New article "Is This Tab Right?" under "Listening & Learning": five steps show you how to check by ear whether a tab from the internet is correct. A riff with one wrong number leads through the article, with audio examples for the capo, the first note, the rhythm and the mistake itself.
- New learning path "Learn to Read Tabs" for guitar and bass, with three stages from lines and numbers to finding mistakes by ear. Chords in tabs are optional, because that exercise is for guitar. You choose the instrument on the path page. In the welcome assistant, the path only appears if you picked guitar or bass.

**Improved**
- In levels 1 and 2 of "Playing Signs", you now hear what most signs sound like after a correct answer. The switch "Sound on correct answer" turns this off.
- In level 4 of "Tab by ear", the corrected number now also gets a small check mark, so it stands out without color.

**Fixed**
- In the settings, the percentage of the master volume no longer touches the edge of its frame.
- The solfège level pages no longer show an empty bar below the heading.
- In the "Sound Cosmos" theme, the milestone counter in the account is readable again.
- Exercise levels and page titles no longer split short words over two lines ("Meh-rere"), and the range buttons for the custom solfège key now sit below each other instead of wrapping to three lines.

## 0.61.0-beta (Build 80) – 2026-12-24

**Added**
- Four color vision themes: "Red-weak" (protan), "Green-weak" (deutan), "Blue-weak" (tritan) and "No color" (achromatopsia), each for light and dark. In the app settings, "Color vision themes" sits directly below the bonus themes. Right and wrong differ in both color and brightness, and mistakes also get a dashed outline. A small preview shows how the chosen theme looks. No milestones needed.
- New exercise "Reading tabs": see a number on a tab and name the string, or from level 2 the note on the keyboard. Four levels lead from lines and strings to frets 5 to 12, and mistakes come back a few numbers later. You find it under "Notation" in the new "Tablature" row, along with a short guide. It also works in practice mixes, saved exercises and homework links, and it is hidden in Explorer Mode.
- New exercise "Tab by ear": you hear a short guitar phrase and find the tab that matches it. Level 1 asks whether the line goes up or down, level 2 is about the exact fret, level 3 adds short riffs with rhythm, and in level 4 you find the one wrong number in a tab. All 36 phrases were written for Lauscher. After a mistake you can compare your choice with what was played, and the phrase comes back a few tasks later. You find it under "Notation" → "Tablature" → "Listen". It also works in practice mixes, saved exercises and homework links, and it is hidden in Explorer Mode.
- The fretboard and the Knowledge module "Tablature" now link straight to the new exercise.
- The fretboard can now show the current chord or scale as guitar tablature. Turn on "As Tab" below the neck: chords appear first together and then note by note, scales as an ascending run, and a marker follows along during playback. The switch is off by default and your choice is remembered.
- New Knowledge module "Tablature" under "Rhythm & Notes": seven short cards explain lines, numbers, rhythm, playing signs, tunings, capo and bass tabs. Five of them have audio examples with a marker that follows the sound. "Notation & Clefs" and "Plucked Strings & Guitars" link to it.

**Improved**
- Tutorials and guides no longer name colors such as "green" or "lilac". They now speak of the marked or glowing key, so the hints are right in every theme and all ten languages.
- "Pulse and Echo" now shows what you are aiming for. When you tap the beat, every hit fills one of eight boxes, a missed or doubled beat empties one, and the round ends with "Well done!" as soon as the row is full. You can join in whenever you feel the beat, and the stage tells you during the round whether you are in time, early or late. Echoing two bars announces your entry two beats ahead and allows one mistake. The next round now starts by itself when "Auto-advance" is on. On the levels where you only tap, the introduction now shows the boxes instead of a meter question.
- "Rhythm Tap-Back" says before the round when it counts as done, shows how many taps are still missing, and announces your turn on the last beat of the demo.
- Practice reminders in the Android and iOS apps are rewritten around how learning and motivation work. They invite instead of nudging: no more day streaks, task totals or raccoon ears that are waiting for you. A mastered level is mentioned on the first reminder day after it is due for a refresher, sounds you mix up only while they are still tricky, and small listening tasks work even if you don't open the app. If you don't open Lauscher for two weeks, reminders come once a week at most, and after six weeks they say goodbye and stop. Opening the app brings them back.
- Tapping a practice reminder now opens what it talks about: the daily round, the category or the home screen. The reminder settings suggest linking practice to a fixed moment in your day and explain when reminders pause.
- The terms of use are shorter and easier to understand. They now clearly allow Lauscher in paid music lessons, say which terms apply to which version, and explain liability in plain words. They are no longer marked as a draft.
- The learning paths overview now has the usual space between the introduction and the first path.

**Fixed**
- The guided practice run for level 1 of the jazz phrases now highlights the right card and accepts your tap.
- Steady tapping was marked wrong in "Pulse and Echo" and "Rhythm Tap-Back". A single missed or extra tap failed the whole round, a first beat you could hardly catch counted as missed, and sound that arrives late, for example through Bluetooth headphones, pushed every tap out of the window. An even delay is now evened out, and one tap on the next downbeat no longer counts as extra. This also applies in exams.
- Polish and Ukrainian now use the right word form after numbers of semitones, frets and notes, such as "3 półtony" instead of "3 półtonów". This affects the interval help, the comparison after a wrong answer, MIDI exercises, Free Play, the tuner and the interval reference.
- Arabic now uses the right word form for 2 and for 11 or more semitones, frets and keys, such as "12 نصف نغمة" instead of "12 أنصاف نغمات". The same places use one term for semitones, in Urdu as well.
- Practice reminders no longer praise an exam you did not pass, no longer mention a weekly goal that can't be reached any more, and stay quiet on days when you only warmed up your voice, listened to the daily pieces or practised without a level.
- Tapping a practice reminder during a daily round or practice mix no longer ends it.
- On screens narrower than 360 px, the suggested reminder times in the settings are no longer cut off, the plus and minus buttons of the reminder time stay inside their frame, and long sound theme names and the title of the color vision themes no longer break inside a word. The appearance buttons and the color vision samples also fit in all languages.
- In the settings, the name of the current instrument mix no longer covers the text next to it on phones.
- Open guitar chords and the "open" hint for half cadences were labelled "pending" or "waiting" in French, Spanish, Italian, Ukrainian and Urdu. They now use the musical word for "open".

## 0.60.0-beta (Build 79) – 2026-12-23

**Added**
- Practice statistics are now optional and turned off by default. Lauscher saves practice days, practice time and task totals only after you turn on "Save practice statistics" in the introduction or in the app settings. Turning them off stops recording at once, and "Delete saved statistics" removes earlier data, with an undo. Learning progress, mastered levels, refreshers, exams, daily rounds, learning paths and unlocked milestones work the same either way. Existing users find recording turned off, keep their earlier data and see one notice on the home screen. Loading a backup never turns recording on and adopts saved statistics only if you choose so.
- Added a "Keyboard shortcuts" switch in the app settings for devices with a mouse or keyboard. It turns off the single letters and digits that play notes in Free Play or pick answers in Hear Voices, so they no longer get in the way of voice control.
- Added a "Skip to content" button as the first stop of the Tab key.
- A completed daily round or practice mix now ends with a few seconds of music before the summary appears. There are 18 versions with piano, strings, guitar, bass, choir and percussion, chosen to suit what you practised and often built on a sound from the round. The same phrase never plays twice in a row, and every performance is slightly different, as if played by hand. Tap anywhere to skip it. With "Sound after correct answer" turned off or the app muted, the summary appears right away as before. Available in all ten languages.
- The daily round now has listening breaks between its parts: one in the short round, two in the normal and three in the long one. For about 15 seconds, two sounds return in a calm chord progression, such as minor and major thirds or a deceptive and an authentic cadence, and the screen names each one as you hear it. Sounds you mixed up in the round come first. The music only starts when you tap "Listen", and you can skip it at any time. The displayed round length includes the breaks. With "Sound after correct answer" turned off or the app muted, the round runs without them.
- "Just listening today" is a new choice in the daily round window for days without exercises: ten short pieces in about three minutes, with piano, strings, guitar, bass and percussion. It counts as a practice day but never towards mastering a level. Both are available in all ten languages.
- The last screen of the introduction now greets you with music. One piano note becomes two, then a chord, then a short piece with piano and strings, played as if by hand. It fades out when you move on and stays silent when the sound is muted.
- Added a Legal Notice (Imprint) document (`imprint.html` and in the About dialog) alongside Privacy Policy, Terms of Use and Licenses, plus direct Legal Notice and Privacy Policy links in the onboarding footer.

**Improved**
- Clarified that Lauscher is for all ages and updated the privacy guidance for children.
- The help text, the microphone notice and the privacy policy now say more precisely what stays on your device and when the microphone turns off in singing exercises: 45 seconds after the last round at the latest.
- The legal notice and the privacy policy are no longer marked as drafts. The terms of use still are.
- The privacy policy opens the section on local data with a short overview, explains public reports on GitHub, and says that the iOS app and store versions are not available yet. The provider's name, address and email now also appear on the legal notice and privacy pages when JavaScript is off.
- Counters needed for learning progress now stop at their goal, so they no longer add up to a record of how much you practise. The practice calendar now says "No entry" instead of "No practice" for days without data, and days with only an exam no longer count as recorded practice days.
- Closing music and listening breaks remember recent pieces only during the current session. The web version removes the two histories that it briefly kept in local storage.
- Clarified the German and English legal notices, privacy policy and terms. The policy now explains local audio processing, backups, web requests, sharing and the right to object, with a separate note about Android build 78.
- Milestones and bonus themes unlocked at the end of a daily round or mix are now listed in the summary instead of covering it.
- The daily round now ends gently. After the new and hardest part, one to three tasks from a level you have already mastered round it off. If nothing is mastered yet, you get an easy level from the same round. The round stays as long as before, with a shorter warm-up in return. Available in all ten languages.
- Moving around with a keyboard or screen reader is much smoother. After opening a page, the focus starts at the top of that page and the page name is read out and shown in the window title. In the tools, in Knowledge, on the learning paths and in the account, the focus stays on the button you just pressed instead of jumping back to the start.
- All drop-down lists and menus now work with the arrow keys, Home, End and Escape, and close when you tab out of them. The colour field in the editor for custom themes can be adjusted with the arrow keys.
- The "Undo" notice stays for as long as it has the focus or the pointer rests on it.
- Screen readers now announce which filter, key, instrument or chord is selected everywhere, and the parts of the Circle of Fifths, the Nashville diagram and the melody staff can be reached one by one. Voice control finds buttons by the text shown on them, for example "Demo" or "Details".
- The dictation editors (Rhythm Notation, Melody Dictation, Two-Voice Dictation, Chord Progression Dictation and Jazz Phrases) now work smoothly from the keyboard. Left and right move from note to note and on into the next bar, so an early note can be corrected without deleting everything after it, and the position is read out ("Quarter, 2 of 3 · Bar 1").
- Rhythm Notation lets you select single notes by tapping or with the arrow keys. New notes are inserted after the selected one, and delete and tie apply to it; a triplet stays together.
- After checking a dictation, every bar shows ✓ or ✗ next to its number in the staff and on its button, so right and wrong no longer depend on colour. Melody Dictation and Jazz Phrases now name all bars to check instead of only the first, and screen readers hear the result in the button's name ("Bar 4, incorrect").
- Secondary text is easier to read in every theme. Small captions, counters and hints that used to be faded now have a proper text colour, for example on locked milestones and themes, in the Tuner before it hears a note, on the fretboard outside the chosen position and in the inactive staff of Two-Voice Dictation.
- States are easier to tell apart without relying on colour alone: practised days in the calendar have an outline and today has a stronger one, the selected theme and other chosen cards have a clearly visible border, empty slots in Two-Voice Dictation have a visible outline, and the MIDI indicator is a ring while no keyboard is connected and a filled dot once one is. In exercises it now also says "No keyboard" instead of showing the same label in both cases.
- The dictation editors are easier to use on small phones. The buttons in Two-Voice Dictation and Chord Progression Dictation are taller, and in landscape Rhythm Notation, Melody Dictation, Two-Voice Dictation, Chord Progression Dictation and Jazz Phrases now fill the available height instead of shrinking to thin rows.
- Lauscher now works with the contrast themes of Windows (high contrast). Buttons, piano keys and switches have clear borders again, the selected note value, the current bar and correct answers are filled, wrong answers have a dashed border and incomplete bars a dotted one. Staves, the Circle of Fifths, the fretboard and the Tuner use the colours of the contrast theme.
- "Read the meter" now tells you how to find the answer. Each level has its own hint, a correct answer explains the meter from its brackets ("2 brackets, each as long as a half note"), and a wrong one shows what your choice would look like without giving away the solution. The next task waits a little longer so there is time to read. 2/2 moved from level 1 to level 3, next to 3/2 and 4/2.
- Help, Legal Notice and Privacy Policy are now reachable within two clicks from anywhere via an info button in the top bar next to App Settings, with Legal links placed near the top of the About dialog. Master volume, mute and the link to Instrument Mix & Reverb now sit at the very top of App Settings; exercises that open the mixer directly keep working via `openMixerModal()`. Available in all ten languages.
- The Privacy Policy, Terms of Use and Licenses now match what the app really does. They cover the iOS app, all five singing exercises, practice time per day, the contents of a profile backup, the practice reminder, every Android permission and the network that delivers the web version, and they use the menu names shown in the app. The section on Ko-fi is gone while the link is switched off.
- The Android app no longer asks for the "Alarms & reminders" permission. Practice reminders may appear a little later than the chosen time.

**Fixed**
- With the contrast themes of Windows, the home screen no longer shows through the introduction.
- In Pulse and Echo, the tap area now only counts your beats. Play, stop and next are found solely in the bar at the bottom, so tapping once too often no longer starts the sound again or skips to the next task. The tap area is larger and shows when to listen and when to tap.
- Rhythm Tap-Back works the same way: the pad only counts your taps, and rounds are started, stopped and skipped from the bar at the bottom. After a clean round, "Next" is highlighted there. The space bar no longer starts another round by accident right after the last beat, and stopping a second attempt resets the pad and the stage.
- In Two-Voice Dictation, a staff line no longer runs through the hints in empty bars, and the long Ukrainian name of the Mixolydian mode no longer breaks off a single letter in the "Why?" comparison.
- "Root", "Replay bar" and similar buttons above the answers now respond over their full height on touch screens instead of partly triggering "Demo" below them. In Jazz Voicings, the hint bubble no longer covers the button for choosing the root.
- Long names of inversions, such as "Quarte et sixte", are no longer cut off in Chord Progression Dictation.
- With "Reduce motion" turned on in the system, the app now jumps straight to a section instead of scrolling there.
- The replay button keeps its symbol after Chord Progression Dictation and Two-Voice Dictation and no longer shows their label in the next exercise.
- The dictation editors no longer lose keyboard focus after every input, so arrow keys, Delete and Ctrl/Cmd+Z keep working.
- The single-key shortcuts of Jazz Phrases (A–C, 1–3, arrows, Delete) now only respond while the focus is on the notes or answers. Ctrl/Cmd+Z still works anywhere in the exercise.
- "Next error" in Two-Voice Dictation now reaches every marked place instead of switching between the first two.
- Chord Progression Dictation no longer marks a field as wrong after you have changed it. The buttons for symbol, bass and upper voice no longer cut off longer names in French, Italian, Spanish and Ukrainian.
- In exams with instant feedback, the keyboard focus now moves to "Next Question" after every answer. Before, it stayed on the answer or got lost in MIDI chords and Soundstage & Panorama. In Rhythm Tap-Back it stays on the tap pad, so a late tap cannot skip the result.
- In landscape, the on-screen piano of the MIDI exercises keeps a usable height, and the note names on the keys are no longer cut off. In exams with instant feedback it used to shrink to a thin strip after the answer, so you could not see which key was wrong. "Next Question" now takes the place of the play button in every exam, which leaves more room for the answer in portrait too.
- A wrong gap in Melody Gaps is no longer shown in red on green, so its number stays readable.
- Button labels in the parental PIN window and on the play button of the rhythm wheel stay clearly readable while the pointer is over them, and the placeholder of the search in Knowledge is easier to read in Firefox.
- In dark themes, the note name on the highlighted Do key in Solfège and on pressed piano keys is visible again, and the R, G and B labels in the colour editor for custom themes are clearly readable. Note names on piano keys are no longer dimmed in any theme.
- After an answer in the "Play Scales & Modes" exam, the keyboard now shows the whole scale in green and every key outside the scale in red. Before, wrong keys were only named in the text next to it.
- In Stereo Image, the answer buttons are readable on phones in landscape: "L 100" and "R 100" fit their buttons, ✓ and ✗ no longer cover the text, and captions such as "Hard Right" wrap onto a second line instead of being cut off.
- Screen readers now announce the red, green, blue and opacity controls in the editor for custom themes in the language of the app instead of always in German. The same goes for the sound test buttons in the settings and the "Close" buttons of the exercise introduction and the "About" window.
- The cards for the reference sound in the exercises on modes, intonation, intervals over a root pad and EQ boosts can now be played from the keyboard and are announced as buttons.
- In Hear Voices, Soundstage & Panorama and the MIDI exercises, the keyboard focus no longer gets lost after an answer or after choosing an instrument.
- Screen readers now hear which answer was right or wrong in Hear Voices and Jazz Phrases, which position is selected in Soundstage & Panorama, and the full chord names on the fretboard and in the Piano Guide. The "Why?" comparison after a wrong answer keeps its name on very small screens.
- "Listen Only" no longer appears briefly in Hear Voices and Two-Voice Dictation, which do not support it.
- The question mark on the stage of Soundstage & Panorama and the main button of the Analog Studio theme are easier to read.
- The app reset now also switches keyboard shortcuts back on. Until now, this one setting survived the reset.
- In the Android and iOS apps, the copy of your profile that is created for sharing a backup no longer stays in the app's temporary folder. It is removed after an hour the next time you open or return to the app, and right away by the app reset.
- Messages to the developer sent from the iOS app now name iOS instead of Android as the platform.
- In the German and English settings, the "&" in the mixer entry no longer stands alone on its own line on narrow phones.

## 0.59.0-beta (Build 78) – 2026-12-22

**Added**
- Added an "Enharmonics" knowledge article in all ten languages on note spelling, listening examples with one key in two contexts, enharmonic keys and the difference in just intonation.
- Added AABA song form and a playable miniature sonata movement (exposition, development, recapitulation) to the "Musical Form" article, so the secondary theme can be heard first in G major and then in C major, in all ten languages.
- Added five more playable forms to the "Musical Form" article: the sentence as a counterpart to the period, strophic and through-composed songs, bar form, and a twelve-bar blues that highlights the current chord, in all ten languages.
- Correct answers in Cadences, Cadence Endings, Modulation and Scales & Modes now ring on as well. A chord finds its way back to the tonic, half and deceptive cadences get the resolution they left open, modulations arrive in the new key once more, and each mode plays its typical turn or chord loop, then everything fades out gently. Two routes and six ways of playing take turns. The next task follows about 1.1 to 1.4 seconds later than without the sound (a little more with a lot of reverb); a tap continues at once. Exams and Listen Only are unchanged.
- Correct answers in the four interval exercises now ring on: both notes sound once more, settle into the chord they belong to and fade out gently, with its key named on the stage, a little fuller from three correct answers in a row. Six ways of playing it take turns, and once an interval is familiar it also rings on in a second key, such as C–E in C major or A minor. The next task follows after a moment of silence, about a second later than before; tapping the stage, the answer or "Next" continues at once. Exams and Listen Only are unchanged. The new "Sound on correct answers" switch in the settings also controls the note sound in note reading.
- When a level becomes mastered, passes its refresher or is mastered for good, the exercise stage now says so and names the level, for example "Now mastered · Cadences · Level 2 (Diatonic)". In the interval, chord, cadence and modulation exercises a short piece of music plays along: four pieces in different characters take turns, in the key of the task and using only sounds from that level. No window opens, and the next task follows on its own after about three seconds, or about four and a half with music, or at once with a tap on the stage. If there is no room for it, a short notice names the level instead.
- When you recognise something you mixed up earlier in the session, the stage now says "Mixed up earlier, recognised now". In exercises whose correct answers ring on, the music is fuller as well. Both messages follow the "Progress hints" setting and stay out of exams and Listen Only.

**Improved**
- Milestones now reward skill over quantity. 19 milestones that used to count solved tasks now ask for mastered levels or flawless melody phrases, and Exam Routine counts five different exams. Four new ones celebrate your first mastered level, five mastered levels, mastered levels in five categories and a level you still know after 90 days. "One hour" and "two hours in a day" and "50 tasks" can no longer be earned. Everything you already have stays, including titles and bonus themes, and levels you have already mastered count right away. The title "Master of Sound" is now awarded for mastered levels in five categories.
- The milestone notice now waits until the stage has named the level you mastered and no longer replaces the "Step done" notice of a learning path.
- Replaced the system select in the "Reset progress" window with the app's own dropdown for choosing a single level, including keyboard control; Escape and Back close the open list first.
- Keyboard focus is now clearly visible on all on-screen piano keys, on the exam setup dropdowns, on the instrument list of the Tuner, in the Circle of Fifths and in the Nashville Number System diagram.
- Exams are easier to follow with a screen reader: every new question is read out with its number, immediate feedback names your choice and the solution, the replay limit is announced, and the result page starts with the score. Keyboard focus moves to the new question unless it is already on a control you are using.
- Two-line texts on the exercise stage now break evenly instead of leaving a single word on the last line.
- The reviews of the daily round and of practice mixes now name every level that became mastered or passed its refresher, not just the first one or two. Ending a round early no longer hides them, and a refresher passed in a comparison drill is mentioned too.
- Switching between tabs and pages is calmer in every theme: the old page fades out quickly, then the new one glides in, so their texts no longer run into each other. The theme's background stays visible throughout. Before, a plain box covered it during the switch and then vanished, which stood out most in Midnight Jazz and Sound Cosmos. The movement is no longer cut off halfway on slower devices, and these two themes take less work to draw.

**Fixed**
- Fixed unreadable buttons in Two-Voice Dictation: filled bars, voices marked as wrong and used voice hints now have clearly legible labels in every theme, as do the button for opening the mixer (also in Jazz Phrases) and the key-signature count in free melody dictation after a wrong answer.
- Jazz Phrases no longer counts browser shortcuts such as Ctrl+C as an answer, and ignores key presses while a window or the introduction is open.
- Escape now closes the start card of a homework link right away and also closes the automatic sing-along introduction. Leaving a settings sub-page returns to the row that opened it, at the same scroll position.
- The volume sliders of the individual instruments now have a name and a percentage value for screen readers, and the hue slider in the theme editor has a name.
- Screen readers now also announce the result when you answer on the on-screen piano or a MIDI keyboard, by singing or by tapping a rhythm, as well as the progress within a melody, scale or chord.
- In exams with immediate feedback, screen readers no longer announce "Correct" after a wrong answer when reading intervals and chords. The same applies to skipped notation symbols in practice.
- Short notices such as "Copied" are now also read out while a window is open.
- In dark themes, the root of a chord held in Free Play stands out from the other notes again, and the key waiting for its note value in melody dictation has a clearly visible outline. Placeholder text in name fields is easier to read in all themes.
- Fixed small text layout issues in exercises on narrow phones: the cadence ending "… → V" no longer wraps in Urdu, Arabic interval names in Sing Intervals are no longer clipped, and accented mode names such as "Éolien" stay inside their tiles.
- In the "Why do my mistakes keep coming back?" article, the check marks and crosses in the example session no longer move to a line of their own on narrow phones, in any language.
- The "Now train your ear" box below knowledge articles no longer splits a word in Ukrainian on very narrow phones; the button moves to its own line instead.
- Notices with a button (such as "Undo") keep their text inside the rounded shape when it runs over several lines, and in Arabic and Urdu.
- The binary form example in the "Musical Form" article now closes on the tonic instead of ending on an open dominant.
- Fixed overlapping buttons below the staff in Jazz Phrases on narrow phones: the "Isolate melody" button no longer covers the bar buttons, and the buttons shown after solving stay within the row.
- Singing exercises now also close the microphone when a round is cancelled while listening or while the microphone is starting (45 seconds without a new round), and immediately on every platform when the tab or app goes to the background.
- Two-Voice Dictation and Chord Progression Dictation now confirm a correct answer even when the sound is muted, instead of showing a mixer warning. "Auto-advance" continues as usual.
- Exercise introductions no longer start again after many different exercises have been tried: Lauscher now remembers all of them instead of the first 32.
- Homework links now apply the "Melodic + harmonic" interval option that the start card already showed. Links use the same start path as saved exercises and practice mixes.
- A damaged stored profile is no longer replaced by an empty one. Everything still readable is kept, and the original stays on the device as a copy that can be saved, restored or deleted under Account.
- Fixed exercises getting stuck when the correct answer was given while the sound of the task was still loading.
- Fixed key names in Arabic and Urdu showing the sharp or flat on the wrong side of the note letter.
- "Hear voices" now shows its own name in the exercise header instead of "Intervals", and the Grand Staff and Chord Reading exercises show their real level names in practice mixes, saved exercises, homework and learning paths. "Soundstage & Panorama" is no longer listed under its German name in the other nine languages.
- The streak of correct answers now starts over when you switch between tapping by ear and tapping from notation, and when you change the level in the rhythm tapping, production, mode, singing and MIDI exercises and in "Hear voices", as it already did everywhere else.
- The piano keyboard of the previous exercise no longer stays below "Free melody dictation".
- Exercises no longer scroll on small phones in landscape: after solving levels 3 and 4 of Soundstage & Panorama, with the keys or frets help and long questions, and in "Hear voices", where voice names also overlapped the clef. The automatic sing-along introduction shows its buttons there again, and stage texts use the full width.

## 0.58.0-beta (Build 77) – 2026-12-21

**Added**
- Added a "Manage progress" menu in exercise level pickers to selectively reset a single practised level or all levels of the active exercise scope (with instant UI updates across views, learning paths and reminders, plus 6.5-second undo that preserves key order and intermediate results while leaving practice time, calendar and milestones untouched).
- Added Jazz by Ear and Aural Skills learning paths, pulse and rhythm echo practice, paired listening questions, cadence analysis and optional voice sing-back. Both paths are available in all ten languages. All required steps work without a microphone.
- Added four Jazz Phrases levels under Melody (1-bar motif recognition, 2-bar gap completion with protected rhythm, straight ii–V–I dictation, and 2-bar swing dictation with isolated melody playback, explicit melody/accompaniment timeline, profile schema 16, and the interactive Jazz Phrasing & Swing guide).
- Added Minor and Major Third as the second listening comparison topic (twelve ascending intervals across C4–B4 with balanced A/B variants, fixed sampled grand piano playback, seven-day interval, personal re-listening, and independent storage in profile schema 15) alongside a new musical encore with two melody openings differing only in the third.
- Added four Jazz Progressions levels with close voice leading, switchable degree and chord labels, per-chord listening comparisons and an illustrated listening guide.
- Added four Jazz Voicings levels with root selection, broken-chord help, same-root comparisons and a listening guide with audio examples.
- Extended personal completion highlights (newly mastered levels, passed refresh checks, recovered sound streaks and error-free sections) to practice mixes and focus comparison drills, respecting the progress-hints setting across all ten languages without storing extra profile data.
- Added two balanced sets of twelve major and minor triads for listening comparisons, with scoring based on the original task order and consistent sampled grand piano playback independent of mixer and room settings.
- Added local profile storage for completed listening comparisons, including a seven-day interval, backup and restore, and undo when replacing a comparison. Older profiles start with no comparison data.
- Added a listening round that accepts one answer after each chord fades out. Resuming after an interruption replays the unanswered chord.
- Added optional "My listening comparison" entries in the Songs by Ear learning path and the Account practice overview, a neutral side-by-side results view, and personal re-listening of an earlier missed chord (or free major/minor comparison on the same root) without affecting regular practice progress.
- Linked Hear Voices (Level 3), Two-Voice Dictation (Levels 3 & 5) and Chord Progression Dictation (Levels 4 & 5) as optional deepening steps in the Music College Foundations (P5) learning path without affecting existing 100% completions.

**Improved**
- Extended the pause between melodies A and B in error detection exercises from 650 to 900 ms to make the two melodies easier to distinguish.

**Fixed**
- Matched the size of hidden note icons to the root note in Jazz Voicings.
- Hardened listening comparison edge cases: automatically hide any open single-round baseline result and refresh both entries when day 7 becomes due while the app stays open, keep keyboard focus inside the dialog when restarting a comparison, sync newly opened dialogs if an earlier replace-undo toast is triggered, clean up modal browser history when switching to practice or the musical encore, respect international vs. German note notation in free root comparison, block concurrent noise training sessions, and guard against incomplete reference piano triad playback.
- Prevented stray key-signature settings from carrying over into saved exercises or homework links for non-staff notation modes (including Two-Voice Dictation).

## 0.57.0-beta (Build 76) – 2026-12-20

**Added**
- Daily rounds highlight a personal achievement and offer an optional major/minor encore after matching chord tasks. Both pieces can also be played from Songs by Ear without affecting scores. Available in all ten languages.
- Chord Progression Dictation takes you from two chords to twelve. Replay sections, check inversions and sevenths, and compare the outer voices with your answer.
- In Two-Voice Dictation, start with one voice already written out and work up to writing both voices with independent rhythms.
- In Hear Voices, follow the upper, middle or lower voice in a two- or three-part passage. Listen to the voice on its own to check what you heard.
- Try Sight-Singing under Notation or echo short phrases in Sing Melodies under Melody. Both offer five levels and feedback on each note. Singing practice is optional in the advanced music and college entrance paths.
- Added Level 6 (advanced course / music-college level) to free melody dictation: 4-bar 4/4 dictations in mixed major and harmonic minor with an ambitus beyond one octave, an introductory full cadence (I–IV–V–I / i–iv–V–i, also replayable via the cadence reference button), and a spoiler-free key-signature entry control (`♭`/`♯` stepper with undo and differentiated key-signature feedback).
- Linked free rhythm and melody dictations as optional deepening steps in the Advanced Music Course (P4) and Music College Foundations (P5) learning paths without affecting existing 100% completions.

**Improved**
- Refreshed all seven Singing routines with a compact voice range selector, tempo-based durations, live progress and a pitch contour that highlights each scale degree in time with the accompaniment. Fixed replay from pause, stale cues after navigation, choir timing and instrument selection, and clipped guidance on smaller screens.
- Redrew the Notation exercise icons for clefs, grand staff and key signatures at a consistent size. Interval reading now shows two notes, and two-voice dictation uses the dictation icon.
- Improved free melody dictation entry: moved the `+` insert-note button to the top-left with an accent colour, highlighted the active note on the staff, and made previously placed notes tappable for pitch, accidental, tie and delete edits.
- Localized Sing Melodies and Sight-Singing in French, Spanish, Italian, Polish, Ukrainian, Urdu, Turkish and Arabic.
- Overhauled the refresher system so higher mastered or actively practised levels supersede lower ones in the same track, intervals stretch from 14 to 180 days with a 3-task check, gentle step-back and permanent completion, category pages show at most one refresher suggestion with a "Later" snooze button, passed exams refresh covered practice levels and supersede lower exam repeats, and daily rounds & reminders focus on the active learning path or chosen focuses with a cooldown between refresher rounds.

**Fixed**
- Made more room for free melody dictation on short screens and fixed clipped Urdu text in Sight-Singing.
- Fixed answer tile layouts in modulation, phrase listening and theory exercises.
- Centred the Check button label in notation and melody gap exercises.

## 0.56.0-beta (Build 75) – 2026-12-20

**Added**
- Notate free melody dictations (pitch and rhythm together) bar by bar on the staff across five levels in major and harmonic minor (2/4–4/4, 3/4, 6/8 and raised leading tones), with bar-scoped accidentals, ties, undo, split rhythm/pitch feedback per bar and guided playback.
- Notate free rhythm dictations bar by bar on a single-line rhythm staff across five levels (2/4, 3/4, 6/8, 4/4 with 16ths/triplets, and 4/4 without rests), with dotted values, ties, undo, equivalent-rhythm grading and guided bar-by-bar playback.
- Fill in missing pitches on the staff in five levels of major and harmonic minor melodies, with optional practice in the intermediate and advanced Theory & Ear paths.

## 0.55.0-beta (Build 74) – 2026-12-19

**Added**
- Share learning path stages via link or QR code, with a choice to activate the path or simply view it.
- Three milestones for completing learning path stages and paths, including progress earned before the update.
- Daily rounds prioritise compatible exercises from the active learning path, including overdue and weak steps.
- Five combined exams with mixed question types, individual question settings, review by module and optional final exams in the exam-preparation learning paths.
- Optional interval- and chord-building practice in four exam-preparation learning paths, with separate progress that preserves existing path completions.

## 0.54.1-beta (Build 73) – 2026-12-18

**Improved**
- Knowledge articles, guides and reference pages are now maintained by topic across all ten languages. New translation checks protect links and listening examples.

## 0.54.0-beta (Build 72) – 2026-12-18

**Added**
- Build triads and seventh chords above a given bass, including inversions, with feedback on missing, repeated and misspelled notes.
- Write melodic and harmonic intervals on the staff in eight levels, with feedback on direction, spelling and accidentals.

**Fixed**
- Rhythm tap-back now aligns visual cues and the recording window with headphone latency, so the final tap of a fast triplet can still count over Bluetooth.
- Rhythm taps now give visual feedback only, so delayed tap sounds no longer interfere with timing. The example, optional metronome and scoring are unchanged.

## 0.53.0-beta (Build 71) – 2026-12-18

**Added**
- Three linked articles in all ten languages under Knowledge → Articles → Listening & Learning.
  - **Musical Form** highlights each section as you listen to binary and ternary forms, a rondo and variations on the same theme. It also covers periods and sonata form.
  - **Music History & Periods** explores seven periods of Western art music from the Middle Ages to today, with original listening examples and suggested works.
  - **Musical Genres** introduces thirteen genres with eight listening examples. Compare a symphony and a solo concerto with the same opening, or hear the same notes as a march and a waltz.

**Fixed**
- When switching languages with a Knowledge page open, the header could stay in English after the translated content appeared. It now updates with the page.

## 0.52.0-beta (Build 70) – 2026-12-18

**Added**
- Two ear training paths for advanced school music and music college entrance exams. The three existing theory and ear training paths now include exam-range intervals, score reading and dictation practice. Previous results still count, and new steps may reopen a completed path.
- Four levels of modulation practice under Cadences. Identify the dominant, subdominant or relative key from major and minor starting keys, then compare alternative endings over the same opening cadence.
- Two listening exercises under Melodies. Spot pitch and rhythm changes, locate a wrong note against a score, and identify dynamics, articulation, tempo changes and major or minor tonality. Each exercise has five levels and audio comparisons.

**Improved**
- On/off options on exercise level pages are now clear switch cards.
- The Melodic, Harmonic and Mixed picker in "Reading intervals" now sits at the top of the page as a slim segment bar, like the major/minor picker. The major/minor and Roman numerals/function symbols bars got the same even, slimmer frame.

**Fixed**
- In the "Why?" card for cadence endings, the chord formula no longer starts a new line on its own.

## 0.51.0-beta (Build 69) – 2026-12-17

**Added**
- Tenor clef reading on four levels, also available in mixed clefs and key signature practice. Three new notation exercises cover major and minor keys from signatures, nine ascending scale types and thirteen meters. Beat brackets distinguish meters with the same total duration. Includes optional playback, listen-only practice and A/B comparisons.
- Cadence endings: a new cadence exercise in major and minor where the last two bars are hidden and you name how the phrase ends – perfect, imperfect, interrupted or plagal. Four levels build up from perfect vs. imperfect to all four with inversions, the cadential six-four and V7; minor always uses the major dominant with its leading note. Includes A/B comparison of the whole phrase with your chosen ending, "Why?" cards, a guided tutorial, listen-only mode, "Replay ending", focus drill and three matching exam-style exams.
- Cadence level 5 "Inversions" in major and minor: name the chord and its position (I⁶, I⁶₄–V, ii⁶, ii⁶₅, V⁶, V⁶₅ and minor equivalents) in idiomatic four-part writing with a moving bass line, with its own exam-style exam. Levels 1–4 are unchanged.
- Optional German function symbols for cadence chords (T, S, D, Tp, DD, D⁷, S⁶₅, t, s, tG …) instead of Roman numerals, switchable in Settings and on the cadence level pages. Roman numerals stay the default; progress and statistics are unaffected.
- Extended chord training: major and minor chords with an added sixth (6, m6), a new exam-style chord level (major, minor, augmented, dom7, maj7, m7, °7, 6 and m6 in four-part close voicing), inversion levels with the diminished triad and in four-part close and open voicing, and a new exercise "Chord quality + inversion" where both have to be identified with a two-step answer. Three matching exam-style chord exams and a new encyclopedia entry for the minor sixth chord.
- Exam-style interval practice levels by range (up to the fifth, up to the octave, and up to the octave with the tritone) matching the range exams, plus an optional "melodic first, then harmonic" playback mode for ascending and descending intervals.
- Longer major and harmonic minor melodies with 6–12 notes, triad leaps, wider ranges and 6/8 phrases. The staff now shows the minor key signature and raised leading tone.
- Multi-bar rhythm dictation in 2/4, 3/4, 6/8 and 4/4, with sustained notes, ties, a rest-free level and optional whole–bar by bar–whole playback.
- Harmonic minor in scale-degree listening and singing, plus steady, rhythmic and dictation melodies with fixed or changing keys.
- Three new learning paths, "Theory & Ear" at foundation, intermediate and advanced level, modelled on the bronze, silver and gold (D1–D3) theory and ear exams of German music associations. They combine rhythm, interval, melody, chord and note-reading steps with exams. Lauscher is independent and not affiliated with any examining body; the Terms now say so.
- Three exam-style interval exams by range: up to the fifth, up to the octave, and up to the octave with the tritone, each ascending, descending and harmonic.
- "… singing" exercises now show progress markers on their levels, like the other exercises.

**Fixed**
- Chord note names are now spelled correctly by letter in every key (e.g. A♭ minor = A♭–C♭–E♭, C°7 with B♭♭), also in inversion titles.
- The answer streak in chord inversions now resets per level.
- The chord inversions tutorial now demonstrates the first inversion and shows the matching tip for root position.
- The description of cadence exam level 4 called the ♭II7 chord a Neapolitan; it is a tritone substitute.

## 0.50.0-beta (Build 68) – 2026-12-17

**Added**
- Optional vibration in the Android and iOS apps gives one light pulse for a correct answer and two for a mistake. MIDI input and blind exams stay silent.

**Improved**
- Custom themes keep text readable automatically. Secondary, status and accent text that would be too faint on your colors is darkened or lightened just enough, while fills keep the colors you picked. Button text now picks black or white by real contrast, and the color designer shows how readable your main, secondary and status text is.
- The "cancel exam" prompt is announced by screen readers, moves keyboard focus to "Continue exam" and returns it when closed. Escape closes it. Tutorial steps now read only the new text instead of the whole card.
- Keyboard and screen reader support for exercise option pills, tabs and filters: pills announce whether their panel is open and Escape closes it, tabs in Knowledge, Fretboard, Keyboard and Mixer switch with the arrow keys, and filters and toggles announce the current choice. Individual beats and notes in rhythm and melody dictation can be replayed with Enter or Space.
- A leaner stylesheet: about 1,500 lines of unused styles were removed, so the app has less to load on phones. Nothing changes visually.
- Keyboard focus is clearly visible in the metronome's BPM field, and the small −/+ buttons in the metronome, tuner and reminder settings are easier to hit on touch screens.
- Screen readers no longer list the category cards on the home screen as separate headings; each card is announced as one button with its title and description.

**Changed**
- The tuner no longer vibrates when a note is in tune.

**Fixed**
- The iOS app now plays sound when the silent switch is on, also on iOS 15 and 16.
- With distance help switched on, the mini keyboard or fretboard on the exercise stage no longer overflows in flat landscape windows after the stage changes state. On browsers without container queries (Safari 15.4–15.x), the warm-up stage now compacts in landscape instead of overflowing.
- The interval reading question now fits on narrow phone screens without being cut off.

## 0.49.0-beta (Build 67) – 2026-12-16

**Added**
- Read melodic and harmonic intervals on the staff across eight levels. Start with thirds, fifths and octaves and work up to tenths. Choose a fixed key signature or let the app pick a new one every eight pairs of notes. Practise each format separately, mix them, or try the new notation exam.

**Improved**
- The metronome keeps tempo digits centred as the value changes. The header now shows just the beat count.
- Clearer contrast across themes makes highlighted piano keys, feedback, error messages, delete confirmations, muted beats and status indicators easier to read.
- Keyboard and screen reader focus follows each step of the welcome wizard and stays inside it while it is open.

**Fixed**
- Shared homework and practice mix links respect Explorer Mode restrictions. You can still save a hidden exercise for later.
- Listen-only practice now works in the EQ noise exercise. Minor cadence exams keep their correct label in results and follow-up practice.
- Review schedules use the local calendar day. Names and titles at the character limit no longer break emoji in profiles, themes, metronome presets, saved exercises, mixes or homework links.
- Corrected music theory examples and diagrams covering accidentals, counterpoint, chord functions and tuning. Updated instrument ranges and charts, and clarified the difference between written and sounding pitches for transposing instruments.

## 0.48.0-beta (Build 66) – 2026-12-16

**Added**
- Choose Focus, Natural or Warm piano tone independently of room reverb and compare them with the same short phrase. New profiles start with Focus and 6% piano reverb. Existing profiles keep their piano tone and individual reverb settings.

**Changed**
- Improved contrast for practice feedback, diagrams, controls and scores across themes. Sharpened the wave display and miniature staves (including vector treble and bass clefs), refined keyboard shadows and added a tapered ink finish to the first success ring. Reduced motion now also covers notation shifts and rhythm wheel pulses.
- Aligned the wordmark on the standalone legal pages with Lauscher Display, softened vertical table gridlines in legal documents and normalized unit spacing in rhythm tap feedback.
- Tapered the long interval arcs in tutorial diagrams to match the hand-drawn ink style and added a subtle musical final barline to 100% completed learning paths.
- Added an OpenType tabular-numerals (`tnum`) feature to Lauscher Sans so `tabular-nums` readouts like the metronome BPM keep constant digit widths and balanced spacing around `1`.

**Fixed**
- Prevented the compact exercise stage card from clipping the mascot sticker on cadences and switched recent milestones to single-column rows on narrow screens so long titles no longer wrap awkwardly.

## 0.47.0-beta (Build 65) – 2026-12-15

**Added**
- **Custom “Lauscher Display” heading typeface**: tailored SIL-OFL derivative of Ysabeau (`wght=700`, 42 KB WOFF2) paired with Lauscher Sans for the app brand, view and section headings, knowledge article titles, dialogs and exercise/warmup stage headlines – with lining numerals (`lnum`), optical scaling & tracking matched to Lauscher Sans, matching musical accidentals (`♯`, `♭`, `♮`), natively centered vertical metrics, and full Latin/Cyrillic coverage (Arabic/Urdu stay on the Arabic font chain).
- Local Web Audio regression tests for offline renders, real-time scheduling and pitch detection, with WAV analysis and level-matched comparisons.

**Fixed**
- Restored the sounding octave of the sampled electric bass in exercises and instrument demos.
- Preserved the opening notes of dense pre-scheduled passages and cancelled pending notes and drum hits when playback stops.
- Reduced octave and subharmonic errors in pitch detection. The tuner reference now follows the master volume and mute controls throughout playback.
- Improved metronome timing under load and aligned the beat indicator with the output clock. Rescheduling now preserves pending beats.
- Corrected the pink noise loop transition and default settings for EQ gain and drone interval timing.

## 0.46.0-beta (Build 64) – 2026-12-15

**Added**
- **Custom “Lauscher Sans” typeface**: tailored SIL-OFL derivative of Andika 7.000 built specifically for Lauscher – keeping its warm, friendly charm while feeling calmer and more grown-up thanks to double-story *a* and *g*, barless *I* paired with a curved-tail *l*, cleaner numerals (*1, 4, 6, 9*), four true weights (Regular, Medium, SemiBold, Bold + Italics) for a clearer typographic hierarchy, a matching musical natural sign (`♮`), natively centered vertical metrics across browsers including Safari/iOS, and compact WOFF2 files (70% smaller despite twice as many font styles).

**Improved**
- **More reliable iOS audio & microphone sessions**: switches the Web Audio Session API cleanly between `playback` and `play-and-record` so listening exercises and microphone tools work smoothly on iOS.
- **Cleaner iOS home-screen top edge**: suppresses WebKit’s scroll-edge blur at the top of the screen when installed as a PWA.

## 0.45.1-beta (Build 63) – 2026-12-14

**Improved**
- **Redesigned Concert Hall & Analog Studio bonus themes (light & dark)**: Concert Hall now pairs warm alabaster and piano-lacquer ebony with champagne-gold inlays, a calm mineral-celadon / Stradivari-amber / champagne palette, the signature crimson felt strip above piano keyboards, and subtle acoustic rings in its unlock scene. Analog Studio now features a Braun-style perforated chassis, milled module cards, a recessed VU/oscilloscope stage display with tick marks and corner status LED, tactile mechanical answer keycaps with 2 px press travel, unified round LED indicators across tabs, answer tiles, sequencer bars and segments, plus hardware slide switches and signal-orange faders.

## 0.45.0-beta (Build 62) – 2026-12-13

**Added**
- **Help guide in “About Lauscher”**: new “Help” button inside the About window opens a beginner-friendly overview explaining the four navigation tabs, exercise controls, practice without score pressure, volume & settings, and local profile backup in all 10 languages – accompanied by five new Home-screen hero quotes pointing to it.

## 0.44.0-beta (Build 61) – 2026-12-13

**Added**
- **Icons for every instrument in Knowledge**: each instrument card across all eight Instruments chapters now carries its own clear app-style icon tile – from violin, cello and bassoon to harpsichord, harp, oud, marimba, analog/FM synths and ensembles.
- **Pitch-range bars & family comparison charts**: bowed strings, woodwinds, brass, keyboards and plucked instruments now show each instrument’s range on a shared 88-key piano scale, plus a family overview chart right at the top and a short “How to spot it by ear” tip on every card.
- **Expanded instrument chapters & listening comparisons**: added new entries across the Instruments tab – Recorder & Pan Flute, Viola da Gamba & Electric Violin, dedicated Fender Rhodes and Hammond B3 & Clavinet cards, Accordion & Bandoneon, standalone Concert Harp, Ukulele/Mandolin/Banjo, World Plucked Strings (Oud, Sitar & Koto), Mallet Percussion (Marimba, Xylophone, Vibraphone & Glockenspiel), Audio Effects (Reverb, Delay, Chorus, Drive) and Choir & Vocal Ensembles (SATB) – plus playable A/B comparisons in the deep-dive boxes (e.g. A4 across flute/oboe/clarinet/sax, C major across piano/harpsichord/organ/Rhodes, brass mutes, string techniques, nylon vs. steel, clean vs. overdrive, dry vs. reverb/delay) and direct links to matching Lauscher tools and ear-training categories, in all 10 languages.
- **Multi-instrument ensemble & percussion demos**: orchestral, string-quartet, big-band, pop/rock-band, SATB choir and rhythm-section demos now layer multiple instruments together; Cajón, Djembe/Timpani and Rhythm Section cards now have their own playable grooves.

**Improved**
- **Redesigned Instruments hub icons**: completely redrew the Bowed Strings (violin + bow) and Plucked Strings & Guitars (acoustic guitar) icons and moved all Instruments hub icons into the unified Lauscher icon set.
- **More authentic instrument sounds**: unsampled instruments now use dedicated timbres (airy flute, wooden recorder, nasal double-reed oboe, hollow odd-harmonic clarinet, bassoon, saxophone, plucked pizzicato, trombone slide glissando, harpsichord, pipe organ, Rhodes, Hammond, musette accordion, concert harp, ukulele, banjo, oud, marimba, vibraphone, 808 sub-bass, FM bell and resonant synth filter sweep).

**Fixed**
- **Clean legato playback without mud or distortion**: melodic instrument demos now play cleanly in legato instead of stacking overlapping notes on top of each other, and demo bus levels and chord/arpeggio headroom were balanced to eliminate distortion in low-register and multi-note examples.

## 0.43.1-beta (Build 60) – 2026-12-13

**Added**
- **Counterpoint in Knowledge**: new Theory chapter explaining homophony vs. polyphony, the four types of voice motion, consonance and parallel fifths, Fux's five species, imitation, canon, fugue and melodic inversion – complete with playable audio examples in all 10 languages.
- **Intonation in Knowledge**: new Theory chapter under *Voice & Practice* covering cents, acoustic beating, just vs. equal temperament (5:4 thirds, 3:2 fifths), tuning in harmony and melody, common instrument traps and a 4-step practice compass – with 12 playable audio examples in all 10 languages.
- **Direct links between Intonation theory and practice**: “Now train your ear” at the end of the Intonation chapter jumps straight to the Intonation Trainer levels, the Intonation level page links back to the chapter, and the Drone tool also links directly to Intonation.

**Improved**
- **Clearer colour grouping on the Home screen**: the eight core exercise tiles are now arranged so matching colours sit neatly together – on phones in two columns (Intervals, Solfège, Melodies in peach on the left; Chords, Cadences, Scales & Modes in sage on the right; Notation and Rhythm in lilac underneath) and on tablets, landscape phones and desktop in two rows of four (Intervals, Melodies, Solfège, Notation on top; Chords, Cadences, Scales & Modes, Rhythm underneath).
- **Cleaned up retired mascot accessory data**: removed leftover code and stored profile fields for the discontinued mascot accessories; existing profiles migrate cleanly on load.

## 0.43.0-beta (Build 59) – 2026-12-11

**Added**
- **Four new milestones for practice time**: practising actively for 15 minutes, 30 minutes, one hour or two hours in a single day.

**Improved**
- **Practice overview calendar is more honest**: how strongly a day is coloured now depends on how long you actively practised, not on how many tasks you solved. Quick tasks no longer fill a day in a few minutes – a fully green day now takes a solid practice session. Time only counts while you are actually working in an exercise, an exam or the warm-up; breaks and an app left open in the background don't count. Older days without time data are coloured by a much stricter task count.
- **Sing-along tip opens like the other pills**: tapping “Sing along” in an exercise now opens its tip right below the pill row with the same short fade as the tempo, help and key pills, instead of jumping from inside the card to above the stage. The exercise no longer shifts while it opens or closes, the pill shows the same open/close arrow, and a tap elsewhere or another pill closes it. The automatic introduction appears in the same place.

## 0.42.0-beta (Build 58) – 2026-12-11

**Added**
- **Note names & octaves in Knowledge**: the “Notation & Clefs” page has a new section 2 explaining which C is which – why some note names are capitals and some lowercase, what a “one-line” or “two-line” C (c', c'') is, how this relates to octave numbers like C4, and all piano octaves from subcontra to C8. Two staves show three Cs an octave apart each, with play buttons.

**Improved**
- The note labels in all Notation & Clefs diagrams now name the exact key instead of just the letter: c', fis'', H with German note names, C4, F♯5, B2 with international ones.
- **Android app icon**: the raccoon ear is now slightly smaller on the home screen and sits in the icon with the same proportions as on iOS. The sage background shows the same soft light-to-dark gradient as well.

**Fixed**
- **Android app looks like the iOS app**: the Android app no longer enlarges the interface text with the system font size, which made text grow while tiles, switches and bars kept their size and pushed layouts out of shape. Both apps now show the same layout.
- **Exercise selection header**: the key-signature pill and the *Details* switch now stay together next to the title on narrower phones (e.g. many Android devices with 360 px), instead of the switch dropping alone onto its own line.

## 0.41.0-beta (Build 57) – 2026-12-11

**Added**
- **Tempo with or without BPM**: a new switch in Settings (“Tempo in BPM”) decides whether the tempo pill in exercises and in the warm-up shows beats per minute or simply “Tempo: Medium”. Without BPM, the tempo slider just goes from slow to fast. Explorer Mode shows the simple version by default.

**Improved**
- **New app icon**: a raccoon ear in a layered paper-cut look – dark navy with a furry base, a cream rim and a coral inner ear – on a soft sage background. It replaces the old icon everywhere: on the home screen (Android, iOS, installed web app), as the browser tab icon, in the About window and on the privacy, terms and licenses pages. On Android it is a full adaptive icon, including a monochrome version for themed icons.
- **Compare after a wrong answer, by ear**: the card under the stage now shows two listen buttons side by side – “Your pick” (in the same peach as the marked tile) and “Target” (still hidden as “?”). Each plays only its own sound, so you can switch back and forth as often as you like; the stage keeps showing “Not quite” while you do. “Bass / Root” and “Why?” sit below as quiet text buttons, and the coloured side stripe on the card is gone.
- With the distance help switched on, the hint under the buttons now only says whether the target leap was larger or smaller, since your pick and its distance are already shown.
- **Details switch in Knowledge**: the Theory, Articles and Instruments lists now have the same “Details” switch as the exercise selection pages. Switched off, they show compact rows with just icon and title; switched on, the short descriptions return. Both places share one setting.
- **Option panels match their pill**: tapping a coloured pill in an exercise or the warm-up now opens a panel in the same colour – a lilac tempo pill opens a lilac slider, a peach pill highlights the chosen option in peach. Panels with a single control no longer repeat a label like “Tempo:” (screen readers still announce it); panels with several rows keep short headings.
- The success rings around a right answer now always have soft, rounded corners, including around piano keys, so they no longer look boxy.

## 0.40.0-beta (Build 56) – 2026-12-10

**Added**
- **20 new Lauscher poses**: more variety while you listen (lying on his tummy, a paw cupped behind the ear, headphones, conducting along), after right answers (clapping, fist pump, a little dance, a high five), after wrong ones (an encouraging “oops”, a puzzled look at the sheet music, a cheerful shrug), on breaks (stretching, watering a plant, munching an apple), while waiting and while thinking.

**Improved**
- **Hand-drawn touches around Lauscher**: the little signs next to Lauscher now look like part of the drawing instead of stickers on top. On the start screen and home page, notes float into his ear. While a task plays, ink arcs draw on next to the listening ear. A question gets a drawn question mark. Waiting and happy poses speak for themselves, and the waiting pose now just breathes calmly instead of wobbling.
- **Calmer success feedback**: instead of flying confetti notes, a right answer makes the tapped tile resonate like a plucked string. The stage brightens softly from below and Lauscher gives a short nod. Streaks add a second ring, and streak milestones make the whole stage resonate.
- The start screen bear lands more gently.
- One cheering pose whose proportions did not quite match the others has been removed.

## 0.39.1-beta (Build 55) – 2026-12-10

**Improved**
- **One clear icon language**: every icon in the app now follows the same three rules, so you can tell at a glance what you are looking at:
  - **Categories** (home screen, Knowledge) each have their own drawn motif – Cadences and Solfège no longer show text like “I–V” or “Do”, Scales & Modes no longer borrows the explorer compass.
  - **Exercise types** show what you *do* – listen upwards, downwards or together, sing, play, tap, read, choose freely – with the same picture for the same activity in every category.
  - **Levels** are always a number, and the colour shows the difficulty (sage → peach → lilac), on the level pages and in exams. Rhythm levels no longer use metronome-style pictures.
- **Major or minor as a switch**: Cadences and Solfège no longer list major and minor as separate exercise types. You pick the exercise, then switch between Major and Minor at the top of the level page.
- **Calmer, more even tiles**: all symbol tiles (exercise types, tools, Knowledge) use the full pastel colour with dark icon ink, at one consistent size.
- **New Tools tab icon**: a music stand instead of the old tool shape, and the tuner and drone tools have their own distinct icons (gauge and tuning fork).

## 0.39.0-beta (Build 54) – 2026-12-10

**Added**
- **Learning paths**: guided routes towards a goal, in stages, built from the exercises you already know – *Choir Singer Ready*, *Songs by Ear* and *First Year on an Instrument* to start with. Progress counts automatically (a level is done once it has its checkmark, exams from 80 %, articles once read), including everything you practised before. Choose a path under *Exercises → Learning paths*; the active path then shows up on the home screen with its current stage and next step, in the exercise header and in your account. When a step becomes mastered, a “Next” button takes you straight to the following one. Ending a path keeps your progress, and you can undo it. You can also pick a path right away in the welcome assistant, as an optional extra in the “learning focus” step.

**Fixed**
- **Welcome assistant**: the motto under each language in the language list (“Genauer hinhören.”) now appears in that language instead of English.

## 0.38.1-beta (Build 53) – 2026-12-09

**Improved**
- **Bonus themes, reimagined**: *Concert Hall*, *Analog Studio* and *Sound Cosmos* have been redesigned from the ground up. Instead of decorations stacked on top of the app, each now has its own carefully balanced palette, fine surface textures and signature details that stay out of the way:
  - **Concert Hall**: a warm “matinee” in light mode (ivory paper, bordeaux and champagne gold) and a velvet “gala” evening in dark mode. A soft spotlight falls on the stage while music plays, and a golden glint sweeps across it after a correct answer.
  - **Analog Studio**: brushed aluminium by day, graphite for night sessions, with signal-orange buttons that feel like console keys. The stage glows like a backlit VU meter while music plays.
  - **Sound Cosmos**: a deep starfield with a slow-moving aurora, glass cards and an aurora-tinted stage edge that flows while music plays.
  - Headings, cards, the bottom bar and the active tab pick up each theme’s signature colour, and all text colours meet WCAG AA contrast.
- **Calmer top edge**: the curtain valance (Concert Hall) and walnut strip (Analog Studio) at the top of the screen are gone, so content gets the full height again and the status bar simply follows light/dark mode.
- **New unlock scenes**: unlocking Concert Hall now shows a spotlight finding a golden lyre, Analog Studio a VU meter whose needle swings into the red, and Sound Cosmos a new star appearing in the aurora (still scenes when “reduce motion” is on).
- **Light or dark, just like your device**: Lauscher now follows your system’s light/dark setting by default (not only on the very first launch) and switches along when it changes – in the web app and the native apps. As soon as you pick “Light” or “Dark” under Settings → Appearance, that choice sticks; existing installs keep their current setting.
- **Choose the root for chord exercises**: chord arpeggios, block chords and chord inversions are no longer fixed to C. Tap the “Root C ▾” badge to pick any of the 12 roots or “Random” (a new root after every task). C stays the default; the choice is remembered and travels with shared exercise links and Practice Mixes. Exams keep their own keys per level.
- **Consistent tempo control in chord arpeggios**: like in the other exercises, the tempo is now set via the BPM chip above the exercise, which opens the slider on tap, instead of a slider that was always shown – leaving more room for the stage.
- **Free Play: full scrollable keyboard**: the keyboard in *Tools → Free Play* now spans C2 to C7 and scrolls sideways (swipe, trackpad or scrollbar) instead of showing a fixed 10-key window. Swiping no longer plays stray notes – a tap still sounds right away. The −/+ buttons jump an octave, the label shows the visible range, and chord pads, the computer keyboard and MIDI input bring their notes into view automatically.
- **Level progress you can read**: the “practised” ring next to a level now fills up to show how close you are to the checkmark (instead of always looking 60 % full), and screen readers say what is still missing (e.g. “at least 11 more” or “one more practice day”).
- **Notation progress per key-signature group**: reading with a key signature now counts towards its own progress per group (none, easy, medium, hard, all keys; a single key such as D major counts towards its group). The level rows show the progress of the selected group, and the Key-Signature Sight-Reading cards now show checkmarks too.
- **Fairer first-try rate for melodies**: in the day overview of the practice calendar, a melody with one wrong note out of four now counts as 75 % instead of 0 %. Each note (and each beat in rhythm dictation) is scored on its own.

**Fixed**
- **Practice calendar**: days without practice no longer show the browser’s grey button colour but match the current theme.
- **Melody demo practice run covers the whole melody**: the guided practice run (and the demo before it) for melodies and melody dictation stopped after 4 (or 5) notes, so notes in the second bar were never shown and the run ended with an unanswered note. It now walks through all 4–6 notes, and the “Note n / N” badge and prompt count along.
- **Notation reading counts every note**: in note and chord reading, only the first note of a session used to count towards level progress and the streak, so a checkmark was practically out of reach. Now every note read is one task, and “first try” refers to that note.
- **Symbols & Markings** progress is no longer lost when a key signature was chosen earlier for note reading.
- **Cleaner text layout in all languages**: French texts now use proper narrow non-breaking spaces before : ; ! ? and inside « », numbers stay together with their units and edge arrows stay on their line, and many labels (tiles, segments, tabs, chips) no longer get cut off or wrap awkwardly – accents and Arabic marks included.

## 0.38.0-beta (Build 52) – 2026-12-09

**Added**
- **Tenths in the Custom Interval Trainer**: under *Intervals → Custom Key & Modes* you can now also pick the minor and major 10th (`m10`/`M10`) – a first for the app. The fixed levels stay at unison to major 9th.

**Improved**
- **Swipe through your practice days**: in the day overview (*My Account → tap a calendar day*) you can now swipe sideways to move between days. The day follows your finger and snaps to the previous or next day; the ‹/› buttons still work and now slide too.
- **Custom Interval Trainer: 2 to 8 intervals**: a custom set now holds at most 8 intervals (counter shows e.g. `5/8`, further intervals are dimmed until you deselect one). For the chromatic scale the “Full Scale” range is no longer offered; saved sets with more than 8 intervals fall back to the chosen scale.
- **Intonation Trainer plays the in-tune version**: after a correct “too low” or “too high” answer, the target note is played once more perfectly in tune over the same reference, so you hear the difference right away.

**Fixed**
- **More room for the exercise stage on small phones**: on very short portrait screens (e.g. iPhone SE with Safari bars), the option chips above the exercise now stay on one swipeable line instead of wrapping, so long labels (e.g. Arabic, Ukrainian) no longer squeeze the stage – cadences after a wrong answer now keep 83–96 px instead of 35–49 px.
- **Flat landscape phones**: the compact answer area now really shrinks the docked Lauscher sticker and reference row as intended, so the answer buttons no longer overflow by a few pixels in Arabic (chord arpeggios at 667×300).
- **Steadier exercise layout**: the tilted Lauscher sticker on the stage no longer makes the automatic layout fitting think the stage overflows, so exercises are not compacted more than needed depending on the sticker’s pose.

## 0.37.0-beta (Build 51) – 2026-12-08

**Added**
- **Saved exercises & multi-step Practice Mixes**: save any exercise with all of its current settings directly on your device using the new **Save exercise** button in the Share window (or from a shared exercise link). Under *My Account → Quick Start & Mixes*, you can launch saved exercises individually or connect multiple exercises into custom practice chains—setting either a number of **tasks** (1–30) or a **duration in minutes** (1–30 min) per step, complete with guided transitions, a gentle timer that never cuts off mid-sound, notation-queue support, automatic settings restoration and a completion summary.

**Improved**
- **Cleaner “Share exercise” window**: moved the intro explanation into a compact round info button (`ⓘ`) on the right of the header that expands a thorough guide to both sharing (QR code & direct link, no account or server) and local saving; added the prominent **Save exercise** button in the main accent color at the top, and removed the out-of-place “Save current exercise” button from the Mix editor.
- **Clearer Quick Start & Mixes section**: separated **Practice Mixes** (with multi-step badges, total tasks/minutes and step-by-step overview) from **Saved Exercises**, kept both accessible even when home-screen Quick Start is switched off, and migrated existing custom single-exercise mixes losslessly to both lists while upgrading the three starter mixes to real multi-step chains.
- **Updated developer contact address**: updated the contact email in *About Lauscher* and in the legal notices (Privacy Policy & Terms of Use) to `lauscher-app@proton.me` (Proton Mail).

## 0.36.2-beta (Build 50) – 2026-12-07

**Improved**
- **Consistent demo button placement**: across all 3 Listening Lens cards, fallback demos, practice-run coaches and the rhythm slow-motion lens, secondary actions (Back, Skip, Repeat) now always sit on the start side and primary forward/start actions stay consistently anchored on the trailing side (automatically mirrored in RTL), with “Don’t show automatically” cleanly separated underneath.
- **Full-width stage demos in landscape**: when the Lauscher sticker is docked on the input side in landscape split view, practice-run coaches and the rhythm slow-motion lens now use the full width of the stage instead of reserving empty sticker space.
- **Cleaner “Local & Private” section in My Account**: replaced the bottom privacy footnote with a subtle round info button (`ⓘ`) in the section header that opens a structured info sheet explaining local storage, backup contents, device transfer and backup tips; renamed “Reset Account” to “Reset Profile” across all 10 languages to match “Back Up Profile” and “Load Profile”.
- **Refreshed Home screen quotes (all 10 languages)**: removed redundant duplicates and overly dry acoustics trivia, updated labels (*Quick Start*, *Local & Private*, tappable calendar days), and added 9 new tips highlighting interactive demos, the Intonation Trainer, the “Why?” sound comparison, Singing pitch match, On the Keyboard (MIDI), Notation Symbols, the Rhythm Wheel, gentle refreshers and minimal themes.

## 0.36.1-beta (Build 49) – 2026-12-07

**Improved**
- **More consistent exercise demos**: the practice run keeps a calm white stage until you’ve made it, badges and secondary buttons stand out cleanly on tinted surfaces, and the third demo card is now labelled “Remember · 3 / 3” in all 10 languages.
- **Listening Lens on small phones**: the action buttons always stay visible at the bottom of the card, three-way sound comparisons are shown as a tidy list instead of cramped columns, and in landscape the illustration sits next to the comparisons.

**Fixed**
- **Demos on small screens and in landscape**: the practice-run coach, the rhythm slow-motion timeline and the training-wheels bar no longer get cut off or overflow on compact phones (e.g. iPhone SE with Safari bars) and in flat landscape—buttons wrap instead of disappearing sideways, and play/replay buttons shrink to their icon when space is tight.
- **Training-wheels tip in landscape**: an opened tip now replaces the status line instead of being clipped, and the sticker no longer hides behind the bar.
- **Demo card no longer jumps** right after fading in, and the sing-along hint no longer covers the training-wheels bar.
- **Demo step graphic**: the start circle now shows “1” instead of an overflowing “Start”.

## 0.36.0-beta (Build 48) – 2026-12-07

**Added**
- **Interactive 4-stage exercise demos across all 18 exercise groups**: completely redesigned beginner-friendly tutorials that teach you *how to listen*, not just where to tap—now covering every single exercise in Lauscher, including Intonation, Notation Symbols, Sing Match (microphone) and Active Playing (MIDI / on-screen keyboard):
  - **Stage 1 – Listening Lens**: 3-card interactive intro with dedicated illustrations for each exercise sub-type (such as ascending/descending/harmonic/drone intervals, chord inversions, clefs, groove levels, modes and EQ vs. sine frequencies), clickable contextual audio contrasts you can compare at your own pace, and short listening tricks.
  - **Stage 2 – Hand-in-Hand & Sound Magnifier**: curated crystal-clear practice runs right inside the real exercise stage where you actively tap, play or sing the glowing target yourself—complete with a slow-motion 2-bar timeline for rhythm tapping, live pitch-band guidance (plus a pressure-free “Continue without mic” option) for singing, and full MIDI & on-screen keyboard support.
  - **Stage 3 – Gentle Training Wheels**: seamless transition directly into your first two real tasks with a compact inline stage coach (listening anchor, optional tip/reference and one-line “aha” takeaway), followed by a rotating graduation message once you’re ready to fly solo.
  - Re-opening the **Demo** button anytime restarts the full walkthrough from Stage 1; fully translated across all 10 languages.

**Improved**
- **Cleaner Parent PIN settings & Chords arpeggio headings**: updated the Parent PIN settings sub-view to match the grouped card layout and stacked arpeggio direction titles cleanly across all 10 languages.

## 0.35.3-beta (Build 47) – 2026-12-07

**Added**
- **Practice reminders in profile backups**: exporting your profile now also saves your local practice reminder schedule (active state, weekdays and time). Restoring a backup on a new device brings your reminders right back and stays fully compatible with older backup files.

**Improved**
- **Cleaner “Edit profile” & Parent PIN windows**: both modals now match the grouped white-card design of Settings and Mixer, with soft sage removable chips under the profile dropdowns, a lock-tile intro and live 4-dot progress feedback in the Parent PIN dialog.

**Fixed**
- **Notation → Symbols & Markings heading layout**: the heading now wraps cleanly onto two lines on narrow screens so the inline “Details” toggle stays aligned on the right like everywhere else.
- **Singing → Arpeggio & Register Drill tile**: stacked the `1·3` / `5·8` badge neatly across two rows so it never looks squeezed or clipped in compact or detailed view.
- **Metronome BPM tile alignment**: optically centred both the BPM digits inside the button tile and the “BPM” label beside it.

## 0.35.1-beta (Build 46) – 2026-12-06

**Improved**
- **Cleaner Quick Start exercise rows (My account & Home)**: moved the “Up next” / “Start” badge underneath the exercise title alongside the level details so exercise names have plenty of room and wrap cleanly at word boundaries instead of squeezing mid-word on narrow phone screens.
- **Balanced icon & label centering in the bottom bar**: the icon and text inside the main play/next button are now centred together as one unified group with equal breathing room on both sides, while staying centred in the bar even when the loop button is hidden.

## 0.35.0-beta (Build 45) – 2026-12-06

**Added**
- **Automatic “Up next” quick-start suggestions**: under *My account → Quick Start*, you can now turn Quick Start on or off with a header switch (matching Milestones) and choose between **Automatic** and **Custom Mixes**. In Automatic mode, Lauscher suggests up to 3 exercises marked “Up next” from your categories—prioritizing your chosen learning focus and recently practised areas—and offers up to 3 beginner “Start” exercises right away if no level is mastered yet.

**Improved**
- **Redesigned Quick Start card on the home screen**: replaced the old chip strip with a dedicated grouped white card matching the new clean design—complete with category tiles, exercise level details, “Up next” / “Start” badges (or a play indicator for custom mixes) and a direct “Customize” link to the account tab.

**Fixed**
- **Bottom dock label clipping**: kept letter descenders fully visible while keeping the main action label optically centred in the bottom bar.

## 0.34.0-beta (Build 44) – 2026-12-06

**Added**
- **Personalised, tracking-aware practice reminders**: local reminders in the Android and iOS app now adapt to your actual practice rhythm in Lauscher's warm, pressure-free voice across all 10 languages. If you have already practised today, today's reminder is automatically skipped; upcoming notifications naturally reflect whether you practised yesterday, are on a multi-day streak or took a short break, occasionally highlight your progress (weekly goal, mastered levels, practice days, solved tasks, daily rounds, milestones, refresh-ready levels or tricky pairs), and greet you by name now and then if you set one.
- **Native iOS app foundation & edge-back gesture**: added a Capacitor iOS build setup with a crisp 1024 px app icon, Dynamic Island / notch & home-indicator safe-area handling, and a smooth left-edge swipe-back gesture on iOS.

**Improved**
- **Calmer home focus marker & cleaner Chords list**: replaced loud focus pills on home category cards with a subtle accent dot, soft border tint and a quiet focus legend; in English, Chords arpeggio direction labels now sit cleanly on their own line.
- **Unified Lauschebär stage sticker in singing exercises**: vocal warm-up and pitch-matching exercises now share the same crisp stage sticker presentation and placement.
- **Centred bottom transport bar with uniform vector icons**: the main action button and its label now stay centred horizontally and vertically in the bottom bar (even when the loop button is hidden in Notation or Exams), with crisp monochrome icons aligned vertically to the text.

**Fixed**
- **No more system emojis on iOS action buttons**: replaced the `⏭` symbol on the Solfège “Next Prompt” button, the text arrows in exams and Notation Symbols, and the Unicode media glyphs on the Metronome, Drone and Physics Wave buttons with monochrome vector icons matching Lauscher's design language.

## 0.33.0-beta (Build 43) – 2026-12-06

**Added**
- **Interactive Rhythm Wheel in Knowledge → Rhythm & Meter**: explore 9 beat subdivisions around a steady quarter-note pulse (quarter note, eighth notes, triplet, gallop and reverse gallop, `16th–8th–16th` syncopation, dotted eighth + 16th, Scotch snap and four sixteenths). Tap any pattern to switch seamlessly on the next beat with live notehead highlighting, turn on Auto-Tour to cycle clockwise, adjust the tempo (60 BPM default), mute or keep the centre pulse, and switch between Word Cues (default in German and English), Takadimi (default in all other languages), Counting and Kodály syllables.

**Improved**
- **Cleaner Mixer & updated room reverb defaults**: the volume & sound mixer window now matches the grouped-card style of Settings and Account, with refreshed room reverb defaults for a clearer, more balanced instrument mix.
- **Sharper stage sticker poses**: the Lauschebär sticker on the exercise stage now uses HD artwork with consistent anchor sizes and an unclipped left overhang.

## 0.32.1-beta (Build 42) – 2026-12-06

**Improved**
- **Calmer, compact exercise selection pages**: exercise type and level selection pages now show clean single-line rows by default (tile, title and compact level count) so you can scan categories at a glance without walls of text. Whenever you want the full descriptions, flip the inline “Details” switch in the first section heading (also synced under Settings → Practice & learning aids).

**Fixed**
- **No more white specks around Lauschebär in dark mode**: every mascot pose (standard & metal, small, HD and splash screen) was reviewed on a dark background. Small enclosed gaps that still showed the white background of the original artwork – between arms and body, inside cable and stand loops, behind instruments and the hourglass – are now transparent, while eyes, teeth, sheet music and book pages stay white.

## 0.32.0-beta (Build 41) – 2026-12-06

**Added**
- **Interactive practice calendar & day overview**: tapping any past or current day in “Your practice overview” now opens a dedicated day-overview window (with ‹ / › buttons to step from day to day). See how many tasks you solved, your first-try accuracy, daily highlights (daily round, vocal warm-ups, unlocked milestones), every practised area grouped by category (tap to jump straight back in), and any exams completed that day (tap to open the full audio review). Days with an exam are marked with a subtle dot in the calendar, and rest days show a calm reminder that breaks are part of ear training.

**Improved**
- **Cleaner Knowledge hub & theory modules**: the Knowledge tab now groups Theory, Articles and Instruments into clear thematic white list cards with 40 px pastel tiles, segmented tabs and matching header spacing. Detail articles and category guides use borderless cards, inset contrast boxes, calm sage audio buttons, segmented 2- and 3-way filters and a single unified “Train your ear” card at the bottom.
- **Cleaner Tools hub & all 10 tool views**: the Tools tab groups all 10 tools into three thematic white list cards, and every tool (Metronome, Tuner, Drone, Freeplay, Piano Guide, Fretboard, Circle of Fifths, Capo, Transpose and Nashville) adopts borderless cards, segmented controls, calm audio buttons and unified “Practice directly” footer cards.
- **Cleaner exercise views & consistent bottom dock**: exercises, vocal warm-up and the “Why does it sound like this?” diagnostic sheet now use borderless cards, crisp parameter chips with chevrons, segmented popovers, balanced module proportions across phones, tablets and desktop, and a persistent flush bottom dock with a centred transport cluster and crisp vector icons.
- **Cleaner exam selection, results & history sheet**: category exam pages replace repetitive cards and start buttons with grouped white level lists (tap any level directly to start), segmented exam options, a shared module summary per group and a dedicated “Custom Setup” card for Intervals and Solfège. Exam results feature a calmer borderless hero card, a unified 3-column metric strip, headings above each card and a single grouped audio-review list with 32 px status tiles; the exam history sheet in the account tab matches the same clean list style.
- **Safer “Reset Account” confirmation**: resetting your local account in the account tab now uses the same double-tap-safe two-step confirmation panel with a 2-second countdown delay as “Reset App” in Settings, so an accidental double-tap cancels instead of erasing data.

## 0.31.1-beta (Build 40) – 2026-12-05

**Improved**
- **Cleaner exercise selection pages**: all 10 category pages (both the exercise-type menu and the level pickers) now match the new grouped-card look of the home screen, account tab and settings. Exercise types use grouped white cards with section headings, 40 px rounded-square tiles instead of 56/64 px circles and no grey meta pills; exam entry, “How it works” and the theory reference share one quiet “Exam & Theory” card at the bottom. Level selection pages now render as full-width grouped list rows with calm right-aligned progress markers (check, progress ring, “Start” or “Refresh” chip) and segmented pickers for 2- and 3-way sub-filters.

## 0.31.0-beta (Build 39) – 2026-12-05

**Improved**
- **Cleaner look, step 1**: text now sits optically centred in buttons, pills and rows (balanced Andika font metrics; Chrome, Android & Firefox), the default theme uses a tighter three-step corner scale (8 / 12 / 16 px) with loose fixed radii folded into it, cards use one soft shadow instead of the hard bottom edge, and all 1.5 px outlines are now a uniform 1 px.
- **Calmer home screen**: the mascot and quote bubble now stand freely instead of sitting in an extra card, the quote bubble has more air (evenly rounded, slightly larger text, more space below the header), the quote category is a quiet label and “New thought” a simple text link, “Continue”, the daily round and the “tricky right now” hint share one grouped card with dividers and a single primary button (the daily round row opens with a chevron), and the category tiles drop their chevrons and use shorter descriptions in all 10 languages.
- **Bottom navigation**: on phones in portrait the tab bar now sits flush at the bottom edge instead of floating as a pill and is a little taller, and the active tab is marked with a rounded tile instead of a raised pill.
- **Cleaner “My account” tab**: the profile greeting now stands freely as a speech bubble next to the mascot (mirrored like the home screen, with an “Edit profile” link), section titles sit above the cards, and long explanations moved into one privacy footnote at the bottom. The practice calendar is more compact (monthly summary next to the month, small arrow buttons), the weekly goal shows this week as seven bars with a segmented picker, “Tricky right now” is its own list, and on/off button pairs became switches. Milestones show the progress to the next bonus theme and the three newest milestones, exams show your best result per category, practice mixes are list rows with a play button and a “⋯” menu (share, remove), the colour designer shows its three slots as tiles, and backup/restore/reset is a simple action list. Details – profile editing, the full milestone collection, the full exam history, creating a mix and the colour editor – open in a sheet on top of the account page.
- **Cleaner app settings window**: replaced the three open accordions, nine on/off button pairs and six heavy dark buttons with the same grouped white cards, section headings, switches and segmented pickers used on the home screen and account tab. Learning aids, progress hints and the interval distance aid now sit under “Practice & learning aids”, colour themes use a compact two-column swatch grid (matching the colour designer), and detailed views (MIDI keyboard, tap latency calibration, interval distance aid, language picker, parent PIN and the Android practice reminder) open cleanly as sub-views inside the settings modal with a back button in the header.

## 0.30.1-beta (Build 38) – 2026-12-05

**Improved**
- **Automatic web app updates**: on the web, Lauscher now actively checks for updates on start-up and when returning to the tab, applies a newly cached version automatically once you are idle on the home screen (never interrupting an active exercise, exam or audio session), and briefly shows a small “Updated to version …” notice afterwards.

## 0.30.0-beta (Build 37) – 2026-12-05

**Improved**
- **Much faster web start-up & lighter offline install**: on the web, Lauscher now loads only German and English UI packs on start-up and loads the other 8 languages and the Metal mascot artwork only when you actually use them. The offline Service Worker now installs only the core app shell (~7.6 MB instead of ~29 MB) and caches instrument samples, HD artwork and optional languages on demand by content hash – installing reliably even on slow mobile connections without interrupting open tabs during updates.
- **Hardened web & legal pages**: the public Privacy Policy, Terms of Use and Licenses pages now include the same strict Content-Security-Policy as the app, and the web release publishes only runtime app files.
- **Cleaner, future-proof foundation**: all exercise modes now share a single central registry, note/pitch helpers and HTML escaping are unified, every app script runs in strict mode, and the main playback and category builders are modularised and guarded by 72 automated tests.

**Fixed**
- **Android tuner & microphone interruptions**: when Android interrupts microphone access (e.g. an incoming call or headset switch), the tuner and singing exercises now stop cleanly and release the microphone instead of freezing silently.
- **Android USB & Bluetooth MIDI stability**: closing the app with a connected Bluetooth MIDI instrument no longer blocks the Android UI thread while restoring Local Control, hot-unplugging during MIDI output is thread-safe, and cancelled Bluetooth connections no longer report a false success.
- **Digital pianos with MIDI Clock & Active Sensing**: MIDI 1.0 real-time bytes sent between status and data bytes are now filtered out cleanly in both Web MIDI and Android MIDI, preventing phantom notes and desynchronisation; each Android MIDI output port also tracks its own running status.
- **Local midnight for mastery days & safer profile import**: level mastery (“practised on 2 days”) and refresher intervals now follow local midnight rather than UTC (including across DST changes), and importing a profile backup now saves profile, custom themes and display settings atomically – rolling everything back cleanly if storage is full.

## 0.29.1-beta (Build 36) – 2026-12-05

**Improved**
- **Even spacing on the home screen**: “Voice & Choir” and “Studio & Mixing” now have the same breathing room between their heading and exercise card as “Ear training & Music”, both on phones and wide screens.
- **Smoother singing trace & crisper metronome**: the live pitch trace in the singing exercises caches its theme colours instead of reading styles on every frame, and changing the tempo, time signature or subdivision while the metronome is running cancels stale upcoming clicks cleanly.
- **More resilient instrument audio & fairer soundstage mixes**: a single failed audio sample no longer drops a whole sampled instrument back to the synth fallback, and soundstage mixes shuffle instruments and pan zones evenly.

**Fixed**
- **Explorer Mode respected everywhere**: the Daily Round and “Tricky right now” drills now strictly stay within Explorer Mode's allowed exercises and levels, so hidden modes and advanced levels never slip through.
- **Soundstage exams & long loops**: in Production exams with instant feedback, Soundstage questions now highlight the right and wrong zones, reveal the true position on the stage and lock the buttons after answering. Looping Soundstage mixes also clean up finished audio buses cleanly instead of building up over time.
- **Homework links & practice mixes**: malformed `#mix=` links no longer stall app start-up, homework links keep the chosen time signature, Soundstage level and your note naming preference (`H`/`B`), and practice mixes now save Soundstage levels properly and show the mix title when undoing a deletion.
- **Clean audio, tuner & reminder timing**: leaving an exercise or double-tapping Play while audio is still waking up no longer plays on the home screen or burns two exam replays; stopping the tuner or backgrounding the app during microphone start-up cancels it cleanly; quick weekday taps in local reminder settings no longer overwrite each other; drone and Soundstage room reverb keep working even when all mixer reverb sliders are at 0 %; and “Auto-next” stays in sync with singing exercises.

## 0.29.0-beta (Build 35) – 2026-12-04

**Added**
- **Gentle refreshers for mastered levels**: levels you've mastered now come back after growing breaks – 7, 14, 30, 60 and finally 120 days. When one is due, the daily round opens with a short “Refresher” part instead of the warm-up; get at least 4 of 5 right on the first try and the next break gets longer, otherwise it simply comes back in a week. Your checkmark always stays. On the level tiles a due level shows a lighter, hollow checkmark, and a calm note above the tiles takes you straight to it. Levels you mastered before this update are spread over the next three weeks, so nothing piles up at once.
- **Repeat exams, if you like**: once you pass a category exam with at least 80 %, the exam card asks after 30 days whether you fancy a repeat – then after 90 and 180 days. Passing the repeat earns a small “Repeat passed” badge; if it doesn't go so well, it simply asks again in 30 days. Exams you passed before this update are picked up from your history. Clearing the exam history also clears these reminders.

**Improved**
- **Follows your device from the start**: on first launch (and after a full app reset) Lauscher now uses your system's light or dark mode right away, so the welcome wizard no longer opens bright on a phone set to dark mode. The appearance setting starts on “System”; existing settings stay as they are.

## 0.28.4-beta (Build 34) – 2026-12-04

**Improved**
- **Roomier settings**: on phones the app settings now breathe – even spacing between all options, fine dividing lines between sections and clearer section titles beneath the group labels. The break and reminder time presets sit neatly in one row. In Arabic and Urdu the open/close arrow of each group now points up and down as it should.
- **Calmer hint button**: in the notation symbols exercise the hint button shows a simple line-drawn light bulb in the button's colour instead of a colourful emoji.

## 0.28.3-beta (Build 33) – 2026-12-04

**Fixed**
- **Sound waves back to size**: on the start screen and the first page of the welcome wizard, the little sound waves next to Lauscher's ear were drawn as large as the whole mascot.

## 0.28.2-beta (Build 32) – 2026-12-04

**Improved**
- **Welcome wizard to match the start screen**: the first page (language choice) and the last page (greeting) of the welcome wizard now also show Lauscher large and free instead of the small round badge – listening with sound waves at his ear at the start, cheering at the end.

## 0.28.1-beta (Build 31) – 2026-12-04

**Improved**
- **New start screen**: instead of a small round badge, Lauscher now stands large and free on the start screen – in a sharp listening pose with sound waves at his ear, just like on the home screen. In the Metal look he wears his studded vest or headphones.

**Fixed**
- **Colour designer keeps dark mode**: creating a new custom theme while a dark theme was active switched the app to light colours, although “Dark” was still selected in the settings. A new theme now starts from the dark variant of your current theme.

## 0.28.0-beta (Build 30) – 2026-12-04

**Added**
- **New Metal idle pose**: in the Metal look Lauscher now also stands relaxed in his studded vest, one paw on his hip – one more variation on the home screen, in your account and on the exercise stage.

**Improved**
- **Sharp Metal mascot everywhere**: all Metal poses now come in HD (51 instead of 17), so in the Metal look the large mascot on the home screen, in your account, in the break reminder, the welcome wizard, the daily round and homework links is as crisp as in the standard look.
- **Calmer account cards**: the cards in “My Account” lose their coloured side stripe (green, peach for the exam history, lilac for the colour designer), matching the exercise, tool and knowledge cards. In the bonus themes this also removes the thick grey edge.
- **More colourful metronome & tuner**: the top card of both tools now has the same soft green gradient as the drone, sound lab and fretboard. While the metronome is running or the tuner is listening, it turns peach – just like the drone while it plays.

## 0.27.0-beta (Build 29) – 2026-12-03

**Added**
- **Load a backup right in the welcome wizard**: on a new phone or after reinstalling, the profile page of the welcome wizard now asks “Used Lauscher before?” with a “Load backup” button. Pick your `lauscher-profil-….json` and Lauscher is back exactly as before – name, practice progress, exams, milestones, theme and language – and the rest of the setup is skipped. The confirmation explains that nothing is replaced yet; a wrong file is explained right on the card. All 10 languages.

**Improved**
- **Account header like the home screen**: in “My account” Lauscher now stands freely on the right instead of sitting in a framed square, and your profile greeting appears as his speech bubble on the left (mirrored for Arabic and Urdu). “No score” sits above the text, your unlocked title in the top right corner.
- **Calmer sticker edge in dark themes**: the die-cut edge around the stage sticker is now a soft ivory in dark mode instead of a glaring white halo. In light mode it stays white and gets a hairline outline, so it still looks cut out where it overlaps the white card.

**Fixed**
- **Welcome wizard skipped on first start**: the welcome screen only flashed up for a moment and the app then opened with a plain default profile (no name, piano, light Folk theme) – for example after reinstalling the Android app. The first exercise prepared in the background at start-up no longer saves anything, so the wizard stays open until you finish it or load a backup.
- **Cleaner cut-out on two new mascot poses**: the white gaps inside the trophy handles (cheering with a trophy) and between the guitar stand and the tail (waiting beside the guitar) are now transparent. Large mascot spots now also match the redrawn small poses exactly in size and position.

## 0.26.0-beta (Build 28) – 2026-12-03

**Added**
- **Intonation trainer** (Intervals category): a second tone sounds over a drone – is it flat, in tune or sharp? Five levels from 35 down to 5 cents: unison & octave, then fifths and fourths, just thirds & sixths, and finally chord tones inside a sustained major or minor chord. “In tune” means justly tuned to the reference (third 5:4, fifth 3:2), the way strings, winds and choirs tune against a sustained tone. Pure listening test, no microphone. Uses the tuner’s concert pitch (A4).
- After a mistake, “A/B compare” plays your pick and then the task, and “Hear reference” plays the drone or chord alone. Works with the Daily Round, “Tricky right now”, practice mixes, homework links, level markers and all 10 languages (RTL included).
- **Five new mascot poses**: Lauscher relaxing on a flight case, lying on a cushion with headphones, reading on a case, waiting beside his guitar and cheering with a trophy.
- **Switch the stage sticker on or off**: Settings → Look & colour scheme has a new “Lauscher sticker in exercises” switch. Turned off, the exercise stage stays completely plain (the singing and stereo exercises keep their built-in raccoon). Saved in your profile and included in profile backups.

**Improved**
- **Lauscher out of the box**: on the home screen the raccoon now stands freely on the card instead of sitting in a framed square, and the quote appears as his speech bubble (mirrored for Arabic and Urdu). On the exercise stage he is a small sticker with a white die-cut edge that sits over the card's corner when there is room and tucks into the corner on compact screens – the exercise layout stays exactly the same height.
- **Sharper mascot on large spots**: the home screen, account, break reminder, welcome screens, Daily Round and homework cards now show the raccoon from its original artwork (384 px instead of 168 px), so it no longer looks soft on high-resolution phone screens. All 55 standard poses are now available in HD (72 HD poses in total; 26 older poses were redrawn in high resolution, with the old button eyes updated to the current eye style). The small poses on the exercise stage now come from the same redrawn artwork, so the raccoon looks the same everywhere. The HD poses load in the background after start; the exercise stage keeps the small poses, which are sharp enough at that size. Metal HD poses follow.
- Kid-friendly wording for playing along on an instrument: wherever the app asked to connect "MIDI", it now talks about your keyboard or digital piano ("Switch it on and connect it with a USB cable or Bluetooth", "Play on your keyboard", settings section "Keyboard & Digital Piano"). Only technical browser notes (Web MIDI support, permissions) still mention MIDI. All 10 languages.

**Fixed**
- **Very flat landscape screens** (e.g. iPhone SE sideways at 568×320): after a wrong answer, the “A/B compare” button no longer sticks out of the screen when the “Why?” button is shown too. All three buttons now share the full width.
- **667×300 landscape**: Frequencies, Cadences and Stereo image (level 4) no longer push the last answer row behind the play bar.
- **Clef mix in very flat landscape** (667×300): the clef label above the staff no longer squeezes the status card below its minimum height; the staff gives up a little height instead.
- Grand staff exercises in phone landscape: notes with many ledger lines were cut off at the bottom of the left column. The staff now scales down to fit, after the header has been compacted first.

**Docs**
- README lists the supported browser versions (Safari/iOS 16.2+, Chrome 111+, Firefox 121+; with fallbacks from iOS 15.4).

## 0.25.1-beta (Build 27) – 2026-12-03

**Improved**
- **Knowledge hub and instrument guide tiles**: the coloured top stripes are gone; colour now only shows in the icon tile and follows the learning area, like the exercise and tool cards.
- **Loading a profile backup**: the plain system “Continue?” box is replaced by an in-app dialog in the app’s own style. Before anything is replaced it shows what the backup contains (name, date saved, app version, number of exams and milestones) and warns when the file comes from a newer Lauscher version. Cancel, ✕, Escape, Android “Back” or tapping outside close it without changing anything (all 10 languages, RTL).
- **Shorter confirmation after loading**: a compact “✓ Profile loaded” toast instead of a four-line message plus a duplicate status box.

**Fixed**
- **Profile import is now all-or-nothing**: the backup is fully checked first and only then saved in one step. If saving fails (storage full or blocked), the previous profile, settings and display stay exactly as they were – no more half-imported state.
- **Clear messages for unusable files**: empty files, files that are not Lauscher backups, oversized files and read errors each get their own short explanation; files saved with a UTF-8 byte order mark (e.g. after editing on Windows) now load.
- **Backup reliability**: every backup is re-checked as loadable before it is saved or shared, double taps no longer start a second save or share sheet, and a freshly loaded profile is mirrored immediately in the Android app.

## 0.25.0-beta (Build 26) – 2026-12-03

**Added**
- **“Why does it sound like that?” after mistakes**: after a wrong answer in Intervals, Chords, Scales & Modes or Cadences, a new “Why?” button next to A/B compare opens a side-by-side view of the target and your pick – character, mnemonic or structure, frequency ratio for harmonic intervals, the scale degree’s feel for cadences, and a listening example for each, taken from the Knowledge hub. The exercise stays open; a link leads to the full chapter and back to the same task (hidden during the Daily Round). The button shares the existing row, so exercises get no taller.
- **“Now train your ear ▶”**: knowledge chapters and articles end with a card that opens the matching exercise category; Piano Guide, Drone and Nashville get the “Continue practicing” row known from Free Play and Fretboard. Explorer mode hides categories it does not offer.
- **“Ambient” theme**: a fifth standard theme in calm, neutral greys with a quiet blue accent, in light and dark, available from day one (also as a template in the colour designer). Text and status colours meet WCAG AA (≥ 4.5:1) on every surface.

**Improved**
- **Softer primary buttons in dark mode**: Folk, Classical and Jazz now use their accent colour instead of bright white for “Play” and other primary buttons; Metal uses a slightly dimmed steel white. Less glare in the dark, contrast stays ≥ 9:1.
- **Calmer cards, colours by learning area**: the coloured side and bottom stripes on category, tool and exam cards are gone. Colour now only shows in the icon tile and follows the learning area: green for harmony (Chords, Cadences, Scales & Modes, Metronome/Tuner/Drone), warm for melody & voice (Intervals, Solfège, Melodies, Warm-up, instruments), blue for rhythm, reading & studio (Rhythm, Notation, Production, theory helpers).
- **Tools subtitle**: now reads “Practice & tuning, instruments, theory helpers” instead of listing four individual tools (all 10 languages).

**Fixed**
- **Home screen daily-round row**: the weekly-goal status (“Week: 2/3”) now comes first in the subtitle, so it is no longer cut off on narrow phones (it was hidden at 360 px width in most languages).
- **Root Pad intervals on small screens**: the two volume sliders now stay side by side on narrow phones (≤ 350 px) and, in very flat landscape windows, shrink to a single compact row. After a wrong answer the stage keeps its status line instead of collapsing to a thin strip (e.g. 320×568 in Ukrainian, 568×320 landscape).
- **Exercise header in very flat landscape windows** (e.g. 568×320): when space is at its tightest, the exercise title and target badge now share one line and the option chips stay in a single row you can swipe sideways instead of wrapping onto two or three lines. The stage keeps its status line in every language (Arabic was squeezed to a 14 px strip in Root Pad intervals after a wrong answer).

## 0.24.1-beta (Build 25) – 2026-12-02

**Improved**
- **Solfège auto-advance pacing**: added a calmer pause after the tonic resolution chord fades out, so consecutive Solfège tasks no longer feel rushed.
- **Local practice reminders (Android app)**:
  - Replaced the native OS clock dialog with an in-app time stepper (hours & 5-minute steps plus quick presets `08:00`, `12:30`, `17:30`, `18:30`, `20:00`) matching Lauscher’s design language and themes.
  - Added an optional reminder setup step right in the first-run onboarding (Android app only; hidden in the web version; permission is only requested if you choose to enable reminders).
  - Varied reminder messages across weekdays and subtly tailored them to your current practice topic, tricky pair or weekly goal (100% local, refreshed silently on app launch/background).
- **Home screen quotes**: removed a duplicate chord-progression quote, updated the theme-count tip, and added 10 new quotes covering the Daily Round, Practice Overview, Tricky Right Now drills, Weekly Goal, Drone, Piano Guide, Transposing Instruments, Knowledge Search and Soundstage (all 10 languages).

## 0.24.0-beta (Build 24) – 2026-12-02

**Added**
- **Practice overview** in your account: a calm month calendar of your practice days (darker dots on days with more solved tasks, browse back up to 12 months, week start and layout follow your language incl. RTL).
- **“Tricky right now”**: the app notices which pairs you currently mix up more often (e.g. major ↔ minor sixth, 1st ↔ 2nd inversion) and offers a short **comparison drill** – 8 tasks in which the two answers come up more often, on the lowest level that contains both. Shown as a quiet line under “Continue” on the home screen (only for a clear candidate) and as a list of up to 3 pairs in your account. Works in intervals, chords, inversions, cadences, solfège, modes, meter, frequencies and EQ; never in exams.
- **Level markers** on exercise tiles: a small dot once you have solved a level, a check mark when it sits firmly: at least 20 solved tasks on at least 2 different days and 17 of the last 20 right on the first try (85 %). The check mark stays until the rate drops below 15 of 20 (75 %), so one off day does not take it away. Per section, the first level after your highest mastered one is tagged **“Up next”**; without a mastered level the beginner tag keeps guiding.
- **Daily round** on the home screen: a guided 3, 5 or 10 minute session (6, 12 or 21 tasks) built from your own progress in up to three parts – **Warm-up** (a level that went well recently), **Fine-tuning** (your current mix-up pair as a comparison drill, otherwise your weakest recent level) and **Something new** (the next level that is not yet mastered in your training focus, preferring exercises you have not practised for a week and rotating daily; later exercises of a category unlock only after the earlier ones). The start dialog previews the plan and lets you pick the length. During the round “Auto-advance” is on, listen-only is hidden, the header shows the part and task count, and a short walkthrough appears before a mechanic you have not seen yet; afterwards all exercise settings and your “Continue with …” progress are restored exactly. The closing summary shows the number of trained sounds, up to two highlights (newly mastered level, a sound that was tricky at first and solid at the end, a part without a single miss) and your week as dots – no percentages. Leaving early ends the round quietly (with a short summary after at least 3 tasks). Intervals, chords, inversions, cadences, solfège, modes, meter, rhythm dictation, frequencies and EQ take part; never during exams.
- **Flexible weekly goal** in your account overview: optionally pick how many days per week you want to practise (Off / 2 / 3 / 4 / 5 / 7, week start follows your language) with calm dot progress, a positive status in the daily-round summary and a quiet hint in the home daily-round row (hidden when “Progress hints” is off) — rest days are fine, with no streak penalties.
- **Local practice reminders (Android app)**: choose weekdays and a time in App Settings to receive gentle, 100% local reminders on your device (no cloud or push service; permission is requested only when you switch reminders on; hidden in the web version).
- New setting **“Progress hints”** (on by default) hides these hints and markers for everyone who prefers practising without them.

**Changed**
- Home screen: the floating “Continue” button, which covered category cards while scrolling, is now a “Continue with …” row inside the welcome card. It names the exercise and level you will continue with; before your first exercise it reads “Your first step” and starts level 1 of your first training focus (all-round: ascending intervals).
- Home screen: the header title shows the brand name “Lauscher” again instead of “Exercises” (the bottom tab keeps its label).
- Account tab: the profile form (name, role, instruments, focus, title) now sits in a collapsible “Edit Profile” section inside the compact profile card (open by default only before your first exercise if no name is set), bringing your Practice overview and Milestones straight to the top ahead of Exam history, Practice mixes, Colour designer and Local & Private.
- Brand typography: removed the automatic italic wrapping of the word “Lauscher” so titles and copy stay clean without layout glitches.
- Knowledge Hub (Theory & Instruments): icon tiles now use the same rounded-square shape as the rest of the app instead of circles.
- About window: refreshed app description in all 10 languages (covers ear training & theory topics, exams, knowledge hub and tools), cycled link icon colours evenly through sage, peach and lilac, hid the “Support Lauscher” link for now, and renamed the links heading to “Contact & Legal”.
- Profile backups now include practice-day counts, confusion pairs, per-level progress stats and your weekly goal; older backups without these fields keep your current values on import.

## 0.23.0-beta (Build 23) – 2026-12-02

**Added**
- **New Drone & Reference Tone tool** (`Tools → Drone & Reference Tone`) in all 10 languages:
  - Continuous offline practice drone with 12 chromatic root notes, octaves 2–5, four voicings (`Root`, `Root + pure 3:2 Fifth`, `Root + Octave`, `Full 1 + 5 + 8`), four timbres (`Strings`, `Tanpura`, `Organ`, `Pure Sine`), synced A4 concert-pitch stepper (`415–466 Hz`) with live Hz readout, and smooth volume control.
  - Breathing hero card with live status, note & Hz readout, octave stepper, and a **target-note pad**: tap any interval from `1` to `8` above the drone to hear it on the piano, then sing or play it against the drone. The A4 setting is shared with the Tuner.
- **New Transposing Instruments tool** (`Tools → Transposing Instruments`) in all 10 languages:
  - Two-way concert-key ↔ written-key converter for 9 wind & orchestra instruments (`B♭ Trumpet`, `B♭ Clarinet`, `B♭ Tenor Sax`, `E♭ Alto Sax`, `E♭ Baritone Sax`, `French Horn in F`, `English Horn in F`, `A Clarinet`, `Alto Flute in G`) in major and minor, with instrument and key pickers as tiles (pick the key as concert or written), playable diatonic chords, a 12-note single-pitch converter with audio reference, and a quick key-signature cheat sheet.
- **New Piano Guide tool** (`Tools → Piano Guide`) in all 10 languages — the keyboard counterpart to the Guitar Fretboard:
  - Interactive 29-key piano (`C3`–`E5`) with **Chords & Inversions** (all 24 chord types, root position through 3rd inversion, slash-chord notation, right-hand fingering, block-chord & arpeggio playback, and Notes / Degrees / Fingers key labels), **Scales & Modes** (14 scales & modes with characteristic-note highlights, step formula, ascending/descending & backing-chord playback), and a live **Reverse Chord Finder** that detects chords and inversions as you tap keys, shows a mini staff, and opens any match in the Chords tab with one tap. Same tab → stage → instrument → parameters layout as the Guitar Fretboard.
- **Tools tab grouped** into `Practice & Tuning` (Metronome, Tuner, Drone), `Instruments` (Free Play, Piano Guide, Guitar Fretboard) and `Theory & Converters` (Circle of Fifths, Capo, Transposing, Nashville).

**Improved**
- **Solfège resolutions sound more natural**: the run back to the tonic is now played legato with gentle phrasing (slightly accented start, softer passing notes, a small ritardando before the final Do) and a soft tonic chord underneath the final note. Notes are scheduled on the audio clock instead of timers, so the rhythm no longer wobbles. The walkthrough demo now uses the same resolution (it previously ignored the rhythm and played evenly spaced notes).
- **Faster exercise walkthrough demos**: the first sound now starts about one second sooner after tapping "Show me once", and "Try it myself" starts the exercise sooner, so the app no longer feels stuck.
- **Simpler hearing-protection note** at the top of the Production category, without technical jargon.

**Fixed**
- **Android: onboarding skipped after reinstalling**: besides cloud backup, device-to-device transfer and manufacturer restore are now excluded as well, so old settings can no longer come back after an app reset and reinstall.

## 0.22.0-beta (Build 22) – 2026-12-02

**Added**
- **New Production & Mixing knowledge module** (`Theory → Production & Mixing`) in all 10 languages, also fixing the previously broken link from the "Core, Edge & Air" article:
  - Interactive 9-band frequency map (`63 Hz` to `12 kHz`) with A/B pink-noise EQ demos and pure reference tones, EQ filter shapes (low-cut, high-cut, wide vs. narrow Q, mid cut), stereo vs. mono & pan-sweep audio demos, front-to-back depth (dry vs. reverb), dynamics/compression/headroom, and monitoring & ear care.
- **New Melody, Phrasing & Song Form knowledge module** (`Theory → Melody & Song Form`) in all 10 languages:
  - Covers steps, leaps & melodic contours, motifs, rhythmic variation & sequences, question-and-answer phrasing, chord tones vs. passing tones & appoggiaturas (with 9 playable listening demos), the 6 core song-form sections (Intro, Verse, Pre-Chorus, Chorus, Bridge, Outro) plus Verse–Chorus and AABA forms, and a 4-step dictation compass.
- **Knowledge Hub Search**: search across all 16 theory modules, 15 articles, and 8 instrument guides in the current language with instant highlighted snippets, diacritic-insensitive matching, and Explorer Mode filtering.
- **Direct Theory links in all exercise categories**: all 10 exercise categories (`Intervals`, `Chords`, `Cadences`, `Solfège`, `Melody`, `Modes`, `Rhythm`, `Notation`, `Voice`, `Production`) now show a direct button to their matching theory guide in both the category footer and their "How It Works" page.

## 0.21.4-beta (Build 21) – 2026-12-01

**Added**
- **New Chords knowledge module** (`Theory → Chords`) in all 10 languages, also linked directly from the Chords exercise category and help page:
  - Covers stacking thirds (major vs. minor), a filterable 18-chord encyclopedia (all 15 exercise chord types plus Power Chord `5`, Major `6` and `add9`) with full-chord and ascending/descending arpeggio audio demos, inversions & slash chords (including a descending bass walkdown), interactive clickable diatonic scale chords in major and natural minor, extensions (`9`, `11`, `13`) & voice-leading comparisons, a lead-sheet symbol cheat sheet, and a 4-step ear-training compass.
- **4 new Knowledge articles** in all 10 languages, each with listening examples:
  - "Why Do My Mistakes Keep Coming Back?" explains how the app repeats confused answers at growing intervals and keeps weak-spot weights across sessions.
  - "Why Does Dorian Sound Like Santana?" shows how to recognise modes by their characteristic note, with a characteristic-turn button, a drone vamp and side-by-side scales for the most confused pairs.
  - "Core, Edge & Air" maps studio words to frequency bands, with a sine sweep and pink-noise EQ chips for every band from the production exercises.
  - "Why Is the Piano Deliberately Out of Tune?" covers pure intervals, the Pythagorean comma, equal temperament and what the tuner's Sweetened, Railsback and reference-pitch settings do. It links straight to the tuner.

## 0.21.3-beta (Build 20) – 2026-12-01

**Improved**
- The Metal theme mascot has 5 new poses (50 in total): two new celebrations (throwing the horns while dancing and jumping for joy) and three new puzzled looks over a sheet of music, so correct answers and questions show more variety.

**Fixed**
- **Chromatic Tuner on small phones**: in landscape the start button is no longer cut off on very flat screens (such as an iPhone in Safari with its toolbars showing), and in portrait the note bubble no longer overlaps the spectrum strip with guitar strings or in strobe mode. The tuner card now compacts step by step and only scrolls on very small windows.
- The tuner's idle spectrum now updates its string and octave markers when you switch instruments and stays sharp after being hidden and shown again.

## 0.21.2-beta (Build 19) – 2026-12-01

**Improved**
- The Metal theme mascot has 12 new poses (45 in total): leaning on an amp stack, sitting on a flight case, napping on a beanbag or a backstage couch, leaning on a crowd barrier, thinking through riffs at the amp and more, so idle, waiting, question, thinking and break moments show more variety.
- **Chromatic Tuner in phone landscape**: a new two-column layout puts the needle gauge at full readable size on the left and instrument, temperament and reference-tone controls on the right, with dropdowns opening downwards.
- **Responsive layouts across screen shapes**: exercises now switch to the two-column layout on narrow landscape phones (from 480 px wide) as well as wide, flat laptops, add a dedicated compact reserve for narrow split-screen windows, and make better use of screen space on portrait tablets.
- **Landscape home, onboarding and App Settings**: the home screen avoids floating-button overlap in landscape, onboarding arranges language and setup choices in columns, and App Settings group options into collapsible accordions that start collapsed on flat landscape screens.
- **On-screen MIDI keyboard on small phones**: dense multi-octave keyboards keep keys comfortably wide to tap, scroll horizontally, and automatically center on the target notes.
- **Accessibility & compatibility**: expanded touch hit areas to at least 44 × 44 px for compact exercise controls, refined right-to-left (Arabic) and long-label (Ukrainian) spacing, and added fallbacks for older browsers without container queries or `color-mix()` (such as iOS 15).

**Fixed**
- Fixed wrong-answer feedback banners pushing answer tiles out of bounds in landscape exercises; feedback now docks neatly under the stage in the left column and moves back in portrait.
- Fixed vertical overflow on low-height portrait screens (for example with Ukrainian melodies, pinned tempo popovers or feedback banners) and prevented keyboards on ultra-flat landscape phones from touching the bottom transport bar.

## 0.21.1-beta (Build 18) – 2026-12-01

**Improved**
- **Soundstage & Panorama** now has its own tailored interactive demo ("Demo" button) across all 4 levels: it spotlights the target instrument and semicircle soundstage, plays one clean pass of the multi-track mix, highlights the matching stereo zone (or moves the slider / maps all 3 instruments step by step), and plays a solo confirmation so you immediately hear the instrument in its stereo position.
- Updated the Production "How It Works" guide across all 10 languages to cover all 3 studio modules (Sine Frequencies, Pink Noise EQ, and Soundstage & Panorama across all 4 levels, including headphones tip, L / R check, Solo / Full Mix comparison, and Category Exam).
- Soundstage stage layout on mobile now uses the full card width and shows the target instrument name directly without truncation, with clear status and feedback text right on the stage.

**Fixed**
- Fixed Soundstage & Panorama answer tiles shrinking into narrow pills after answering when the compact fit layout kicked in; tiles now keep their standard full-width tile design before and after answering.
- Fixed the Soundstage central stage intermittently reverting to "Ready" or showing the corner mascot on state changes, and stopped irrelevant A/B cadence buttons from appearing after an answer.
- Fixed automatic advancing after a correct Soundstage answer not always triggering when the active loop cycle ended during the reveal pause.

## 0.21.0-beta (Build 17) – 2026-12-01

**Added**
- New **Soundstage & Panorama** exercise under Production (`js/soundstage.js`): train stereo panning inside full, transposable 2-bar band arrangements (Soul / Funk, Acoustic Pop, Jazz / Bossa, Chamber Pop) across 4 difficulty levels — 5 zones, 7 nuanced zones, a continuous stereo slider (±15% tolerance) and mapping 3 instruments at once. Includes an interactive semicircular soundstage reveal showing all instruments in the mix, a Solo / Full Mix A/B comparison toggle, a quick L / R headphone check, automatic loop playback, and a new Production exam level.
- Two new soundstage milestones (**Stereo Compass** and **Stage Architect**, unlocking the **Mix Architect** profile title), bringing the collection to 50 local milestones and 20 titles.

**Improved**
- Updated Production home card subtitle and exercise labels to clearly reflect frequencies, pink-noise EQ and soundstage panning.

## 0.20.0-beta (Build 16) – 2026-12-01

**Added**
- Expanded the local milestones system from 20 to 48 milestones across 5 groups (Explorer, Ear & Harmony, Notation & Active, Exams, Habit) with 19 unlockable profile titles, covering chord inversions, minor cadences, church modes, melodies, solfège, production, grand staff, chord sight-reading, odd meters, sing-back, active playing, mistake comebacks, strict exams and long-term practice totals. Existing progress and exam history are credited retroactively.
- Two new unlockable signature bonus themes: **Analog Studio** (unlocked at 20 milestones, light and dark, with walnut accents, VU meter glow and an animated VU reveal) and **Sound Cosmos** (unlocked at 32 milestones, starlit night theme with drifting aurora light and a polar star reveal), each with its own unlock jingle.

**Improved**
- Milestones overview in My Account now includes an "Almost there" preview of your closest open goals, group counters on every filter pill, an Open / Unlocked status filter and combined toasts when multiple milestones unlock at once.
- Refined the **Concert Hall** bonus theme with warmer ivory, champagne gold, ruby velvet and emerald tones in both light and dark modes, and removed the misplaced accent lines beneath section headings in Concert Hall and Midnight Jazz on mobile.
- Softened the shadow of the floating "Continue" button on the home screen across all themes so it matches its pill shape cleanly without a hard bottom edge.

## 0.19.0-beta (Build 15) – 2026-11-30

**Added**
- Solfège & scale degrees reference now covers minor as well: a major/minor switch shows all 7 minor degrees (Do – Re – Me – Fa – Sol – Le – Te, Do-based as in the solfège exercises) with character, resolution path and audio examples over a minor cadence (i – VI – iv – V).

**Improved**
- Interval exercises with the distance help (keys, frets or semitones) in portrait: with many answer tiles the stage no longer shrinks the mini keyboard or fretboard until it becomes unreadable; the header and tiles are compacted a bit more instead.
- The streak indicator ("✦ n in a row") now sits compactly in the top bar during exercises instead of on the stage; milestone notices hide again after a few seconds.
- Solfège learning help: with learning helps on, the piano shows scale degree numbers above the syllables, highlights "Do" as the anchor and marks a wrong key with an arrow pointing towards the right tone.
- Single sounds (chords and harmonic intervals) no longer show a "Bar 1" heading above the notation.
- Vocal warm-up in phone landscape: new layout with a compact control panel on the left (header, keyboard, semitone buttons, transport bar) and the stage at full height on the right. Breath circle, siren curve and hints no longer get cut off, even with Safari's toolbars showing.
- Sing-back exercises ("Hit the interval", "Hit the degree") in phone landscape: the stage with the singing trace now uses the full height on the left, the exercise header moves above the microphone pad on the right.
- Grand staff exercises in phone landscape: the barely visible stage strip is gone, the grand staff uses the whole left column instead.
- Modes & scales reference: the step formula of each mode now always sits on one line below its heading.
- Expression marks & symbols reference: the number next to each group heading is now labelled ("Terms: 15").

**Fixed**
- The grand staff exercise header showed "Level 5 (undefined)" and the wrong level names; it now shows the grand staff level names.

## 0.18.0-beta (Build 14) – 2026-11-28

**Added**
- Interval distance help for beginners and kids: interval answer tiles can show the distance in semitones, piano keys or guitar frets with a proportional step bar, and after answering a mini keyboard or mini fretboard on the stage shows the interval. Selectable in App Settings and via a chip in the exercise header; active automatically in Explorer Mode (keys or frets depending on your instruments), always off in exams.
- Learning helps in exercises: tone colours and keys for chords, signposts for cadences, pulse dots for meters and direction tips in solfège. One switch in App Settings plus a header chip; active automatically in Explorer Mode, always off in exams.
- 16 new home screen quotes, including tips on the new distance and learning helps.

**Improved**
- Exercise stage on phones: the mascot is docked in a corner in portrait and moves to the right input panel in landscape, leaving more room for the task. In landscape the interval visual and the note-reading keyboard use the full available height.

**Removed**
- The piano welcome melody on the final onboarding step is switched off for now; it sounded too synthetic.

## 0.17.0-beta (Build 13) – 2026-11-27

**Added**
- Account role selector in My Account (self-learner, student, teacher, parent/family, band/choir). Sharing and homework texts follow the role: teachers "share as homework", everyone else "shares an exercise", and students and teachers see incoming links as "Your homework".
- A short piano welcome melody plays on the final onboarding greeting step.

**Improved**
- Landscape layout reworked: desktops and tablets keep the familiar single-column focus layout (centered, max. 720 px) for exercises and warm-up, while short landscape phones (≤ 540 px height) switch to a compact two-column split with a centered transport bar at the bottom. The floating sing-along hint no longer covers the play bar.

**Changed**
- Explorer Mode hides and blocks the Metal theme (settings, color designer template and profile import); switching Explorer Mode on while Metal is active falls back to a friendly theme.
- The "Instruments / roles" field is now just "Instruments"; the My Account header no longer mentions the removed timer.
- Refined app icon: the ear is slightly wider and the coral inner shape a bit smaller with a more even dark rim, so it stays clear at small sizes. The icon now comes from a vector master (`design/app-icon.svg`, plus `design/app-icon-small.svg` for favicons); all web, PWA and Apple icons were regenerated from it.

## 0.16.0-beta (Build 12) – 2026-11-27

**Added**
- Explorer Mode for kids and music beginners (`js/explorer.js`), selectable during onboarding and in App Settings: hides advanced areas (Studio/EQ, church modes, Nashville, Capo, Circle of Fifths, advanced theory articles and higher exercise levels), keeps cadences (levels 1–2) and approachable stages across all core categories, switches exams to gentle 10-question instant-feedback runs, and adds an optional 4-digit parent/teacher PIN (stored locally as a salted hash) that protects turning off Explorer Mode and triggering an app reset. Homework links always stay unrestricted.
- Full landscape support across tablets, desktops and smartphones (removed the portrait lock in the web app, PWA manifest and Android build). In landscape, `.app-shell` expands up to 1120 px with a two-column piano-stand layout for exercises (task/staff and mascot stage on the left, answers/keyboard and play dock on the right) and vocal warm-up, wider piano/fretboard views, multi-column category/tool grids, and comfortable reading widths for knowledge articles.
- Shareable homework links & offline QR codes (`js/homework.js`): teachers can share any active exercise (top-bar QR button) or saved practice mix as a serverless `#hw=…` link (short `#mix=mode:level` also supported) with a locally rendered SVG QR code. Students opening a link get a friendly start card ("Your homework") with one-tap launch and an option to save it as a practice mix.

**Improved**
- Streamlined onboarding: removed the separate theme-selection step (themes live in App Settings) and moved the beginner tour prompt to the top of the learning-focus step so newcomers notice it right away.
- Active exams are now saved in `sessionStorage` after each question, so an accidental page reload or pull-to-refresh restores the running exam instead of losing progress.
- Smarter review of mistakes: when you mix two answers up (e.g. minor and major sixth), both come back, so you practise telling them apart. A missed item returns soon and then at growing intervals, and items you mix up repeatedly need one more correct answer before they count as learned.
- Lauscher now remembers across restarts which items you recently found difficult and picks them a little more often when practising. This stays on your device, fades after a few days, is included in the profile backup and is never used in exams.
- Cadences (major and minor), rhythm meter, production frequencies and EQ in noise now also bring back what you mixed up: a missed chord degree, time signature or frequency band returns a few exercises later, as it already did for intervals, chords, modes, solfège and note reading.

**Fixed**
- Notation symbols: a missed term no longer comes back sooner than intended, and getting it right on a second try no longer counts as knowing it.
- Minor solfège: a missed degree can no longer be repeated in the very next exercise.
- Exams no longer count toward the practice review, so missed items don't all return at once after an exam.

**Changed**
- Privacy policy updated for Explorer Mode (PIN stored only as a hash), the temporary exam state in `sessionStorage`, device-specific MIDI settings, and homework links/QR codes (data only in the `#` fragment, never sent to a server).

## 0.15.0-beta (Build 11) – 2026-11-27

**Fixed**
- Light custom themes no longer crash when they are applied.
- The "Expression marks & symbols" buttons in the knowledge hub and the practice link from there open the right pages again.
- MIDI note names follow German H/B notation when it is selected; milestone texts follow the app language.
- A full app reset also clears MIDI and tap-latency settings and practice settings, and the welcome screen stays pending after a restart.
- Profile import rejects files that are not Lauscher backups and asks before overwriting the current profile.
- Auto-advance and the cadence A/B compare no longer fire late after skipping or leaving an exercise.
- Leaving the tuner or a sing-back exercise while the microphone is still starting no longer leaves it running; the screen wake lock is released.
- Going to the background also stops listen-only mode, Nashville playback and tutorial demos.
- The beginner preset from onboarding is kept as practice progress.
- The MIDI scale exam recognizes the played octave even when the first note is missed.
- Hardened imported profile backups: exam review snapshots are now structurally validated, so a manipulated backup can no longer inject markup into the exam review (e.g. via an unknown notation symbol key).
- Custom themes only apply safe colour values; the startup script ignores anything like `url(…)` from manipulated storage.
- Android MIDI: after sending Local Control On (`CC 122 = 127`) on exit, the app now waits briefly (USB 40 ms, Bluetooth LE 300 ms) before closing the ports, so the restore command is not lost and the keyboard no longer stays silent.
- Tuner: the microphone now runs in the app's main audio context (like the sing-back exercises) instead of opening a second `AudioContext`, which iOS only allows a few of at a time.
- Fixed a layout resize-oscillation glitch in "Play Intervals" (and other MIDI play exercises) on mobile/app viewports caused by animated height/padding transitions on `.bar-card` interacting with `fitExerciseLayout()` and `ResizeObserver`.

**Accessibility**
- Screen readers now announce "Correct" / "Not quite" with the chosen answer (polite live region), and answer tiles show ✓ / ✗ in addition to color.
- Pinch-zoom is allowed again (removed `user-scalable=no`). Double-tap zoom stays off, and keyboards and tap pads block pinch so two-finger chords don't zoom. Text fields use at least 16 px on touch devices so iOS doesn't zoom in on focus.
- Dialogs (Settings, Volume, About, Break, Theme unlock) move focus into the dialog, lock the background (`inert`), close with Escape and return focus afterwards.
- Custom dropdowns work with the keyboard (arrow keys, Home/End, Escape) and keep focus when they redraw.
- Space only triggers metronome, warm-up and rhythm-tap shortcuts when no button or dropdown has keyboard focus.
- Notation symbol search keeps the input (focus, cursor, on-screen keyboard) and only redraws the results.
- Unlabeled black keys get screen-reader names; text in knowledge articles can be selected and copied; the settings button tooltip is correct again.
- Secondary text (`--raccoon-muted`) and status colors used as text now reach at least 4.5:1 contrast in all built-in themes (separate `--status-*-text` tokens; fills unchanged).
- Small buttons get a 44 × 44 px tap area on touch devices without changing the layout.
- Deleting a practice mix or a custom theme can be undone from the toast; account and app reset keep their two-step confirmation.

**Changed**
- Theme selection lives only in App Settings → "Look & Color Scheme". The account tab keeps the "Color Studio" for creating and editing up to 3 custom themes, with a shortcut to the theme selection.

**Improved**
- Faster start and less memory: instrument samples (~12 MB) load in the background without blocking the start and are freed from memory after decoding; knowledge texts in other languages load only when needed.
- Updates of the web app no longer re-download all samples: the service worker keeps samples in their own cache and only fetches changed files.
- The Tools tab now shows a metronome icon instead of eighth notes.
- Removed the Mindful Session Timer from the account tab.
- Safety net for development: the project check now flags calls to undeclared functions and lookups of missing element IDs, the logic tests cover every exercise mode from the app's own catalogs, and the web deployment only goes live when the check passes.
- Added a Content-Security-Policy: the app may only load its own files, which enforces the "no network requests" promise in the browser.
- Profiles now carry a schema version with step-by-step migration; custom themes are stored once in the profile (the theme storage is only a render cache for the startup script).
- Code hygiene: merged the duplicated tuner styles (same look, about 100 lines less), removed unused tool-preview styles, enabled strict mode in six smaller modules, and the project check now also reports accidental implicit globals.
- README brought up to date (native WebAudio engine, Tools tab, MIDI, sing-back exercises, i18n layout, PWA, deployment).
- MIDI settings: added a short tip on what to do if the instrument stays silent after a crash or an unplugged cable.
- Stabilized the on-screen keyboard in "Play Intervals", "Play Scales & Modes" and "Play Chords" using natural C/F-anchored 12-key blocks with window hysteresis, so the keyboard stays steady while the root note moves naturally across the keys instead of sticking to the edge.
- Kept the note-duration symbols `(♪, ♩, ♩., 𝅗𝅥)` together on one line in the Melodies "Full Dictation" card across all 10 languages.
- Active MIDI play exams: added separate "Active Playing (MIDI / Keyboard)" exam levels to Intervals (3 levels), Chords (4 levels incl. inversions and 7th chords), and Scales & Modes (3 levels with full scale play-through, partial per-step scoring, step-by-step error breakdown, and audio review), kept cleanly separated from listening exams.
- Multi-level Grand Staff (`notation-grand`) training expanded to 5 progressive piano levels: single notes (5 lines), extended single notes (±2 ledgers & accidentals), two-hand dyads (1 bass + 1 treble simultaneously), 3–4-note piano chord voicings split across both hands, and mixed sight-reading master level with live notehead highlighting via MIDI.
- Compact MIDI reading mode: when a MIDI keyboard is connected during sight-reading, the on-screen keyboard collapses behind a one-tap toggle to give the Grand Staff significantly more vertical space on phones and tablets.
- Unified the exercise on-screen keyboards (MIDI play exercises, Sight-Reading, Solfège, Melodies) with the Free Play keyboard design language: equal key widths across all white and black keys, no narrow greyed-out outer frame keys, subtle C-key octave orientation, and peach root-note highlighting in both light and dark themes.
- MIDI in Firefox & Web MIDI: avoid redundant `onstatechange` loops when ports open, explicitly open input/output ports (for reliable notes & `CC 122`), watch the browser's MIDI permission state (`navigator.permissions`) so granting Firefox's site-permission add-on connects automatically without losing the enabled setting, add gentle device re-checking when waiting for a keyboard (plus on window focus and opening Settings), and add a one-click "Rescan devices" button with a short Firefox tip.

## 0.14.0-beta (Build 10) – 2026-11-26

**New**
- MIDI keyboard & digital piano input (USB & Bluetooth LE MIDI): play directly in Free Play (live chord/inversion analyzer with sustain pedal), Sight-Reading (single notes & chords, requiring the exact written octave by default with octave-difference hints), Solfège, Melodies, Rhythm Tap and Exams.
- Three new active MIDI play-back exercises: "Play Intervals" (Intervals, 9 levels, ascending/descending/mixed), "Play Chords" (Chords, 4 levels including inversions with bass-note checking and 7th chords) and "Play Scales & Modes" (Scales & Modes, 3 levels including all 7 church modes, harmonic/melodic minor and pentatonics). Without a connected MIDI device they can be played on an on-screen keyboard, so they also work on iPhone and in Safari.
- Android app native MIDI plugin (`MidiInputPlugin.java` via `android.media.midi.MidiManager`) with built-in Bluetooth LE MIDI scanner & connection, plus Web MIDI API support in Chrome/Edge/Firefox on desktop.
- By default, Lauscher plays its own instrument sounds on MIDI input and automatically sends MIDI `CC 122 = 0` (Local Control Off) to silence the keyboard's built-in speakers, restoring `CC 122 = 127` (Local Control On) on all 16 channels on exit or background. While MIDI is active, every key you play sounds through Lauscher on every screen, so the silenced keyboard never goes quiet. All options are configurable in Settings and via the in-exercise MIDI status chip. Some instruments ignore Local Control over MIDI (e.g. Casio Privia PX-S); the settings explain how to silence them instead. If the browser refuses MIDI access, the settings show why (including Firefox's helper add-on requirement). Privacy policy updated accordingly.

## 0.13.1-beta (Build 9) – 2026-11-26

**Improved**
- 24 new mascot poses for Lauscher (idle, listening, happy, awaiting, question, thinking, break), several with small props like a tuning fork, metronome, tambourine or puzzle piece. Lauscher now rotates through 57 poses instead of 33.

## 0.13.0-beta (Build 8) – 2026-11-25

**New**
- Sing-back exercises with microphone feedback: "Sing Intervals" (in Intervals) and "Sing Degrees" (in Solfège). Lauscher plays a root note or a cadence, then you sing the target note and Lauscher listens through the microphone. Grading is generous and octave-independent (men can sing an octave lower); close attempts count as a hit, and no cent numbers are shown. After the attempt a pitch trace shows your voice against the target band, with a hint whether the target lies higher or lower. Voice range (mixed, soprano, alto, tenor, bass) and interval direction (ascending, descending, mixed) are selectable. The microphone is only on during the exercise; nothing is recorded or stored. Privacy policy updated accordingly.

## 0.12.0-beta (Build 7) – 2026-11-25

**New**
- Practice progress is remembered: Lauscher keeps the exercise you last chose and the level and options of every exercise across restarts, and "Continue" picks up where you left off.
- Complete backup for switching phones: "Back Up Profile" now also saves your practice progress and display settings (theme, light/dark, language), alongside your profile, exam history and milestones. Older backup files can still be loaded.
- Web version: Lauscher can be installed to the home screen as an app and works offline. App files, fonts and sounds are kept in the browser cache; updates are applied silently on the next reload.
- Web version: the browser tab shows a round version of the app icon as favicon (also on the privacy, terms and licenses pages). The web app manifest now lists separate regular and maskable icons.

**Improved**
- The sing-along tip no longer opens while an exercise tutorial is showing; it appears on a later exercise instead
- The break reminder waits until an open tutorial, settings, mixer or about window is closed instead of popping up over it
- Android back button and Escape now close an open exercise tutorial first (instead of leaving the exercise)
- Space bar no longer starts rhythm playback behind an open tutorial
- The exercise header (tempo, key, sing-along chip) can no longer be tapped during a tutorial walkthrough
- Circle of Fifths: the scale is now shown under a "Scale" heading as a single row of notes instead of an inline list that could wrap
- Circle of Fifths: the pivot modulation path is shown as a chain of steps that only wraps between steps
- Knowledge articles: play buttons next to song examples no longer get squeezed into narrow multi-line pills; ratio labels (e.g. "9:8 · 16:9") no longer break apart
- Small phones: answer tile captions (e.g. "2er-Marsch", "Vermindert") are hyphenated instead of cut off with "…"
- Long instrument names (French, Polish, Ukrainian) in Free Play and the mixer, warm-up phase buttons and practice mix titles now wrap instead of being cut off
- Singing, breathing exercises: every breathing phase now has its own sound. Inhale: a rising two-note chime and a swelling, airy sound. Hold: a single singing-bowl strike and a calm, steady tone. Exhale: a falling two-note chime and a warm sound that gets softer and darker. Release: a short, soft wooden tone, then silence. Core pulses use a short "F!" air puff, and long exhales get soft drop-like ticks every few seconds. The cue tones are pitched higher than before, so they can also be heard on phone speakers.
- Singing, breathing exercises: a small legend below the breathing circle shows the phases of the current exercise (inhale, hold, exhale, release or pulse) and highlights the one that is playing. When the exercise is not running, tap a phase to hear its sound.
- Milestone bonus themes now have their own stage sets instead of just new colors. Concert Hall: velvet curtain valance with gold trim, side curtains that open while music plays, a spotlight, a golden sheen on correct answers and gold note particles. Midnight Jazz: brick club wall, slowly drifting smoke, a neon note sign and a pulsing neon stage frame while playing, a teal neon flash on correct answers and glowing note particles.
- Unlocking a bonus theme now opens a small reveal with an animated scene (curtain opens / neon sign lights up), a short signature melody and a "Use it now" button, instead of only a toast.
- Concert Hall no longer uses a serif system font; all text stays in Andika.
- Rhythm tapping: taps are now measured against the sound you actually hear, so the delay of speakers and audio buffers no longer counts as "late". New setting "Rhythm: tap latency" with a short calibration for Bluetooth headphones (e.g. AirPods), whose delay iOS does not report.
- Small screens: exercises get an extra compact level for very short windows (e.g. iPhone SE in Safari with toolbars), so the grand staff and the stage are no longer cut off.
- iPhone/iPad: instruments that are muted in the mixer are only loaded when they are needed. This saves a lot of memory and keeps Safari from reloading the page on older devices.
- iPhone/iPad: Lauscher asks the browser to keep its local data permanently and shows a note in Safari that iOS deletes website data after 7 days without use. Adding Lauscher to the Home Screen now opens it as a full-screen app with its own icon.
- Tuner on iPhone: playing other sounds while the tuner listens no longer interrupts the microphone, the reference tone no longer opens a new audio engine on every tap, and the tuner no longer gets stuck on "Starting microphone …" after a phone call or Siri.
- iPhone/iPad: metronome, warm-up, tuner and other sound sessions stop cleanly when Lauscher goes to the background, instead of staying "on" but silent. After an interruption (Siri, alarm, call), the next tap brings the sound back.
- Profile backup on iPhone/iPad: in the Home Screen app, "Save to device" opens the share sheet ("Save to Files") instead of a download that does not work there. In the browser, the message now says "Download started" instead of claiming the file was saved, and the download no longer fails when Safari asks for confirmation.
- Touch screens: buttons no longer stay highlighted after tapping, long presses no longer open the iOS context menu, and text fields move into view above the on-screen keyboard.
- Guitar: new steel-string acoustic guitar sound from the Meta Steel Guitar (Meta Open Sound, CC0), every semitone from E2 to C6 (previously every third semitone), with soft, normal and strong attack layers.
- Licenses: credit for the guitar samples.
- Guitar in cadences and solfège: the guitar now plays real guitar chord shapes (open chords and barre chords over 4–6 strings, strummed, inversions with the right bass note) instead of copying the piano voicing.

**Fixed**
- Urdu: the breathing phase "Release" was translated as "solve"; it now reads "let go / relax".

## 0.11.1-beta (Build 6) – 2026-11-25

**Improved**
- Cadences and solfège: when the bass is muted in the mixer (the default piano mix), the piano now plays the bass note with the left hand, so cadences no longer sound thin.
- Home quotes: 20 new quotes in all 10 languages (tuner, capo translator, fretboard, free play, milestones, tuning facts and more). Outdated quotes were corrected (language list, number of themes, circle of fifths location, Singing section, no more "Surprise" button) and some facts made more accurate.
- Knowledge section: fact check across articles, guides and instrument profiles in all 10 languages (first interval of "Eine kleine Nachtmusik", Pachelbel's Canon dated to around 1700, half-diminished iiø7 in Locrian, circle of fifths meeting point at F♯/G♭, levels 4 and 5 of the melody exam, 7 notation exam levels, spectrum header). German texts: bass clef reading trick, contrabassoon and saxophone ranges, trombone tuning, oboe as tuning reference and smaller wording fixes.

## 0.11.0-beta (Build 5) – 2026-11-25

**Improved**
- Piano: new, more natural piano sound from the Accurate-Salamander Grand Piano (CC BY 3.0), in stereo, from C1 to C7. Soft and loud notes now also sound different (separate piano and forte layers from C2 to C6).
- Licenses: attribution for the piano samples.

## 0.10.2-beta (Build 4) – 2026-11-25

**Changed**
- Guitar: back to the previous guitar samples. The license of the sample library used in 0.10.1-beta does not allow its sounds to be redistributed inside an app.

## 0.10.1-beta (Build 3) – 2026-11-25

**Improved**
- Completely new guitar sound: re-recorded from a royalty-free sample library, every semitone from E2 to C6 (previously every third semitone), longer natural sustain, even volume across all strings
- Guitar plays with three attack layers (soft, normal, strong): dynamics demos and accented beats now change the guitar's tone colour, not just its volume

## 0.10.0-beta (Build 2) – 2026-11-24

**New**
- 3 more languages: Italian, Turkish and Arabic (with right-to-left layout) – now 10 languages in total
- Interactive walkthrough tutorials for exercises; the first exercise starts automatically
- Local milestones that unlock bonus themes and profile titles (stored on your device only)
- New exercise: notation symbols & markings, with a new exam level and a knowledge reference
- New tools: Nashville Number System, Capo Translator and Circle of Fifths
- Singing (formerly Warm-up): intensive breathing, vocal sirens and a new preset order
- Solfège: Do–Fa and Sol–Do halves, full minor scale series, custom key and multiple octaves
- Intervals: scale halves, minor series, free key/mode training and expanded exams
- Exercises: sing-along, choice of root note, chord pendulum, interval review with root note
- Mindfulness timer with custom duration
- 33 rotating mascot poses plus a Metal-theme mascot set; themes renamed to Folk, Classical, Jazz and Metal
- Strings option in the profile instruments
- About window: terms of use, open-source licenses and Ko-fi support

**Improved**
- Fully native audio engine (no more Tone.js): fewer clicks, no clipping, smoother multi-track playback, natural legato with subtle humanization
- Tuner: raw microphone signal on Android, adaptive noise gate, pitch lock, instrument profiles, strobe mode, better low-note detection and Bluetooth mic detection
- Exercise categories split into exercise-type subpages; unified keyboards, mixer and volume dialog
- Metronome: live beat highlighting and subdivision pulse
- Fretboard: string vibration
- Knowledge hub reordered by topic

**Fixed**
- iPhone audio unlock, system appearance and rhythm answers
- Distortion with dense chords, Safari and Bluetooth audio
- Android back button no longer resets stored data
- Various layout fixes on small screens

## 0.9.0-beta (Build 1) – 2026-11-19

First public beta.

- Ear training: intervals, chords, cadences, solfège, melodies, rhythm, scales & modes, frequencies & EQ, note reading – each with several levels and an exam mode
- Tools: metronome, chromatic tuner, free play (sound lab) and guitar fretboard
- Vocal warm-up programs and a knowledge section with sound examples
- 7 languages: German, English, French, Spanish, Polish, Ukrainian, Urdu
- Profile backup (save locally or share), custom color themes, light/dark mode
- Fully local: no account, no ads, no tracking
