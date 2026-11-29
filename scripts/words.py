import json, sys
from faster_whisper import WhisperModel
m = WhisperModel("small.en", device="cpu", compute_type="int8")
import wave, numpy as np
w_ = wave.open(sys.argv[1]); a_ = np.frombuffer(w_.readframes(w_.getnframes()), np.int16).astype(np.float32)/32768
segs, _ = m.transcribe(a_, word_timestamps=True, beam_size=5)
words = []
for s in segs:
    for w in s.words:
        words.append({"w": w.word.strip(), "s": round(w.start, 2), "e": round(w.end, 2)})
json.dump(words, open(sys.argv[2], "w"), indent=0)
print(len(words))
print(" ".join(f"{w['w']}@{w['s']}" for w in words))
