"""Prüft im echten Browser, ob Lauscher startet: erster Besuch, alter und voller Fortschritt, geteilter Link, alle Ansichten.

Die Logik-Tests führen den Startablauf in app.js nicht aus. Läuft bei jedem Pull Request, die Klänge braucht es dafür nicht.
"""
import json
import time

from local_browser import ROOT, open_page

PROFILE_KEY = "lauschebaer_profile_v1"
PREFS_KEY = "lauschebaer_visual_prefs_v1"
SETUP_DONE = {PREFS_KEY: json.dumps({"onboardingDone": True})}
VISIBLE = "(el => Boolean(el && el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden'))"
MODE_PER_AREA = """Object.entries(EXERCISE_MODE_REGISTRY)
  .filter(([, spec], i, all) => all.findIndex(([, other]) => other.category === spec.category) === i).map(([mode]) => mode)"""
# Öffnet jede Ansicht wie die Navigation und wartet auf nachgeladene Module
OPEN_VIEWS = """(async () => {
  const problems = [];
  const views = ["tools", "knowledge", "space", "paths", "warmup", "metronome", "tuner", "freeplay", "fretboard",
    "circle", "capo", "drone", "transpose", "piano-guide", "nashville", "home"];
  for (const view of views) {
    switchView(view, { animate: false });
    const id = "view" + view.split("-").map(part => part[0].toUpperCase() + part.slice(1)).join("");
    const el = document.getElementById(id);
    let shown = false;
    for (let i = 0; i < 100 && !shown; i++) {
      await new Promise(resolve => setTimeout(resolve, 50));
      const lazy = VIEW_LAZY_MODULE_MAP[view];
      shown = Boolean(el?.getClientRects().length) && el.innerText.trim().length > 20 && (!lazy || isLazyModuleLoaded(lazy));
    }
    if (!shown) problems.push("Ansicht öffnet nicht: " + view);
  }
  return problems;
})()"""


def start(client, storage, fragment=""):
    """Startet die App mit genau diesem Speicher. Auf einer Seite ohne App gesetzt, sonst schriebe die alte Seite beim Verlassen darüber."""
    blank = client.page_url.replace("index.html", "version.js")
    if hasattr(client, "navigate"):
        client.navigate(blank)
    else:
        client.call("Page.navigate", {"url": blank})
    wait_for(client, "location.pathname === '/version.js' && document.readyState === 'complete'", 10)
    client.eval_js(f"localStorage.clear(); Object.entries({json.dumps(storage)}).forEach(([k, v]) => localStorage.setItem(k, v))")
    open_page(client, client.page_url + fragment)


def wait_for(client, expression, seconds=5):
    end = time.monotonic() + seconds
    while True:
        try:
            if client.eval_js(f"Boolean({expression})"):
                return True
        except RuntimeError:
            pass  # Seite wechselt gerade
        if time.monotonic() > end:
            return False
        time.sleep(.05)


def check_first_visit(client):
    start(client, {})
    if not wait_for(client, f"{VISIBLE}(document.getElementById('welcomeOnboarding'))"):
        return ["Einführung erscheint nicht"]
    return []


def check_profile(client, profile):
    start(client, {**SETUP_DONE, PROFILE_KEY: json.dumps(profile)})
    if not wait_for(client, f"state.currentView === 'home' && {VISIBLE}(document.getElementById('viewHome'))"):
        return ["Startseite erscheint nicht"]
    problems = []
    if client.eval_js("state.profile.name") != profile["name"]:
        problems.append("Name aus dem Profil fehlt")
    problems += client.eval_js(OPEN_VIEWS)
    client.eval_js("saveUserProfile(state.profile)")
    for place, source in (("in der App", "state.profile"), ("im Speicher", f"JSON.parse(localStorage.getItem('{PROFILE_KEY}'))")):
        stats = client.eval_js(f"{source}.levelStats")
        problems += [f"Fortschritt {place} fehlt: {key}" for key, entry in profile["levelStats"].items()
                     if stats.get(key, [None])[0] != entry[0]]
    return problems


def check_link(client):
    start(client, SETUP_DONE, "#hw=m=cadence&l=2&t=Woche+3")
    if not wait_for(client, "[...document.querySelectorAll('.modal, [role=dialog]')].some(el => "
                            + VISIBLE + "(el) && el.innerText.includes('Woche 3'))"):
        return ["Aufgabe aus dem Link erscheint nicht"]
    return []


def run(client):
    saved = json.loads((ROOT / "scripts/tests/fixtures/saved-data.json").read_text(encoding="utf-8"))
    profiles = saved["profiles"]
    # Alle Erfolge und Fortschritt in jeder Stufe, damit der Start am meisten zu zeichnen hat
    today = client.eval_js("getLevelStatsDay()")
    keys = [key for _, key in saved["levels"].values() if key]
    full = {**profiles["Entwicklerprofil"]["before"], "levelStats": {key: [24, 255, today - 2, 3, 0] for key in keys}}
    cases = [
        ("Erster Besuch", lambda: check_first_visit(client)),
        ("Altes Profil", lambda: check_profile(client, profiles["Schema fehlt"]["before"])),
        ("Volles Profil", lambda: check_profile(client, full)),
        ("Geteilter Link", lambda: check_link(client)),
    ]
    failed = False
    for label, case in cases:
        begin = time.monotonic()
        problems = case()
        problems += ["Konsole: " + message for message in client.eval_js("window.auditErrors")]
        failed = failed or bool(problems)
        print(f"Start · {label}: {'ok' if not problems else f'{len(problems)} Fehler'} ({time.monotonic() - begin:.1f} s)", flush=True)
        for problem in problems[:5]:
            print("Fehler: " + problem[:350])
    return 1 if failed else 0
