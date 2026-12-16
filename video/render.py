"""Render the memory video (framework copied from ~/decode-chassis/video): each scene page is stepped frame by frame (window.seek(t)) in headless Chrome and
piped into ffmpeg with its narration, then the scenes are joined.

  python3 render.py                 # every scene listed in scenes.txt, then join -> out/memory_video.mp4
  python3 render.py s05 s06         # just these scenes (no join)
  python3 render.py --join          # join the existing scene clips
  python3 render.py --still s05 12.5   # one frame at t=12.5 s -> build/still_s05.png (layout checks)
Options: --fps 30 (default), --draft (960x540, 15 fps; fast check).
Scene page: scenes/<scene>.html, which loads ../lib/anim.js and defines window.build(tl).
Audio and cues: build/audio/<scene>.json and .wav (made by tts.py). A scene without narration needs window.DUR set.
"""
import base64
import json
import struct
import wave
from fractions import Fraction
import subprocess
import sys
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent
AUD, CLIPS, OUT = ROOT / "build" / "audio", ROOT / "build" / "clips", ROOT / "out"


def scene_list():
    return [l.split()[0] for l in (ROOT / "scenes.txt").read_text().splitlines() if l.strip() and not l.startswith("#")]


def meta(sc):
    p = AUD / f"{sc}.json"
    return json.loads(p.read_text()) if p.exists() else None


def open_scene(page, sc, m):
    init = ""
    if m:
        init = f"window.CUES = {json.dumps(m['cues'])}; window.DUR = {m['dur']};"
        ref = ROOT / "build" / "audio_ref" / f"{sc}.json"          # cues of the voice the scene was timed against
        if ref.exists():
            r = json.loads(ref.read_text())
            init += f" window.CUES_REF = {json.dumps({'cues': r['cues'], 'dur': r['dur']})};"
    page.add_init_script(init)
    page.goto((ROOT / "scenes" / f"{sc}.html").as_uri())
    page.wait_for_function("window.sceneReady === true", timeout=60000)
    errs = page.evaluate("window.__errors || []")
    if errs:
        raise RuntimeError(f"{sc}: {errs}")
    return page.evaluate("window.DUR")


def launch(pw):
    # All animations are paused. Capture the requested seek without waiting for
    # monitor vsync or throttling the renderer when the Mac is unattended.
    return pw.chromium.launch(channel="chrome", args=[
        "--disable-gpu", "--disable-frame-rate-limit", "--disable-background-timer-throttling",
        "--disable-renderer-backgrounding", "--run-all-compositor-stages-before-draw",
        "--disable-threaded-animation", "--disable-threaded-scrolling"])


def capture(cdp, scale):
    # An explicit CSS clip prevents native window chrome from cropping the stage.
    result = cdp.send("Page.captureScreenshot", dict(format="png", optimizeForSpeed=True,
        clip=dict(x=0, y=0, width=1920, height=1080, scale=scale), captureBeyondViewport=True))
    png = base64.b64decode(result["data"])
    if struct.unpack(">II", png[16:24]) != (1920*scale, 1080*scale):
        raise RuntimeError("Unexpected frame dimensions")
    return png


def probe(path):
    return json.loads(subprocess.check_output(["ffprobe", "-v", "error", "-show_streams",
                                               "-of", "json", str(path)]))["streams"]


def render_scene(pw, sc, fps, draft):
    m = meta(sc)
    W, H = (960, 540) if draft else (1920, 1080)
    browser = launch(pw)
    ctx = browser.new_context(viewport={"width": 1920, "height": 1080}, device_scale_factor=0.5 if draft else 1)
    page = ctx.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    dur = open_scene(page, sc, m)
    n = int(dur * fps + .5)
    cdp = ctx.new_cdp_session(page)
    CLIPS.mkdir(parents=True, exist_ok=True)
    out = CLIPS / f"{sc}{'_draft' if draft else ''}.mp4"
    partial = out.with_suffix(".partial.mp4")
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(fps), "-c:v", "png", "-threads", "1", "-i", "-"]
    if m:
        cmd += ["-i", str(AUD / f"{sc}.wav")]
    else:
        cmd += ["-f", "lavfi", "-t", str(dur), "-i", "anullsrc=r=24000:cl=mono"]
    cmd += ["-map", "0:v", "-map", "1:a", "-c:v", "libx264", "-threads", "2", "-preset", "veryfast" if draft else "medium",
            "-crf", "20" if draft else "16", "-pix_fmt", "yuv420p", "-r", str(fps),
            "-vf", f"scale={W}:{H}:out_color_matrix=bt709", "-colorspace", "bt709",
            "-color_primaries", "bt709", "-color_trc", "bt709",
            "-af", "apad", "-c:a", "aac", "-b:a", "160k", "-ar", "48000", "-t", f"{n / fps:.6f}", str(partial)]
    t0 = time.time()
    try:
        with subprocess.Popen(cmd, stdin=subprocess.PIPE) as ff:
            for i in range(n):
                page.evaluate("t => window.seek(t)", i / fps)
                ff.stdin.write(capture(cdp, .5 if draft else 1))
                if errors:
                    raise RuntimeError(f"{sc}: {errors}")
                if i and i % (fps * 20) == 0:
                    print(f"  {sc}: {i}/{n} frames, {time.time()-t0:.0f} s", flush=True)
        if ff.returncode:
            raise subprocess.CalledProcessError(ff.returncode, cmd)
        video, audio = probe(partial)
        if (int(video["nb_frames"]), video["width"], video["height"], audio["codec_type"]) != (n,W,H,"audio"):
            raise RuntimeError(f"{sc}: incomplete encode")
        partial.replace(out)
    finally:
        browser.close()
        partial.unlink(missing_ok=True)
    print(f"{sc}: {dur:.1f} s, {n} frames in {time.time() - t0:.0f} s -> {out.name}")
    return out


