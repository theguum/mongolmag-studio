"""Procedural (royalty-free) sound design: whoosh on scene changes, soft pops on element entrances,
impact on the hook, shimmer on the brand sting, chime+click on the follow CTA.
usage: python3 sfx.py <episodeDir> [out.wav] [--full]  -> <ep>/sfx.wav (stereo, 44.1k)
Default is CALM (viewer comment 2026-12-25: the sound at every new text is annoying): nothing sounds when words or objects appear,
only a soft air at chapter changes, the brand sting and one quiet chime at the CTA. --full = the old dense set."""
import json, sys, numpy as np, scipy.signal as sg, scipy.io.wavfile as wf
SR = 44100; rng = np.random.default_rng(3)
A = [a for a in sys.argv[1:] if a != "--full"]; FULL = "--full" in sys.argv
ep = A[0]; OUT = A[1] if len(A) > 1 else f"{ep}/sfx.wav"; E = json.load(open(f"{ep}/sfx_events.json"))
if not FULL:
    for k in ("pops", "moves", "hits", "keys", "clank", "ding"): E[k] = []
    ch = [c for c in (E.get("chapters") or []) if c > 1]; E["scenes"] = [0] + ch
N = int((E["duration"] + 1) * SR); out = np.zeros((2, N))
def place(x, t, g=1.0, pan=0.0):
    i = int(t * SR)
    if i < 0: x = x[-i:]; i = 0
    n = min(len(x), N - i)
    if n <= 0: return
    out[0, i:i+n] += x[:n] * g * (1 - max(0, pan)); out[1, i:i+n] += x[:n] * g * (1 + min(0, pan))
def bp(x, lo, hi): return sg.sosfilt(sg.butter(2, [lo/(SR/2), hi/(SR/2)], 'band', output='sos'), x)
def whoosh(d=0.55, up=True):
    n = int(d*SR); t = np.arange(n)/SR; y = np.zeros(n); noise = rng.standard_normal(n)
    # time-varying band sweep via short blocks
    blk = 512
    for s in range(0, n, blk):
        u = s/n; fc = 300 + (4200 if up else 2400) * (u if up else 1-u)**1.5
        seg = noise[max(0,s-256):s+blk+256]; f = bp(seg, max(60, fc*0.5), min(SR/2.3, fc*1.6))
        y[s:s+blk] = f[(256 if s else 0):(256 if s else 0)+blk][:len(y[s:s+blk])]
    env = np.sin(np.pi*np.clip(t/d,0,1))**1.6
    return y*env/np.abs(y).max()*0.5
def pop(f=900):
    n = int(0.12*SR); t = np.arange(n)/SR
    y = np.sin(2*np.pi*(f*(1+0.6*np.exp(-t*60)))*t)*np.exp(-t*38) + 0.3*np.sin(2*np.pi*2*f*t)*np.exp(-t*70)
    return y*0.35
def impact():
    n = int(1.6*SR); t = np.arange(n)/SR
    boom = np.sin(2*np.pi*(38+60*np.exp(-t*12))*t)*np.exp(-t*2.8)
    hit = bp(rng.standard_normal(n), 80, 2500)*np.exp(-t*18)*0.4
    return (boom + hit)*0.8
def shimmer(d=2.4):
    n = int(d*SR); t = np.arange(n)/SR; y = 0
    for k, f in enumerate([880, 1318.5, 1760, 2637]):
        y = y + np.sin(2*np.pi*f*t + k)*(0.5+0.5*np.sin(2*np.pi*(5+k)*t))
    env = np.clip(t/0.9,0,1)*np.exp(-np.clip(t-0.9,0,None)*1.6)
    w = whoosh(d*0.7); return y/4*env*0.35 + np.pad(w, (0, n-len(w)))*0.6
def chime():
    n = int(1.4*SR); t = np.arange(n)/SR; y = 0
    for f, dl in [(1046.5,0),(1568,0.09),(2093,0.18)]:
        tt = np.clip(t-dl,0,None); y = y + np.sin(2*np.pi*f*tt)*np.exp(-tt*4.5)*(t>=dl)
    return y*0.22
def click():
    n = int(0.05*SR); t = np.arange(n)/SR
    return bp(rng.standard_normal(n), 1500, 6000)*np.exp(-t*160)*0.5
def key(i):   # one stroke on an old typewriter: a sharp tick and a small wooden thud
    n = int(0.09*SR); t = np.arange(n)/SR; k = 1 + 0.12*np.sin(i*2.4)
    return bp(rng.standard_normal(n), 1800*k, 7000*k)*np.exp(-t*150)*0.55 + np.sin(2*np.pi*(190*k)*t)*np.exp(-t*60)*0.35 + np.sin(2*np.pi*2350*k*t)*np.exp(-t*95)*0.10
def clank():   # two steel arms hit each other
    n = int(0.9*SR); t = np.arange(n)/SR; y = np.zeros(n)
    for f, a, d in [(1240,1,9),(1873,.8,11),(2710,.7,14),(3620,.45,18),(4890,.3,24),(620,.5,12)]: y += a*np.sin(2*np.pi*f*t + f)*np.exp(-t*d)
    return (y/3.2 + bp(rng.standard_normal(n), 900, 6000)*np.exp(-t*70)*0.7)*0.42
