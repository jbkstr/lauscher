#!/usr/bin/env python3
"""Layoutprüfungen (als Maus-Gerät), Offline-Prüfung und mit --a11y die A11y-Prüfung (Touch emuliert) lokal ausführen.

Standard ist Chrome. --browser firefox und --browser webkit (Safari) prüfen dasselbe in den anderen Browsern."""
import argparse
from importlib import import_module
import json
from pathlib import Path
import shlex
import sys
import time

from local_browser import browser, load_script
import pwa_check
import start_check

scope = import_module("text-smoke-scope")


def viewport(value):
    try:
        w, h = map(int, value.lower().split("x"))
        if w > 0 and h > 0:
            return [w, h]
    except ValueError:
        pass
    raise argparse.ArgumentTypeError("Viewport z. B. 360x640 angeben")


def parse_args():
    parser = argparse.ArgumentParser(description=__doc__)
    target = parser.add_mutually_exclusive_group(required=True)
    target.add_argument("--screen", action="append", help="Textansicht oder Präfix, z. B. space")
    target.add_argument("--group", action="append", choices=scope.ALL_GROUPS + ["selftest"])
    target.add_argument("--changed", action="store_true", help="Textlayout nach text-smoke-scope.py")
    target.add_argument("--all-text", action="store_true", help="Alle Textgruppen und Sprachen")
    target.add_argument("--mode", action="append", help="Übungslayout für Modus-ID")
    target.add_argument("--all-modes", action="store_true", help="Vollständiger Übungs-Smoke")
    target.add_argument("--self-test", action="store_true", help="Selbsttest des Textlayouts, mit --a11y der A11y-Prüfung")
    target.add_argument("--start", action="store_true", help="App-Start mit leerem, altem und vollem Profil, geteilter Link, alle Ansichten und je Bereich eine Übung")
    target.add_argument("--pwa", action="store_true", help="Offline-Start nach dem ersten Besuch und Neuladen während der Installation")
    target.add_argument("--monkey", action="store_true", help="Deterministisches UI-/Session-Monkey-Fuzzing im Browser")
    parser.add_argument("--browser", choices=["chrome", "firefox", "webkit"], default="chrome",
                        help="webkit ist auf dem Mac Safari, unter Linux WebKitGTK")
    parser.add_argument("--a11y", action="store_true",
                        help="Statt Layout: Namen, Zustände, Tastatur, Fokus, Ansagen, Tippflächen, Kontrast in allen Themes, Bewegung")
    parser.add_argument("--lang", action="append", choices=scope.ALL_LANGS, help="Wiederholbar, Standard de")
    parser.add_argument("--viewport", action="append", type=viewport, help="Wiederholbar, z. B. 375x667")
    parser.add_argument("--seed", type=int, default=1, help="Seed für --monkey (Standard 1)")
    parser.add_argument("--steps", type=int, default=45, help="Schritte je Fenstergröße für --monkey (Standard 45)")
    parser.add_argument("--base", default="main")
    parser.add_argument("--all-langs", action="store_true", help="Alle Sprachen")
    parser.add_argument("--timeout", type=int, default=3600, help="Zeitlimit für den Smoke in Sekunden")
    parser.add_argument("--chrome", "--browser-path", dest="chrome", help="Pfad zum Browser, sonst automatisch")
    args = parser.parse_args()
    if args.timeout <= 0 or args.steps <= 0 or any(not v.strip() for v in (args.screen or args.mode or [])):
        parser.error("Zeitlimit und --steps müssen positiv sein, Namen dürfen nicht leer sein.")
    if args.lang and (args.all_langs or args.changed or args.all_text):
        parser.error("--lang nur für gezielte Prüfungen verwenden")
    if args.self_test and (args.lang or args.viewport or args.all_langs):
        parser.error("Der Selbsttest hat feste Vorgaben.")
    if args.a11y and args.browser != "chrome":
        parser.error("--a11y gibt es nur in Chrome: Namen und Rollen für Bildschirmleser liefert nur Chrome")
    if args.monkey and args.a11y:
        parser.error("--monkey läuft ohne --a11y.")
    if (args.pwa or args.start) and (args.a11y or args.lang or args.viewport or args.all_langs):
        parser.error("--pwa und --start haben feste Vorgaben.")
    if args.a11y and args.changed:
        parser.error("--a11y braucht eine Auswahl: --screen, --group, --mode, --all-text oder --all-modes")
    if args.base != "main" and not args.changed:
        parser.error("--base nur mit --changed")
    return args


