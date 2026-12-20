#!/usr/bin/env python3
"""Lokaler WebAudio-Test mit echtem Chrome. Keine Abhängigkeiten außer Python 3 und Chrome.
python3 scripts/audio-audit.py [--full] [--live] [--out docs/audio-audit/run-1]
--check prüft auch die in der Ausgangsversion fehlerhaften Fälle.
"""
from __future__ import annotations

import argparse
import base64
import hashlib
import json
import re
import struct
import time
from pathlib import Path

from local_browser import browser, capture

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent


def write_wav(path, rate, pcm):
    # IEEE Float, stereo interleaved, ohne Pegeländerung oder Quantisierung
    assert len(pcm) % 8 == 0
    header = struct.pack('<4sI4s4sIHHIIHH4sII4sI', b'RIFF', len(pcm)+48, b'WAVE',
        b'fmt ', 16, 3, 2, rate, 8*rate, 8, 32, b'fact', 4, len(pcm)//8, b'data', len(pcm))
    path.write_bytes(header + pcm)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--out', type=Path, default=ROOT/'docs'/'audio-audit'/time.strftime('%Y%m%d-%H%M%S'))
    parser.add_argument('--full', action='store_true')
    parser.add_argument('--live', action='store_true')
    parser.add_argument('--check', action='store_true')
    parser.add_argument('--only', default='.', help='Regulärer Ausdruck für Fallnamen')
    parser.add_argument('--rates', default='48000,44100')
    args = parser.parse_args()
    out = args.out.resolve()
    out.mkdir(exist_ok=False, parents=True)
    inputs = [ROOT / 'audio.js', HERE/'audio-audit.js', *sorted((ROOT/'js').glob('*.js')),
              *sorted(p for p in (ROOT/'samples').glob('*-bundle.js') if 'mascot' not in p.name)]
    manifest = dict(git=capture.read_git_commit(), inputs={
        str(p.relative_to(ROOT)): hashlib.sha256(p.read_bytes()).hexdigest() for p in inputs}, cases={})
    issues = []
    with browser(warnings=True) as c:
        c.eval_js((HERE / 'audio-audit.js').read_text())
        manifest['browser'] = c.call('Browser.getVersion')['product']
        print(manifest['browser'], out, flush=True)
        if args.live:
            c.call('Performance.enable')
            c.eval_js('audit.liveInit()')
            manifest['live'] = []
            for load in [False, True]:
                def counters():
                    return {m['name']:m['value'] for m in c.call('Performance.getMetrics')['metrics']
                            if m['name'] in ('TaskDuration','JSHeapUsedSize','Timestamp','Nodes')}
                before = counters()
                trial = c.eval_js('audit.live(' + json.dumps(load) + ')')
                trial.update(before=before, after=counters())
                if not trial['events'] or not trial['digital'] or not trial['restart'] or any(trial['remaining']):
                    issues.append(('Echtzeit', load, 'Ausgabe, Neustart oder Aufräumen fehlgeschlagen'))
                manifest['live'].append(trial)
                print('Live', load, len(trial['events']), trial['remaining'], flush=True)
        for rate in map(int, args.rates.split(',')):
            path = out / str(rate)
            path.mkdir()
            info = c.eval_js(f'audit.init({rate})')
            manifest[str(rate)] = info
            for row in info['pitch']:
                # Ein Halbton trennt falsche Tonklassen von Feinstimmungsfragen.
                if row['hz'] <= 1100 and (row['cents'] is None or abs(row['cents']) >= 100):
                    issues.append((rate, 'Pitch', row))
            print(rate, info['counts'], flush=True)
            cases = c.eval_js(f'audit.cases({json.dumps(args.full)})')
            names = [name for name in cases if re.search(args.only, name)]
            if not names:
                raise ValueError('Keine passenden Fälle')
            for n, name in enumerate(names):
                result = c.eval_js(f'audit.render({json.dumps(name)})')
                pcm = base64.b64decode(result.pop('data'), validate=True)
                write_wav(path / (name+'.wav'), rate, pcm)
                result['pcmSHA256'] = hashlib.sha256(pcm).hexdigest()
                manifest['cases'][f'{rate}/{name}'] = result
                if result['error'] or not (0 <= result['peak'] < 1):
                    issues.append((rate, name, result))
                if n % 25 == 0 or n == len(names)-1:
                    print(f'{rate} · {n+1}/{len(names)} · {name}', flush=True)
                    (out/'manifest.json').write_text(json.dumps(manifest, indent=2))
        manifest['warnings'] = c.eval_js('auditErrors')
        if manifest['warnings']:
            issues.append(manifest['warnings'])
    (out/'manifest.json').write_text(json.dumps(manifest, indent=2))
    print('Auffälligkeiten', issues)
    if args.check and issues:
        raise SystemExit(1)


if __name__ == '__main__':
    main()
