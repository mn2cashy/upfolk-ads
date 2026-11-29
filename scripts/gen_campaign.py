"""Generate, assemble and transcribe VO for one or all fresh campaign ads.
Run: py -3.13 scripts/gen_campaign.py [key|all]
Key comes from out/.elkey; never written into the project.
"""
import json, os, pathlib, subprocess, sys, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
os.chdir(ROOT)
CFG = json.load(open('scripts/campaigns.json', encoding='utf-8'))
KEY = os.environ.get('ELEVEN_KEY') or (pathlib.Path('out/.elkey').read_text().strip() if pathlib.Path('out/.elkey').exists() else '')
if not KEY:
    sys.exit('no elevenlabs key')
SR = 44100
FF = 'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe'


def tts(text, voice, speed, dest):
    body = json.dumps({
        'text': text, 'model_id': 'eleven_multilingual_v2',
        'voice_settings': {
            'stability': 0.42, 'similarity_boost': 0.75, 'style': 0.45,
            'use_speaker_boost': True, 'speed': speed,
        },
    }).encode()
    req = urllib.request.Request(
        f'https://api.elevenlabs.io/v1/text-to-speech/{voice}?output_format=mp3_44100_128',
        data=body, headers={'xi-api-key': KEY, 'Content-Type': 'application/json'},
    )
    with urllib.request.urlopen(req, timeout=180) as r:
        data = r.read()
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_bytes(data)
    return data


def decode(src, tmp):
    subprocess.run([FF, '-v', 'error', '-y', '-i', str(src), '-ar', str(SR), '-ac', '1', str(tmp)], check=True)
    import soundfile as sf
    a, sr = sf.read(tmp, dtype='float32')
    return a[: int(len(a) / sr * SR)]


def run(key):
    import numpy as np, soundfile as sf
    c = CFG[key]
    lines = c['lines']
    out = [np.zeros(int(0.5 * SR), np.float32)]
    t = 0.5
    tl = []
    for i, line in enumerate(lines):
        mp3 = pathlib.Path(f'out/el_vo/{key}/{line["key"]}.mp3')
        print(key, line['key'], end=' ', flush=True)
        if not mp3.exists():
            tts(line['text'], c['voice'], c['speed'], mp3)
        a = decode(mp3, pathlib.Path('out/_working/_line.wav'))
        nz = np.where(np.abs(a) > 0.01)[0]
        a = a[max(0, nz[0] - int(0.02 * SR)): nz[-1] + int(0.05 * SR)]
        out.append(a)
        tl.append({'key': line['key'], 'text': line['text'], 'start': round(t, 3), 'end': round(t + len(a) / SR, 3)})
        t += len(a) / SR
        out.append(np.zeros(int(line['gap'] * SR), np.float32))
        t += line['gap']
        print(round(t, 1), end=' ', flush=True)
    w = np.concatenate(out)
    w = w / max(1e-6, np.abs(w).max()) * 0.9
    sf.write(f'public/vo_{key}.wav', w, SR)
    json.dump({'voice': f'elevenlabs-{c["name"]}', 'duration': round(len(w) / SR, 3), 'lines': tl},
              open(f'src/timings_{key}.json', 'w', encoding='utf-8'), indent=1)
    subprocess.run([FF, '-v', 'error', '-y', '-i', f'public/vo_{key}.wav', '-ar', '16000', '-ac', '1', f'out/_working/{key}16.wav'], check=True)
    subprocess.run([sys.executable, 'scripts/words.py', f'out/_working/{key}16.wav', f'src/words_{key}.json'], check=True)
    print('\n', key, 'dur', round(len(w) / SR, 2))


args = sys.argv[1:]
keys = list(CFG) if (not args or args[0] == 'all') else args
for key in keys:
    run(key)
