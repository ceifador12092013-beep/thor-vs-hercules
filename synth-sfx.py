"""Synthesize all SFX for Thor vs Hercules from scratch (numpy/scipy).
No third-party samples: 100% original, free to use (CC0).
Output: sfx/*.wav, 44.1 kHz, stereo, 16-bit.
"""
import numpy as np
from scipy.signal import butter, sosfilt
from scipy.io import wavfile
import os

SR = 44100
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "sfx")
os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(7)


def stereo(x):
    x = np.clip(x, -1, 1)
    y = np.stack([x, x], axis=1)
    return (y * 32767).astype(np.int16)


def save(name, x):
    wavfile.write(os.path.join(OUT, name), SR, stereo(x))
    print(name, f"{len(x) / SR:.2f}s")


def lowpass(x, cutoff):
    sos = butter(4, cutoff, btype="lowpass", fs=SR, output="sos")
    return sosfilt(sos, x)


def highpass(x, cutoff):
    sos = butter(4, cutoff, btype="highpass", fs=SR, output="sos")
    return sosfilt(sos, x)


def env(n, attack, decay, shape=2.0):
    t = np.arange(n) / SR
    a = np.minimum(1.0, t / max(attack, 1e-4))
    d = np.exp(-((t - attack) / max(decay, 1e-4)) ** shape) if decay > 0 else np.ones(n)
    d[t < attack] = 1.0
    return a * d


def noise(n):
    return rng.standard_normal(n)


# --- zap: lightning crack (0.4 s): sharp noise crack + crackle pops ---
n = int(0.4 * SR)
x = highpass(noise(n), 2500) * env(n, 0.002, 0.05)
for t0 in (0.05, 0.11, 0.19):
    i = int(t0 * SR)
    m = min(int(0.03 * SR), n - i)
    x[i:i + m] += highpass(noise(m), 3500) * 0.8 * np.exp(-np.arange(m) / (0.008 * SR))
save("zap.wav", x * 0.9)

# --- thunder: deep rumble (3.0 s): brown noise, lowpassed, slow swell ---
n = int(3.0 * SR)
brown = np.cumsum(noise(n))
brown /= np.max(np.abs(brown))
x = lowpass(brown, 110) * env(n, 0.25, 1.4)
x += lowpass(noise(n), 60) * 0.4 * env(n, 0.4, 1.8)
save("thunder.wav", x * 0.95)

# --- explosion: big blast (2.0 s): noise sweep + sub thump + crack ---
n = int(2.0 * SR)
t = np.arange(n) / SR
x = lowpass(noise(n), 2500) * env(n, 0.005, 0.5)
x += np.sin(2 * np.pi * 55 * t) * env(n, 0.01, 0.6) * 0.9
x += highpass(noise(n), 3000) * env(n, 0.001, 0.03) * 0.7
save("explosion.wav", x * 0.95)

# --- club: clava girando + pancada de madeira (0.9 s): whoosh + woody thud ---
n = int(0.9 * SR)
t = np.arange(n) / SR
whoosh = lowpass(noise(n), 900) * env(n, 0.25, 0.3)
thud_t = np.arange(int(0.3 * SR)) / SR
thud = (np.sin(2 * np.pi * 110 * thud_t) * np.exp(-thud_t * 14)
        + np.sin(2 * np.pi * 220 * thud_t) * np.exp(-thud_t * 18) * 0.5)
x = whoosh * 0.6
x[int(0.6 * SR):int(0.6 * SR) + len(thud)] += thud * 0.9
save("club.wav", x * 0.9)

# --- lionskin: bloqueio com a pele do leão (0.7 s): baque abafado + clang ---
n = int(0.7 * SR)
t = np.arange(n) / SR
partials = [512, 743, 1180, 1713, 2400]
x = sum(np.sin(2 * np.pi * p * t) * np.exp(-t * 12) / (i + 1)
        for i, p in enumerate(partials))
x += lowpass(noise(n), 300) * env(n, 0.005, 0.15) * 0.6
x += highpass(noise(n), 4000) * env(n, 0.001, 0.02) * 0.5
save("lionskin.wav", x * 0.9)

# --- hum: electric sphere, rising (2.5 s): 120 Hz + harmonics + crackle ---
n = int(2.5 * SR)
t = np.arange(n) / SR
rise = np.minimum(1.0, t / 2.0)
x = (np.sin(2 * np.pi * 120 * t) * 0.5 + np.sin(2 * np.pi * 240 * t) * 0.25
     + np.sin(2 * np.pi * 360 * t) * 0.12) * rise
crackle = highpass(noise(n), 3000) * (rng.random(n) > 0.985) * rise
x += crackle * 0.6
save("hum.wav", x * 0.8)

# --- goat: 2 balidos de bode (1.1 s): serra descendente vibrada + ruído ---
n = int(1.1 * SR)
x = np.zeros(n)
for j, t0 in enumerate((0.05, 0.55)):
    m = int(0.35 * SR)
    tt = np.arange(m) / SR
    f = 620 * np.exp(-tt * 2.0) + 300
    vibrato = 1.0 + 0.08 * np.sin(2 * np.pi * 9 * tt)
    saw = 2 * ((np.cumsum(f * vibrato) / SR) % 1.0) - 1.0
    bleat = (saw * 0.6 + highpass(noise(m), 700) * 0.5) * np.exp(-tt * 5)
    i = int(t0 * SR)
    x[i:i + m] += bleat
save("goat.wav", x * 0.9)

# --- impact: punch thud "CRASH!" (0.45 s) ---
n = int(0.45 * SR)
t = np.arange(n) / SR
x = np.sin(2 * np.pi * 90 * t) * env(n, 0.005, 0.12) * 0.9
x += highpass(noise(n), 1500) * env(n, 0.001, 0.03) * 0.6
x += lowpass(noise(n), 300) * env(n, 0.005, 0.15) * 0.5
save("impact.wav", x * 0.95)

print("done")
