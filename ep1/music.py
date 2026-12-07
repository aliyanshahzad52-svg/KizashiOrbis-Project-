"""Soundtrack for KizashiOrbis Episode 01 "The Growth Map" (45 s, music + sound design, no voiceover).

Fully synthesised: smooth, premium groove (C major, vi-IV-I-V, 100 bpm) with a sparse hook, groove from the map
onwards, a lift for the result and a clean brand sting on the end card. Sound design follows the picture:
hearts, the "zero sales" thud, Orbi chirps, map pings, whooshes on every scene change, pops, clicks, order dings.

Usage: python3 music.py <out.wav>
"""
import os
import subprocess
import sys
import tempfile
import wave

import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "promo"))
import sfx  # noqa: E402

OUT = sys.argv[1]
DUR = 45.0
SR = 48000
N = int(SR * (DUR + 3))
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(11)
BOUND = [3.3, 9.2, 15.2, 21.2, 27.2, 33.2, 39.2]
END = 39.2


def midi(n): return 440.0 * 2 ** ((n - 69) / 12)
def t_(d): return np.arange(int(SR * d)) / SR


def add(sig, t0, g=1.0, pan=0.0):
    i0 = int(round(t0 * SR))
    if i0 < 0: sig = sig[-i0:]; i0 = 0
    if i0 >= N: return
    sig = sig[:N - i0]
    L[i0:i0 + len(sig)] += sig * g * np.sqrt(0.5 * (1 - pan))
    R[i0:i0 + len(sig)] += sig * g * np.sqrt(0.5 * (1 + pan))


def filt(x, lo=None, hi=None):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); H = np.ones_like(f)
    if hi: H /= 1 + (f / hi) ** 4
    if lo: H /= 1 + (lo / np.maximum(f, 1)) ** 4
    return np.fft.irfft(X * H, len(x))


def pluck(note, dur=0.9, bright=3000):
    """Muted marimba-ish pluck."""
    t = t_(dur); f = midi(note)
    s = np.sin(2 * np.pi * f * t) * np.exp(-t * 6) + 0.35 * np.sin(2 * np.pi * f * 4.0 * t) * np.exp(-t * 22) \
        + 0.18 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t * 10)
    return filt(s, hi=bright) * np.minimum(t / 0.003, 1)


def pad(notes, dur, att=0.8, rel=1.2, cut=1500):
    t = t_(dur + rel); out = np.zeros(len(t))
    for n in notes:
        for d in (-6, 0, 5):
            ff = midi(n) * 2 ** (d / 1200)
            out += np.sin(2 * np.pi * ff * t) + 0.3 * np.sin(4 * np.pi * ff * t)
    out = filt(out, hi=cut) / (len(notes) * 3)
    return out * np.minimum(t / att, 1) ** 2 * np.clip(1 - (t - dur) / rel, 0, 1)


def kick():
    t = t_(0.35); f = 48 + 90 * np.exp(-t / 0.03)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.12)


def clap():
    t = t_(0.25); n = filt(rng.uniform(-1, 1, len(t)), lo=900, hi=6000)
    env = sum(np.exp(-np.maximum(t - d, 0) / 0.012) * (t >= d) for d in (0, 0.011, 0.022)) * 0.5 + np.exp(-t / 0.08) * 0.5
    return n * env


def hat(open_=False):
    t = t_(0.2 if open_ else 0.06)
    return filt(rng.uniform(-1, 1, len(t)), lo=7000) * np.exp(-t / (0.06 if open_ else 0.015))


def plop(pitch=1.0):
    """Pebble into water: deep 'bloop' (falling-then-rising cavity tone) plus a splashy spray."""
    t = t_(0.5)
    f = (380 + 520 * (1 - np.exp(-t / 0.03))) * pitch
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.07)
    thump = np.sin(2 * np.pi * 95 * t) * np.exp(-t / 0.05) * 0.6
    spray = filt(rng.uniform(-1, 1, len(t)), lo=1800, hi=9000) * (np.exp(-t / 0.05) * 0.5 + np.exp(-t / 0.25) * 0.12)
    return tone * 0.9 + thump + spray


def bubbles(d=1.4, n=9):
    out = np.zeros(int(SR * d))
    for k in range(n):
        tt = t_(0.08); f = (900 + 900 * rng.random()) * (1 + 1.5 * tt / 0.08)
        b = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.02)
        i = int(SR * (0.08 + rng.random() * (d - 0.2))); out[i:i + len(b)] += b * (0.35 + 0.4 * rng.random())
    return out


