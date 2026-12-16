# Memory video production
Framework copied from `~/decode-chassis/video` (see its README for the anim.js API). Run narration with
`~/decode-chassis/video/.venv/bin/python video/tts.py <scenes>` (OpenRouter gpt-audio, voice marin, verbatim check,
cache in build/tts_cache). Render: `python3 video/render.py --still <scene> <t>`, `--draft <scene>`, or all scenes in
`video/scenes.txt` then join to `video/out/memory_video.mp4` (rename the join output in render.py if needed).
