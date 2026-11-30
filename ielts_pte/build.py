"""Assemble reel.html: shot list (which graded still plays when, with which camera move) + script."""
import json

SHOTS = [  # image (graded still in bg/), t0, t1, camera move - timed to the voiceover (script.json)
    ("c1_face", 0.0, 3.2, "in"), ("c1_hall", 3.2, 5.56, "l"),
    ("c2_books", 5.56, 9.3, "out"), ("c2_screen", 9.3, 14.7, "in"), ("c1_face_b", 14.7, 17.56, "out"),
    ("c1_hall_b", 17.56, 20.42, "up"),
    ("c3_listen", 20.42, 21.34, "in"), ("c3_read", 21.34, 22.26, "r"), ("c3_write", 22.26, 23.66, "in"), ("c3_speak", 23.66, 24.56, "l"),
    ("c2_screen_b", 24.56, 27.74, "in"), ("c3_write_b", 27.74, 30.4, "r"), ("c6_practice_b", 30.4, 33.48, "out"),
    ("c6_library_b", 33.48, 37.9, "up"), ("c4_celebrate", 37.9, 43.22, "in"),
    ("c5_pte", 43.22, 48.9, "r"), ("c5_mic", 48.9, 53.0, "in"), ("c5_pte_b", 53.0, 56.66, "out"),
    ("c6_practice", 56.66, 61.2, "out"), ("c6_library", 61.2, 66.08, "up"),
    ("c7_plane", 66.08, 67.9, "r"), ("c7_airport", 67.9, 69.4, "in"), ("c7_luggage", 69.4, 70.9, "l"),
    ("c7_city", 70.9, 72.2, "out"), ("c7_campus", 72.2, 73.3, "in"), ("c7_walk", 73.3, 74.7, "in"),
]
shots = []
html_shots = []
for k, (img, a, b, mv) in enumerate(SHOTS):
    sid = f"s{k}"
    shots.append([sid, a, b, mv])
    blur = ' style="filter: blur(6px) brightness(.8)"' if img == "c4_celebrate" else ""
    html_shots.append(f'<div id="{sid}" class="abs shot"><img src="bg/{img}.jpg"{blur}></div>')
script = json.load(open("script.json"))
s = (open("reel.tpl.html").read().replace("{{SHOTS}}", "\n  ".join(html_shots))
     .replace("{{SHOTLIST}}", json.dumps(shots)).replace("{{SCRIPT}}", json.dumps(script, ensure_ascii=False)))
open("reel.html", "w").write(s)
print("wrote reel.html", len(SHOTS), "shots")
