"""Privacy treatment for the European visa success clips (OrbisNexa financial-documentation video).

Keeps what shows the visa is genuine and where it is from: EU flag, VISA header, issuing country line, security print.
Hides everything personal with a strong frosted blur: holder photo, name, passport number, visa number (printed and
perforated), dates, place/remarks data and both machine-readable (MRZ) lines.
Personal areas are given as fractions of each normalised sticker, then checked by eye.

Usage: python3 -I redact_eu.py <out_dir>
"""
import json
import sys

import cv2
import numpy as np

UP = "/root/.claude/uploads/58419071-33a5-5774-82e8-3e5c766ce9cc/"
OUT = sys.argv[1]
TW = 1400
VISAS = [
    ("73f6b05f-image.jpg", (55, 345, 1000, 1012), None, (95, 465, 305, 780),
     [(212, 404, 708, 446),            # MALTA/MALTA/MALTE  MLT
      (505, 362, 622, 406),            # MLT code panel
      (395, 462, 525, 494),            # MALTA (valid for)
      (390, 492, 680, 524),            # from / until dates
      (690, 558, 855, 594)]),          # date of issue
    ("24767a6d-image.jpg", (15, 55, 1170, 842), None, (65, 205, 325, 545),
     [(212, 72, 368, 128),             # VIOSA (Irish)
      (212, 128, 788, 176),            # EIREANN/IRLANDE/IRELAND  IRL
      (568, 72, 712, 128),             # IRL code panel
      (445, 178, 605, 214),            # Ireland (valid for)
      (435, 214, 765, 254),            # from / until dates
      (795, 288, 955, 328)]),          # date of issue
    ("3f1f4ff1-image.jpg", (30, 5, 622, 845), "ccw", (250, 25, 505, 255),
     [(556, 148, 606, 262),            # VIZA (Romanian)
      (526, 148, 560, 645),            # ROMANIA/ROUMANIE/ROMANIA  ROU
      (556, 415, 606, 508),            # ROU code panel
      (488, 352, 530, 478),            # ROMANIA (valid for)
      (456, 228, 502, 578),            # from / until dates
      (402, 635, 438, 748)]),          # date of issue
    ("f4929814-image.jpg", (5, 185, 1120, 930), None, (55, 325, 280, 605),
     [(165, 242, 662, 283),            # MALTA/MALTA/MALTE  MLT
      (460, 198, 582, 242),            # MLT code panel
      (375, 285, 475, 312),            # MALTA
      (355, 310, 645, 342),            # from / until dates
      (665, 368, 815, 400)]),          # date of issue
    ("1071f708-image.jpg", (30, 0, 1180, 790), None, (95, 115, 385, 495),
     [(252, 66, 835, 114),             # MALTA/MALTA/MALTE  MLT
      (596, 20, 748, 74),              # MLT code panel
      (495, 115, 605, 147),            # MALTA
      (475, 147, 815, 184),            # from / until dates
      (845, 225, 1005, 265)]),         # date of issue
    ("1bf5e4a3-image.jpg", (5, 15, 930, 625), None, (10, 105, 270, 405),
     [(170, 62, 645, 104),             # MALTA/MALTA/MALTE  MLT
      (446, 25, 562, 69),              # MLT code panel
      (375, 102, 465, 127),            # MALTA
      (315, 124, 605, 152),            # from / until dates
      (625, 183, 785, 217)]),          # date of issue
]



# personal-data areas, as fractions (x0, y0, x1, y1) of the normalised sticker; per-visa overrides below
BASE = [(.555, .0, .92, .115),     # visa number, top right
        (.27, .15, .345, .70),     # perforated / red vertical number
        (.345, .14, .93, .74),     # data block incl. QR code: dates, passport no., name, place, remarks
        (.0, .62, 1.0, 1.0),       # MRZ lines (both)
        (.02, .14, .285, .70)]     # holder photo
OVR = json.loads(sys.argv[2]) if len(sys.argv) > 2 else {}

for k, (fn, (x0, y0, x1, y1), rot, photo, areas) in enumerate(VISAS, 1):
    im = cv2.imread(UP + fn)
    crop = im[y0:y1, x0:x1].copy()
    if rot == "ccw":
        crop = cv2.rotate(crop, cv2.ROTATE_90_COUNTERCLOCKWISE)
    h, w = crop.shape[:2]
    s = TW / w
    crop = cv2.resize(crop, (TW, int(round(h * s))), interpolation=cv2.INTER_AREA if s < 1 else cv2.INTER_CUBIC)
    H = crop.shape[0]
    m = np.zeros((H, TW), np.float32)
    for (a, b, c, d) in OVR.get(str(k), BASE):
        m[int(b * H):int(d * H), int(a * TW):int(c * TW)] = 1
    a = np.clip(cv2.GaussianBlur(m, (0, 0), 7) * 1.2, 0, 1)[..., None]
    img = crop.astype(np.float32)
    frost = cv2.GaussianBlur(img, (0, 0), 22)
    out = img * (1 - a) + frost * a
    cv2.imwrite(f"{OUT}/visa{k}.jpg", np.clip(out + .5, 0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 92])
    print("visa", k, TW, "x", H)
