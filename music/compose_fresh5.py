"""Scores + mixes for the five fresh Upfolk ads (f5).

Run with Python 3.13:
    C:/Users/markn/AppData/Local/Programs/Python/Python313/python.exe music/compose_fresh5.py [all|key ...]

Keys: groupchat, receipts, under50, private, onefile.

For each key the script expects:
    src/timings_f5_<key>.json
    public/vo_f5_<key>.wav
and writes:
    public/audio_f5_<key>.wav   (44.1 kHz stereo, peak ~0.89, ducked under the VO)

Missing timings/VO are skipped, so this can be run before or after those files
exist. Music is pure numpy; no existing file is modified.
"""
import json
import os
import pathlib
import sys

import numpy as np
import soundfile as sf

ROOT = pathlib.Path(__file__).resolve().parent.parent
os.chdir(ROOT)

SR = 44100
rng = np.random.default_rng(5)


# ---------------------------------------------------------------------------
# DSP helpers, carried over from music/compose_campaign.py / compose_flagship.py
# ---------------------------------------------------------------------------
def smooth(x, w):
    w = max(1, int(w))
    cs = np.cumsum(np.concatenate([np.zeros(1), x]))
    y = (cs[w:] - cs[:-w]) / w
    if len(y) == 0:
        return np.full(len(x), float(x.mean()) if len(x) else 0.0)
    return np.concatenate([y, np.full(len(x) - len(y), y[-1])])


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
    if i < 0 or i >= buf.shape[-1]:
        return
    j = min(buf.shape[-1], i + x.shape[-1])
    buf[..., i:j] += x[..., : j - i] * g


def kick(g=1.0):
    n = int(0.38 * SR)
    t = np.arange(n) / SR
    f = 48 + 120 * np.exp(-t * 22)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9) * g


def clap(g=1.0):
    n = int(0.22 * SR)
    x = rng.standard_normal(n)
    x = x - lp(x, 900)
    return x * env(n, 0.002, 0.07) * g * 0.6


def hat(g=1.0, d=0.03):
    n = int(0.12 * SR)
    x = np.diff(rng.standard_normal(n), prepend=0)
    return x * env(n, 0.001, d) * g * 0.35


def pluck(f, g=1.0, d=0.16):
    n = int(0.5 * SR)
    x = (saw(f, n) + saw(f * 1.005, n)) * 0.5
    return lp(x, 2600) * env(n, 0.002, d) * g


def bass(f, dur, g=1.0):
    n = int(dur * SR)
    x = lp(saw(f, n) + 0.6 * np.sin(2 * np.pi * f * np.arange(n) / SR), 420)
    return x * np.minimum(1, np.arange(n) / (0.01 * SR)) * np.exp(-np.arange(n) / SR / (dur * 0.9)) * g


def pad(freqs, dur, g=1.0):
    n = int(dur * SR)
    x = np.zeros(n)
    for f in freqs:
        for dt in (-0.004, 0.0, 0.004):
            x += saw(f * (1 + dt), n, rng.random())
    x = lp(x, 1100) / (len(freqs) * 3)
    a = np.minimum(1, np.arange(n) / (0.6 * SR)) * np.minimum(1, (n - np.arange(n)) / (0.5 * SR))
    return x * a * g


def bell(f=880, g=0.4):
    n = int(0.85 * SR)
    t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 2.01 * t)) * np.exp(-t * 6) * g


def boing(g=0.6):
    n = int(0.35 * SR)
    t = np.arange(n) / SR
    f = 520 - 260 * np.minimum(1, t / 0.12)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9) * g


def boom(g=1.0):
    n = int(1.4 * SR)
    t = np.arange(n) / SR
    s = np.sin(2 * np.pi * (36 + 60 * np.exp(-t * 6)) * t) * np.exp(-t * 2.2)
    c = (rng.standard_normal(n) - lp(rng.standard_normal(n), 1500)) * np.exp(-t * 3) * 0.25
    return (s + c) * g


