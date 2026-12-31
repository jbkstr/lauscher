"""Firefox und WebKit (Safari) für die Browserprüfungen steuern, nur mit der Python-Standardbibliothek.

Firefox läuft über geckodriver und WebDriver BiDi. WebKit läuft unter Linux über WebKitWebDriver (Ubuntu-Paket
webkit2gtk-driver, ohne Bildschirm zusätzlich xvfb), auf dem Mac über safaridriver mit dem echten Safari.
"""
import glob
import json
import os
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
from contextlib import contextmanager

HINTS = {
    "geckodriver": "Firefox und geckodriver installieren",
    "WebKitWebDriver": "sudo apt install webkit2gtk-driver xvfb",
    "safaridriver": "Safari-Einstellungen, Entwickler: „Fernautomation erlauben“ einschalten",
}


def find_driver(engine):
    name = "geckodriver" if engine == "firefox" else "safaridriver" if sys.platform == "darwin" else "WebKitWebDriver"
    path = shutil.which(name)
    if not path:
        raise FileNotFoundError(f"{name} nicht gefunden: {HINTS[name]}")
    return name, path


def request(method, url, body=None, timeout=180):
    data = None if body is None else json.dumps(body).encode()
    req = urllib.request.Request(url, data, {"Content-Type": "application/json"}, method=method)
    try:
        # Ohne Proxy: Der Treiber läuft immer auf diesem Rechner
        with urllib.request.build_opener(urllib.request.ProxyHandler({})).open(req, timeout=timeout) as response:
            return json.load(response)["value"]
    except urllib.error.HTTPError as error:
        value = json.loads(error.read() or b"{}").get("value") or {}
        raise RuntimeError(f"{value.get('error', error)}: {value.get('message', '')[:300]}") from None


class WebDriverClient:
    """Gleiche Oberfläche wie SimpleCDPClient, soweit browser-check.py sie braucht."""

    def __init__(self, base, session, socket=None):
        self.url = f"{base}/session/{session}"
        self.socket = socket

    def navigate(self, url):
        request("POST", self.url + "/url", {"url": url})

    def eval_js(self, expression):
        code = expression.strip().rstrip(";")
        if self.socket:  # BiDi wertet im Seitenkontext aus und sieht auch const und let der App
            context = self.socket.call("browsingContext.getTree")["contexts"][0]["context"]
            result = self.socket.call("script.evaluate", {
                "expression": f"Promise.resolve({code}).then(v => JSON.stringify({{ v }}))",
                "target": {"context": context}, "awaitPromise": True})
            if result["type"] == "exception":
                raise RuntimeError("JS-Fehler: " + result["exceptionDetails"]["text"])
            answer = json.loads(result["result"]["value"])
        else:
            answer = json.loads(request("POST", self.url + "/execute/async", {"args": [], "script": f"""
                const done = arguments[0], fail = e => done(JSON.stringify({{ e: String(e && e.stack || e) }}));
                try {{ Promise.resolve({code}).then(v => done(JSON.stringify({{ v }})), fail); }} catch (e) {{ fail(e); }}"""}))
            if "e" in answer:
                raise RuntimeError("JS-Fehler: " + answer["e"])
        return answer.get("v")

    def close(self):
        if self.socket:
            self.socket.close()
        try:
            request("DELETE", self.url, timeout=15)
        except (OSError, RuntimeError):
            pass


def injecting_handler(base_handler, root, script):
    """Setzt das Fehlerprotokoll in die Startseite: WebDriver kann in WebKit kein Skript vor dem Laden einschleusen."""
    class Handler(base_handler):
        def do_GET(self):
            if self.path.split("?")[0] not in ("/", "/index.html"):
                return super().do_GET()
            html = (root / "index.html").read_text(encoding="utf-8")
            body = html.replace("<head>", f"<head><script>{script}</script>", 1).encode()
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return None
    return Handler


def capabilities(engine, driver, binary):
    if engine == "firefox":
        options = {"args": ["-headless"], "prefs": {"media.autoplay.default": 0, "media.volume_scale": "0"}}
        if binary:
            options["binary"] = binary
        return {"browserName": "firefox", "webSocketUrl": True, "moz:firefoxOptions": options}
    if driver == "safaridriver":
        return {"browserName": "safari"}
    binary = binary or next(iter(sorted(glob.glob("/usr/lib/*/webkit2gtk-4.*/MiniBrowser"), reverse=True)), None)
    if not binary:
        raise FileNotFoundError("MiniBrowser nicht gefunden: " + HINTS["WebKitWebDriver"])
    return {"webkitgtk:browserOptions": {"binary": binary, "args": ["--automation", "--autoplay-policy=allow"]}}


def start_display(env, processes):
    """WebKit braucht unter Linux einen Bildschirm, ohne echten einen virtuellen."""
    if env.get("DISPLAY") or env.get("WAYLAND_DISPLAY"):
        return
    xvfb = shutil.which("Xvfb")
    if not xvfb:
        raise FileNotFoundError("Xvfb nicht gefunden: " + HINTS["WebKitWebDriver"])
    read, write = os.pipe()
    processes.append(subprocess.Popen([xvfb, "-displayfd", str(write), "-screen", "0", "1600x1200x24", "-nolisten", "tcp"],
                                      pass_fds=[write], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL))
    os.close(write)
    with os.fdopen(read) as pipe:
        number = pipe.readline().strip()
    if not number:
        raise RuntimeError("Xvfb startet nicht")
    env["DISPLAY"] = ":" + number


@contextmanager
def webdriver(engine, get_free_port, socket_class, binary=None):
    name, driver = find_driver(engine)
    caps = capabilities(engine, name, binary)
    processes, client = [], None
    with tempfile.TemporaryDirectory(prefix="lauscher_check_", ignore_cleanup_errors=True) as home:
        env = dict(os.environ)
        port = get_free_port()
        args = [driver, "--port", str(port)]
        if name == "geckodriver":
            args += ["--websocket-port", str(get_free_port()), "--profile-root", home]
        elif name == "WebKitWebDriver":
            args = [driver, f"--port={port}"]
            env.update(HOME=home, XDG_RUNTIME_DIR=home, LIBGL_ALWAYS_SOFTWARE="1")
        try:
            if name == "WebKitWebDriver":
                start_display(env, processes)
            process = subprocess.Popen(args, env=env, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            processes.append(process)
            base = f"http://127.0.0.1:{port}"
            for _ in range(100):
                if process.poll() is not None:
                    raise RuntimeError(f"{name} beendet")
                try:
                    request("GET", base + "/status", timeout=2)
                    break
                except (OSError, RuntimeError):
                    time.sleep(.1)
            else:
                raise RuntimeError(f"{name} nicht erreichbar")
            try:
                session = request("POST", base + "/session", {"capabilities": {"alwaysMatch": caps}})
            except RuntimeError as error:
                raise RuntimeError(f"{name}: {error}. {HINTS[name]}") from None
            url = session["capabilities"].get("webSocketUrl")
            client = WebDriverClient(base, session["sessionId"])
            if isinstance(url, str):
                client.socket = socket_class(url, timeout=180)
            request("POST", client.url + "/timeouts", {"script": 170000, "pageLoad": 120000})
            request("POST", client.url + "/window/rect", {"x": 0, "y": 0, "width": 1400, "height": 1000})
            yield client
        finally:
            if client:
                client.close()
            for process in reversed(processes):
                process.terminate()
                try:
                    process.wait(timeout=10)
                except subprocess.TimeoutExpired:
                    process.kill()
                    process.wait()
