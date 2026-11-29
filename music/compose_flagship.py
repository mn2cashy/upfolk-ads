"""Flagship ad score. Run: py -3.13 music/compose_flagship.py
Writes public/audio_flagship.wav. Dramatic hook -> tension -> warm reveal -> proof groove -> resolve.
"""
import json, os, pathlib, sys
import numpy as np, soundfile as sf

ROOT = pathlib.Path(__file__).resolve().parent.parent
os.chdir(ROOT)
SR = 44100
tl = json.load(open('src/timings_flagship.json', encoding='utf-8'))
total = round(tl['lines'][-1]['end'] + 1.6, 2)
N = int(total * SR)
rng = np.random.default_rng(77)


def smooth(x, w):
    w = max(1, int(w)); cs = np.cumsum(np.concatenate([np.zeros(1), x]))
    y = (cs[w:] - cs[:-w]) / w
    return np.concatenate([y, np.full(len(x) - len(y), y[-1] if len(y) else 0)])


def lp(x, fc): return smooth(x, SR / max(40, fc))


def saw(f, n, ph=0.0):
    t = np.arange(n) / SR
    return 2 * ((t * f + ph) % 1.0) - 1


def env(n, a=0.005, d=0.3):
    t = np.arange(n) / SR
    return np.minimum(1, t / a) * np.exp(-t / d)


def put(buf, x, t, g=1.0):
    i = int(t * SR)
    if i < 0 or i >= buf.shape[-1]: return
    j = min(buf.shape[-1], i + x.shape[-1])
    buf[..., i:j] += x[..., : j - i] * g


def kick(g=1.0):
    n = int(0.38 * SR); t = np.arange(n) / SR
    f = 48 + 120 * np.exp(-t * 22)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9) * g


def clap(g=1.0):
    n = int(0.22 * SR); x = rng.standard_normal(n); x = x - lp(x, 900)
    return x * env(n, 0.002, 0.07) * g * 0.6


def hat(g=1.0, d=0.03):
    n = int(0.12 * SR); x = np.diff(rng.standard_normal(n), prepend=0)
    return x * env(n, 0.001, d) * g * 0.35


def pluck(f, g=1.0, d=0.16):
    n = int(0.5 * SR); x = (saw(f, n) + saw(f * 1.005, n)) * 0.5
    return lp(x, 2600) * env(n, 0.002, d) * g


def bass(f, dur, g=1.0):
    n = int(dur * SR)
    x = lp(saw(f, n) + 0.6 * np.sin(2 * np.pi * f * np.arange(n) / SR), 420)
    return x * np.minimum(1, np.arange(n) / (0.01 * SR)) * np.exp(-np.arange(n) / SR / (dur * 0.9)) * g


def pad(freqs, dur, g=1.0):
    n = int(dur * SR); x = np.zeros(n)
    for f in freqs:
        for dt in (-0.004, 0.0, 0.004): x += saw(f * (1 + dt), n, rng.random())
    x = lp(x, 1100) / (len(freqs) * 3)
    a = np.minimum(1, np.arange(n) / (0.6 * SR)) * np.minimum(1, (n - np.arange(n)) / (0.5 * SR))
    return x * a * g


def bell(f=880, g=0.4):
    n = int(0.8 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 2.01 * t)) * np.exp(-t * 6) * g


def boom(g=1.0):
    n = int(1.5 * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * (36 + 60 * np.exp(-t * 6)) * t) * np.exp(-t * 2.2)
    c = (rng.standard_normal(n) - lp(rng.standard_normal(n), 1500)) * np.exp(-t * 3) * 0.25
    return (s + c) * g


def whoosh(dur, g=1.0):
    n = int(dur * SR); t = np.arange(n) / SR
    x = lp(rng.standard_normal(n), 3000) - lp(rng.standard_normal(n), 300)
    return x * (np.sin(np.pi * t / dur) ** 2) * g * 2.4