def sip(d=0.45):
    t = t_(d); x = t / d
    n = filt(rng.uniform(-1, 1, len(t)), lo=700, hi=3200) * np.sin(np.pi * x) ** 2
    gurg = np.sin(2 * np.pi * (180 + 60 * np.sin(2 * np.pi * 18 * t)) * t) * np.sin(np.pi * x) * 0.25
    return n * 0.6 + gurg


def pop():
    t = t_(0.09); f = 900 * np.exp(-t / 0.02) + 500
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.025)


def swish(d=0.4, lo=600, hi=7000, rise=True):
    t = t_(d); x = t / d
    env = (x ** 2 if rise else (1 - x) ** 2) * np.sin(np.pi * x)
    return filt(rng.uniform(-1, 1, len(t)), lo=lo, hi=hi) * env


def chime(notes, d=3.0):
    t = t_(d); s = np.zeros(len(t))
    for n in notes:
        f = midi(n)
        s += (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 3)) * np.exp(-t * 1.4)
    return s / len(notes)




def chirp(n=3, base=1300, step=1.25, gap=0.07):
    """Orbi's voice: quick rising LED-robot blips (no words)."""
    out = np.zeros(int(SR * (gap * n + 0.2)))
    for k in range(n):
        tt = t_(0.09); f = base * step ** k * (1 + 0.35 * tt / 0.09)
        b = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.03) * np.minimum(tt / 0.004, 1)
        i = int(SR * gap * k); out[i:i + len(b)] += b
    return out


def thud():
    t = t_(0.9); f = 70 + 60 * np.exp(-t / 0.05)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.25)
    down = np.sin(2 * np.pi * np.cumsum(420 * np.exp(-t / 0.5) + 180) / SR) * np.exp(-t / 0.35) * 0.35
    return s + down


