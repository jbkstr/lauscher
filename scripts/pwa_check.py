"""Prüft, ob Lauscher nach dem ersten Besuch vollständig ohne Netz startet und ob frühes Neuladen nichts blockiert."""
import time

from local_browser import ROOT, browser, open_page

SETUP_DONE = """localStorage.setItem('lauschebaer_visual_prefs_v1', JSON.stringify({ onboardingDone: true }))"""
CACHED = """caches.open('lauscher-runtime').then(cache => cache.keys())
    .then(keys => keys.map(key => new URL(key.url).pathname.slice(1)))"""
# Klänge, Werkzeuge und Wissen, die die App nach dem Start im Hintergrund lädt
WANTED = """[...[...document.querySelectorAll('script[data-lazy-src]:is([data-lazy-module], [data-lazy-sample])')]
      .map(el => el.getAttribute('data-lazy-src').replace('./', '')),
    'knowledge/dist/knowledge-de.js']"""
SILENT = """[...document.querySelectorAll('script[data-lazy-sample]')].map(el => el.dataset.lazySample)
    .filter(key => !window.EARLAB_SAMPLE_PACKS?.[key])"""
SETTLES = """Promise.race([navigator.serviceWorker.ready.then(reg => reg.update()).then(() => true, () => true),
    new Promise(resolve => setTimeout(() => resolve(false), 6000))])"""
RELOAD_AFTER = (.5, 1, 1.9)  # Sekunden nach dem Laden, mitten in der Installation


def wait_until_cached(client, seconds=40):
    end = time.monotonic() + seconds
    while True:
        wanted, cached = client.eval_js(f"{CACHED}.then(cached => [{WANTED}, cached])")
        missing = sorted(set(wanted) - set(cached))
        if not missing or time.monotonic() > end:
            return missing
        time.sleep(.5)


def check_first_visit(chrome, engine):
    with browser(chrome, warnings=True, engine=engine) as client:
        client.eval_js(SETUP_DONE)
        missing = wait_until_cached(client)
        client.server.shutdown()
        client.server.server_close()
        open_page(client, client.page_url)
        for _ in range(60):  # Die Klänge kommen nacheinander im Leerlauf
            silent = client.eval_js(SILENT)
            if not silent:
                break
            time.sleep(.5)
        problems = ["nach dem ersten Besuch nicht gespeichert: " + name for name in missing]
        problems += ["ohne Netz fehlt der Klang: " + name for name in silent]
        return problems + ["Konsole ohne Netz: " + message for message in client.eval_js("window.auditErrors")]


def check_early_reload(chrome, engine, seconds):
    with browser(chrome, engine=engine, delay=.06) as client:
        client.eval_js(SETUP_DONE)
        time.sleep(seconds)
        open_page(client, client.page_url)
        time.sleep(4)
        problems = [] if client.eval_js(SETTLES) else ["Service Worker hängt, Updates kommen nicht an"]
        return problems + ["nicht gespeichert: " + name for name in wait_until_cached(client, 20)]


def run(chrome, engine):
    if not (ROOT / "samples" / "piano-bundle.js").exists():
        print("Fehler: Klänge fehlen, erst scripts/samples.sh pull ausführen")
        return 1
    steps = [("Erster Besuch, dann ohne Netz", lambda: check_first_visit(chrome, engine))]
    steps += [(f"Neuladen nach {seconds} s", lambda seconds=seconds: check_early_reload(chrome, engine, seconds))
              for seconds in RELOAD_AFTER]
    failed = False
    for label, step in steps:
        problems = step()
        failed = failed or bool(problems)
        print(f"{engine} · {label}: {'ok' if not problems else f'{len(problems)} Fehler'}", flush=True)
        for problem in problems[:5]:
            print("Fehler: " + problem[:350])
    return 1 if failed else 0
