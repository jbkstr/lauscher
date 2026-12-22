#!/usr/bin/env python3
"""Bestehende Layoutprüfungen in lokalem Headless-Chrome ausführen (kein Touch-Test)."""
import argparse
from importlib import import_module
import json
from pathlib import Path
import shlex
import sys
import time

from local_browser import browser

scope = import_module("text-smoke-scope")
HERE = Path(__file__).resolve().parent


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
    target.add_argument("--self-test", action="store_true", help="Textlayout-Selbsttest")
    parser.add_argument("--lang", action="append", choices=scope.ALL_LANGS, help="Wiederholbar, Standard de")
    parser.add_argument("--viewport", action="append", type=viewport, help="Wiederholbar, z. B. 375x667")
    parser.add_argument("--base", default="main")
    parser.add_argument("--all-langs", action="store_true", help="Alle zehn Sprachen")
    parser.add_argument("--timeout", type=int, default=3600, help="Zeitlimit für den Smoke in Sekunden")
    parser.add_argument("--chrome", help="Pfad zu Chrome/Chromium")
    args = parser.parse_args()
    if args.timeout <= 0 or any(not v.strip() for v in (args.screen or args.mode or [])):
        parser.error("Zeitlimit muss positiv sein, Namen dürfen nicht leer sein.")
    if args.lang and (args.all_langs or args.changed or args.all_text):
        parser.error("--lang nur für gezielte Prüfungen verwenden")
    if args.self_test and (args.lang or args.viewport or args.all_langs):
        parser.error("Der Selbsttest hat feste Vorgaben.")
    if args.base != "main" and not args.changed:
        parser.error("--base nur mit --changed")
    return args


def run(client, exercise, options, timeout, self_test=False):
    script = "browser-smoke.js" if exercise else "text-layout-smoke.js"
    function = "runLauscherSmoke" if exercise else "runLauscherTextSmoke"
    if self_test:
        function += "SelfTest"
    report = "window.__lauscherSmoke" if exercise else "window.__lauscherTextSmoke"
    client.eval_js((HERE / script).read_text())
    client.eval_js(f"void {function}({json.dumps(options)})")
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


def main():
    args = parse_args()
    exercise = bool(args.mode or args.all_modes)
    options = {"langs": scope.ALL_LANGS if args.all_langs or args.all_text else (args.lang or ["de"])}
    if args.changed:
        _, langs, groups, _ = scope.plan(args.base, args.all_langs)
        if not langs or not groups:
            print("Übersprungen: keine textrelevanten Änderungen gegen " + args.base)
            return 2
        options.update(langs=langs, groups=groups)
    for key in ("screen", "group", "mode", "viewport"):
        if getattr(args, key):
            options[key + "s"] = getattr(args, key)
    print(("Übungen" if exercise else "Text") + " · " + json.dumps(options, ensure_ascii=False), flush=True)
    with browser(args.chrome) as client:
        report = run(client, exercise, options, args.timeout, args.self_test)
    return evaluate(report, options, exercise, args.self_test)


if __name__ == "__main__":
    try:
        code = main()
    except (OSError, RuntimeError) as error:
        print(f"Abbruch: {error}", file=sys.stderr)
        code = 2
    if code:
        print("Wiederholen: " + shlex.join(["python3", *sys.argv]), file=sys.stderr)
    sys.exit(code)
