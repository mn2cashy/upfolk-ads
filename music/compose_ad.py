"""Compose music + sfx in numpy, duck under the voice, write out/audio_land.wav and out/audio_port.wav (44.1k stereo).
Run with Python 3.13:  python music/compose_ad.py"""
import json, re, numpy as np, soundfile as sf

SR = 44100
rng = np.random.default_rng(7)

def smooth(x, w):
    w = max(1, int(w)); cs = np.cumsum(np.concatenate([np.zeros(1), x]))
    y = (cs[w:] - cs[:-w]) / w
    return np.concatenate([y, np.full(len(x) - len(y), y[-1] if len(y) else 0)])

def lp(x, fc):  # cheap lowpass (moving average)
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
    fc = np.linspace(300, 5000, n) if up else np.linspace(5000, 300, n)
    y = np.zeros(n); ch = 2048
    for i in range(0, n, ch):
        seg = x[i:i + ch]; y[i:i + ch] = seg - lp(seg, 220) if False else seg
    y = lp(y, 3000) - lp(y, 300)
    a = (np.sin(np.pi * t / dur) ** 2)
    return y * a * g * 3

def boom(g=1.0):
    n = int(1.6 * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * (36 + 60 * np.exp(-t * 6)) * t) * np.exp(-t * 2.2)
    c = rng.standard_normal(n); c = (c - lp(c, 1500)) * np.exp(-t * 3) * 0.25
    return (s + c) * g

CHORDS = [  # Am F C G, triads (Hz)
    ([220.0, 261.63, 329.63], 55.0), ([174.61, 220.0, 261.63], 43.65),
    ([261.63, 329.63, 392.0], 65.41), ([196.0, 246.94, 293.66], 49.0)]

def gate(t, ts, fade=0.25):
    """smooth 0/1 gate from a (time, level) list: returns level at t"""
    lv = 0.0
    for (a, l) in ts:
        if t >= a: lv = l
    return lv

def make(name, bpm, total, levels, drop=None, riser=None, final=None, sfx=(), vo_path=None):
    N = int(total * SR); L = np.zeros(N); R = np.zeros(N)
    beat = 60.0 / bpm
    music = np.zeros((2, N))
    nb = int(total / beat) + 4
    lev = lambda t: gate(t, levels)
    for b in range(nb):
        t = b * beat
        if t >= total: break
        lv = lev(t); bar = (b // 4) % 4; ch, root = CHORDS[bar]
        beat_in_bar = b % 4
        if lv >= 1:   # pulse: soft kick on the beat
            put(music, np.stack([kick(0.55 if lv < 2 else 0.9)] * 2), t)
        if lv >= 2:
            if beat_in_bar in (1, 3): put(music, np.stack([clap(0.8)] * 2), t)
            for e in range(2):
                put(music, np.stack([hat(0.7 if e else 1.0)] * 2), t + e * beat / 2)
            put(music, np.stack([bass(root, beat * 0.9, 0.55)] * 2), t)
            put(music, np.stack([bass(root, beat * 0.45, 0.45)] * 2), t + beat * 0.5)
        if lv >= 3:
            arp = [ch[0] * 2, ch[1] * 2, ch[2] * 2, ch[1] * 4]
            for e in range(4):
                put(music, np.stack([pluck(arp[e], 0.38)] * 2), t + e * beat / 4)
            if beat_in_bar == 0:
                p = pad(ch, beat * 4, 0.5); put(music, np.stack([p, p]), t)
        if lv == 1 and beat_in_bar == 0:
            p = pad([ch[0] / 2, ch[2] / 2], beat * 4, 0.45); put(music, np.stack([p, p]), t)
    # drone under everything before the drop
    t_end = drop if drop else 0
    if t_end:
        n = int(t_end * SR); tt = np.arange(n) / SR
        d = (np.sin(2 * np.pi * 55 * tt) + 0.5 * np.sin(2 * np.pi * 82.4 * tt)) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.2 * tt)) * 0.35
        music[0, :n] += d; music[1, :n] += d
    if riser:
        a, b = riser; n = int((b - a) * SR); tt = np.arange(n) / SR
        x = rng.standard_normal(n); x = lp(x, 6000) - lp(x, 400)
        x = x * (tt / (b - a)) ** 2.2 * 1.6
        s = np.sin(2 * np.pi * np.cumsum(220 * 2 ** (tt / (b - a) * 3)) / SR) * (tt / (b - a)) ** 2 * 0.5
        put(music, np.stack([x + s, x + s]), a)
    if drop:
        put(music, np.stack([boom(1.1)] * 2), drop)
        put(music, np.stack([whoosh(0.9, 0.7, False)] * 2), drop)
    if final:
        put(music, np.stack([boom(0.9)] * 2), final)
        p = pad([220, 261.63, 329.63, 440], 4.0, 0.8); put(music, np.stack([p, p]), final)
    # sfx
    sf_buf = np.zeros((2, N))
    for kind, t in sfx:
        if kind == 'ding': w = ding(0.8)
        elif kind == 'pop': w = blip(700, 1300, 0.7)
        elif kind == 'tick': w = blip(1800, 1700, 0.35, 0.03)
        elif kind == 'swish': w = whoosh(0.35, 0.6)
        elif kind == 'thud': w = kick(0.9)
        else: continue
        put(sf_buf, np.stack([w, w]), t)
    # voice + ducking
    vo, vsr = sf.read(vo_path, dtype='float32')
    vo = np.interp(np.linspace(0, len(vo) - 1, int(len(vo) * SR / vsr)), np.arange(len(vo)), vo)
    v = np.zeros(N); v[: min(N, len(vo))] = vo[:N]
    e = smooth(np.abs(v), 0.06 * SR); e = np.clip(e / (np.percentile(e, 97) + 1e-6), 0, 1)
    e = smooth(e, 0.2 * SR); duck = 1 - 0.62 * np.clip(e * 1.6, 0, 1)
    m = music * duck
    m = m / (np.abs(m).max() + 1e-6) * 0.5
    out = np.stack([v, v]) * 0.95 + m * 0.9 + sf_buf * 0.35
    peak = np.abs(out).max(); out = out / peak * 0.89
    sf.write(f'out/audio_{name}.wav', out.T.astype('float32'), SR)
    print(name, 'audio', round(total, 2), 's, peak before norm', round(float(peak), 2), ', clipped:', int((np.abs(out) > 0.99).sum()))

