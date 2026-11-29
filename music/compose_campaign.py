"""Score + mix for the three fresh Upfolk ads. Run: py -3.13 music/compose_campaign.py [key|all]
Writes public/audio_<key>.wav. Music is pure numpy, sidechained under the voice.
"""
import json, pathlib, sys
import numpy as np, soundfile as sf

SR = 44100
CFG = json.load(open('scripts/campaigns.json', encoding='utf-8'))
ROOT = pathlib.Path(__file__).resolve().parent.parent
import os; os.chdir(ROOT)
rng = np.random.default_rng(11)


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


def bell(f=880, g=0.5):
    n = int(0.9 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 2.01 * t)) * np.exp(-t * 6) * g


def boing(g=0.6):
    n = int(0.35 * SR); t = np.arange(n) / SR
    f = 520 - 260 * np.minimum(1, t / 0.12)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9) * g


def boom(g=1.0):
    n = int(1.4 * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * (36 + 60 * np.exp(-t * 6)) * t) * np.exp(-t * 2.2)
    c = (rng.standard_normal(n) - lp(rng.standard_normal(n), 1500)) * np.exp(-t * 3) * 0.25
    return (s + c) * g


CHORDS = [
    ([261.63, 329.63, 392.0], 65.41), ([220.0, 261.63, 329.63], 55.0),
    ([174.61, 220.0, 261.63], 43.65), ([196.0, 246.94, 293.66], 49.0),
]
WARM = [([261.63, 329.63, 392.0, 493.88], 65.41), ([220.0, 261.63, 329.63, 392.0], 55.0),
        ([174.61, 220.0, 261.63, 329.63], 43.65), ([196.0, 246.94, 293.66, 392.0], 49.0)]


def compose(key):
    c = CFG[key]
    tl = json.load(open(f'src/timings_{key}.json', encoding='utf-8'))
    total = round(tl['lines'][-1]['end'] + 2.2, 2)
    N = int(total * SR)
    music = np.zeros((2, N))
    bpm, mood = c['bpm'], c['mood']
    beat = 60.0 / bpm
    chords = WARM if mood == 'warm' else CHORDS
    cuts = [l['start'] for l in tl['lines']]

    for b in range(int(total / beat) + 4):
        t = b * beat
        if t >= total: break
        ch, root = chords[(b // 4) % 4]
        bib = b % 4
        put(music, np.stack([kick(0.8 if mood == 'punchy' else 0.55)] * 2), t)
        if mood == 'punchy':
            if bib in (1, 3): put(music, np.stack([clap(0.72)] * 2), t)
            for e in range(2): put(music, np.stack([hat(0.85 if e else 1.0)] * 2), t + e * beat / 2)
            put(music, np.stack([bass(root, beat * 0.9, 0.5)] * 2), t)
            arp = [ch[0] * 2, ch[1] * 2, ch[2] * 2, ch[1] * 4]
            for e in range(4): put(music, np.stack([pluck(arp[e], 0.28)] * 2), t + e * beat / 4)
        elif mood == 'dry':
            if bib == 2: put(music, np.stack([clap(0.5)] * 2), t)
            put(music, np.stack([hat(0.5)] * 2), t + beat / 2)
            put(music, np.stack([bass(root, beat * 0.8, 0.36)] * 2), t)
            if bib in (0, 2): put(music, np.stack([pluck(ch[1] * 2, 0.24)] * 2), t)
        else:  # warm
            if bib in (1, 3): put(music, np.stack([hat(0.32, 0.06)] * 2), t)
            put(music, np.stack([bass(root, beat * 1.6, 0.34)] * 2), t)
            if bib == 0:
                p = pad(ch, beat * 4, 0.46); put(music, np.stack([p, p]), t)
            if bib == 2: put(music, np.stack([bell(ch[2] * 2, 0.18)] * 2), t)

    # riser into the first line, then hits on every cut
    a = max(0, cuts[0] - 1.8); b = cuts[0]
    n = int((b - a) * SR); t = np.arange(n) / SR
    x = lp(rng.standard_normal(n), 5000) - lp(rng.standard_normal(n), 400)
    put(music, np.stack([x * (t / (b - a)) ** 2 * 1.3] * 2), a)
    put(music, np.stack([boom(0.9)] * 2), cuts[0])
    for ctime in cuts[1:]:
        put(music, np.stack([kick(0.8)] * 2), ctime)
    # resolve
    ch = WARM[0][0] if mood == 'warm' else CHORDS[0][0]
    p = pad(ch, 5.0, 0.62); put(music, np.stack([p, p]), cuts[-1])

    # beat-matched sfx at each line
    sfx = np.zeros((2, N))
    for i, l in enumerate(tl['lines']):
        for j in range(min(3, int(l['end'] - l['start']))):
            st = l['start'] + 0.35 + j * 1.1
            w = bell(880 + j * 110, 0.32) if mood == 'warm' else (boing(0.36) if mood == 'dry' else pluck(1320, 0.28))
            put(sfx, np.stack([w, w]), st)

    vo, vsr = sf.read(f'public/vo_{key}.wav', dtype='float32')
    vo = np.interp(np.linspace(0, len(vo) - 1, int(len(vo) * SR / vsr)), np.arange(len(vo)), vo)
    v = np.zeros(N); v[: min(N, len(vo))] = vo[:N]
    e = smooth(np.abs(v), 0.06 * SR)
    e = np.clip(e / (np.percentile(e, 97) + 1e-6), 0, 1)
    e = smooth(e, 0.2 * SR)
    duck = 1 - 0.7 * np.clip(e * 1.7, 0, 1)
    m = music * duck
    fi = int(0.3 * SR); fo = int(1.2 * SR)
    m[:, :fi] *= np.linspace(0, 1, fi); m[:, -fo:] *= np.linspace(1, 0, fo)
    sfx[:, -fo:] *= np.linspace(1, 0, fo)
    m = m / (np.abs(m).max() + 1e-6) * 0.54
    out = np.stack([v, v]) * 0.95 + m + sfx * 0.26
    peak = np.abs(out).max(); out = out / peak * 0.89
    sf.write(f'public/audio_{key}.wav', out.T.astype('float32'), SR)
    print(key, 'total', total, 'peak', round(float(peak), 2))


args = sys.argv[1:]
for key in (list(CFG) if (not args or args[0] == 'all') else args):
    compose(key)
