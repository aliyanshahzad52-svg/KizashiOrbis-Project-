"""Split the wheel into animation layers.
The oval wheel is treated as a circle seen at an angle (x squeezed by K): we un-squeeze it into 'circle space'
so the disc can rotate as a true circle and be squeezed back on screen.
  disc.png  - the six country segments (rotates), pointer tip painted out
  ring.png  - blue rim + gold inner rim (static, drawn over the disc)
  hub.png   - gold centre cap (static, on top)
  top.png   - chain + gold pointer, in the original poster's crop coordinates (static, 2-D)
usage: python3 layers.py inpainted.png wheel2.png out_dir"""
import sys, os
import numpy as np
import onnxruntime as ort
from PIL import Image, ImageDraw, ImageFilter

src, wheel2, out = sys.argv[1:4]
im = np.asarray(Image.open(src).convert('RGB')).astype(np.float32)
H, W = im.shape[:2]
K, CX, CY = 0.844, 703.0, 582.5
R_DISC, R_RING_IN, R_HUB, S = 327.0, 318.0, 50.0, 400            # circle-space radii; output is 2S x 2S
# outer alpha of the whole wheel from the earlier cut-out (wheel2 is cropped from x=392)
w2 = np.asarray(Image.open(wheel2)).astype(np.float32)
outer = np.zeros((H, W), np.float32); outer[:w2.shape[0], 392:392 + w2.shape[1]] = w2[..., 3] / 255.

v, u = np.mgrid[0:2 * S, 0:2 * S].astype(np.float32)
xs = CX + (u - S) * K; ys = CY + (v - S)
r = np.hypot(u - S, v - S)

def sample(img, x, y):                                              # bilinear
    x0 = np.clip(np.floor(x).astype(int), 0, img.shape[1] - 2); y0 = np.clip(np.floor(y).astype(int), 0, img.shape[0] - 2)
    fx = np.clip(x - x0, 0, 1); fy = np.clip(y - y0, 0, 1)
    if img.ndim == 3: fx, fy = fx[..., None], fy[..., None]
    return (img[y0, x0] * (1 - fx) * (1 - fy) + img[y0, x0 + 1] * fx * (1 - fy) + img[y0 + 1, x0] * (1 - fx) * fy + img[y0 + 1, x0 + 1] * fx * fy)

rgb = sample(im, xs, ys)
oa = sample(outer, xs, ys)
smooth = lambda d, w=1.2: np.clip(.5 + d / (2 * w), 0, 1)

def save(name, a):
    o = np.dstack([rgb, a * 255]).clip(0, 255).astype(np.uint8); Image.fromarray(o, 'RGBA').save(os.path.join(out, name))

# disc: paint out the pointer tip first (it must not rotate with the segments)
disc_rgb = rgb.copy()
win_x0, win_y0 = S - 256, 0
win = Image.fromarray(disc_rgb[win_y0:win_y0 + 512, win_x0:win_x0 + 512].clip(0, 255).astype(np.uint8))
m = Image.new('L', (512, 512), 0); d = ImageDraw.Draw(m)
tip = lambda x, y: ((x - CX) / K + S - win_x0, y - CY + S - win_y0)
d.polygon([tip(684, 168), tip(770, 168), tip(768, 236), tip(728, 322), tip(686, 236)], fill=255)
m = m.filter(ImageFilter.MaxFilter(11))
sess = ort.InferenceSession(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'models', 'lama_fp32.onnx'), providers=['CPUExecutionProvider'])
a = np.asarray(win, np.float32).transpose(2, 0, 1)[None] / 255.
mk = (np.asarray(m, np.float32)[None, None] > 127).astype(np.float32)
res = sess.run(None, {'image': a, 'mask': mk})[0][0].transpose(1, 2, 0)
res = np.clip(res if res.max() > 2 else res * 255, 0, 255)
sm = np.asarray(m.filter(ImageFilter.GaussianBlur(3)), np.float32)[..., None] / 255.
disc_rgb[win_y0:win_y0 + 512, win_x0:win_x0 + 512] = res * sm + disc_rgb[win_y0:win_y0 + 512, win_x0:win_x0 + 512] * (1 - sm)
o = np.dstack([disc_rgb, smooth(R_DISC - r) * 255]).clip(0, 255).astype(np.uint8)
Image.fromarray(o, 'RGBA').save(os.path.join(out, 'disc.png'))

save('ring.png', smooth(r - R_RING_IN) * oa)
save('hub.png', smooth(R_HUB - r))

# chain + pointer, original coordinates (crop x 392.., y 0..330)
al = Image.new('L', (W, H), 0); d = ImageDraw.Draw(al)
d.polygon([(688, 172), (766, 172), (762, 232), (728, 304), (692, 232)], fill=255)
al = al.filter(ImageFilter.GaussianBlur(1.0))
pa = np.maximum(np.asarray(al, np.float32) / 255., np.where(np.arange(H)[:, None] < 214, outer, 0))
top = np.dstack([im, pa * 255]).clip(0, 255).astype(np.uint8)
Image.fromarray(top, 'RGBA').crop((392, 0, 1022, 330)).save(os.path.join(out, 'top.png'))
print('done', 2 * S)
