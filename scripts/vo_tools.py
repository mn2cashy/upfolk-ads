"""Voiceover helpers. Uses the ffmpeg that ships with Remotion (no system ffmpeg needed).

  python vo_tools.py timings <vo.mp3|wav> [noise_db=-35] [min_pause=0.15]
      -> prints each spoken phrase as start/end seconds. Map these to your script lines,
         then pin every animation to them (frame = round((sec + VO_OFFSET) * fps)).

  python vo_tools.py tighten <in> <out.wav> [max_pause=0.4] [speed=1.0]
      -> shortens every pause longer than max_pause, crossfades the joins, then
         optionally speeds up with atempo (pitch preserved). Use when a take runs long.

  python vo_tools.py boost <video.mp4> <out.mp4> [gain=2.2]
      -> copies the video stream and raises audio by `gain` (the bundled ffmpeg has no
         loudnorm). Aim for a peak around 0.85-0.9 with zero clipped samples; check with
         `python vo_tools.py peak <file>`.

  python vo_tools.py peak <file>
"""
import glob, os, re, subprocess, sys, wave
import numpy as np

SR = 44100


def ffmpeg():
    here = os.getcwd()
    for root in (here, os.path.join(here, '..')):
        hits = glob.glob(os.path.join(root, 'node_modules', '@remotion', 'compositor-*', 'ffmpeg*'))
        if hits:
            return hits[0]
    return 'ffmpeg'


def to_wav(src, dst, sr=SR):
    subprocess.run([ffmpeg(), '-y', '-loglevel', 'error', '-i', src, '-ac', '1', '-ar', str(sr), dst], check=True)


def read_wav(p):
    with wave.open(p) as w:
        x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(float) / 32768
        return x.reshape(-1, w.getnchannels()).mean(1), w.getframerate()


def silences(path, noise=-35, d=0.15):
    out = subprocess.run([ffmpeg(), '-hide_banner', '-i', path, '-af', f'silencedetect=noise={noise}dB:d={d}', '-f', 'null', '-'], capture_output=True, text=True).stderr
    dur = re.search(r'Duration: (\d+):(\d+):([\d.]+)', out)
    total = int(dur.group(1)) * 3600 + int(dur.group(2)) * 60 + float(dur.group(3))
    starts = [float(v) for v in re.findall(r'silence_start: ([\d.]+)', out)]
    ends = [float(v) for v in re.findall(r'silence_end: ([\d.]+)', out)]
    return list(zip(starts, ends)), total


def timings(path, noise=-35, d=0.15):
    sil, total = silences(path, noise, d)
    t, phrases = 0.0, []
    for a, b in sil:
        if a - t > 0.05:
            phrases.append((t, a))
        t = b
    if total - t > 0.05:
        phrases.append((t, total))
    print(f'duration {total:.2f}s, {len(phrases)} phrases')
    for i, (a, b) in enumerate(phrases):
        print(f'  s{i:<2} {a:6.2f} -> {b:6.2f}')


def tighten(src, dst, max_pause=0.4, speed=1.0):
    tmp = dst + '.src.wav'
    to_wav(src, tmp)
    x, sr = read_wav(tmp)
    sil, _ = silences(tmp, d=max_pause)
    segs, pos = [], 0.0
    for a, b in sil:
        if b - a <= max_pause:
            continue
        segs.append(x[int(pos * sr):int((a + max_pause / 2) * sr)])
        pos = b - max_pause / 2
    segs.append(x[int(pos * sr):])
    y, n = segs[0], int(0.015 * sr)
    for s in segs[1:]:
        f = np.linspace(0, 1, n)
        y = np.concatenate([y[:-n], y[-n:] * (1 - f) + s[:n] * f, s[n:]])
    with wave.open(tmp, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
        w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes())
    af = ['-af', f'atempo={speed}'] if abs(speed - 1) > 1e-3 else []
    subprocess.run([ffmpeg(), '-y', '-loglevel', 'error', '-i', tmp, *af, '-ar', str(sr), dst], check=True)
    os.remove(tmp)
    print(f'tightened {len(y)/sr:.2f}s -> {len(y)/sr/speed:.2f}s ({dst})')


def peak(path):
    tmp = path + '.peak.wav'
    to_wav(path, tmp, 22050)
    x, _ = read_wav(tmp); os.remove(tmp)
    print(f'peak {np.abs(x).max():.3f}  clipped {int((np.abs(x) > 0.999).sum())}  dur {len(x)/22050:.2f}s')


def boost(src, dst, gain=2.2):
    subprocess.run([ffmpeg(), '-y', '-loglevel', 'error', '-i', src, '-c:v', 'copy', '-af', f'volume={gain}', '-c:a', 'aac', '-b:a', '256k', dst], check=True)
    peak(dst)


if __name__ == '__main__':
    cmd, *a = sys.argv[1:]
    if cmd == 'timings':
        timings(a[0], *(float(v) for v in a[1:]))
    elif cmd == 'tighten':
        tighten(a[0], a[1], *(float(v) for v in a[2:]))
    elif cmd == 'boost':
        boost(a[0], a[1], *(float(v) for v in a[2:]))
    elif cmd == 'peak':
        peak(a[0])
    else:
        print(__doc__)
