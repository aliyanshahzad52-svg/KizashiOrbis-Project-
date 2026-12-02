"""Corrective, linear-phase EQ for the voice-over (run after DeepFilterNet3 denoise/dereverb).

The recording has a strong 600-800 Hz 'boxy' resonance, a hole at 3-5 kHz (presence) and a
harsh 6-10 kHz bump, with almost nothing below 250 Hz: it sounds muffled and far away.
We measure its long-term third-octave spectrum on speech frames and pull it towards a
standard long-term average speech spectrum (Byrne et al. 1994), with boosts/cuts capped
so nothing is over-processed.  Usage: python3 voice_eq.py in.wav out.wav
"""
import sys, wave
import numpy as np

# LTASS, dB re 500 Hz (third-octave centres)
TARGET = {125: -3, 160: -1, 200: 0, 250: 1, 315: 0, 400: 0, 500: 0, 630: -1, 800: -3, 1000: -5, 1250: -7,
          1600: -8, 2000: -9, 2500: -10, 3150: -11, 4000: -12, 5000: -13, 6300: -14, 8000: -15, 10000: -17}
MAX_BOOST, MAX_CUT = 7.0, 8.0

w = wave.open(sys.argv[1]); sr = w.getframerate(); ch = w.getnchannels()
x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768
x = x.reshape(-1, ch).mean(1)

# measured spectrum on speech frames
n = 4800
fr = x[: len(x) // n * n].reshape(-1, n)
r = np.sqrt((fr ** 2).mean(1)); sp = fr[r > np.percentile(r, 40)]
P = (np.abs(np.fft.rfft(sp * np.hanning(n), axis=1)) ** 2).mean(0); f = np.fft.rfftfreq(n, 1 / sr)
band = lambda c: 10 * np.log10(P[(f >= c / 2 ** (1 / 6)) & (f < c * 2 ** (1 / 6))].sum() + 1e-12)
ref = band(500)
cs = np.array(sorted(TARGET)); gains = []
for c in cs:
    g = TARGET[c] - (band(c) - ref)
    cap = 11.0 if 220 < c < 450 else (MAX_BOOST if c > 220 else 6.0)   # restore some body; little real content below 200 Hz
    gains.append(np.clip(g, -MAX_CUT, cap))
gains = np.array(gains)
# gentle smoothing across neighbouring bands
gains = np.convolve(np.pad(gains, 1, mode='edge'), [.25, .5, .25], 'valid')
for c, g in zip(cs, gains): print(f"{c:6d} Hz {g:+5.1f} dB")

# build the response: interpolate in log-frequency, roll off outside the band
N = len(x); F = np.fft.rfftfreq(N, 1 / sr)
lf = np.log2(np.maximum(F, 1))
G = np.interp(lf, np.log2(cs), gains, left=gains[0], right=gains[-1])
G = np.where(F < 90, G - 24 * np.log2(np.maximum(90 / np.maximum(F, 1), 1)), G)   # 24 dB/oct high-pass at 90 Hz
H = 10 ** (G / 20)
y = np.fft.irfft(np.fft.rfft(x) * H, N)
y *= 0.5 / max(1e-9, np.abs(y).max())
o = wave.open(sys.argv[2], 'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr)
o.writeframes((y * 32767).astype('<i2').tobytes()); o.close()
