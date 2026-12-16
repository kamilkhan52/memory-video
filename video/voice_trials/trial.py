import json, os, sys, subprocess, urllib.request, pathlib, concurrent.futures as cf
KEY = os.environ.get("OPENROUTER_API_KEY") or next(l.split("=",1)[1].strip().strip('"\'') for l in (pathlib.Path.home()/".hermes/.env").read_text().splitlines() if l.startswith("OPENROUTER_API_KEY="))
text = pathlib.Path(sys.argv[1]).read_text().replace("DDR5", "DDR five")
STYLE = ("Narrate like a calm, warm, intelligent science documentary narrator explaining engineering to a curious engineer: "
         "unhurried, clear, natural emphasis on the key numbers and contrasts, short pauses between sentences.")
C = [
 ("01_eleven-v4_george",  "elevenlabs/eleven-v4", "george", None),
 ("02_eleven-v4_brian",   "elevenlabs/eleven-v4", "brian", None),
 ("03_eleven-v4_daniel",  "elevenlabs/eleven-v4", "daniel", None),
 ("04_eleven-v4_alice",   "elevenlabs/eleven-v4", "alice", None),
 ("05_gemini-2.5-pro_charon", "google/gemini-2.5-pro-tts", "Charon", STYLE),
 ("06_gemini-2.5-pro_kore",   "google/gemini-2.5-pro-tts", "Kore", STYLE),
 ("07_gemini-3.8-flash_iapetus", "google/gemini-3.8-flash-tts", "Iapetus", STYLE),
 ("08_minimax-2.8-hd_narrator", "minimax/speech-2.8-hd", "English_expressive_narrator", None),
 ("09_minimax-2.8-hd_storyteller", "minimax/speech-2.8-hd", "English_CaptivatingStoryteller", None),
 ("10_fish-s3-pro_default", "fish-audio/s3-pro", None, STYLE),
 ("11_mai-voice-2.1_jasper", "microsoft/mai-voice-2.1", "en-US-Jasper:MAI-Voice-2.1", None),
]
def run(c):
    name, model, voice, instr = c
    body = {"model": model, "input": text, "response_format": "pcm"}
    if voice: body["voice"] = voice
    if instr: body["instructions"] = instr
    req = urllib.request.Request("https://openrouter.ai/api/v1/audio/speech", data=json.dumps(body).encode(),
          headers={"Authorization": "Bearer "+KEY, "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=300) as r:
            ct = r.headers.get("Content-Type",""); data = r.read()
    except urllib.error.HTTPError as e:
        return f"{name}: HTTP {e.code} {e.read()[:300]!r}"
    rate = 24000
    for part in ct.split(";"):
        if part.strip().startswith("rate="): rate = int(part.split("=")[1])
    raw = pathlib.Path(name+".pcm"); raw.write_bytes(data)
    subprocess.run(["ffmpeg","-y","-loglevel","error","-f","s16le","-ar",str(rate),"-ac","1","-i",str(raw),
                    "-af","loudnorm=I=-18:TP=-1.5","-ar","44100","-b:a","192k",name+".mp3"], check=True)
    raw.unlink()
    return f"{name}: ok ({ct}, {len(data)/2/rate:.1f} s)"
with cf.ThreadPoolExecutor(6) as ex:
    for r in ex.map(run, C): print(r, flush=True)
