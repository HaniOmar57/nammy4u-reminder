# © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
# nammy4u-reminder: hears the voice and gives each spoken word its start and end (faster-whisper, offline).
#   python words.py <job.json>
# job.json: {"voice": "<wav>", "prompt": "<the text>", "model": "large-v3-turbo", "download": false, "out": "<result.json>"}
# With "voice": "-" it only loads the model (and downloads it when "download" is true).
import json
import sys

job = json.load(open(sys.argv[1], encoding="utf-8"))
res = {"ok": False}
try:
    from faster_whisper import WhisperModel
    m = WhisperModel(job["model"], device="cpu", compute_type="int8", local_files_only=not job.get("download"))
    res = {"ok": True, "words": []}
    if job["voice"] != "-":
        segs, info = m.transcribe(job["voice"], language="ar", word_timestamps=True, initial_prompt=job.get("prompt", "")[:900],
                                  vad_filter=False, beam_size=5, condition_on_previous_text=False)
        for s in segs:
            for w in s.words or []:
                res["words"].append({"w": w.word.strip(), "s": round(w.start, 3), "e": round(w.end, 3), "p": round(w.probability, 3)})
except Exception as e:  # missing package or model: the caller falls back to the pauses
    res = {"ok": False, "error": f"{type(e).__name__}: {e}"[:400]}
json.dump(res, open(job["out"], "w", encoding="utf-8"), ensure_ascii=False)