# segment cuts
hook, problem, turn, proof, cta = tl['lines'][0]['start'], tl['lines'][1]['start'], tl['lines'][2]['start'], tl['lines'][3]['start'], tl['lines'][4]['start']

music = np.zeros((2, N))

# 0-hook: single deep drone, tension
n = int(hook * SR); tt = np.arange(n) / SR
drone = (np.sin(2 * np.pi * 55 * tt) + 0.4 * np.sin(2 * np.pi * 82.4 * tt)) * (0.3 + 0.2 * np.sin(2 * np.pi * 0.5 * tt))
music[:, :n] += drone * 0.5

# problem: low pulse + sparse plucks
a, b = hook, problem
beat = 60 / 90
for t in np.arange(a, b, beat):
    if t >= b: break
    put(music, np.stack([kick(0.7)] * 2), t)
    put(music, np.stack([pluck(164.8, 0.3)] * 2), t + 0.25)

# turn: riser -> boom -> warm chord swell
r0, r1 = problem + 0.5, turn
n = int((r1 - r0) * SR); tt = np.arange(n) / SR
x = lp(rng.standard_normal(n), 6000) - lp(rng.standard_normal(n), 400)
put(music, np.stack([x * (tt / (r1 - r0)) ** 2.2 * 1.6] * 2), r0)
put(music, np.stack([boom(1.2)] * 2), turn)
put(music, np.stack([whoosh(0.9, 0.65)] * 2), turn)

# proof: groove 108 bpm
beat = 60 / 108
chords = [([220, 261.63, 329.63], 55), ([261.63, 329.63, 392], 65.41), ([174.61, 220, 261.63], 43.65), ([196, 246.94, 293.66], 49)]
for bi, t in enumerate(np.arange(turn, cta, beat)):
    if t >= cta: break
    ch, root = chords[bi % 4]
    put(music, np.stack([kick(0.65)] * 2), t)
    put(music, np.stack([clap(0.55)] * 2), t + beat / 2)
    put(music, np.stack([hat(0.6)] * 2), t + beat / 4)
    put(music, np.stack([bass(root, beat * 0.8, 0.38)] * 2), t)
    if bi % 4 == 0:
        p = pad(ch, beat * 4, 0.42); put(music, np.stack([p, p]), t)

# cta: resolve
p = pad([261.63, 329.63, 392.0, 523.25], 7.0, 0.75); put(music, np.stack([p, p]), cta)
put(music, np.stack([boom(0.9)] * 2), cta)

# sfx at each proof beat
sfx = np.zeros((2, N))
cuts = [hook, problem, turn, proof, cta]
for c in cuts:
    put(sfx, np.stack([whoosh(0.3, 0.4)] * 2), max(0, c - 0.1))
# proof line: pops every ~3s
for st in np.arange(proof, cta, 3.2):
    put(sfx, np.stack([bell(1046, 0.35)] * 2), st)

vo, vsr = sf.read('public/vo_flagship.wav', dtype='float32')
vo = np.interp(np.linspace(0, len(vo) - 1, int(len(vo) * SR / vsr)), np.arange(len(vo)), vo)
v = np.zeros(N); v[: min(N, len(vo))] = vo[:N]
e = smooth(np.abs(v), 0.06 * SR)
e = np.clip(e / (np.percentile(e, 97) + 1e-6), 0, 1)
e = smooth(e, 0.2 * SR)
duck = 1 - 0.72 * np.clip(e * 1.7, 0, 1)
m = music * duck
fi = int(0.4 * SR); fo = int(1.4 * SR)
m[:, :fi] *= np.linspace(0, 1, fi); m[:, -fo:] *= np.linspace(1, 0, fo)
sfx[:, -fo:] *= np.linspace(1, 0, fo)
m = m / (np.abs(m).max() + 1e-6) * 0.55
out = np.stack([v, v]) * 0.95 + m + sfx * 0.28
peak = np.abs(out).max(); out = out / peak * 0.89
sf.write('public/audio_flagship.wav', out.T.astype('float32'), SR)
print('flagship total', total, 'peak', round(float(peak), 2))