def riser(d=1.6):
    t = t_(d); x = t / d; f = 300 + 1500 * x ** 2
    return (filt(rng.uniform(-1, 1, len(t)), lo=500, hi=8000) * 0.6 + 0.25 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * x ** 2


def click():
    t = t_(0.05); return filt(rng.uniform(-1, 1, len(t)), lo=2500, hi=9000) * np.exp(-t / 0.006) + np.sin(2 * np.pi * 1800 * t) * np.exp(-t / 0.01) * 0.5


# ------------------------------------------------------------------ music: C major, Am - F - C - G, 100 bpm
BPM = 100; B = 60 / BPM; bar = 4 * B
CH = [[57, 60, 64, 69], [53, 57, 60, 65], [48, 55, 60, 64], [55, 59, 62, 67]]
ARP = [[69, 72, 76, 72], [65, 69, 72, 69], [64, 67, 72, 67], [67, 71, 74, 71]]
t = 0.0; k = 0
while t < END - 0.05:
    ch = CH[k % 4]; lift = t >= 33.2 - 0.01
    add(pad(ch, bar, att=0.6, rel=1.0, cut=1700 if lift else 1300), t, 0.30)
    add(pad([ch[0] - 24], bar, att=0.05, rel=0.4, cut=230), t, 0.6 if t >= 3.0 else 0.25)
    for i in range(8):
        tt = t + i * B / 2
        if tt > END - 0.1: break
        n = ARP[k % 4][i % 4] + (12 if i in (3, 7) else 0)
        add(pluck(n, bright=3600 if lift else 2800), tt, 0.15 if i % 2 == 0 else 0.10, 0.35 * np.sin(i))
        if lift and i % 2 == 0: add(pluck(n + 12, 0.6, 5000), tt + 0.003, 0.05, -0.3 * np.sin(i))
    for i in range(4):
        tt = t + i * B
        if tt > END - 0.1 or tt < 3.25: continue
        if i in (0, 2) or (lift and i == 3 and k % 2): add(kick(), tt, 0.6)
        if i in (1, 3): add(clap(), tt, 0.15, 0.1)
        add(hat(), tt + B / 2, 0.07, -0.3); add(hat(), tt, 0.035, 0.3)
        if lift: add(hat(True), tt + B / 2, 0.03, 0.4)
    t += bar; k += 1
# end card: no drums, wide resolved pad on C
add(pad([48, 55, 60, 64, 67, 72, 76], 6.5, att=0.5, rel=1.5, cut=2400), END + 0.05, 0.45)
add(pad([36], 6.0, att=0.3, rel=1.2, cut=200), END + 0.05, 0.55)

# ------------------------------------------------------------------ sound design on picture
for i in range(9): add(pop(), 0.2 + i * 0.2, 0.10, -0.5 + 0.12 * i)                  # hearts
add(thud(), 1.0, 0.5); add(swish(0.3, 1500, 8000), 0.85, 0.1)                       # SALES 0 card
add(chirp(3), 2.1, 0.16, 0.3); add(chirp(2, 1700, 1.3), 2.75, 0.12, 0.3)            # Orbi arrives and waves
for b in BOUND:
    add(sfx.whoosh(0.55), b - 0.38, 0.22, -0.2); add(swish(0.5, 800, 9000), b - 0.25, 0.10, 0.3)
    add(sfx.impact_soft(), b, 0.16)
for i, u in enumerate([0.2, 0.41, 0.61, 0.8]):                                        # map nodes
    add(sfx.ping(), 3.9 + u * 2.7, 0.14, -0.4 + 0.27 * i)
add(riser(1.0), 6.3, 0.12); add(sfx.sparkle(), 7.3, 0.14)                            # growth arrow
add(swish(0.9, 500, 7000), 9.4, 0.14); add(sfx.shimmer(), 9.9, 0.12)                 # logo flips in
for i in range(4): add(pop(), 10.5 + i * 0.2, 0.13, -0.45 + 0.3 * i)                 # colour swatches
add(pop(), 11.9, 0.14); add(sfx.ding(), 12.15, 0.08)                                 # font card + check
for i in range(3): add(pop(), 15.6 + i * 0.18, 0.13, -0.3 + 0.3 * i)                 # platform tiles
for i in range(10): add(pop() * 0.9, 16.3 + i * 0.42, 0.10, 0.5 if i % 2 else -0.5)  # reactions
for i in range(24): add(sfx.tick(), 16.3 + i * 0.16, 0.025, -0.4)                    # follower counter
for i in range(3): add(pop(), 22.3 + i * 0.3, 0.12, -0.5)                            # targeting chips
add(swish(1.6, 300, 4000), 22.5, 0.12)                                               # spotlight sweep
add(sfx.ping(), 24.1, 0.16); add(sfx.ding(), 24.95, 0.10)                            # lock-on, right audience
for i in range(6): add(pop() * 0.6, 24.15 + i * 0.09, 0.06, 0.4)                     # people hop
add(swish(1.1, 1200, 7000), 28.2, 0.08, 0.4); add(click(), 29.45, 0.35)              # cursor + click
add(pop(), 29.65, 0.15, 0.4); add(sfx.coin(), 29.95, 0.14, 0.4)                      # cart +1
for i in range(3): add(sfx.ding(), 30.3 + i * 0.55, 0.10, -0.2)                      # new orders
for i in range(4): add(swish(0.8, 200 + 150 * i, 3000), 33.5 + i * 0.3, 0.08)        # bars grow
add(chirp(4, 1500, 1.2, 0.06), 34.3, 0.14, -0.4); add(riser(1.6), 34.9, 0.14); add(sfx.sparkle(), 36.5, 0.14)
add(sfx.whoosh_in(0.9), 39.0, 0.24); add(swish(1.4, 500, 8000), 39.4, 0.12)          # end card
add(chime([72, 76, 79], 3.5), 40.45, 0.10); add(chime([79], 2.5), 40.45 + 0.18, 0.12); add(chime([84, 88], 3.0), 40.45 + 0.36, 0.14)  # logo sting
add(chirp(2, 1600, 1.3), 40.3, 0.10, 0.1)
add(pop(), 41.1, 0.10); add(pop(), 41.5, 0.10)

# ------------------------------------------------------------------ bus
ir_len = int(2.0 * SR)
ir = rng.normal(0, 1, ir_len) * np.exp(-np.arange(ir_len) / SR / 0.5); ir = filt(ir, hi=7000); ir /= np.sqrt((ir ** 2).sum())
def conv(x, h):
    nf = 1 << (len(x) + len(h) - 1).bit_length()
    return np.fft.irfft(np.fft.rfft(x, nf) * np.fft.rfft(h, nf), nf)[:len(x)]
L, R = L + 0.25 * conv(L, ir), R + 0.25 * conv(R, np.roll(ir, 173))
end = int(DUR * SR); g = np.ones(N)
g[:int(0.01 * SR)] = np.linspace(0, 1, int(0.01 * SR)); f = int(1.5 * SR)
g[end - f:end] = np.linspace(1, 0, f) ** 1.5; g[end:] = 0
mix = np.stack([L * g, R * g], 1)[:end]; mix /= np.abs(mix).max() + 1e-9
tmp = tempfile.mkdtemp()
w = wave.open(f"{tmp}/raw.wav", "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((mix * 0.9 * 32767).astype(np.int16).tobytes()); w.close()
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", f"{tmp}/raw.wav", "-af",
                "acompressor=threshold=-18dB:ratio=2.5:attack=10:release=150:makeup=2,loudnorm=I=-14:TP=-1.0:LRA=9",
                "-ar", str(SR), OUT], check=True)
print("wrote", OUT)
