# Original, royalty-free upbeat background loop (synthesised; no samples).
# Usage: python3 music.py out.wav seconds [seed]
import sys, wave, numpy as np
out, dur = sys.argv[1], float(sys.argv[2])
seed = int(sys.argv[3]) if len(sys.argv) > 3 else 0
SR, BPM = 44100, 112
beat = 60 / BPM
n = int(SR * dur)
t = np.arange(n) / SR
mix = np.zeros(n)
rng = np.random.default_rng(seed)
# chord progression (I–V–vi–IV) in a key chosen by seed
root = 57 + [0, 2, 5, 7][seed % 4]
prog = [[0, 4, 7], [7, 11, 14], [9, 12, 16], [5, 9, 12]]
f = lambda m: 440 * 2 ** ((m - 69) / 12)
def env(length, a=0.01, r=0.3):
    e = np.ones(length); ai = int(a * SR); e[:ai] = np.linspace(0, 1, ai)
    return e * np.exp(-np.arange(length) / (r * SR))
def add(start, sig):
    s = int(start * SR); e = min(n, s + len(sig))
    if s < n: mix[s:e] += sig[:e - s]
bar = beat * 4
for b in range(int(dur / bar) + 1):
    ch = prog[b % 4]
    L = int(bar * SR); tt = np.arange(L) / SR
    pad = sum(np.sin(2 * np.pi * f(root + m) * tt) + .3 * np.sin(4 * np.pi * f(root + m) * tt) for m in ch)
    add(b * bar, 0.05 * pad * np.minimum(1, tt / .2) * np.minimum(1, (bar - tt) / .1))
    bl = int(beat * .9 * SR); tb = np.arange(bl) / SR
    for k in range(4):  # bass
        add(b * bar + k * beat, 0.22 * np.sin(2 * np.pi * f(root + ch[0] - 12) * tb) * env(bl, .005, .25))
    for k in range(8):  # pluck arpeggio
        m = root + 12 + ch[(k + b) % 3] + (12 if k % 4 == 3 else 0)
        pl = int(beat / 2 * SR); tp = np.arange(pl) / SR
        add(b * bar + k * beat / 2, 0.09 * np.sign(np.sin(2 * np.pi * f(m) * tp)) * .5 * env(pl, .002, .08) + 0.06 * np.sin(2 * np.pi * f(m) * tp) * env(pl, .002, .12))
for k in range(int(dur / beat) + 1):  # drums
    kl = int(.25 * SR); tk = np.arange(kl) / SR
    add(k * beat, 0.5 * np.sin(2 * np.pi * (50 + 90 * np.exp(-tk * 30)) * tk) * env(kl, .001, .12))
    if k % 2: add(k * beat, 0.18 * rng.standard_normal(int(.2 * SR)) * env(int(.2 * SR), .001, .05))
    hl = int(.05 * SR)
    add(k * beat + beat / 2, 0.06 * rng.standard_normal(hl) * env(hl, .001, .015))
fade = int(1.5 * SR); mix[-fade:] *= np.linspace(1, 0, fade); mix[:int(.3*SR)] *= np.linspace(0, 1, int(.3*SR))
mix = np.tanh(mix * 1.2); mix /= np.abs(mix).max() / 0.8
pcm = (mix * 32767).astype('<i2')
with wave.open(out, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes(np.repeat(pcm, 2).tobytes())
