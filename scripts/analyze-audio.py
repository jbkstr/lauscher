#!/usr/bin/env python3
"""Zusätzliche Offline-Messungen für audio-audit.py (lokales NumPy, keine App-Abhängigkeit).
Liest das Float-WAV-Format des Renderers. Messwerte und lautheitsangepasste Hörkopien
liegen separat von den unveränderten Aufnahmen.
"""
from __future__ import annotations
import argparse
import csv
import json
import math
from functools import lru_cache
from pathlib import Path
import os
import struct
import wave
import numpy as np


def read(path):
    data = path.read_bytes()
    assert data[20:24] == b'\x03\0\x02\0' and data[48:52] == b'data'
    sr = struct.unpack_from('<I', data, 24)[0]
    return np.frombuffer(data, '<f4', offset=56).reshape(-1, 2).astype(float), sr


def db(x):
    return float(20*np.log10(max(1.e-9, x)))


def rms(x):
    return np.sqrt(np.mean(x*x))


def true_peak(x):
    # 4 Phasen, fensterbegrenzte sinc-Interpolation, 64 Taps je Zwischenphase.
    peak = np.max(abs(x))
    for frac in [0.25, 0.5, 0.75]:
        h = np.sinc(np.arange(-31,33)-frac)*np.kaiser(64, 8.6)
        for channel in x.T:
            peak = max(peak, np.max(abs(np.convolve(channel, h/h.sum()))))
    return peak


@lru_cache(maxsize=8)
def weighting(n, sr):
    # K-Bewertung, Hoch-Shelf und RLB-Hochpass als komplexer Frequenzgang.
    z = np.exp(-2j*np.pi*np.fft.rfftfreq(n))
    k = math.tan(math.pi*1681.974450955533/sr)
    q = 0.7071752369554196
    vh = 10**(3.999843853973347/20)
    vb = vh**0.4996667741545416
    shelf = (vh*(1-z)**2 + vb*k/q*(1-z*z) + k*k*(1+z)**2)/(
        (1-z)**2 + k/q*(1-z*z) + k*k*(1+z)**2)
    k = math.tan(math.pi*38.13547087602444/sr)
    q = 0.5003270373238773
    return shelf * (1+k/q+k*k)*(1-z)**2/((1-z)**2+k/q*(1-z*z)+k*k*(1+z)**2)


