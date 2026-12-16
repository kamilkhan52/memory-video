# Memory video production
Framework copied from `~/decode-chassis/video` (see its README for the anim.js API). Run narration with
`~/decode-chassis/video/.venv/bin/python video/tts.py <scenes>` (Gemini 3.8 Flash TTS voice Iapetus via OpenRouter since 2026-12-16; QA with tools_qa_tts.py;
cache in build/tts_cache). Render: `python3 video/render.py --still <scene> <t>`, `--draft <scene>`, or all scenes in
`video/scenes.txt` then join to `video/out/memory_video.mp4` (rename the join output in render.py if needed).


Music (2026-12-16): Lyria 4 beds in `music/` (`python3 gen_music.py`); after the full render run
`python3 score.py out/memory_video.mp4` for `out/memory_video_music.mp4` (sections in `music/score.json`).
