#!/usr/bin/env python3
"""Flag narration lines whose TTS take is unusually slow or fast (a bad take: long pauses, drawl, skipped words).

Reads video/build/audio/<scene>.json (cues = line start times, dur) and compares each line's seconds per word with the
median over all scenes. Also checks that each json's lines match video/narration/<scene>.txt (stale audio).
Also flags any line with a silence longer than 1.2 s inside or after it (a bad take).
Usage: ~/decode-chassis/video/.venv/bin/python tools/check_audio.py [--lo 0.7 --hi 1.5] (needs numpy, soundfile)
To redo one line: move its cache file out of video/build/tts_cache (tts.py prints the cache key) and rerun tts.py.
"""
import json
import statistics
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
AUD, NARR = ROOT / "video" / "build" / "audio", ROOT / "video" / "narration"
GAP, TAIL = 0.35, 1.2   # video/tts.py


def main():
    lo = float(sys.argv[sys.argv.index("--lo") + 1]) if "--lo" in sys.argv else 0.7
    hi = float(sys.argv[sys.argv.index("--hi") + 1]) if "--hi" in sys.argv else 1.5
    rows, stale = [], []
    for j in sorted(AUD.glob("s*.json")):
        m = json.loads(j.read_text())
        txt = NARR / (j.stem + ".txt")
        if txt.exists() and [l for l in txt.read_text().splitlines() if l.strip()] != m["lines"]:
            stale.append(j.stem)
        c = m["cues"] + [m["dur"] - TAIL + GAP]
        for i, line in enumerate(m["lines"]):
            d = c[i + 1] - c[i] - GAP
            w = len(line.split())
            rows.append((j.stem, i, w, d, w / d if d > 0 else 0, line))
    import numpy as np
    import soundfile as sf
    for j in sorted(AUD.glob("s*.json")):
        m = json.loads(j.read_text())
        w, sr = sf.read(j.with_suffix(".wav"))
        c = m["cues"] + [m["dur"] - TAIL + GAP]
        for i in range(len(m["lines"])):
            a = w[int(c[i] * sr):int((c[i + 1] - GAP) * sr)]
            fr = int(0.02 * sr)
            e = np.sqrt(np.convolve(a ** 2, np.ones(fr) / fr, "valid")[::fr]) if len(a) > fr else np.zeros(1)
            best = run = 0
            for quiet in e < 0.01:
                run = run + 1 if quiet else 0
                best = max(best, run)
            if best * 0.02 > 1.2:
                print(f"  SILENCE {best * 0.02:.1f} s in {j.stem} c{i}: {m['lines'][i][:70]}")
    med = statistics.median(r[4] for r in rows)
    print(f"{len(rows)} lines, median {med:.2f} words/s")
    for sc, i, w, d, r, line in rows:
        if r < lo * med or r > hi * med:
            print(f"  {sc} c{i}: {w} words in {d:.1f} s ({r / med:.2f}× median): {line[:80]}")
    for s in stale:
        print(f"  STALE audio (lines differ from narration): {s}")


if __name__ == "__main__":
    main()
