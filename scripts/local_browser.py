"""Lokaler Browser mit temporärem Profil für Browserprüfungen und Audio-Audit: Chrome, auf Wunsch Firefox oder WebKit."""
import importlib.util
import json
import os
import subprocess
import sys
import tempfile
import time
import urllib.request
from contextlib import contextmanager
from pathlib import Path

from webdriver_browser import injecting_handler, webdriver

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
spec = importlib.util.spec_from_file_location('capture', HERE / 'capture-screenshots.py')
capture = importlib.util.module_from_spec(spec)
spec.loader.exec_module(capture)


class Handler(capture.QuietHTTPRequestHandler):
    """Antwortet auf Wunsch langsamer (server.delay in Sekunden), um Mobilfunk nachzustellen."""

    def do_GET(self):
        time.sleep(getattr(self.server, 'delay', 0))
        try:
            super().do_GET()
        except (BrokenPipeError, ConnectionResetError):
            pass  # Seite wurde währenddessen verlassen


def error_log_script(levels):
    """Sammelt JS-Fehler und Konsolenausgaben der genannten Stufen in window.auditErrors."""
    return """
      window.auditErrors = [];
      addEventListener('error', e => auditErrors.push(e.message));
      addEventListener('unhandledrejection', e => auditErrors.push(String(e.reason)));
      for (const k of """ + json.dumps(levels) + """) {
        const log = console[k];
        console[k] = (...a) => { auditErrors.push(a.join(' ')); log(...a); };
      }
    """


def open_page(client, url):
    """Lädt die Adresse und wartet, bis die App bereit ist."""
    try:
        client.eval_js("window.__oldPage = true")
    except RuntimeError:
        pass
    if hasattr(client, 'navigate'):
        client.navigate(url)
    else:
        client.call('Page.navigate', {'url': url})
    for _ in range(600):
        try:
            if client.eval_js("location.protocol==='http:' && !window.__oldPage && document.readyState==='complete'"
                              " && typeof audioEngine==='object'"):
                return
        except RuntimeError:
            pass  # Seite wechselt gerade
        time.sleep(.05)
    raise TimeoutError('App wurde nicht rechtzeitig geladen')


def load_script(client, name):
    """Lädt ein Prüfskript aus scripts/ als normales Skript in die Seite, gleich in allen Browsern."""
    client.eval_js("""new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = """ + json.dumps(f'/scripts/{name}') + """;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error('Skript nicht geladen: ' + script.src));
        document.head.append(script);
    })""")


@contextmanager
def static_server(handler_class=Handler, delay=0):
    capture.ThreadedTCPServer.request_queue_size = 64
    server, port = capture.start_static_server(ROOT, handler_class)
    server.delay = delay
    try:
        yield server, f'http://127.0.0.1:{port}/index.html'
    finally:
        server.shutdown()
        server.server_close()


@contextmanager
def browser(chrome=None, *, warnings=False, a11y=False, engine='chrome', delay=0):
    """Öffnet die App. client.page_url ist ihre Adresse, client.server der lokale Server (server.server_close() trennt das Netz)."""
    levels = ['warn', 'error'] if warnings else ['error']
    if engine != 'chrome':
        handler = injecting_handler(Handler, ROOT, error_log_script(levels))
        with static_server(handler, delay) as (server, url), \
                webdriver(engine, capture.get_free_port, capture.SimpleCDPClient, chrome) as client:
            client.server, client.page_url = server, url
            open_page(client, url)
            yield client
        return
    chrome = chrome or capture.find_chrome()
    if not Path(chrome).is_file():
        raise FileNotFoundError(f"Chrome nicht gefunden: {chrome}")
    # Element.computedName/computedRole: Namen und Rollen, wie Chrome sie an Bildschirmleser gibt
    flags = ['--enable-blink-features=ComputedAccessibilityInfo'] if a11y else []
    if getattr(os, 'geteuid', lambda: 1)() == 0:
        flags.append('--no-sandbox')  # Als root (Cloud-Container) startet Chrome sonst nicht
    with static_server(delay=delay) as (server, url):
        # ignore_cleanup_errors gibt es erst ab Python 3.10 (System-Python auf macOS ist oft 3.9)
        temp_kw = {'ignore_cleanup_errors': True} if sys.version_info >= (3, 10) else {}
        with tempfile.TemporaryDirectory(prefix='lauscher_check_', **temp_kw) as profile:
            debug = capture.get_free_port()
            proc = subprocess.Popen([chrome, *flags, '--headless=new', '--mute-audio',
                f'--user-data-dir={profile}', f'--remote-debugging-port={debug}',
                '--no-first-run', '--no-default-browser-check', '--disable-background-networking',
                '--disable-sync', '--autoplay-policy=no-user-gesture-required', 'about:blank'],
                stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            try:
                # Auf einem frischen CI-Rechner braucht der allererste Start schon mal länger als 15 s
                end = time.monotonic() + 60
                while time.monotonic() < end:
                    if proc.poll() is not None:
                        raise RuntimeError('Chrome beendet')
                    try:
                        with urllib.request.urlopen(f'http://127.0.0.1:{debug}/json/list', timeout=1) as r:
                            target = next(t for t in json.load(r) if t['type'] == 'page')
                        break
                    except (OSError, StopIteration):
                        time.sleep(.15)
                else:
                    raise RuntimeError('Chrome nicht erreichbar')
                c = capture.SimpleCDPClient(target['webSocketDebuggerUrl'], timeout=120)
                try:
                    c.call('Page.enable')
                    c.call('Page.addScriptToEvaluateOnNewDocument', {'source': error_log_script(levels)})
                    if a11y:
                        # Handy mit reduzierter Bewegung; ohne Fokus-Emulation gäbe es im Headless-Chrome kein :focus-visible
                        c.call('Emulation.setFocusEmulationEnabled', {'enabled': True})
                        c.call('Emulation.setTouchEmulationEnabled', {'enabled': True, 'maxTouchPoints': 5})
                        c.call('Emulation.setEmulatedMedia', {'features': [{'name': 'prefers-reduced-motion', 'value': 'reduce'}]})
                        # Der Willkommens-Assistent sperrt sonst die ganze App (inert)
                        c.call('Page.addScriptToEvaluateOnNewDocument', {'source': """
                          if (!localStorage.getItem('lauschebaer_visual_prefs_v1')) {
                            localStorage.setItem('lauschebaer_visual_prefs_v1', JSON.stringify({ onboardingDone: true }));
                          }
                        """})
                    c.server, c.page_url = server, url
                    open_page(c, url)
                    yield c
                finally:
                    c.close()
            finally:
                proc.terminate()
                try:
                    proc.wait(timeout=10)
                except subprocess.TimeoutExpired:
                    proc.kill()
                    proc.wait()
