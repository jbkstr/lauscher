---
paths:
  - "js/sing-match.js"
  - "js/sing-melody.js"
  - "js/sing-sight.js"
  - "js/sing-voice.js"
  - "js/soundstage.js"
  - "js/intonation.js"
  - "js/studio-balance.js"
  - "js/studio-comp.js"
  - "js/studio-eq.js"
  - "js/studio-reverb.js"
  - "js/studio-shared.js"
  - "js/hearing-comparison.js"
  - "js/hearing-comparison-plan.js"
  - "js/hearing-comparison-storage.js"
---

# Sing-, Intonations- & Audio-/Studio-Übungen

Siehe auch [exercise-modes.md](exercise-modes.md) für Registry und gemeinsame Übungsregeln sowie [audio.md](audio.md) für Klang-Engine, Mikrofon und Sitzungs-Registrierung.

- **„… treffen“** (js/sing-match.js, `sing-interval`, `sing-degree`): Ruf-und-Antwort, großzügige oktavunabhängige Auswertung (`evaluateSungPitch`, keine Cent-Anzeige), Singspur-Canvas, Sing-Pad `#singPadWrap`, Stimmlage `profile.singVoiceRange`. Texte in [i18n/phrases-sing.js](../../i18n/phrases-sing.js).
- **EQ im Band-Mix** (js/studio-eq.js, `prod-eq-mix` Stufe 4): Gefragt werden nur Bänder, in denen das Instrument mitten in der Band hörbar ist (`STUDIO_INST_EQ_BANDS`, je Stil abzüglich `STUDIO_EQ_MASKED_BANDS` in js/studio-shared.js). Beides ist an den Samples gemessen, nach neuen Loops oder Samples neu messen.
- **Stereobild & Panorama** (js/soundstage.js, `prod-soundstage`): mehrspurige 2-Takt-Band-Arrangements mit Panning je Spur, 4 Stufen (5 Zonen, 7 Zonen, stufenloser Regler ±`SOUNDSTAGE_SLIDER_TOLERANCE_PCT`, 3 Instrumente zuordnen), Halbkreis-Bühne `#stageSoundstageVisual`, Antwortbereich `#soundstageControlWrap`, Solo/Vollmix-A/B & automatische Loop-Wiedergabe (`generateProdSoundstageExercise`, `playSoundstageExercise`, `handleSoundstage…`).
- **Intonation** (js/intonation.js, `intonation`, Kategorie Intervalle): Zielton über Bordun (Grundton + reine Quinte + Oktave, bei der kleinen Sexte kleine Terz statt Quinte, damit die Schwebung hörbar ist) bzw. ab Stufe 5 über reinem Dur-/Moll-Akkord – zu tief / sauber / zu hoch (`INTONATION_LEVELS`, 5 Stufen, 35 → 5 Cent, `state.settings.intonationDifficulty`). „Sauber“ = rein gestimmt zum Bezug (`INTONATION_JUST_RATIOS`). Vergleich nach Fehlern `playIntonationComparison`, Bezug allein `playIntonationReference`.