def C(T, key, rx, n=0):
    hits = [w for w in T['words'][key] if re.search(rx, w['w'], re.I)]
    return (hits[min(n, len(hits) - 1)] if hits else T['words'][key][0])['s']

TL = json.load(open('src/timings_land.json')); TP = json.load(open('src/timings_port.json'))
LAND_TOTAL = round(TL['duration'] + 4.0, 2); PORT_TOTAL = round(TP['duration'] + 4.0, 2)
ls = {l['key']: l['start'] for l in TL['lines']}; ps = {l['key']: l['start'] for l in TP['lines']}
sfx_l = [('ding', C(TL, 'hook', 'texts')), ('ding', C(TL, 'hook', 'invoices')), ('ding', C(TL, 'hook', 'turn')),
         ('tick', C(TL, 'pain', 'Phone')), ('tick', C(TL, 'pain', 'Text')), ('tick', C(TL, 'pain', 'Sticky')), ('tick', C(TL, 'pain', 'Spreadsheet')),
         ('swish', ls['reveal'] - 0.4),
         ('pop', C(TL, 'book', 'book')), ('pop', C(TL, 'book', 'day')), ('pop', C(TL, 'book', 'night')), ('pop', C(TL, 'book', 'diary')),
         ('pop', C(TL, 'pay', 'pay')), ('pop', C(TL, 'pay', 'no-shows')), ('pop', C(TL, 'pay', 'chasing')),
         ('ding', C(TL, 'remind', 'Texts')), ('ding', C(TL, 'remind', 'Emails')), ('pop', C(TL, 'remind', 'Done')),
         ('pop', C(TL, 'invoice', 'invoice')), ('pop', C(TL, 'invoice', 'way')),
         ('swish', ls['close'] - 0.3), ('pop', C(TL, 'close', 'brand')), ('pop', C(TL, 'close', 'rules')),
         ('swish', ls['cta'] - 0.3), ('pop', C(TL, 'cta', 'booked'))]
sfx_p = [('swish', 0.1), ('swish', ps['sticky'] - 0.2), ('swish', C(TP, 'sticky', 'Stop', 1)),
         ('pop', C(TP, 'who', 'garage')), ('pop', C(TP, 'who', 'clinic')), ('pop', C(TP, 'who', 'studio')), ('pop', C(TP, 'who', 'cleaning')),
         ('pop', C(TP, 'flow', 'Tap', 0)), ('pop', C(TP, 'flow', 'Tap', 1)), ('pop', C(TP, 'flow', 'Tap', 2)), ('ding', C(TP, 'flow', 'Reminder')),
         ('pop', C(TP, 'evening', 'no-shows')), ('pop', C(TP, 'owner', 'paid')),
         ('swish', ps['proof'] - 0.3), ('swish', ps['studio'] - 0.3), ('swish', ps['cta'] - 0.3), ('pop', C(TP, 'cta', 'booked'))]
R_, P_ = ls['reveal'], ps['proof']
make('land', 120, LAND_TOTAL, [(0, 0.0), (ls['pain'] + 0.8, 1), (R_ + 0.0, 3), (ls['close'] + 0.2, 2), (ls['cta'] - 0.5, 3)], drop=R_ + 0.0, riser=(R_ - 2.0, R_), final=ls['cta'] - 0.3, sfx=sfx_l, vo_path='public/vo_land.wav')
make('port', 124, PORT_TOTAL, [(0, 1), (ps['sticky'], 2), (ps['who'], 2), (P_, 3), (ps['cta'] - 0.2, 3)], drop=None, riser=(P_ - 2.0, P_), final=ps['cta'] - 0.1, sfx=sfx_p, vo_path='public/vo_port.wav')
print('totals', LAND_TOTAL, PORT_TOTAL)
