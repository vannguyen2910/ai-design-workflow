# soft synthesized pad + sparse plucks, so no third-party licence is involved
import math, wave, array, random
SR, LEN = 32000, 211
f = lambda m: 440 * 2 ** ((m - 69) / 12)
chords = [[48, 55, 64, 71], [45, 52, 60, 67], [41, 48, 57, 64], [43, 50, 59, 62]]
buf = array.array("d", [0.0]) * (SR * LEN)
def add(freq, start, dur, amp, attack, release, decay=0.0):
    s = int(start * SR); n = min(int(dur * SR), len(buf) - s)
    w = 2 * math.pi * freq / SR
    for i in range(max(n, 0)):
        t = i / SR
        env = min(t / attack, 1, max(dur - t, 0) / release) * (math.exp(-decay * t) if decay else 1)
        buf[s + i] += amp * env * (math.sin(w * i) + 0.18 * math.sin(2 * w * i))
random.seed(7)
BAR = 6.0
for k in range(int(LEN / BAR) + 1):
    c = chords[k % 4]
    for m in c:
        add(f(m), k * BAR, BAR + 1.5, 0.11, 1.8, 2.2)
    for j, beat in enumerate([0.75, 2.25, 3.75, 4.5]):
        add(f(random.choice(c[1:]) + 12), k * BAR + beat, 1.6, 0.07, 0.02, 0.4, decay=2.6)
peak = max(map(abs, buf))
pcm = array.array("h", (int(v / peak * 0.8 * 32767) for v in buf))
with wave.open("public/bg.wav", "wb") as o:
    o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes(pcm.tobytes())
