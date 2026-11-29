"""Upfolk ad score + sfx in numpy. Warm paper, light groove, ducks under the voice.
Writes public/audio.wav (44.1 kHz stereo). Run: py -3.13 music/compose_upfolk.py
"""
import json, numpy as np, soundfile as sf

SR = 44100
TOTAL = 59.0
rng = np.random.default_rng(29)


def smooth(x, w):
    w = max(1, int(w)); cs = np.cumsum(np.concatenate([np.zeros(1), x]))
    y = (cs[w:] - cs[:-w]) / w
    return np.concatenate([y, np.full(len(x) - len(y), y[-1] if len(y) else 0)])


def lp(x, fc):
    return smooth(x, SR / max(40, fc))


def saw(f, n, ph=0.0):
    t = np.arange(n) / SR
    return 2 * ((t * f + ph) % 1.0) - 1


def env(n, a=0.005, d=0.3):
    t = np.arange(n) / SR
    return np.minimum(1, t / a) * np.exp(-t / d)


def put(buf, x, t, g=1.0):
    i = int(t * SR)
    if i >= buf.shape[-1] or i < 0: return
    j = min(buf.shape[-1], i + x.shape[-1])
    buf[..., i:j] += x[..., : j - i] * g


def kick(g=1.0):
    n = int(0.38 * SR); t = np.arange(n) / SR
    f = 48 + 120 * np.exp(-t * 22)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9) * g


def clap(g=1.0):
    n = int(0.22 * SR); x = rng.standard_normal(n)
    x = x - lp(x, 900)
    return x * env(n, 0.002, 0.07) * g * 0.6


def hat(g=1.0, d=0.03):
    n = int(0.12 * SR); x = rng.standard_normal(n); x = np.diff(x, prepend=0)
    return x * env(n, 0.001, d) * g * 0.35


def pluck(f, g=1.0, d=0.14):
    n = int(0.5 * SR); x = (saw(f, n) + saw(f * 1.005, n)) * 0.5
    return lp(x, 2600) * env(n, 0.002, d) * g


def bass(f, dur, g=1.0):
    n = int(dur * SR); x = lp(saw(f, n) + 0.6 * np.sin(2 * np.pi * f * np.arange(n) / SR), 420)
    return x * np.minimum(1, np.arange(n) / (0.01 * SR)) * np.exp(-np.arange(n) / SR / (dur * 0.9)) * g


def pad(freqs, dur, g=1.0):
    n = int(dur * SR); x = np.zeros(n)
    for f in freqs:
        for dt in (-0.004, 0.0, 0.004): x += saw(f * (1 + dt), n, rng.random())
    x = lp(x, 1100) / (len(freqs) * 3)
    a = np.minimum(1, np.arange(n) / (0.6 * SR)) * np.minimum(1, (n - np.arange(n)) / (0.5 * SR))
    return x * a * g


def blip(f0, f1, g=1.0, d=0.1):
    n = int(0.22 * SR); t = np.arange(n) / SR
    f = f0 + (f1 - f0) * np.minimum(1, t / 0.05)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, d) * g


def ding(g=1.0):
    n = int(0.7 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 1568 * t) + 0.6 * np.sin(2 * np.pi * 2093 * t)) * np.exp(-t * 7) * g * 0.5


def whoosh(dur, g=1.0, up=True):
    n = int(dur * SR); x = rng.standard_normal(n); t = np.arange(n) / SR
    y = lp(x, 3000) - lp(x, 300)
    return y * (np.sin(np.pi * t / dur) ** 2) * g * 2.4


def boom(g=1.0):
    n = int(1.6 * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * (36 + 60 * np.exp(-t * 6)) * t) * np.exp(-t * 2.2)
    c = rng.standard_normal(n); c = (c - lp(c, 1500)) * np.exp(-t * 3) * 0.25
    return (s + c) * g


CHORDS = [
    ([261.63, 329.63, 392.0, 493.88], 65.41),   # Cmaj7
    ([220.0, 261.63, 329.63, 392.0], 55.0),     # Am7
    ([174.61, 220.0, 261.63, 329.63], 43.65),   # Fmaj7
    ([196.0, 246.94, 293.66, 392.0], 49.0),     # G
]


def gate(t, levels):
    lv = 0.0
    for a, l in levels:
        if t >= a: lv = l
    return lv


CUTS = [11.4, 18.0, 26.3, 32.3, 41.5, 50.0]
LEVELS = [(0, 2), (11.4, 1), (18.0, 3), (26.3, 3), (32.3, 3), (41.5, 2), (50.0, 3)]

N = int(TOTAL * SR)
music = np.zeros((2, N))
bpm = 104
beat = 60.0 / bpm

# the cold, low pulse in the "other place" (11.4 - 18 s)
a, b = 11.4, 18.0
n = int((b - a) * SR); tt = np.arange(n) / SR
cold = (np.sin(2 * np.pi * 55 * tt) + 0.5 * np.sin(2 * np.pi * 82.4 * tt)) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.7 * tt)) * 0.28
put(music, np.stack([cold] * 2), a)

