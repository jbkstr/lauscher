"""Lokaler Chrome mit temporärem Profil für Browserprüfungen und Audio-Audit."""
import importlib.util
import json
import subprocess
import tempfile
import time
import urllib.request
from contextlib import contextmanager
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
spec = importlib.util.spec_from_file_location('capture', HERE / 'capture-screenshots.py')
capture = importlib.util.module_from_spec(spec)
spec.loader.exec_module(capture)


@contextmanager
def browser(chrome=None, *, warnings=False, a11y=False):
    chrome = chrome or capture.find_chrome()
    if not Path(chrome).is_file():
        raise FileNotFoundError(f"Chrome nicht gefunden: {chrome}")
    # Element.computedName/computedRole: Namen und Rollen, wie Chrome sie an Bildschirmleser gibt
    flags = ['--enable-blink-features=ComputedAccessibilityInfo'] if a11y else []
    capture.ThreadedTCPServer.request_queue_size = 64
    server, port = capture.start_static_server(ROOT)
    try:
        with tempfile.TemporaryDirectory(prefix='lauscher_check_') as profile:
            debug = capture.get_free_port()
            proc = subprocess.Popen([chrome, *flags, '--headless=new', '--mute-audio',
                f'--user-data-dir={profile}', f'--remote-debugging-port={debug}',
                '--no-first-run', '--no-default-browser-check', '--disable-background-networking',
                '--disable-sync', '--autoplay-policy=no-user-gesture-required', 'about:blank'],
                stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            try:
                for _ in range(100):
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
                    c.call('Page.addScriptToEvaluateOnNewDocument', {'source': """
                      window.auditErrors = [];
                      addEventListener('error', e => auditErrors.push(e.message));
                      addEventListener('unhandledrejection', e => auditErrors.push(String(e.reason)));
                      for (const k of """ + json.dumps(["warn", "error"] if warnings else ["error"]) + """) {
                        const log = console[k];
                        console[k] = (...a) => { auditErrors.push(a.join(' ')); log(...a); };
                      }
                    """})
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
                    c.call('Page.navigate', {'url': f'http://127.0.0.1:{port}/index.html'})
                    for _ in range(300):
                        if c.eval_js("location.protocol==='http:' && document.readyState==='complete' && typeof audioEngine==='object'"):
                            break
                        time.sleep(.05)
                    else:
                        raise TimeoutError('App wurde nicht rechtzeitig geladen')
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
    finally:
        server.shutdown()
        server.server_close()
