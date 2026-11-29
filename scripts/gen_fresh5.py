"""Generate Kokoro voiceover + word timings for the five fresh Upfolk ads.

Adapted from scripts/gen_campaign.py but uses local Kokoro ONNX instead of
network TTS. Run: py -3.13 scripts/gen_fresh5.py [key|all]

Creates only new, fresh5-specific files:
  out/kokoro_f5/<key>/<line>.wav   one WAV per generated line (native 24k)
  public/vo_f5_<key>.wav          assembled mono 44.1k PCM16 voiceover
  src/timings_f5_<key>.json       line timings
  src/words_f5_<key>.json         word timings from faster-whisper
"""
import json, os, pathlib, subprocess, sys

ROOT = pathlib.Path(os.environ.get('FRESH5_ROOT') or pathlib.Path(__file__).resolve().parent.parent)
os.chdir(ROOT)
CFG_PATH = pathlib.Path('scripts/fresh5.json')
if not CFG_PATH.exists():
    CFG_PATH = pathlib.Path('scripts/fresh5_snapshot.json')
CFG = json.load(open(CFG_PATH, encoding='utf-8'))
SR = 44100
FF = 'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe'
MODEL = 'C:/Users/markn/.claude/hub/models/kokoro-v1.0.int8.onnx'
VOICES = 'C:/Users/markn/.claude/hub/models/voices-v1.0.bin'
LINEDIR = pathlib.Path('out/kokoro_f5')
_KOK = None


def kokoro():
    global _KOK
    if _KOK is None:
        from kokoro_onnx import Kokoro
        _KOK = Kokoro(MODEL, VOICES)
    return _KOK


def gen_line(text, voice, speed, dest):
    """Synthesise one line and save it at Kokoro's native sample rate."""
    import soundfile as sf
    samples, sr = kokoro().create(text, voice=voice, speed=speed)
    dest.parent.mkdir(parents=True, exist_ok=True)
    if not dest.exists():
        sf.write(str(dest), samples, sr, subtype='FLOAT')
    return samples, sr


def resample(path, to_sr):
    """Decode any wav to a mono float32 numpy array at to_sr via an ffmpeg pipe.

    The bundled Remotion ffmpeg has no raw f32le muxer, so stream a WAV instead.
    """
    import io
    import soundfile as sf
    p = subprocess.run([FF, '-v', 'error', '-i', str(path), '-ar', str(to_sr),
                        '-ac', '1', '-f', 'wav', 'pipe:1'],
                       capture_output=True, check=True)
    a, _ = sf.read(io.BytesIO(p.stdout), dtype='float32')
    return a


def run(key):
    import numpy as np
    import soundfile as sf
    c = CFG[key]
    lines = c['lines']
    d = LINEDIR / key
    out = [np.zeros(int(0.5 * SR), np.float32)]
    t = 0.5
    tl = []
    for line in lines:
        wav = d / (line['key'] + '.wav')
        print(f'{key} {line["key"]}', end=' ', flush=True)
        if not wav.exists():
            gen_line(line['text'], c['voice'], c['speed'], wav)
        a = resample(wav, SR)
        nz = np.where(np.abs(a) > 0.01)[0]
        a = a[max(0, nz[0] - int(0.02 * SR)): nz[-1] + int(0.05 * SR)]
        out.append(a)
        tl.append({'key': line['key'], 'text': line['text'],
                   'start': round(t, 3), 'end': round(t + len(a) / SR, 3)})
        t += len(a) / SR
        out.append(np.zeros(int(line['gap'] * SR), np.float32))
        t += line['gap']
        print(round(t, 1), end=' ', flush=True)
    w = np.concatenate(out)
    w = w / max(1e-6, np.abs(w).max()) * 0.9
    sf.write(f'public/vo_f5_{key}.wav', w, SR, subtype='PCM_16')
    json.dump({'voice': 'kokoro-' + c['voice'], 'duration': round(len(w) / SR, 3),
               'lines': tl},
              open(f'src/timings_f5_{key}.json', 'w', encoding='utf-8'), indent=1)
    ff16 = d / f'{key}16.wav'
    subprocess.run([FF, '-v', 'error', '-y', '-i', f'public/vo_f5_{key}.wav',
                    '-ar', '16000', '-ac', '1', str(ff16)], check=True)
    subprocess.run([sys.executable, 'scripts/words.py', str(ff16),
                    f'src/words_f5_{key}.json'], check=True)
    print('\n', key, 'dur', round(len(w) / SR, 2), flush=True)


args = sys.argv[1:]
keys = list(CFG) if (not args or args[0] == 'all') else args
for key in keys:
    run(key)