# groove
for b in range(int(TOTAL / beat) + 4):
    t = b * beat
    if t >= TOTAL: break
    lv = gate(t, LEVELS)
    ch, root = CHORDS[(b // 4) % 4]
    bib = b % 4
    if lv >= 1:
        put(music, np.stack([kick(0.5 if lv < 2 else 0.82)] * 2), t)
    if lv >= 2:
        if bib in (1, 3): put(music, np.stack([clap(0.72)] * 2), t)
        for e in range(2): put(music, np.stack([hat(0.65 if e else 0.9)] * 2), t + e * beat / 2)
        put(music, np.stack([bass(root, beat * 0.9, 0.5)] * 2), t)
        put(music, np.stack([bass(root, beat * 0.45, 0.4)] * 2), t + beat * 0.5)
    if lv >= 3:
        arp = [ch[0] * 2, ch[1] * 2, ch[2] * 2, ch[1] * 4]
        for e in range(4): put(music, np.stack([pluck(arp[e], 0.32)] * 2), t + e * beat / 4)
        if bib == 0:
            p = pad(ch, beat * 4, 0.42); put(music, np.stack([p, p]), t)
    elif lv == 1 and bib == 0:
        p = pad([ch[0] / 2, ch[2] / 2], beat * 4, 0.4); put(music, np.stack([p, p]), t)

# riser into the reveal, then hits on every cut
a, b = 15.8, 18.0
n = int((b - a) * SR); tt = np.arange(n) / SR
x = lp(rng.standard_normal(n), 6000) - lp(rng.standard_normal(n), 400)
x = x * (tt / (b - a)) ** 2.2 * 1.4
s = np.sin(2 * np.pi * np.cumsum(220 * 2 ** (tt / (b - a) * 3)) / SR) * (tt / (b - a)) ** 2 * 0.45
put(music, np.stack([x + s] * 2), a)
put(music, np.stack([boom(1.15)] * 2), 18.0)
put(music, np.stack([whoosh(0.9, 0.65, False)] * 2), 18.0)
for c in CUTS[1:]:
    put(music, np.stack([kick(0.85)] * 2), c)
    put(music, np.stack([whoosh(0.35, 0.42)] * 2), c - 0.12)
# resolve at the end card
put(music, np.stack([boom(0.8)] * 2), 50.0)
p = pad([261.63, 329.63, 392.0, 523.25], 9.0, 0.7); put(music, np.stack([p, p]), 50.0)

# sfx pinned to the voice/UI moments
SFX = [
    ('ding', 1.9), ('tick', 4.6), ('pop', 5.2),              # hi, workshop, Bristol
    ('ding', 6.6), ('pop', 8.2), ('pop', 9.2),               # this is Upfolk, makers
    ('ding', 10.4), ('pop', 11.1),                           # small businesses
    ('tick', 12.6), ('tick', 13.7), ('swish', 15.5),         # job titles, humblebrags
    ('ding', 18.6), ('tick', 20.6), ('ding', 21.5),          # built, email, six digits
    ('pop', 22.7), ('ding', 25.5),                           # character, done
    ('pop', 27.8), ('ding', 29.2), ('pop', 31.4),            # pay, range, bottom
    ('swish', 33.3), ('pop', 35.5), ('pop', 36.8),           # work, ask, offer
    ('pop', 37.9), ('pop', 39.5), ('ding', 40.7),            # hire, launch, win
    ('swish', 42.4), ('tick', 45.3), ('ding', 46.3),         # import, file, browser
    ('pop', 47.8), ('ding', 49.3),                           # counted, never taken
    ('ding', 50.7), ('swish', 52.2), ('pop', 54.8),          # end card
]
sfx = np.zeros((2, N))
for kind, t in SFX:
    if kind == 'ding': w = ding(0.6)
    elif kind == 'pop': w = blip(700, 1300, 0.5)
    elif kind == 'tick': w = blip(1800, 1700, 0.3, 0.03)
    else: w = whoosh(0.3, 0.45)
    put(sfx, np.stack([w, w]), t)

# voice + sidechain ducking
vo, vsr = sf.read('public/vo.wav', dtype='float32')
vo = np.interp(np.linspace(0, len(vo) - 1, int(len(vo) * SR / vsr)), np.arange(len(vo)), vo)
v = np.zeros(N); v[: min(N, len(vo))] = vo[:N]
e = smooth(np.abs(v), 0.06 * SR)
e = np.clip(e / (np.percentile(e, 97) + 1e-6), 0, 1)
e = smooth(e, 0.2 * SR)
duck = 1 - 0.68 * np.clip(e * 1.7, 0, 1)
m = music * duck

# gentle fades
fi = min(int(0.4 * SR), N); fo = int(1.4 * SR)
m[:, :fi] *= np.linspace(0, 1, fi)
m[:, -fo:] *= np.linspace(1, 0, fo)
sfx[:, -fo:] *= np.linspace(1, 0, fo)

m = m / (np.abs(m).max() + 1e-6) * 0.56
out = np.stack([v, v]) * 0.95 + m + sfx * 0.3
peak = np.abs(out).max()
out = out / peak * 0.89
sf.write('public/audio.wav', out.T.astype('float32'), SR)
print('audio', TOTAL, 's, peak before norm', round(float(peak), 2), 'clipped samples', int((np.abs(out) > 0.99).sum()))
