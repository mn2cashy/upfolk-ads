"""Generate VO for the flagship ad. Run: py -3.13 scripts/gen_flagship.py"""
import json, os, pathlib, subprocess, sys, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
os.chdir(ROOT)
CFG = json.load(open('scripts/lines_flagship.json', encoding='utf-8'))
KEY = os.environ.get('ELEVEN_KEY') or (pathlib.Path('out/.elkey').read_text().strip() if pathlib.Path('out/.elkey').exists() else '')
if not KEY: sys.exit('no key')
SR = 44100
FF = 'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe'
VOICE = 'TX3LPaxmHKxFdv7VOQHJ'  # Liam
SPEED = 1.0

def tts(text, dest):
    body = json.dumps({'text': text, 'model_id': 'eleven_multilingual_v2',
        'voice_settings': {'stability': 0.38, 'similarity_boost': 0.75, 'style': 0.5, 'use_speaker_boost': True, 'speed': SPEED}}).encode()
    req = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{VOICE}?output_format=mp3_44100_128',
        data=body, headers={'xi-api-key': KEY, 'Content-Type': 'application/json'})
    with urllib.request.urlopen(req, timeout=180) as r: data = r.read()
    dest.parent.mkdir(parents=True, exist_ok=True); dest.write_bytes(data)

def decode(src, tmp):
    subprocess.run([FF, '-v', 'error', '-y', '-i', str(src), '-ar', str(SR), '-ac', '1', str(tmp)], check=True)
    import soundfile as sf
    a, sr = sf.read(tmp, dtype='float32')
    return a[: int(len(a) / sr * SR)]

import numpy as np, soundfile as sf
lines = CFG['lines']
out = [np.zeros(int(0.5 * SR), np.float32)]
t = 0.5; tl = []
for line in lines:
    mp3 = pathlib.Path(f'out/el_vo/flagship/{line["key"]}.mp3')
    print(line['key'], end=' ', flush=True)
    if not mp3.exists(): tts(line['text'], mp3)
    a = decode(mp3, pathlib.Path('out/_working/_line.wav'))
    nz = np.where(np.abs(a) > 0.01)[0]
    a = a[max(0, nz[0] - int(0.02 * SR)): nz[-1] + int(0.05 * SR)]
    out.append(a)
    tl.append({'key': line['key'], 'text': line['text'], 'start': round(t, 3), 'end': round(t + len(a) / SR, 3)})
    t += len(a) / SR
    out.append(np.zeros(int(line['gap'] * SR), np.float32)); t += line['gap']
    print(round(t, 1), end=' ', flush=True)
w = np.concatenate(out)
w = w / max(1e-6, np.abs(w).max()) * 0.9
sf.write('public/vo_flagship.wav', w, SR)
json.dump({'voice': 'elevenlabs-Liam', 'duration': round(len(w) / SR, 3), 'lines': tl},
          open('src/timings_flagship.json', 'w', encoding='utf-8'), indent=1)
subprocess.run([FF, '-v', 'error', '-y', '-i', 'public/vo_flagship.wav', '-ar', '16000', '-ac', '1', 'out/_working/flagship16.wav'], check=True)
subprocess.run([sys.executable, 'scripts/words.py', 'out/_working/flagship16.wav', 'src/words_flagship.json'], check=True)
print('\n', 'dur', round(len(w) / SR, 2))