def loudness(x,sr):
    n = 1 << (len(x)+sr//4-1).bit_length()
    y = np.fft.irfft(np.fft.rfft(x.T,n)*weighting(n,sr),n)[:,:len(x)]
    hop = sr//10
    p = (y[:,:len(x)//hop*hop]**2).reshape(2,-1,hop).sum(0).mean(1)
    blocks = np.convolve(p, np.ones(4)/4, 'valid')
    blocks = blocks[blocks>10**((-70+0.691)/10)]
    if not len(blocks):
        return None
    return float(-0.691+10*np.log10(np.mean(blocks[blocks>blocks.mean()/10])))


def spectrum(x,sr,target):
    # Hann-Fenster, interpolierte lokale Maxima um die Sollharmonischen.
    n = 1 << (len(x)*4-1).bit_length()
    s = np.abs(np.fft.rfft(x.T*np.hanning(len(x)), n))
    s = np.sqrt(np.mean(s*s,axis=0))
    hz = np.fft.rfftfreq(n,1/sr)
    center = float(np.sum(hz*s)/max(s.sum(),1.e-15))
    values = {}
    if target and s.max()>0:
        # Der lauteste Peak kann der zweite Teilton sein. Bei zwei kräftigen
        # ungeraden Teiltönen der Unteroktave auch dieses Raster testen.
        ref = target
        def relative_peak(f):
            lo,hi = np.searchsorted(hz, [f*0.975,f*1.025])
            return db(s[lo:hi].max()/s.max())
        values['subOctaveDb'] = relative_peak(target/2)
        if values['subOctaveDb'] > -20 and relative_peak(target*1.5) > -25:
            ref = target/2
        partials = []
        for j in range(1,9):
            c = ref*j
            if c > 0.48*sr:
                break
            w = min(0.43*ref, 0.045*c)
            lo,hi = np.searchsorted(hz,[c-w,c+w])
            i = lo + int(s[lo:hi].argmax())
            a,b,d = np.log(np.maximum(1.e-12,s[i-1:i+2]))
            if b <= max(a,d) or s[i]<s.max()*0.01:
                continue
            f = (i+0.5*(a-d)/(a-2*b+d))*sr/n
            partials.append((j,f,s[i]))
        if partials:
            f0 = np.median([f/j for j,f,h in partials[:3]])
            if partials[0][0]==1 and partials[0][2] > 0.1*s.max():
                f0 = partials[0][1]
            values.update(f0=f0, cents=1200*math.log2(f0/target), firstPartial=partials[0][0],
                          confidenceBins=len(partials))
            for j,f,h in partials:
                values[f'h{j}dB'] = db(h/s.max())
                if j>1:
                    values[f'stretch{j}ct'] = 1200*math.log2(f/(j*f0))
    return center, values


def measure(path):
    x,sr = read(path)
    name = path.stem
    peak = np.max(abs(x))
    mono = x.mean(axis=1)
    level = db(rms(x))
    step = sr//200
    env = np.sqrt(np.mean(x[:len(x)//step*step].reshape(-1,step*2)**2,axis=1))
    result = dict(name=name,rate=sr,seconds=len(x)/sr,peak=db(peak), dBTP=db(true_peak(x)),
        rms=level,crest=db(peak)-level, lufs=loudness(x,sr), dc=db(max(abs(x.mean(0)))),
        monoLoss=level-db(rms(mono)), clips=int(np.sum(abs(x)>=1)),
        correlation=np.mean(x[:,0]*x[:,1])/max(1e-18,rms(x[:,0])*rms(x[:,1])),
        maxDelta=db(np.max(abs(np.diff(x,axis=0)))), floor=db(rms(x[:int(sr*.015)])),
        tail=db(rms(x[-int(sr*.05):])))
    if peak>1e-6:
        active = env[env>env.max()*0.01]
        result['rangeDb'] = db(np.percentile(active,95)/np.percentile(active,5))
        for fraction in (0.1,0.9):
            idx = np.nonzero(env>fraction*env.max())[0]
            result['on'+str(int(fraction*100))] =idx[0]*step/sr
            result['off'+str(int(fraction*100))] = (idx[-1]+1)*step/sr
    if name.startswith(('note-','long-','demo-','fallback-','tone-','tuner-normal')):
        is_note = name.startswith('note-')
        start = 0.1 if is_note or name.startswith(('long-','fallback-')) else 0.028
        target = 440*2**((int(name.split('-')[-1])-69)/12) if is_note else None
        if name.startswith('tone-'):
            target = int(name.split('-')[-1])
        if name=='tuner-normal':
            target = 440
        def piece(a,b):
            return x[int((start+a)*sr):int((start+b)*sr)]
        result['attackHz'] = spectrum(piece(0,0.1),sr,None)[0]
        result['bodyHz'], details = spectrum(piece(0.12,0.82),sr,target)
        result.update(details)
        for label,a,b in [('early',0,.15),('body',.35,.55),('late',.9,1.1),('release',1.25,1.45)]:
            result[label] = db(rms(piece(a,b)))
        if is_note and 'on90' in result:
            result['attackMs'] = 1000*(result['on90']-result['on10'])
            result['releaseMs'] = 1000*(result['off10']-1.25)
    return result


def listen_copy(path, x, sr, gain):
    with wave.open(str(path),'wb') as w:
        w.setparams((2,2,sr,0,'NONE',''))
        pcm = np.rint(x*gain*32767)
        assert np.max(abs(pcm)) <= 32767
        w.writeframes(pcm.astype('<i2').tobytes())


def compare(base, current, out):
    out.mkdir(parents=True,exist_ok=True)
    records = {}
    def group(groupname, files):
        values = {label:read(path) for label,path in files.items()}
        levels = {label:loudness(x,sr) for label,(x,sr) in values.items()}
        # Gemeinsamer Zielwert je Satz, mit 2 dBTP Reserve, ohne Limiter.
        goal = min([-20]+[levels[k]-db(true_peak(x))-2 for k,(x,sr) in values.items() if levels[k] is not None])
        records[groupname] = {}
        for k,(x,sr) in values.items():
            gain = 10**((goal-levels[k])/20) if levels[k] is not None else 1
            listen_copy(out/f'{groupname}-{k}.wav',x,sr,gain)
            records[groupname][k] = dict(source=os.path.relpath(files[k],out.parent),lufs=levels[k],
                gainDb=db(gain),matched=loudness(x*gain,sr))
    for key in ['tremolo','tremolo-mobile','sing-degree','stress','tuner-normal','phrase-bass','soul-funk','ensemble-rhythm-section']:
        group(key, dict(before=base/(key+'.wav'),after=current/(key+'.wav')))
    group('lesson', {p:current/f'lesson-{p}.wav' for p in ['natural','dry','concert','focus','warm']})
    (out/'levels.json').write_text(json.dumps(records,indent=2))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('run', type=Path)
    parser.add_argument('--compare', type=Path, help='Vorher-Ordner')
    args = parser.parse_args()
    rows = []
    for path in sorted(args.run.glob('[0-9]*/*.wav')):
        row = measure(path)
        rows.append(row)
        if len(rows)%100==0:
            print(len(rows),path,flush=True)
    with (args.run/'metrics.csv').open('w',newline='') as f:
        writer = csv.DictWriter(f, fieldnames=list(dict.fromkeys(k for row in rows for k in row)))
        writer.writeheader()
        writer.writerows(rows)
    if args.compare:
        compare(args.compare/'48000',args.run/'48000',args.run.parent/'matched')


if __name__ == '__main__':
    main()
