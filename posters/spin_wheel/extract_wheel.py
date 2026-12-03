"""Lift the wheel (with its chain and pointer) out of the poster: remove the hand's stick/knob with LaMa,
then cut the oval wheel out with a soft-edged alpha mask.  usage: python3 extract.py src.png out_dir"""
import sys, os
import numpy as np
import onnxruntime as ort
from PIL import Image, ImageDraw, ImageFilter

src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGB')
CX, CY, RX, RY = float(os.environ.get('CX', 707)), float(os.environ.get('CY', 580)), float(os.environ.get('RX', 309)), float(os.environ.get('RY', 366))

# 1) inpaint the stick + aeroplane knob + motion marks where they overlap the wheel ring
x0, y0 = 300, 560
win = im.crop((x0, y0, x0 + 512, y0 + 512))
m = Image.new('L', (512, 512), 0); d = ImageDraw.Draw(m)
d.ellipse((435 - 50 - x0, 785 - 50 - y0, 435 + 50 - x0, 785 + 50 - y0), fill=255)          # knob
d.line([(440 - x0, 800 - y0), (360 - x0, 900 - y0)], fill=255, width=34)                      # stick
d.rectangle((300 - x0, 740 - y0, 400 - x0, 820 - y0), fill=255)                                # motion marks, left
d.rectangle((410 - x0, 820 - y0, 490 - x0, 900 - y0), fill=255)                                # motion marks, below
m = m.filter(ImageFilter.MaxFilter(9))
sess = ort.InferenceSession(os.path.join(os.path.dirname(__file__), '..', 'models', 'lama_fp32.onnx'), providers=['CPUExecutionProvider'])
a = np.asarray(win, np.float32).transpose(2, 0, 1)[None] / 255.
mk = (np.asarray(m, np.float32) / 255.)[None, None]
res = sess.run(None, {'image': a, 'mask': (mk > .5).astype(np.float32)})[0][0]
res = res.transpose(1, 2, 0)
res = np.clip(res if res.max() > 2 else res * 255, 0, 255).astype(np.uint8)
fixed = Image.fromarray(res)
soft = m.filter(ImageFilter.GaussianBlur(3))
win2 = Image.composite(fixed, win, soft)
im.paste(win2, (x0, y0))
im.save(os.path.join(out, 'inpainted.png'))

# 2) alpha: oval wheel + chain + pointer
W, H = im.size
al = Image.new('L', (W, H), 0); d = ImageDraw.Draw(al)
d.ellipse((CX - RX, CY - RY, CX + RX, CY + RY), fill=255)
d.rectangle((707, 0, 748, 240), fill=255)                      # chain
d.polygon([(688, 175), (764, 175), (760, 230), (727, 300), (694, 230)], fill=255)   # gold hook / pointer
al = al.filter(ImageFilter.GaussianBlur(2.2))
rgba = im.copy(); rgba.putalpha(al)
box = (int(CX - RX - 6), 0, int(CX + RX + 6), int(CY + RY + 6))
rgba.crop(box).save(os.path.join(out, 'wheel.png'))
print('box', box)
