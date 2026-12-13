"""МонголМааг signature loop (procedural, royalty-free). 96 BPM, 12 bars = 30.0 s, seamless."""
import numpy as np, scipy.signal as sg, scipy.io.wavfile as wf, subprocess
SR = 44100; BPM = 96; B = 60 / BPM; BARS = 12; L = int(SR * B * 4 * BARS)
rng = np.random.default_rng(7)
mix = np.zeros((2, L))
def n2f(n): return 440 * 2 ** ((n - 69) / 12)
def add(sig, start, ch=(1, 1)):
    i = int(start * SR) % L; n = len(sig)
    for c in (0, 1):
        idx = (np.arange(n) + i) % L      # wraps around => seamless loop
        np.add.at(mix[c], idx, sig * ch[c])
def env(n, a, d, s, r, sus):
    t = np.arange(n) / SR; e = np.ones(n) * s
    e[t < a] = t[t < a] / a
    m = (t >= a) & (t < a + d); e[m] = 1 - (1 - s) * (t[m] - a) / d
    rel = t > sus; e[rel] = s * np.exp(-(t[rel] - sus) / r)
    return e
def saw(f, n, det=0.0):
    t = np.arange(n) / SR; out = 0
    for d in (-det, 0, det): out = out + sg.sawtooth(2 * np.pi * f * (1 + d) * t + rng.uniform(0, 6))
    return out / 3
def lp(x, fc, q=0.7):
    b, a = sg.butter(2, min(fc, SR / 2.2) / (SR / 2)); return sg.lfilter(b, a, x)
# chords (Am - F - C - G), 3 bars each
CH = [[57, 60, 64, 69], [53, 57, 60, 65], [48, 55, 60, 64], [55, 59, 62, 67]]
BASS = [45, 41, 48, 43]
for ci, ch in enumerate(CH):
    st = ci * 3 * 4 * B; dur = 3 * 4 * B; n = int((dur + 2.5) * SR)
    pad = sum(saw(n2f(x), n, 0.004) for x in ch) / len(ch)
    pad = lp(pad, 1400) * env(n, 1.2, 0.5, 0.8, 1.0, dur) * 0.16
    add(pad, st, (0.9, 1.0)); add(np.roll(pad, 900) * 0.5, st, (1.0, 0.6))
    # sub bass pulses on 8ths with sidechain feel
    for k in range(3 * 8):
        t0 = st + k * B / 2; m = int(B / 2 * SR)
        f = n2f(BASS[ci] - 12 if k % 2 == 0 else BASS[ci])
        tt = np.arange(m) / SR; bs = np.sin(2 * np.pi * f * tt) * np.exp(-tt * 5) * 0.22
        add(bs, t0)
    # arpeggio 16ths: brand motif (root, 5th, octave, 3rd) with filter sweep
    pat = [0, 2, 3, 1, 2, 3, 1, 2]
    for k in range(3 * 16):
        t0 = st + k * B / 4; m = int(0.5 * SR); note = ch[pat[k % 8]] + 12
        tt = np.arange(m) / SR
        pl = (sg.square(2 * np.pi * n2f(note) * tt, 0.3) * 0.5 + np.sin(2 * np.pi * n2f(note) * tt)) * np.exp(-tt * 9)
        sweep = 900 + 2200 * (0.5 - 0.5 * np.cos(2 * np.pi * (t0 / (L / SR)) * 2))
        pl = lp(pl, sweep) * (0.07 if k % 4 else 0.1)
        pan = 0.5 + 0.35 * np.sin(k * 0.9)
        add(pl, t0, (1 - pan + 0.3, pan + 0.3))
# signature "maag" bell motif every 3 bars: A5 E5 G5 B5 (the 4 notes of mon-gol-ma-ag)
for ci in range(4):
    for j, (nt, off) in enumerate([(81, 0), (76, 0.75), (79, 1.5), (83, 2.0)]):
        t0 = ci * 12 * B + 8 * B + off * B; m = int(3 * SR); tt = np.arange(m) / SR
        f = n2f(nt); bell = (np.sin(2 * np.pi * f * tt) + 0.4 * np.sin(2 * np.pi * f * 2.76 * tt) * np.exp(-tt * 6)) * np.exp(-tt * 2.2) * 0.06
        add(bell, t0, (0.8, 1.0) if j % 2 else (1.0, 0.8))
# soft kick (1 & 3) and shaker (8ths, offbeat accent)
for k in range(BARS * 4):
    t0 = k * B
    if k % 2 == 0:
        m = int(0.35 * SR); tt = np.arange(m) / SR
        kick = np.sin(2 * np.pi * (45 + 70 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 9) * 0.35; add(kick, t0)
    for h in (0, 0.5):
        m = int(0.08 * SR); hh = sg.lfilter(*sg.butter(2, 7000 / (SR / 2), 'high'), rng.standard_normal(m)) * np.exp(-np.arange(m) / SR * 60)
        add(hh * (0.022 if h else 0.011), t0 + h * B, (0.8, 1.0))
# circular reverb (seamless): exponential-decay noise IR
ir_n = int(2.8 * SR); tt = np.arange(ir_n) / SR
for c in (0, 1):
    ir = rng.standard_normal(ir_n) * np.exp(-tt * 2.2); ir = lp(ir, 5000); ir /= np.sqrt((ir ** 2).sum())
    wet = np.real(np.fft.ifft(np.fft.fft(mix[c]) * np.fft.fft(ir, L)))
    mix[c] = mix[c] * 0.8 + wet * 0.35
mix = np.tanh(mix * 1.2) * 0.8
mix /= np.abs(mix).max() / 0.89
wf.write("/tmp/loop-C.wav", SR, (mix.T * 32767).astype(np.int16))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "/tmp/loop-C.wav", "-b:a", "192k", "loop-C.mp3"], check=True)
print("ok", L / SR)
