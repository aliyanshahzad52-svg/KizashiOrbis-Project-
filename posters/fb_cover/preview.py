"""Phone + desktop preview of the cover.
Phone view measured from the user's iPhone screenshot: full height, x 240-1420 shown, round profile photo at the
bottom centre (centre (827, 647), r 231 in cover pixels).  Desktop: full width, ~56 px trimmed top and bottom.
usage: python3 preview.py cover.png logo.png out.png"""
import sys
from PIL import Image, ImageDraw

cov, logo, out = sys.argv[1:4]
im = Image.open(cov).convert('RGB')
lg = Image.open(logo).convert('RGBA')

# phone
x0, x1 = 240, 1420
ph = Image.new('RGBA', (x1 - x0, 720 + 300), (36, 37, 40, 255)); ph.paste(im.crop((x0, 0, x1, 720)), (0, 0))
ImageDraw.Draw(ph).rounded_rectangle((0, 720, x1 - x0, 1020 + 60), 40, fill=(36, 37, 40))
cx, cy, r = 827 - x0, 647, 231
d = ImageDraw.Draw(ph)
d.ellipse((cx - r - 8, cy - r - 8, cx + r + 8, cy + r + 8), fill=(36, 37, 40))
d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(255, 255, 255))
s = int(r * 1.62); l2 = lg.copy(); l2.thumbnail((s, s), Image.LANCZOS)
ph.alpha_composite(l2, (cx - l2.width // 2, cy - l2.height // 2))
W = 540; ph = ph.resize((W, int(1020 * W / (x1 - x0))), Image.LANCZOS)
phone = Image.new('RGB', (W + 40, ph.height + 80), (36, 37, 40)); phone.paste(ph.convert('RGB'), (20, 60))
dp = ImageDraw.Draw(phone); dp.text((20, 22), 'Phone view (Facebook app)', fill=(230, 232, 236))

# desktop
dk = im.crop((0, 56, 1640, 664)).resize((1080, int(608 * 1080 / 1640)), Image.LANCZOS)
desk = Image.new('RGB', (1120, dk.height + 100), (240, 242, 245)); desk.paste(dk, (20, 60))
ImageDraw.Draw(desk).text((20, 22), 'Desktop view', fill=(60, 70, 90))

o = Image.new('RGB', (desk.width + phone.width + 30, max(desk.height, phone.height)), (255, 255, 255))
o.paste(desk, (0, 0)); o.paste(phone, (desk.width + 30, 0)); o.save(out)
