# Australia visa processing-times reel — strict rebrand of the sample

Output: `output/OrbisNexa_Australia_Visa_Processing_Times.mp4` (1080×1920, 30 fps, 20.93 s).
This version replaces the earlier new-concept video (au_visa_times/, rejected).

Every frame, scene, transition, text animation and the audio of the sample reel are kept.
Only these elements change:

1. Top logo → OrbisNexa logo (unmodified, with a soft white glow so it reads on dark footage).
   It follows the old logo's tracked position, scale, blur and opacity on every frame
   (track2.py, refit.py, common.logo_params). The old logo is removed with LaMa inpainting.
2. Stats scene: "JUST 28 DAYS" / "WITHIN 48 DAYS" → "47 DAYS OR LESS" / "WITHIN 3 MONTHS",
   same Bebas Neue type, same box-wipe, fade and blur timing, and the same per-line drift
   (layers.py). Box colour is OrbisNexa royal blue. A small source/qualifier note is added
   under the figures (Pakistan, outside Australia, Higher Education; Home Affairs FOI data
   Jul 2024–Sep 2025 via Tern, Dec 2026; past times, not a guarantee).
3. End card: the old logo → OrbisNexa logo with the same blur-in and shine sweep, plus both
   phone/WhatsApp numbers and the address.

Pipeline (paths inside the scripts point at the session scratchpad and need adjusting):
    python3 track2.py; python3 txt_track.py; python3 refit.py
    python3 stage1.py logo; python3 stage1.py text     # LaMa fills (models/lama_fp32.onnx)
    python3 stage2.py out.mp4
Statistics sources: see au_visa_times/CREDITS.md.