def whoosh(dur, g=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = lp(rng.standard_normal(n), 3000) - lp(rng.standard_normal(n), 300)
    return x * (np.sin(np.pi * t / dur) ** 2) * g * 2.4


# Chord banks: (triad/voicing in Hz, bass root in Hz)
CHORDS = [
    ([261.63, 329.63, 392.0], 65.41),
    ([220.0, 261.63, 329.63], 55.0),
    ([174.61, 220.0, 261.63], 43.65),
    ([196.0, 246.94, 293.66], 49.0),
]
WARM = [
    ([261.63, 329.63, 392.0, 493.88], 65.41),
    ([220.0, 261.63, 329.63, 392.0], 55.0),
    ([174.61, 220.0, 261.63, 329.63], 43.65),
    ([196.0, 246.94, 293.66, 392.0], 49.0),
]
DARK = [
    ([220.0, 261.63, 329.63], 55.0),
    ([174.61, 220.0, 261.63], 43.65),
    ([196.0, 246.94, 293.66], 49.0),
    ([164.81, 196.0, 246.94], 41.2),
]
BRIGHT = [
    ([293.66, 369.99, 440.0], 73.42),
    ([261.63, 329.63, 392.0], 65.41),
    ([349.23, 440.0, 523.25], 87.31),
    ([246.94, 293.66, 369.99], 61.74),
]


# One musical character per ad. Keep the key order as listed in the brief.
CHAR = {
    'groupchat': dict(bpm=112, style='bounce', chords=WARM, seed=101,
                      cut_gain=1.0, open_boom=0.9, final_boom=1.0,
                      riser=1.8, tail=1.8, sfx=('bell', 880), pad_gain=0.44),
    'receipts':  dict(bpm=124, style='staccato', chords=CHORDS, seed=202,
                      cut_gain=1.0, open_boom=0.8, final_boom=0.95,
                      riser=1.4, tail=1.6, sfx=('pluck', 1320), pad_gain=0.3),
    'under50':   dict(bpm=100, style='confident', chords=CHORDS, seed=303,
                      cut_gain=1.0, open_boom=0.9, final_boom=1.05,
                      riser=1.8, tail=2.0, sfx=('bell', 659), pad_gain=0.5),
    'private':   dict(bpm=84, style='sparse', chords=DARK, seed=404,
                      cut_gain=0.8, open_boom=0.65, final_boom=0.8,
                      riser=2.0, tail=2.2, sfx=('bell', 523), pad_gain=0.42),
    'onefile':   dict(bpm=108, style='flowing', chords=BRIGHT, seed=505,
                      cut_gain=0.95, open_boom=0.8, final_boom=0.95,
                      riser=1.8, tail=2.0, sfx=('bell', 1046), pad_gain=0.4),
}


def lay_groove(music, total, beat, chords, style, pad_gain):
    """Beat-matched bed; the `style` switch is what gives each ad its character."""
    for b in range(int(total / beat) + 4):
        t = b * beat
        if t >= total:
            break
        ch, root = chords[(b // 4) % len(chords)]
        bib = b % 4

        if style == 'bounce':                     # groupchat: light, warm, bouncy
            put(music, np.stack([kick(0.62)] * 2), t)
            if bib in (1, 3):
                put(music, np.stack([clap(0.55)] * 2), t)
            for e in range(2):
                put(music, np.stack([hat(0.9 if e == 0 else 0.7, 0.05)] * 2), t + e * beat / 2)
            put(music, np.stack([bass(root, beat * 1.3, 0.36)] * 2), t)
            if bib == 0:
                p = pad(ch, beat * 4, pad_gain)
                put(music, np.stack([p, p]), t)
            if bib == 2:
                put(music, np.stack([bell(ch[2] * 2, 0.2)] * 2), t)

        elif style == 'staccato':                 # receipts: crisp, tight, short
            put(music, np.stack([kick(0.85)] * 2), t)
            if bib in (1, 3):
                put(music, np.stack([clap(0.7)] * 2), t)
            for e in range(2):
                put(music, np.stack([hat(0.95 if e else 0.75, 0.02)] * 2), t + e * beat / 2)
            put(music, np.stack([bass(root, beat * 0.42, 0.5)] * 2), t)
            arp = [ch[0] * 2, ch[1] * 2, ch[2] * 2, ch[1] * 4]
            for e in range(4):
                put(music, np.stack([pluck(arp[e], 0.3, 0.09)] * 2), t + e * beat / 4)
            if bib == 0:
                p = pad(ch, beat * 2, pad_gain)
                put(music, np.stack([p, p]), t)

        elif style == 'confident':                # under50: steady four-on-the-floor
            put(music, np.stack([kick(0.9)] * 2), t)
            if bib in (1, 3):
                put(music, np.stack([clap(0.6)] * 2), t)
            put(music, np.stack([hat(0.45, 0.05)] * 2), t + beat / 2)
            put(music, np.stack([bass(root, beat * 0.85, 0.42)] * 2), t)
            if bib == 0:
                p = pad(ch, beat * 4, pad_gain)
                put(music, np.stack([p, p]), t)
            if bib == 2:
                put(music, np.stack([bell(ch[1] * 2, 0.24)] * 2), t)

        elif style == 'sparse':                   # private: muted, low, minimal
            if bib in (0, 2):
                put(music, np.stack([kick(0.5)] * 2), t)
            if bib == 2:
                put(music, np.stack([hat(0.25, 0.08)] * 2), t + beat / 2)
            put(music, np.stack([bass(root, beat * 1.8, 0.3)] * 2), t)
            if bib == 0:
                p = pad([f / 2 for f in ch], beat * 4, pad_gain)
                put(music, np.stack([p, p]), t)
            if bib == 3:
                put(music, np.stack([bell(ch[0] * 2, 0.13)] * 2), t)

        else:                                    # flowing: onefile, rolling arp
            put(music, np.stack([kick(0.55)] * 2), t)
            if bib in (1, 3):
                put(music, np.stack([clap(0.42)] * 2), t)
            for e in range(2):
                put(music, np.stack([hat(0.5, 0.04)] * 2), t + e * beat / 2)
            put(music, np.stack([bass(root, beat * 0.9, 0.34)] * 2), t)
            arp = [ch[0] * 2, ch[1] * 2, ch[2] * 2, ch[1] * 4, ch[2] * 2, ch[0] * 4]
            for e in range(6):
                put(music, np.stack([pluck(arp[e % len(arp)], 0.24, 0.13)] * 2), t + e * beat / 6)
            if bib == 0:
                p = pad(ch, beat * 4, pad_gain)
                put(music, np.stack([p, p]), t)


def compose_key(key):
    global rng

    tpath = ROOT / 'src' / f'timings_f5_{key}.json'
    vpath = ROOT / 'public' / f'vo_f5_{key}.wav'
    if not tpath.is_file():
        print(f'[skip] {key}: missing timings {tpath}')
        return False
    if not vpath.is_file():
        print(f'[skip] {key}: missing VO {vpath}')
        return False

    tl = json.load(open(tpath, encoding='utf-8'))
    lines = tl.get('lines') or []
    if not lines:
        print(f'[skip] {key}: no lines in {tpath}')
        return False

    cfg = CHAR[key]
    rng = np.random.default_rng(cfg['seed'])
    style = cfg['style']

    last_end = max(float(l.get('end', 0.0)) for l in lines)
    stated = float(tl.get('duration', 0.0) or 0.0)
    total = round(max(last_end, stated) + cfg['tail'], 2)
    N = int(total * SR)
    music = np.zeros((2, N))
    beat = 60.0 / cfg['bpm']
    chords = cfg['chords']

    cuts = [float(l['start']) for l in lines]
    cta = float(next((l for l in lines if l.get('key') == 'cta'), lines[-1])['start'])

    # rhythmic bed
    lay_groove(music, total, beat, chords, style, cfg['pad_gain'])

    # riser into the first line, then the opening boom
    r0 = max(0.0, cuts[0] - cfg['riser'])
    r1 = cuts[0]
    if r1 > r0:
        n = int((r1 - r0) * SR)
        tt = np.arange(n) / SR
        x = lp(rng.standard_normal(n), 5000) - lp(rng.standard_normal(n), 400)
        sweep = np.sin(2 * np.pi * np.cumsum(220 * 2 ** (tt / (r1 - r0) * 3)) / SR) * 0.4
        put(music, np.stack([(x * 1.3 + sweep) * (tt / (r1 - r0)) ** 2.2] * 2), r0)
    put(music, np.stack([boom(cfg['open_boom'])] * 2), r1)

    # a hit on every line start, voiced to match the ad's character
    g = cfg['cut_gain']
    for c in cuts:
        put(music, np.stack([kick(0.85 * g)] * 2), c)
        if style in ('staccato', 'confident'):
            put(music, np.stack([clap(0.42 * g)] * 2), c)
        elif style in ('bounce', 'flowing'):
            put(music, np.stack([bell(880, 0.2 * g)] * 2), c)
        else:  # sparse
            put(music, np.stack([bell(523, 0.12 * g)] * 2), c)

    # final hit on the CTA, with a resolving pad
    put(music, np.stack([boom(cfg['final_boom'])] * 2), cta)
    put(music, np.stack([whoosh(0.9, 0.55)] * 2), cta)
    fin = pad(chords[0][0] + [chords[0][0][0] * 2], 6.0, 0.72)
    put(music, np.stack([fin, fin]), cta)

    # small beat-matched sfx inside each line
    sfx = np.zeros((2, N))
    sfx_kind, sfx_freq = cfg['sfx']
    for l in lines:
        st = float(l.get('start', 0.0))
        en = float(l.get('end', st))
        for j in range(min(3, max(0, int(en - st)))):
            when = st + 0.35 + j * 1.1
            w = pluck(sfx_freq, 0.26, 0.1) if sfx_kind == 'pluck' else bell(sfx_freq + j * 110, 0.28)
            put(sfx, np.stack([w, w]), when)

    # voice, resampled to SR, then sidechain duck the music underneath it
    vo, vsr = sf.read(str(vpath), dtype='float32')
    if vo.ndim > 1:
        vo = vo.mean(axis=1)
    if len(vo) == 0:
        print(f'[skip] {key}: empty VO {vpath}')
        return False
    if vsr != SR:
        vo = np.interp(np.linspace(0, len(vo) - 1, int(len(vo) * SR / vsr)), np.arange(len(vo)), vo)
    v = np.zeros(N)
    v[:min(N, len(vo))] = vo[:N]

    e = smooth(np.abs(v), 0.06 * SR)
    e = np.clip(e / (np.percentile(e, 97) + 1e-6), 0, 1)
    e = smooth(e, 0.2 * SR)
    duck = 1 - 0.72 * np.clip(e * 1.7, 0, 1)
    m = music * duck

    fi = int(0.3 * SR)
    fo = int(1.2 * SR)
    m[:, :fi] *= np.linspace(0, 1, fi)
    m[:, -fo:] *= np.linspace(1, 0, fo)
    sfx[:, -fo:] *= np.linspace(1, 0, fo)

    m = m / (np.abs(m).max() + 1e-6) * 0.54
    out = np.stack([v, v]) * 0.95 + m + sfx * 0.26
    peak = np.abs(out).max()
    if peak > 0:
        out = out / peak * 0.89

    dest = ROOT / 'public' / f'audio_f5_{key}.wav'
    sf.write(str(dest), out.T.astype('float32'), SR)
    print(f'{key}: wrote {dest.name}  total={total}s  pre-norm peak={peak:.2f}')
    return True


def main():
    args = sys.argv[1:]
    if not args or args[0] == 'all':
        keys = list(CHAR)
    else:
        keys = [a for a in args if a in CHAR]
        for a in args:
            if a not in CHAR:
                print(f'[skip] unknown key {a!r} (choose from {", ".join(CHAR)})')

    done, skipped = [], []
    for key in keys:
        try:
            ok = compose_key(key)
        except Exception as ex:
            print(f'[error] {key}: {type(ex).__name__}: {ex}')
            ok = False
        (done if ok else skipped).append(key)
    print('done:', done, '| skipped:', skipped)


if __name__ == '__main__':
    main()
