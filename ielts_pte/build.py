"""Assemble reel.html: shot list (which graded still plays when, with which camera move) + script."""
import json

SHOTS = [  # id (image name), t0, t1, move
    ("c1_face", 0.0, 4.6, "in"), ("c1_hall", 4.6, 8.0, "l"),
    ("c2_books", 8.0, 12.3, "out"), ("c2_screen", 12.3, 17.0, "in"),
    ("c1_hall", 17.0, 19.3, "up"),
    ("c3_listen", 19.3, 20.95, "in"), ("c3_read", 20.95, 22.6, "r"), ("c3_write", 22.6, 24.25, "in"), ("c3_speak", 24.25, 26.0, "l"),
    ("c4_celebrate", 26.0, 36.0, "in"),
    ("c5_pte", 36.0, 41.0, "r"), ("c5_mic", 41.0, 46.0, "in"),
    ("c6_practice", 46.0, 51.5, "out"), ("c6_library", 51.5, 57.0, "up"),
    ("c7_plane", 57.0, 59.4, "r"), ("c7_airport", 59.4, 61.2, "in"), ("c7_luggage", 61.2, 63.0, "l"),
    ("c7_city", 63.0, 64.6, "out"), ("c7_campus", 64.6, 65.6, "in"), ("c7_walk", 65.6, 66.6, "in"),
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
