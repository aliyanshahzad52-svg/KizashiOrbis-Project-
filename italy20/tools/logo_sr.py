"""Upscale the poster logo crops x4 with Real-ESRGAN (ONNX) and make the white background transparent.
Usage: python3 logo_sr.py <model.onnx> <in_dir> <out_dir>"""
import glob, os, sys
import cv2, numpy as np, onnxruntime as ort
M, IND, OUTD = sys.argv[1:4]
os.makedirs(OUTD, exist_ok=True)
sess = ort.InferenceSession(M, providers=['CPUExecutionProvider']); IN = sess.get_inputs()[0].name
for f in sorted(glob.glob(IND + '/*.png')):
    im = cv2.imread(f)
    T, O = 128, 16
    h0, w0 = im.shape[:2]
    H = max(T, h0 + 2 * O); Wd = max(T, w0 + 2 * O)
    H += (-(H - T)) % (T - 2 * O); Wd += (-(Wd - T)) % (T - 2 * O)
    pad = np.full((H, Wd, 3), 255, np.uint8); pad[O:O + h0, O:O + w0] = im
    img = pad[:, :, ::-1].astype(np.float32) / 255
    out = np.zeros((H * 4, Wd * 4, 3), np.float32)
    for y in range(0, H - T + 1, T - 2 * O):
        for x in range(0, Wd - T + 1, T - 2 * O):
            t = np.ascontiguousarray(img[y:y + T, x:x + T].transpose(2, 0, 1)[None])
            r = sess.run(None, {IN: t})[0][0].transpose(1, 2, 0)
            out[(y + O) * 4:(y + T - O) * 4, (x + O) * 4:(x + T - O) * 4] = r[O * 4:(T - O) * 4, O * 4:(T - O) * 4]
    o = np.clip(out, 0, 1)[:, :, ::-1][O * 4:(O + h0) * 4, O * 4:(O + w0) * 4]
    # blend with a Lanczos upscale: keeps the AI sharpness on shapes but stops it inventing letters in tiny text
    lz = cv2.resize(im, (w0 * 4, h0 * 4), interpolation=cv2.INTER_LANCZOS4).astype(np.float32) / 255
    o = 0.45 * o + 0.55 * lz
    bl = cv2.GaussianBlur(o, (0, 0), 1.2)
    o = np.clip(o + 0.6 * (o - bl), 0, 1)
    o = (o * 255).astype(np.uint8)
    # transparent background: alpha from distance to white
    d = 255 - o.min(2).astype(np.float32)
    a = np.clip((d - 6) / 40, 0, 1)
    rgba = np.dstack([o, (a * 255).astype(np.uint8)])
    cv2.imwrite(os.path.join(OUTD, os.path.basename(f)), rgba)
    print(os.path.basename(f), o.shape)
