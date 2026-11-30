"""Upscale (Real-ESRGAN x4 -> 1152x2048) and grade the chosen stills: warm-neutral cinematic look, lifted blacks,
soft contrast, gentle teal in the shadows, light highlight roll-off. Writes bg/<name>.jpg.
Usage: python3 prep_bg.py <realesrgan.onnx> name=path [name=path ...]"""
import sys

import cv2
import numpy as np
import onnxruntime as ort

sr = ort.InferenceSession(sys.argv[1], providers=["CPUExecutionProvider"]); IN = sr.get_inputs()[0].name
T, O = 128, 10; ST = T - 2 * O
r = np.linspace(0.02, 1, O * 8); ramp = np.ones(T * 4, np.float32); ramp[:len(r)] = r; ramp[-len(r):] = r[::-1]
WT = (ramp[:, None] * ramp[None, :])[..., None]
x = np.linspace(0, 1, 1024)
TONE = np.interp(x, [0, .1, .3, .5, .7, .88, 1], [.05, .12, .3, .5, .69, .85, .95]).astype(np.float32)


def upscale(f):
    h, w = f.shape[:2]
    ys = list(range(0, h - T, ST)) + [h - T]; xs = list(range(0, w - T, ST)) + [w - T]
    img = f[:, :, ::-1].astype(np.float32) / 255
    out = np.zeros((h * 4, w * 4, 3), np.float32); ws = np.zeros((h * 4, w * 4, 1), np.float32)
    for y in ys:
        for xx in xs:
            o = sr.run(None, {IN: np.ascontiguousarray(img[y:y + T, xx:xx + T].transpose(2, 0, 1)[None])})[0][0].transpose(1, 2, 0)
            out[y * 4:(y + T) * 4, xx * 4:(xx + T) * 4] += o * WT; ws[y * 4:(y + T) * 4, xx * 4:(xx + T) * 4] += WT
    up = np.clip(out / ws, 0, 1)[:, :, ::-1]
    up = cv2.resize(up, (1152, 2048), interpolation=cv2.INTER_AREA)
    lz = cv2.resize(f, (1152, 2048), interpolation=cv2.INTER_LANCZOS4).astype(np.float32) / 255
    return 0.8 * up + 0.2 * lz


def grade(f):
    f = TONE[np.clip((f * 1023).astype(np.int32), 0, 1023)]
    lum = (f @ np.array([.114, .587, .299], np.float32))[..., None]
    f = f + np.concatenate([.03 * (1 - lum) ** 2, .015 * (1 - lum) ** 2, -.01 * (1 - lum) ** 2], -1)   # teal shadows
    f = f + np.concatenate([-.02 * lum ** 2, .0 * lum, .03 * lum ** 2], -1)                            # warm highlights
    hsv = cv2.cvtColor(np.clip(f, 0, 1).astype(np.float32), cv2.COLOR_BGR2HSV); hsv[..., 1] *= .9
    f = cv2.cvtColor(hsv, cv2.COLOR_HSV2BGR)
    f = f + .18 * (f - cv2.GaussianBlur(f, (0, 0), 1.2))
    return np.clip(f, 0, 1)


for a in sys.argv[2:]:
    name, p = a.split("=")
    g = grade(upscale(cv2.imread(p)))
    cv2.imwrite(f"bg/{name}.jpg", (g * 255 + .5).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 93])
    print("wrote", name, flush=True)