def still(pw, sc, t):
    browser = pw.chromium.launch(channel="chrome")
    page = browser.new_page(viewport={"width": 1920, "height": 1080})
    page.on("pageerror", lambda e: print(f"  [{sc}] page error: {e}"))
    open_scene(page, sc, meta(sc))
    page.evaluate(f"window.seek({t})")
    p = ROOT / "build" / f"still_{sc}_{t:g}.png"
    page.screenshot(path=str(p))
    browser.close()
    print(p)


def join(draft=False):
    """Copy frames once and encode a single continuous track from the locked WAVs.

    Clip lengths come from the video stream. Joining individually primed AAC
    tracks would insert encoder padding at each cut. Align every start to the
    *cumulative* frame count and fill silent chapter cards and holds with zeros.
    """
    OUT.mkdir(parents=True, exist_ok=True)
    suffix = "_draft" if draft else ""
    lst = ROOT / "build" / f"concat{suffix}.txt"
    chapters = lst.with_suffix(".ffmeta")
    audio_plan, cuts, files = [], [], []
    frames = 0
    fps = None
    titles = ["Same cell, different wires", "Inside the die", "The shared wire",
              "The private wire", "Thousands of short wires", "Past both ends of the ladder",
              "All the wires in one machine"]
    for sc in scene_list():
        path = CLIPS / (sc + suffix + ".mp4")
        stream = probe(path)[0]
        rate = Fraction(stream["r_frame_rate"])
        if fps is None:
            fps = rate
        if rate != fps or stream["width"] != (960 if draft else 1920) or stream["height"] != (540 if draft else 1080):
            raise ValueError(f"Incompatible clip: {path}")
        count = int(stream["nb_frames"])
        if sc.startswith("act") or not frames:
            cuts.append((frames, titles[int(sc[-1])] if sc.startswith("act") else titles[0]))
        files.append(f"file '{path}'\nduration {float(count / rate):.9f}\n")
        samples = round((frames + count) * 24000 / fps) - round(frames * 24000 / fps)
        audio_plan.append((sc, samples))
        frames += count
    lst.write_text("".join(files))
    table = [";FFMETADATA1\ntitle=Same cell, different wires\n"]
    for (first, title), (last, _) in zip(cuts, cuts[1:] + [(frames, "")]):
        table.append(f"[CHAPTER]\nTIMEBASE={fps.denominator}/{fps.numerator}\nSTART={first}\nEND={last}\ntitle={title}\n")
    chapters.write_text("".join(table))
    out = OUT / f"memory_video{suffix}.mp4"
    partial = ROOT / "build" / (out.stem + ".partial.mp4")
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(lst),
           "-f", "ffmetadata", "-i", str(chapters), "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", "-",
           "-map", "0:v:0", "-map", "2:a:0", "-map_metadata", "1", "-map_chapters", "1", "-c:v", "copy",
           "-c:a", "aac", "-ar", "48000", "-b:a", "160k", "-movflags", "+faststart", str(partial)]
    with subprocess.Popen(cmd, stdin=subprocess.PIPE) as ff:
        for sc, samples in audio_plan:
            pcm = b""
            if not sc.startswith("act"):
                with wave.open(str(AUD / (sc + ".wav")), "rb") as wav:
                    if (wav.getframerate(), wav.getsampwidth(), wav.getnchannels()) != (24000, 2, 1):
                        raise ValueError(f"{sc}: unexpected PCM format")
                    if wav.getnframes() > samples + 24000 / fps:
                        raise ValueError(f"{sc}: audio longer than picture")
                    pcm = wav.readframes(samples)
            ff.stdin.write(pcm.ljust(samples*2, b"\0"))
    if ff.returncode:
        raise subprocess.CalledProcessError(ff.returncode, cmd)
    v, a = probe(partial)[:2]
    if int(v["nb_frames"]) != frames or any(abs(float(s["duration"]) - float(frames/fps)) > .025 for s in (v,a)):
        raise RuntimeError("Joined frame count or stream durations do not match")
    partial.replace(out)
    print("wrote", out)


def main(argv):
    fps = 30
    draft = "--draft" in argv
    if draft:
        fps = 15
    if "--fps" in argv:
        fps = int(argv[argv.index("--fps") + 1])
    if "--join" in argv:
        return join(draft)
    with sync_playwright() as pw:
        if "--still" in argv:
            i = argv.index("--still")
            return still(pw, argv[i + 1], float(argv[i + 2]))
        names = [a for a in argv if not a.startswith("--") and not a.replace(".", "").isdigit()]
        for sc in names or scene_list():
            render_scene(pw, sc, fps, draft)
    if not names:
        join(draft)


if __name__ == "__main__":
    main(sys.argv[1:])
