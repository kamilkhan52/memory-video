import json, sys, base64, pathlib, urllib.request, subprocess
KEY = next(l.split("=",1)[1].strip().strip('"\'') for l in (pathlib.Path.home()/".hermes/.env").read_text().splitlines() if l.startswith("OPENROUTER_API_KEY="))
model, name, prompt = sys.argv[1], sys.argv[2], sys.argv[3]
body = {"model": model, "modalities": ["audio","text"], "stream": True, "messages": [{"role":"user","content": prompt}]}
req = urllib.request.Request("https://openrouter.ai/api/v1/chat/completions", data=json.dumps(body).encode(),
      headers={"Authorization":"Bearer "+KEY,"Content-Type":"application/json"})
chunks, text, fmt = [], "", None
with urllib.request.urlopen(req, timeout=900) as r:
    for raw in r:
        ln = raw.decode().strip()
        if not ln.startswith("data:"): continue
        p = ln[5:].strip()
        if not p or p == "[DONE]": continue
        c = json.loads(p)
        if c.get("error"): sys.exit("error: "+json.dumps(c["error"]))
        d = (c.get("choices") or [{}])[0].get("delta", {})
        a = d.get("audio") or {}
        if a.get("data"): chunks.append(base64.b64decode(a["data"]))
        fmt = a.get("format", fmt)
        if d.get("content"): text += d["content"]
        if a.get("transcript"): text += a["transcript"]
blob = b"".join(chunks); pathlib.Path(name+".bin").write_bytes(blob)
print("bytes", len(blob), "fmt", fmt, "text:", text[:300])
