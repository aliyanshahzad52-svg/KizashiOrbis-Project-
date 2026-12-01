"""Original synthesized 'admission promo' score (royalty-free), in the style of the reference:
a cinematic sub boom with a falling noise sweep, then a hard 808 + snap beat whose hits land on every
text change. Hit times come from the page itself (window.SFX dumped to JSON), so picture and sound share
one cue list.

Usage: python3 score.py cues.json out.wav duration
kinds: K (808 hit), S (snap), boom (sub boom + downlifter), boomK (boom-strength 808), sub (soft sub hit)
"""
import json
import sys
import wave

import numpy as np

SR = 48000
cues = json.load(open(sys.argv[1]))
OUT = sys.argv[2]
DUR = float(sys.argv[3])
N = int(SR * (DUR + 3))
rng = np.random.default_rng(11)
L, R = np.zeros(N), np.zeros(N)


def t_(d):
    return np.arange(int(SR * d)) / SR


def filt(x, lo=None, hi=None):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    m = np.ones_like(f)
    if lo:
        m *= 1 / (1 + (lo / np.maximum(f, 1)) ** 4)
    if hi:
        m *= 1 / (1 + (f / hi) ** 4)
    return np.fft.irfft(X * m, len(x))


def add(sig, t0, g=1.0, pan=0.0):
    i = int(t0 * SR)
    if i >= N:
        return
    sig = sig[: N - i]
    L[i:i + len(sig)] += sig * g * np.sqrt(.5 * (1 - pan))
    R[i:i + len(sig)] += sig * g * np.sqrt(.5 * (1 + pan))


def k808(dec=0.42, f1=42.0, drive=2.6):
    t = t_(dec * 2.2)
    f = f1 + 140 * np.exp(-t / 0.03)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / dec)
    s = np.tanh(drive * s) / np.tanh(drive)
    click = filt(rng.uniform(-1, 1, len(t)), lo=1500, hi=9000) * np.exp(-t / 0.006) * 0.35
    top = filt(rng.uniform(-1, 1, len(t)), lo=3000) * np.exp(-t / 0.04) * 0.05
    return s + click + top


def snap():
    t = t_(0.5)
    n = filt(rng.uniform(-1, 1, len(t)), lo=900, hi=8000)
    e = np.zeros(len(t))
    for k, dt in enumerate((0, .009, .018, .027)):
        e += np.exp(-np.maximum(t - dt, 0) / (.008 if k < 3 else .14)) * (t >= dt)
    body = np.sin(2 * np.pi * 190 * t) * np.exp(-t / .05) * .5
    return n * e * .9 + body


def boom(length=2.4):
    t = t_(length)
    f = 33 + 70 * np.exp(-t / .07)
    sub = np.tanh(2.2 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 1.0))
    # falling noise sweep (downlifter): bright to dark over the tail
    noise = rng.uniform(-1, 1, len(t))
    out = np.zeros(len(t))
    seg = 2048
    for i in range(0, len(t), seg):
        k = i / len(t)
        hi = 9000 * (1 - k) + 1200 * k
        out[i:i + seg] = filt(noise[i:i + seg], lo=150, hi=hi)[: len(out[i:i + seg])]
    sweep = out * np.exp(-t / .9) * .5
    hit = filt(rng.uniform(-1, 1, len(t)), lo=200, hi=7000) * np.exp(-t / .12) * .5
    return sub + sweep + hit


def subhit():
    t = t_(1.2)
    f = 33 + 30 * np.exp(-t / .05)
    return np.tanh(1.8 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .5))


def stab(freq=370.0, d=0.55):
    """dark filtered saw note after the snaps (the tonal colour heard in the reference)."""
    t = t_(d + .4)
    s = np.zeros(len(t))
    for det in (-.06, .0, .07):
        f = freq * 2 ** (det / 12)
        s += 2 * ((t * f) % 1) - 1
        s += .6 * (2 * ((t * f / 2) % 1) - 1)
    s = filt(s, hi=1400)
    e = np.minimum(t / .02, 1) * np.clip(1 - (t - d) / .4, 0, 1)
    return s * e / 6


snaps = []
for kind, t, g in cues:
    if kind == 'K':
        add(k808(), t, .95 * g)
    elif kind == 'S':
        add(snap(), t, .55 * g, pan=-.1)
        add(snap(), t + .004, .5 * g, pan=.1)
        snaps.append(t)
    elif kind == 'boom':
        add(boom(), t, 1.0 * g)
    elif kind == 'boomK':
        add(k808(dec=.6, drive=3.2), t, 1.1 * g)
        add(boom(1.2) * .5, t, g)
    elif kind == 'sub':
        add(subhit(), t, .8 * g)

# tonal stabs following each snap, and on the "Session" entrance
for t in snaps[:-1]:
    add(stab(370), t + .02, .45, pan=-.25)
    add(stab(277), t + .02, .3, pan=.25)
add(stab(370, .45), 4.54, .4)

# soft outro pad under the brand ending (fades out)
last_boom = max(t for k, t, g in cues if k == 'boom')
tp = t_(DUR - last_boom + .5)
pad = np.zeros(len(tp))
for f in (73.4, 110, 146.8, 185, 220):
    for det in (-.08, .09):
        pad += np.sin(2 * np.pi * f * 2 ** (det / 12) * tp)
pad = filt(pad, hi=900) * np.minimum(tp / 1.5, 1) * np.clip((DUR - last_boom - tp) / 2.5, 0, 1) / 14
add(pad, last_boom + .3, 1.0)

# short room reverb
irn = int(SR * 1.2)
ti = np.arange(irn) / SR
ir = [filt(rng.normal(0, 1, irn) * np.exp(-ti / .3), hi=6000) for _ in range(2)]
ir = [h / np.sqrt((h ** 2).sum()) for h in ir]


def conv(x, h):
    n = len(x) + len(h)
    nf = 1 << (n - 1).bit_length()
    return np.fft.irfft(np.fft.rfft(x, nf) * np.fft.rfft(h, nf), nf)[: len(x)]


L, R = L + .14 * conv(L, ir[0]), R + .14 * conv(R, ir[1])
L, R = filt(L, lo=25), filt(R, lo=25)
end = int(DUR * SR)
L, R = L[:end], R[:end]
fade = int(.6 * SR)
L[-fade:] *= np.linspace(1, 0, fade)
R[-fade:] *= np.linspace(1, 0, fade)
pk = max(np.abs(L).max(), np.abs(R).max())
L, R = L / pk, R / pk
L, R = np.tanh(1.8 * L) / np.tanh(1.8), np.tanh(1.8 * R) / np.tanh(1.8)
pcm = (np.stack([L, R], 1) * .93 * 32767).astype(np.int16)
with wave.open(OUT, 'wb') as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())
print('wrote', OUT, len(cues), 'cues')