def run_a11y_self_test(client):
    for script in ("text-layout-smoke.js", "a11y-smoke.js"):
        load_script(client, script)
    result = client.eval_js("window.__lauscherA11y.runSelfTest()")
    print("A11y-Selbsttest: " + json.dumps(result, ensure_ascii=False))
    return 0 if result["ok"] else 1


def run(client, exercise, options, timeout, self_test=False, a11y=False):
    script = "browser-smoke.js" if exercise else "text-layout-smoke.js"
    function = "runLauscherSmoke" if exercise else "runLauscherTextSmoke"
    if self_test:
        function += "SelfTest"
    report = "window.__lauscherSmoke" if exercise else "window.__lauscherTextSmoke"
    probe = ""
    if a11y:
        for helper in ("text-layout-smoke.js", "a11y-smoke.js"):
            load_script(client, helper)
        probe = ", probe: window.__lauscherA11y." + ("exerciseProbe" if exercise else "probeScreen")
    load_script(client, script)
    client.eval_js(f"void {function}({{...{json.dumps(options)}{probe}}})")
    end = time.monotonic() + timeout
    while True:
        status = client.eval_js(f"({{status:{report}.status, current:{report}.current}})")
        if status["status"] != "running":
            break
        if time.monotonic() >= end:
            raise TimeoutError(f"Zeitlimit {timeout}s überschritten bei {status['current'] or 'Start'}")
        time.sleep(.25)
    return client.eval_js("""(() => {
        const {status, done, total, summary, fatal, plan, failures, findings, selfTest, results} = """ + report + """;
        return {status, done, total, summary, fatal, plan, selfTest,
            issues: failures || findings, consoleErrors: window.auditErrors,
            skippedWrong: results?.filter(r => !r.afterWrong).length,
            skippedRight: results?.filter(r => !r.afterRight).length};
    })()""")


def evaluate(report, options, exercise, self_test=False):
    print(report["summary"] if not self_test else "Selbsttest: " + str(report.get("selfTest")))
    problems = []
    if report["status"] != "done" or not report["total"] or report["done"] != report["total"]:
        problems.append("Übersprungen oder unvollständig: " + (report.get("fatal") or "Prüfumfang kontrollieren"))
    plan = report.get("plan") or {}
    if exercise:
        actual = {entry["mode"] for entry in plan}
        missing = set(options.get("modes", [])) - actual
        if report.get("skippedWrong"):
            print(f"Hinweis: Falschantwort bei {report['skippedWrong']} Fällen übersprungen.")
        if report.get("skippedRight"):
            print(f"Hinweis: Richtige Antwort bei {report['skippedRight']} Fällen übersprungen.")
    else:
        missing = {s for s in options.get("screens", [])
                   if not any(item.startswith(s) for item in plan.get("screens", []))}
        missing.update(set(options.get("groups", [])) - set(plan.get("groups", [])))
    if missing:
        problems.append("Übersprungen: " + ", ".join(sorted(missing)))
    problems.extend("Konsole: " + str(m) for m in report.get("consoleErrors", []))
    if self_test:
        if not report.get("selfTest", {}).get("ok"):
            problems.append("Selbsttest fehlgeschlagen")
    else:
        warnings = 0
        for issue in report["issues"]:
            if exercise:
                problems.append("{viewport} {lang} {mode} L{level} · {problems}".format(**issue))
            else:
                message = "{example} · {type} · {path} · {detail}".format(**issue)
                if issue["severity"] == "error":
                    problems.append(message)
                elif issue["severity"] == "warn":
                    warnings += 1
                    if warnings <= 3:
                        print("Warnung: " + message[:250])
        if warnings > 3:
            print(f"… {warnings - 3} weitere Warnungen")
    for message in problems[:5]:
        print("Fehler: " + message[:350])
    if len(problems) > 5:
        print(f"… {len(problems) - 5} weitere Fehler")
    return 1 if problems else 0


def evaluate_a11y(client):
    probes, findings = client.eval_js("[window.__lauscherA11y.probes, window.__lauscherA11y.findings()]")
    errors, warnings, hints = ([f for f in findings if f["severity"] == s] for s in ("error", "warn", "hint"))
    print(f"A11y: {probes} Zustände gemessen, {len(errors)} Fehler, {len(warnings)} Warnungen, {len(hints)} Hinweise")
    for finding in errors + warnings:
        label = "Fehler" if finding["severity"] == "error" else "Warnung"
        screens = finding["screens"]
        more = f" (+{len(screens) - 4})" if len(screens) > 4 else ""
        print(f"{label}: {finding['type']} · {finding['path']}\n    {' | '.join(finding['details'][:2])}\n    {', '.join(screens[:4])}{more}")
    if hints:
        print("Hinweis: Tippfläche unter 44 px bei " + ", ".join(f["path"].split(" > ")[-1] for f in hints))
    if not probes:
        print("Fehler: nichts gemessen")
    print("Von Hand prüfen: Checkliste „A11y-Prüfung“ (python3 scripts/context.py --topic testing#a11y-pruefung)")
    return 1 if errors or not probes else 0