def ding():   # the little bell at the end of the line
    n = int(1.6*SR); t = np.arange(n)/SR
    return sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*d) for f, a, d in [(2217,1,3.6),(4434,.32,6),(6100,.2,9),(1108,.12,4)])*0.26
def crunch(i):   # a boot on cold snow: many tiny cracks close together, a dull press under them (played in the calm set too: only where the snow is the subject)
    r = np.random.default_rng(11 + i); n = int(0.46*SR); t = np.arange(n)/SR; y = np.zeros(n)
    for k in range(150):
        a = int(min(.97, r.beta(1.5, 2.3))*n); m = min(n - a, int(r.uniform(.002, .011)*SR)); q = np.arange(m)/SR
        y[a:a+m] += r.standard_normal(m)*np.exp(-q*r.uniform(300, 900))*r.uniform(.25, 1)
    creak = np.sin(2*np.pi*(620 + 90*np.sin(2*np.pi*7*t + i))*t)*np.clip(r.standard_normal(n//64 + 2).repeat(64)[:n], 0, 2)*.05
    press = bp(r.standard_normal(n), 90, 420)*.5
    y = (bp(y, 1100, 6800)*1.5 + creak + press)*np.sin(np.pi*np.clip(t/.46, 0, 1))**.8
    return y/np.abs(y).max()*.5
def tick(i):   # quiz reels: a soft tap on wood for 3, 2, 1 (the calm set plays it too)
    n = int(.16*SR); t = np.arange(n)/SR; f = (587, 587, 659)[i % 3]
    return (np.sin(2*np.pi*f*t)*np.exp(-t*46) + .35*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*90) + bp(rng.standard_normal(n), 500, 2600)*np.exp(-t*190)*.25)*.5
def good():   # quiz reels: two soft thumb-piano notes when the answer comes
    n = int(1.3*SR); t = np.arange(n)/SR; y = 0
    for f, dl in ((784, 0), (1174.7, .11)):
        q = np.clip(t - dl, 0, None); y = y + (np.sin(2*np.pi*f*q)*np.exp(-q*5.2) + .22*np.sin(2*np.pi*f*3.01*q)*np.exp(-q*14))*(t >= dl)*np.clip(q/.004, 0, 1)
    return y*.3
W_up, W_dn = whoosh(0.55, True), whoosh(0.7, False)
# hook impact
place(impact(), 0.0, 0.55 if FULL else 0.3)
# scene transitions (skip first), alternating direction/pan
for i, s in enumerate(E["scenes"][1:]):
    big = s in (E.get("chapters") or [])
    place(W_up if i % 2 == 0 else W_dn, s - 0.32, (1.0 if big else 0.75) if FULL else 0.32, -0.3 if i % 2 else 0.3)
# brand sting
if E.get("sting") is not None: place(shimmer(), E["sting"] - 0.2, 0.8 if FULL else 0.4)
# entrance pops: thin out (min gap 0.22 s), skip ones riding on a scene whoosh
last = -9; notes = [784, 880, 988, 1175, 1319]
sc = E["scenes"]
for j, t in enumerate(sorted(E["pops"])):
    if t - last < 0.22 or any(abs(t - s) < 0.25 for s in sc): continue
    place(pop(notes[j % 5]), t, 0.6, (j % 3 - 1) * 0.35); last = t
# v7 plate: a short soft slide for every move, a small thud for every jolt
W_mv = whoosh(0.34, True)
for j, t in enumerate(E.get("moves") or []):
    if any(abs(t - s) < 0.3 for s in sc): continue
    place(W_mv, t - 0.12, 0.42, 0.35 if j % 2 else -0.35)
for t in E.get("hits") or []: place(impact()[:int(0.5 * SR)] * np.exp(-np.arange(int(0.5 * SR)) / SR * 7), t, 0.42)
# v8 poster: key strokes, steel, bell
for j, t in enumerate(E.get("keys") or []): place(key(j), t, 0.38, ((j * 5) % 7 - 3) * 0.08)
for t in E.get("clank") or []: place(clank(), t, 0.6)
for t in E.get("ding") or []: place(ding(), t, 0.75)
for j, t in enumerate(E.get("crunch") or []): place(crunch(j), t, 0.42, (-.2, .2)[j % 2])
for j, t in enumerate(E.get("tick") or []): place(tick(j), t, 0.34)
for t in E.get("good") or []: place(good(), t, 0.42)
# CTA follow
if E.get("cta") is not None: place(click(), E["cta"] + 0.02, 0.8 if FULL else 0); place(chime(), E["cta"] + 0.05, 0.9 if FULL else 0.4)
# silent Like / Share / Subscribe reminder in the corner (engine/remind): three soft taps, a small chime on the last one
import os
if os.path.exists(f"{ep}/remind.json"):
    r = json.load(open(f"{ep}/remind.json"))["t"]
    place(W_up, r - 0.1, 0.18, 0.5)
    for q, f in ((1.35, 659), (2.35, 784), (3.4, 988)): place(pop(f), r + q, 0.55, 0.4); place(click(), r + q, 0.3, 0.4)
    place(chime(), r + 3.46, 0.42, 0.3)
out = np.tanh(out * 1.1) * 0.9   # fixed gains, soft-limit (no peak normalisation)
wf.write(OUT, SR, (out.T * 32767).astype(np.int16))
print(ep, "sfx ok")
