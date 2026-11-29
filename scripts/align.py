"""Align script words to the generated voice with faster-whisper; rewrite src/timings_*.json with per-word times."""
import json, re, difflib, sys
import numpy as np, soundfile as sf
from faster_whisper import WhisperModel
m = WhisperModel('base.en', device='cpu', compute_type='int8')

def norm(s): return re.sub(r'[^a-z0-9]', '', s.lower())

for name in ['land', 'port']:
    T = json.load(open(f'src/timings_{name}.json'))
    a, sr = sf.read(f'public/vo_{name}.wav', dtype='float32')
    n16 = int(len(a) * 16000 / sr)
    a16 = np.interp(np.linspace(0, len(a) - 1, n16), np.arange(len(a)), a).astype('float32')
    segs, _ = m.transcribe(a16, word_timestamps=True, language='en', vad_filter=False)
    ww = [(w.word.strip(), w.start, w.end) for s in segs for w in s.words]
    words = {}
    for ln in T['lines']:
        txt = ln['text'].replace('Zin-try-ax dot com', 'zyntriax.com').replace('Zin-try-ax', 'Zyntriax')
        toks = txt.split()
        sub = [x for x in ww if x[1] >= ln['start'] - 0.25 and x[2] <= ln['end'] + 0.35]
        a = [norm(t) for t in toks]; b = [norm(x[0]) for x in sub]
        sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
        t_s = [None] * len(toks); t_e = [None] * len(toks)
        for blk in sm.get_matching_blocks():
            for k in range(blk.size):
                t_s[blk.a + k] = sub[blk.b + k][1]; t_e[blk.a + k] = sub[blk.b + k][2]
        # interpolate unmatched tokens inside the line window
        i = 0
        while i < len(toks):
            if t_s[i] is None:
                j = i
                while j < len(toks) and t_s[j] is None: j += 1
                lo = t_e[i - 1] if i > 0 else ln['start']
                hi = t_s[j] if j < len(toks) else ln['end']
                n = j - i
                for k in range(n):
                    t_s[i + k] = lo + (hi - lo) * k / n; t_e[i + k] = lo + (hi - lo) * (k + 1) / n
                i = j
            else: i += 1
        words[ln['key']] = [{'w': toks[k], 's': round(t_s[k], 3), 'e': round(max(t_e[k], t_s[k] + 0.08), 3)} for k in range(len(toks))]
        miss = sum(1 for k in range(len(toks)) if not any(blk.a <= k < blk.a + blk.size for blk in sm.get_matching_blocks()))
        print(name, ln['key'], 'tokens', len(toks), 'whisper', len(sub), 'unmatched', miss)
    T['words'] = words
    json.dump(T, open(f'src/timings_{name}.json', 'w'), indent=1)
