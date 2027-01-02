"use strict";

// Eigenständige Hörseite ohne App-Start, Profil oder Statistik.
// Die Ausschnitte wurden mit dem OfflineAudioContext der Lauscher-Audioprüfung
// gerendert. Einsätze in Sekunden beziehen sich auf die Uhr des Audioelements.
(() => {
  const $ = selector => document.querySelector(selector);
  const query = new URLSearchParams(location.search);
  const byPath = /\/en\/discover\/?$/.test(location.pathname) ? "en" : /\/entdecken\/?$/.test(location.pathname) ? "de" : "";
  const lang = query.get("lang") || byPath || "de";
  const en = !/^de(?:-|$)/i.test(lang);
  const assetBase = location.pathname.startsWith("/en/") ? "/" : "";
  const appBase = location.protocol === "file:" || /\/discover\.html$/.test(location.pathname) ? "./" : (en ? "/en" : "/");
  const t = (de, english) => en ? english : de;
  const scenes = [
    {
      id: "cadence", image: "folk", theme: "Folk", name: t("Akkorde", "Chords"),
      question: t("Welches Ende klingt für dich fertig?", "Which ending sounds complete?"),
      prompt: t("Hör erst A, dann B. Bei welcher Folge erwartest du noch einen Akkord?", "Listen to A, then B. Which one leaves you waiting for another chord?"),
      hint: t("A bleibt auf G-Dur stehen. In B geht es zurück nach C-Dur. Dieser letzte Schritt kann sich wie ein Punkt am Satzende anfühlen.", "A stops on G major. B returns to C major. That last step can feel like a full stop at the end of a sentence."),
      alt: t("Kadenzen mit vier Akkorden und einer Auswahl von Akkordstufen", "Cadence exercise with four chords and a choice of scale degrees"),
      action: t("Akkorde erkennen", "Practice chord progressions"),
      times: [4.2, 5], beats: [[.07, .87, 1.67], [.07, .87, 1.67, 2.47]]
    },
    {
      id: "rhythm", image: "jazz", theme: "Jazz", name: t("Rhythmus", "Rhythm"),
      question: t("Wo fehlt ein Schlag?", "Which beat is missing?"),
      prompt: t("Zähle zweimal bis vier und tippe mit dem Finger mit. Wo tippt dein Finger allein?", "Count to four twice and tap along. When is your finger tapping on its own?"),
      hint: t("Zähle „eins, zwei, drei und vier“. In B bleibt die Zwei in beiden Takten still. Der Puls läuft weiter.", "Count “one, two, three and four”. In B, beat two is silent in both bars. The pulse keeps going."),
      alt: t("Rhythmusdiktat mit einer Pause auf dem zweiten Schlag", "Rhythm dictation with a rest on beat two"),
      action: t("Rhythmusdiktat ausprobieren", "Try rhythm dictation"),
      times: [4.4, 4.4], beats: [[.08, .58, 1.08, 1.58, 2.08, 2.58, 3.08, 3.58]]
    },
    {
      id: "piano", image: "piano", theme: t("Klassik", "Classical"), name: t("Klavier", "Piano"),
      question: t("Wohin geht der letzte Ton?", "Where does the last note go?"),
      prompt: t("Sing die drei Töne leise nach. Wohin bewegt sich deine Stimme?", "Sing the three notes back softly. Which way does your voice move?"),
      hint: t("Beide beginnen mit Do und Mi. In A geht es weiter hinauf zum Sol, in B zurück zum Re.", "Both start on Do and Mi. A goes up to Sol, while B goes back down to Re."),
      alt: t("Solmisation mit Klaviatur im Querformat", "Solfege with a landscape piano keyboard"),
      action: t("Töne auf der Klaviatur finden", "Find notes on the keyboard"),
      times: [3, 3], beats: [[.07, .63, 1.19]]
    },
    {
      id: "guitar", image: "metal", theme: "Metal", name: t("Gitarre", "Guitar"),
      question: t("Erkennst du den Griff wieder?", "Do you recognize the chord?"),
      prompt: t("Hör auf die einzelnen Saiten und dann auf den ganzen Klang. Wie viele Töne hörst du in A?", "Listen to the individual strings, then the whole chord. How many notes do you hear in A?"),
      hint: t("Du hörst vier Saiten. In A erklingen D, A, D und Fis nacheinander. In B hörst du denselben D-Dur-Griff mit einem Abschlag.", "You hear four strings. A plays D, A, D and F sharp one at a time. B plays the same D major chord in one downstroke."),
      alt: t("D-Dur auf dem Gitarrengriffbrett", "D major on the guitar fretboard"),
      action: t("Griffe auf dem Griffbrett setzen", "Place notes on the fretboard"),
      times: [3.8, 2.8], beats: [[.08, .47, .86, 1.25], [.08, .116, .152, .188]]
    },
    {
      id: "studio", image: "studio", theme: t("Analogstudio", "Analog Studio"), name: "Studio",
      question: t("Wo hörst du den Bass deutlicher?", "Which mix brings out the bass?"),
      prompt: t("Vergleiche denselben Takt in zwei Mischungen. Achte auf die tiefen Töne unter dem Klavier.", "Hear the same bar in two mixes. Listen for the low notes underneath the piano."),
      hint: t("In B steht der Bass weiter vorn. Wenn dein Handy die tiefen Töne kaum wiedergibt, probier den Vergleich mit Kopfhörern.", "The bass stands out more in B. If your phone struggles with low notes, try headphones."),
      alt: t("Studio mit Lautstärkereglern für die einzelnen Spuren", "Studio with individual track faders"),
      action: t("Selbst mischen", "Mix the tracks"),
      times: [4.6, 4.6], beats: [[.07, .97, 1.87, 2.77]]
    },
    {
      id: "sound", image: "pride", theme: "Tutti Frutti", name: t("Dein Klang", "Your sound"),
      question: t("Welcher Klang passt zu dir?", "Which sound feels right for you?"),
      prompt: t("Drei Töne, zwei Instrumente. Womit würdest du lieber üben? Am Bild kannst du auch Hell und Dunkel vergleichen.", "Three notes, two instruments. Which would you practice with? You can also switch the picture between light and dark."),
      hint: t("In A hörst du Klavier, in B Gitarre. Die Töne bleiben gleich. Instrument und Farben kannst du unabhängig voneinander wählen.", "A is a piano, B is a guitar. The notes stay the same. You can choose your instrument and colors independently."),
      alt: t("Startseite im Theme Tutti Frutti", "Home screen in the Tutti Frutti theme"),
      action: t("Farben auswählen", "Choose your colors"),
      times: [3, 3], beats: [[.07, .63, 1.19]]
    }
  ];
  document.documentElement.lang = t("de", "en");
  if (en) document.title = "Discover Lauscher · Six listening comparisons";
  document.querySelectorAll(".langs a").forEach(link => {
    if (link.lang === document.documentElement.lang) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
    if (location.protocol === "file:" || /\/discover\.html$/.test(location.pathname)) {
      link.href = "?lang=" + link.lang;
    }
  });
  document.querySelectorAll("[data-app-link]").forEach(link => { link.href = appBase; });
  document.querySelectorAll("footer a[data-legal]").forEach(link => {
    link.href = link.getAttribute("href").split("?")[0] + (en ? "?lang=en" : "");
  });
  const stage = $("#stage");
  const modal = $("dialog");
  const nav = $("#nav");
  nav.setAttribute("aria-label", t("Hörbeispiele", "Listening examples"));
  modal.setAttribute("aria-label", t("Großansicht", "Full size screenshot"));
  $("#phone").setAttribute("aria-label", t("Bild vergrößern", "Enlarge screenshot"));
  const buttons = Array.from(document.querySelectorAll("#pair button"));
  const score = $("#score");
  const audio = new Audio();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let scene, index, active = -1, frame, dark = false;

  function resetScore(take = 0) {
    cancelAnimationFrame(frame);
    score.className = scene.id;
    const beats = scene.beats[take] || scene.beats[0];
    const count = scene.id === "rhythm" ? 4 : beats.length;
    if (take) score.classList.add("second");
    score.replaceChildren(...Array.from({ length: count }, () => document.createElement("span")));
  }

  function draw() {
    if (active < 0 || reduced.matches) return;
    const beats = scene.beats[active] || scene.beats[0];
    const current = beats.filter(start => start <= audio.currentTime).length - 1;
    const pulse = scene.id === "rhythm";
    const slot = pulse ? current % 4 : current;
    for (let i = 0; i < score.children.length; i++) {
      const note = score.children[i];
      note.classList.toggle("past", i < slot);
      note.classList.toggle("now", i === slot && (!pulse || audio.currentTime < 4.08));
      note.classList.toggle("rest", pulse && active === 1 && i === 1 && current >= 1);
    }
    if (!audio.paused) frame = requestAnimationFrame(draw);
  }

  function setButton(i, playing) {
    const button = buttons[i];
    const label = t("Beispiel ", "Example ") + (i ? "B" : "A");
    button.querySelector("b").textContent = label;
    button.classList.toggle("playing", playing);
    const duration = scene.times[i].toLocaleString(document.documentElement.lang);
    button.querySelector("small").textContent = playing ? t("Stopp", "Stop") : duration + t(" Sek.", " sec");
  }

  function stop() {
    audio.pause();
    if (active >= 0) setButton(active, false);
    active = -1;
    resetScore();
  }

  function play(i) {
    const alreadyPlaying = active === i;
    stop();
    if (alreadyPlaying) return;
    $("#error").textContent = "";
    active = i;
    setButton(i, true);
    audio.src = assetBase + "discover-page/" + scene.id + (i ? "-b" : "-a") + ".m4a";
    // Direkt im Tipp starten, auch auf iOS. Kein Vorladen der übrigen Beispiele.
    audio.play().catch(error => {
      if (error.name === "AbortError" || active !== i) return;
      stop();
      $("#error").textContent = t("Ton konnte nicht geladen werden. Bitte versuch es erneut.", "Couldn’t load the audio. Please try again.");
    });
    resetScore(i);
  }

  buttons.forEach((button, i) => button.addEventListener("click", () => play(i)));
  audio.addEventListener("playing", () => {
    cancelAnimationFrame(frame);
    draw();
  });
  audio.addEventListener("pause", () => { if (audio.paused && active >= 0) stop(); });
  audio.addEventListener("ended", stop);
  document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); });
  window.addEventListener("pagehide", stop);
  reduced.addEventListener("change", stop);

  function picture() {
    const themes = scene.id === "sound";
    const image = themes ? (dark ? "pride-dark" : "pride-light") : scene.image;
    $("#shot").src = assetBase + "android-page/" + image + "-" + document.documentElement.lang + ".webp";
    $("#shot").alt = scene.alt + (themes ? (dark ? t(", dunkel", ", dark") : t(", hell", ", light")) : "");
    $("#light").hidden = !themes;
    $("#light").textContent = dark ? t("Hell zeigen", "Show light") : t("Dunkel zeigen", "Show dark");
  }

  function show(next) {
    if (scene) stop();
    index = (next + scenes.length) % scenes.length;
    scene = scenes[index];
    $("#counter").textContent = (index + 1) + " / " + scenes.length + " · " + scene.name + " · " + scene.theme;
    $("#question").textContent = scene.question;
    $("#prompt").textContent = scene.prompt;
    $("#hint").textContent = scene.hint;
    $("details").open = false;
    $("#error").textContent = "";
    $("#practice").textContent = scene.action + " →";
    $("#practice").href = appBase + "#discover=" + scene.id;
    buttons.forEach((button, i) => setButton(i, false));
    resetScore();
    stage.className = scene.image;
    stage.classList.toggle("wide", scene.id === "piano" || scene.id === "guitar");
    picture();
    $("#bear").src = assetBase + "android-page/bear-" + scene.image + ".webp";
    Array.from(nav.children).forEach((button, i) => {
      if (i === index) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
      $(".steps").children[i].classList.toggle("on", i === index);
    });
    $("#next").textContent = index === scenes.length - 1 ? t("Von vorn ↺", "Start over ↺") : t("Weiter →", "Next →");
  }

  function go(next) {
    show(next);
    history.replaceState(null, "", "#" + scene.id);
    if ($("article").getBoundingClientRect().top < 0) {
      // Bei Tastaturbedienung den Fokus nicht außerhalb des sichtbaren Bereichs lassen.
      $("#question").focus({ preventScroll: true });
      $("article").scrollIntoView();
    }
  }

  scenes.forEach((item, i) => {
    const button = document.createElement("button");
    button.textContent = item.name;
    button.addEventListener("click", () => go(i));
    nav.append(button);
    $(".steps").append(document.createElement("span"));
  });
  $("#next").onclick = () => go(index + 1);
  $("#prev").onclick = () => go(index - 1);
  $("#phone").onclick = () => {
    $("dialog img").src = $("#shot").src;
    $("dialog img").alt = $("#shot").alt;
    modal.showModal();
  };
  modal.onclick = event => { if (event.target === modal) modal.close(); };
  $("#light").onclick = () => { dark = !dark; picture(); };

  let start = null;
  const article = $("article");
  article.addEventListener("touchstart", event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  article.addEventListener("touchcancel", () => { start = null; });
  article.addEventListener("touchend", event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) {
      if (event.cancelable) event.preventDefault();
      go(index + (dx < 0 ? 1 : -1));
    }
  }, { passive: false });

  function showLinkedScene() {
    show(Math.max(0, scenes.findIndex(item => location.hash === "#" + item.id)));
  }
  window.addEventListener("hashchange", showLinkedScene);
  showLinkedScene();
  $(".panel").hidden = false;
})();
