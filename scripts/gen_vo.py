"""Generate the two Upfolk VO takes with the user-supplied ElevenLabs key.

The key is read from a local temp file OUTSIDE the repo. It is never printed,
stored in the project or pushed to the public render repo.
Usage: python scripts/gen_vo.py
"""
import json, os, sys, urllib.request

KEYFILE = 'out/.elkey'
VOICES = [
    ('liam', 'TX3LPaxmHKxFdv7VOQHJ'),   # Liam - Energetic, Social Media Creator
    ('jamie', 'llNlEi50DSCIEuoOIaH7'),  # Jamie - Upbeat British Ad Voice
]
LINES = json.load(open('scripts/lines.json', encoding='utf-8'))['lines']
SCRIPT = ' '.join(l['text'] for l in LINES)

key = open(KEYFILE, encoding='utf-8').read().strip()  # the ads key, never printed or committed

os.makedirs('out/vo', exist_ok=True)
for name, voice_id in VOICES:
    body = json.dumps({
        'text': SCRIPT,
        'model_id': 'eleven_multilingual_v2',
        'voice_settings': {'stability': 0.42, 'similarity_boost': 0.75, 'style': 0.35, 'speed': 0.96},
    }).encode('utf-8')
    req = urllib.request.Request(
        f'https://api.elevenlabs.io/v1/text-to-speech/{voice_id}',
        data=body,
        headers={'xi-api-key': key, 'Content-Type': 'application/json', 'Accept': 'audio/mpeg'},
        method='POST',
    )
    with urllib.request.urlopen(req, timeout=180) as r:
        data = r.read()
    os.makedirs('out/samples', exist_ok=True)
    out = f'out/samples/{name}_full.mp3'
    open(out, 'wb').write(data)
    print(name, 'bytes', len(data), 'chars', len(SCRIPT))
