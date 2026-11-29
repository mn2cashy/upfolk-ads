"""Assemble per-line ElevenLabs mp3s into public/vo.wav + src/timings.json.
Run: python scripts/assemble_vo.py liam|jamie
"""
import json, subprocess, sys, glob, os, numpy as np, soundfile as sf

SR = 44100
LEAD = 0.5
who = (sys.argv[1] if len(sys.argv) > 1 else "liam").lower()

def ffmpeg():
    hits = glob.glob(os.path.join("node_modules", "@remotion", "compositor-*", "ffmpeg*"))
    return hits[0] if hits else "ffmpeg"

def load(p):
    tmp = "out/_working/_line.wav"
    subprocess.run([ffmpeg(), "-v", "error", "-y", "-i", p, "-ar", str(SR), "-ac", "1", tmp],
                   check=True)
    a, sr = sf.read(tmp, dtype="float32")
    assert sr == SR
    return a.copy()

lines = json.load(open("scripts/lines.json", encoding="utf-8"))["lines"]
out = [np.zeros(int(LEAD * SR), np.float32)]
t = LEAD
tl = []
for l in lines:
    a = load(f"out/el_vo/{who}/{l['key']}.mp3")
    nz = np.where(np.abs(a) > 0.01)[0]
    a = a[max(0, nz[0] - int(0.02 * SR)): nz[-1] + int(0.05 * SR)]
    out.append(a)
    tl.append({"key": l["key"], "text": l["text"], "start": round(t, 3), "end": round(t + len(a) / SR, 3)})
    t += len(a) / SR
    out.append(np.zeros(int(l["gap"] * SR), np.float32))
    t += l["gap"]
w = np.concatenate(out)
w = w / max(1e-6, np.abs(w).max()) * 0.9
sf.write("public/vo.wav", w, SR)
json.dump({"voice": f"elevenlabs-{who}", "duration": round(len(w) / SR, 3), "lines": tl},
          open("src/timings.json", "w", encoding="utf-8"), indent=1)
print(who, "dur", round(len(w) / SR, 2))
for x in tl:
    print("  ", x["key"], x["start"], "->", x["end"])