def run_monkey(client, options, timeout):
    load_script(client, "monkey-smoke.js")
    client.eval_js(f"void runLauscherMonkey({json.dumps(options)})")
    end = time.monotonic() + timeout
    while True:
        status = client.eval_js("({status:window.__lauscherMonkey.status, current:window.__lauscherMonkey.current})")
        if status["status"] != "running":
            break
        if time.monotonic() >= end:
            raise TimeoutError(f"Zeitlimit {timeout}s überschritten bei {status['current'] or 'Start'}")
        time.sleep(.25)
    report = client.eval_js("""(() => {
        const {status, done, total, seed, summary, fatal, failures, history} = window.__lauscherMonkey;
        return {status, done, total, seed, summary, fatal, failures, history, consoleErrors: window.auditErrors};
    })()""")
    print(report["summary"] or f"Monkey-Fuzz: {report['done']}/{report['total']}")
    problems = []
    if report["status"] != "done" or report["done"] != report["total"]:
        problems.append("Unvollständig: " + (report.get("fatal") or "Abbruch"))
    problems.extend("Konsole: " + str(m) for m in (report.get("consoleErrors") or []))
    for issue in report.get("failures") or []:
        problems.append("{viewport} Schritt {step} ({action}) · {problems}".format(**issue))
    for message in problems[:8]:
        print("Fehler: " + message[:350])
    if len(problems) > 8:
        print(f"… {len(problems) - 8} weitere Fehler")
    if problems and report.get("history"):
        print("Letzte Aktionen: " + " → ".join(report["history"][-10:]))
    return 1 if problems else 0


def main():
    args = parse_args()
    if args.pwa:
        return pwa_check.run(args.chrome, args.browser)
    if args.monkey:
        options = {"seed": args.seed, "steps": args.steps}
        if args.viewport:
            options["viewports"] = args.viewport
        if args.lang:
            options["langs"] = args.lang
        print(("" if args.browser == "chrome" else args.browser + " · ") + "Monkey · " + json.dumps(options, ensure_ascii=False), flush=True)
        with browser(args.chrome, engine=args.browser) as client:
            return run_monkey(client, options, args.timeout)
    if args.start:
        with browser(args.chrome, engine=args.browser) as client:
            code = start_check.run(client)
            options = {"langs": ["de"], "viewports": [[375, 667]], "levels": "max", "modes": client.eval_js(start_check.MODE_PER_AREA)}
            print("Je Bereich eine Übung: " + ", ".join(options["modes"]), flush=True)
            report = run(client, True, options, args.timeout)
            return max(code, evaluate(report, options, True))
    exercise = bool(args.mode or args.all_modes)
    all_langs = args.all_langs or (args.all_text and not args.a11y)
    options = {"langs": scope.ALL_LANGS if all_langs else (args.lang or ["de"])}
    if args.changed:
        _, langs, groups, _ = scope.plan(args.base, args.all_langs)
        if not langs or not groups:
            print("Übersprungen: keine textrelevanten Änderungen gegen " + args.base)
            return 2
        options.update(langs=langs, groups=groups)
    for key in ("screen", "group", "mode", "viewport"):
        if getattr(args, key):
            options[key + "s"] = getattr(args, key)
    if args.a11y and exercise:
        options.setdefault("viewports", [[360, 640], [667, 300]])
    if args.a11y and args.self_test:
        with browser(args.chrome, a11y=True) as client:
            return run_a11y_self_test(client)
    print(("" if args.browser == "chrome" else args.browser + " · ") + ("A11y · " if args.a11y else "") + ("Übungen" if exercise else "Text") + " · " + json.dumps(options, ensure_ascii=False), flush=True)
    with browser(args.chrome, a11y=args.a11y, engine=args.browser) as client:
        report = run(client, exercise, options, args.timeout, args.self_test, args.a11y)
        code = evaluate_a11y(client) if args.a11y else 0
    return max(code, evaluate(report, options, exercise, args.self_test))


if __name__ == "__main__":
    try:
        code = main()
    except (OSError, RuntimeError) as error:
        print(f"Abbruch: {error}", file=sys.stderr)
        code = 2
    if code:
        print("Wiederholen: " + shlex.join(["python3", *sys.argv]), file=sys.stderr)
    sys.exit(code)
