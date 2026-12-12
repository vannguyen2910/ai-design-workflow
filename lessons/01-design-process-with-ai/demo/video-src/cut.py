import json, subprocess, sys

D = "/Users/winnie.nguyen/Developer/ai-design-workflow-class/ai-design-workflow/.claude/worktrees/keen-williams-6f7774/demo/lesson-01"
SRC = D + "/raw/practice-1.1-full.mp4"
FINDER = (535, 250, 760, 715)
PICKER = (555, 322, 718, 782)
GREYED = (718, 556, 950, 666)
ACCOUNT = (0, 1030, 270, 1080)
DASH = (0, 180, 430, 720)  # GitHub home lists private repo names
BLURS = [(FINDER, 44.05, 66.5), (PICKER, 80.5, 92.5), (GREYED, 80.5, 92.5), (FINDER, 108, 122.5), (FINDER, 262, 307),
         (ACCOUNT, 70, 76), (ACCOUNT, 80.5, 142), (ACCOUNT, 150, 215), (ACCOUNT, 270, 700),
         (ACCOUNT, 825, 882), (DASH, 752, 753.8)]
# id, output seconds, source ranges
SEGS = [
    ("s01", 12, [(10, 40)]), ("s02", 10, [(40, 66)]), ("s03", 10, [(70, 76), (81.5, 92)]),
    ("s04", 14, [(108, 142)]), ("s05", 16, [(150, 215)]), ("s06", 16, [(270, 330)]),
    ("s07", 18, [(380, 400), (440, 500)]), ("s08", 12, [(510, 570)]), ("s09", 18, [(600, 700)]),
    ("s10", 20, [(752, 800)]), ("s11", 22, [(825, 932)]), ("s12", 14, [(1222, 1262)]),
    ("s13", 10, [(1305, 1335)]),
]
# private stretches that must never reach the output
BANNED = [(76, 81.5), (720, 750), (960, 1200)]
for sid, _, parts in SEGS:
    for a, b in parts:
        assert all(b <= x or a >= y for x, y in BANNED), (sid, a, b)

only = sys.argv[1:]
for sid, out, parts in SEGS:
    if only and sid not in only:
        continue
    total = sum(b - a for a, b in parts)
    cmd = ["ffmpeg", "-v", "error", "-y"]
    chains, labels, n = [], [], 0
    for i, (a, b) in enumerate(parts):
        cmd += ["-ss", str(a), "-t", str(b - a), "-i", SRC]
        cur = f"{i}:v"
        for (x0, y0, x1, y1), s, e in BLURS:
            if e <= a or s >= b:
                continue
            n += 1
            chains.append(f"[{cur}]split[m{n}][c{n}];[c{n}]crop={x1-x0}:{y1-y0}:{x0}:{y0},gblur=sigma=14:steps=3[k{n}];"
                          f"[m{n}][k{n}]overlay={x0}:{y0}:enable='between(t,{max(s-a,0)},{e-a})'[o{n}]")
            cur = f"o{n}"
        labels.append(cur)
    joined = "".join(f"[{l}]" for l in labels)
    chains.append(f"{joined}concat=n={len(parts)}:v=1:a=0,setpts=PTS*{out/total},fps=30,format=yuv420p[v]")
    cmd += ["-filter_complex", ";".join(chains), "-map", "[v]", "-t", str(out), "-c:v", "libx264", "-crf", "18",
            "-preset", "veryfast", f"public/{sid}.mp4"]
    subprocess.run(cmd, check=True)
    print(sid, f"{total:g}s -> {out}s ({total/out:.1f}x)", flush=True)
json.dump({s: o for s, o, _ in SEGS}, open("src/durations.json", "w"))
