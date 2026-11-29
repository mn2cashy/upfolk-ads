"""Generate ElevenLabs voice lines for the Upfolk ad.
Key comes from the environment (ELEVEN_KEY); it is never written to disk.
Run: python scripts/el_gen.py liam|jamie [samples]
"""
import json, os, sys, urllib.request, pathlib

KEY = os.environ.get("ELEVEN_KEY", "")
if not KEY:
    try:
        KEY = pathlib.Path("out/.elkey").read_text().strip()
    except FileNotFoundError:
        pass
if not KEY:
    sys.exit("ELEVEN_KEY not set")
VOICES = {
    "liam": "TX3LPaxmHKxFdv7VOQHJ",
    "jamie": "llNlEi50DSCIEuoOIaH7",
}
MODEL = "eleven_multilingual_v2"

def tts(text, voice_id, out_path, stability=0.42, style=0.45, speed=0.96):
    body = json.dumps({
        "text": text,
        "model_id": MODEL,
        "voice_settings": {
            "stability": stability,
            "similarity_boost": 0.75,
            "style": style,
            "use_speaker_boost": True,
            "speed": speed,
        },
    }).encode()
    req = urllib.request.Request(
        f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}?output_format=mp3_44100_128",
        data=body,
        headers={"xi-api-key": KEY, "Content-Type": "application/json"},
    )
    with urllib.request.urlopen(req, timeout=120) as r:
        data = r.read()
    pathlib.Path(out_path).parent.mkdir(parents=True, exist_ok=True)
    pathlib.Path(out_path).write_bytes(data)
    print(out_path, len(data))

def main():
    who = (sys.argv[1] if len(sys.argv) > 1 else "liam").lower()
    samples = len(sys.argv) > 2 and sys.argv[2] == "samples"
    voice = VOICES[who]
    lines = json.load(open("scripts/lines.json", encoding="utf-8"))["lines"]
    if samples:
        text = ("Your network was built for corporations. For job titles and humblebrags. "
                "Yours shouldn't be. Meet Upfolk. Good people and small businesses find each other.")
        tts(text, voice, f"out/samples/{who}.mp3")
        return
    for line in lines:
        tts(line["text"], voice, f"out/el_vo/{who}/{line['key']}.mp3")
    print("done", who, len(lines), "lines")

if __name__ == "__main__":
    main()

