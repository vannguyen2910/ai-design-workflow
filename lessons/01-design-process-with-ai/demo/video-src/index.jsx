import React from "react";
import { AbsoluteFill, Audio, Composition, Easing, OffthreadVideo, Sequence, interpolate, registerRoot, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Manrope";
import items from "./captions.json";
import durations from "./durations.json";
import actions from "./actions.json";

const { fontFamily } = loadFont("normal", { weights: ["500", "700", "800"], subsets: ["latin", "latin-ext", "vietnamese"] });
const FPS = 30, INTRO = 4, CARD = 3, OUTRO = 5;
const INK = "#14123A", INDIGO = "#4A3FEF", LIME = "#DDF247", SOFT = "#ECEAFF", LAVENDER = "#A59FF7";
const BOX = { w: 1696, h: 954, left: 112 };
const FIT = BOX.w / 1920;
const ease = Easing.bezier(0.45, 0, 0.2, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };
const tween = (v, a, b, from = 0, to = 1, easing = ease) => interpolate(v, [a, b], [from, to], { ...clamp, easing });

// camera: [start, end, zoom, focusX, focusY] windows, in clip seconds and source pixels
const camera = (windows, t) => {
  const keys = [[0, 1, 960, 540]];
  const push = (at, z, x, y) => {
    const last = keys[keys.length - 1];
    keys.push([Math.max(at, last[0] + 0.01), z, x, y]);
  };
  windows.forEach(([a, b, z, x, y], i) => {
    const prev = windows[i - 1];
    const next = windows[i + 1];
    if (!prev || a - prev[1] > 0.9) push(a - 0.3, 1, 960, 540);
    push(a + 0.35, z, x, y);
    push(b - 0.2, z, x, y);
    if (!next || next[0] - b > 0.9) push(b + 0.35, 1, 960, 540);
  });
  let i = 0;
  while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
  const p = keys[i], q = keys[i + 1] || p;
  const k = q === p ? 0 : tween(t, p[0], q[0]);
  const mix = (n) => p[n] + (q[n] - p[n]) * k;
  const z = mix(1);
  const x = Math.min(Math.max(mix(2), 960 / z), 1920 - 960 / z);
  const y = Math.min(Math.max(mix(3), 540 / z), 1080 - 540 / z);
  return { s: FIT * z, left: x - 960 / z, top: y - 540 / z };
};

const Pointer = ({ size = 44 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "block", filter: "drop-shadow(0 4px 8px rgba(0,0,0,.35))" }}>
    <path d="M4 2 L20 11 L12.5 13 L9 20 Z" fill={LIME} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

const Pill = ({ children, style }) => (
  <div style={{ position: "absolute", background: LIME, color: INK, fontSize: 32, fontWeight: 800, padding: "10px 22px", borderRadius: 999, whiteSpace: "nowrap", boxShadow: "0 8px 24px rgba(10,8,40,.35)", ...style }}>{children}</div>
);

// keeps a label of roughly this width inside the video box
const place = (x, y, label) => {
  const w = label.length * 17.5 + 44;
  return { left: Math.min(Math.max(x - w / 2, 14), BOX.w - w - 14), top: Math.min(Math.max(y, 14), BOX.h - 74) };
};

const Mark = ({ mark, next, t, cam }) => {
  const at = (x, y) => [(x - cam.left) * cam.s, (y - cam.top) * cam.s];
  const [kind, start] = mark;
  // a click label leaves before the next mark arrives
  const dur = kind === "click" ? Math.min(1.5, next ? next[1] - start - 0.3 : 1.5) : mark[2];
  if (t < start - 0.35 || t > start + dur) return null;
  const opacity = Math.min(tween(t, start - 0.35, start - 0.1), tween(t, start + dur - 0.25, start + dur, 1, 0));
  if (kind === "click") {
    const [, , x, y, label] = mark;
    const [sx, sy] = at(x, y);
    const glide = tween(t, start - 0.35, start, 1, 0);
    const ripple = (delay) => {
      const k = tween(t, start + delay, start + delay + 0.6, 0, 1, Easing.out(Easing.cubic));
      const r = 14 + 52 * k;
      return t < start + delay ? null : <div style={{ position: "absolute", left: sx - r, top: sy - r, width: r * 2, height: r * 2, borderRadius: "50%", border: `6px solid ${LIME}`, boxShadow: `0 0 0 2px ${INK}`, opacity: 1 - k }} />;
    };
    const press = t > start && t < start + 0.18 ? 0.82 : 1;
    return (
      <div style={{ opacity }}>
        {ripple(0)}
        {ripple(0.22)}
        <div style={{ position: "absolute", left: sx - 8 + glide * 70, top: sy - 4 + glide * 55, scale: String(press) }}><Pointer size={52} /></div>
        <Pill style={place(sx, sy > BOX.h - 190 ? sy - 118 : sy + 66, label)}>{label}</Pill>
      </div>
    );
  }
  if (kind === "box") {
    const [, , , x, y, w, h, label] = mark;
    const [sx, sy] = at(x, y);
    const bw = w * cam.s, bh = h * cam.s;
    const pulse = 6 + 3 * Math.sin((t - start) * 7);
    return (
      <div style={{ opacity }}>
        <div style={{ position: "absolute", left: sx - 8, top: sy - 8, width: bw + 16, height: bh + 16, borderRadius: 14, border: `5px solid ${INDIGO}`, boxShadow: `0 0 0 ${pulse}px ${LIME}99` }} />
        <Pill style={place(sx + bw / 2, sy > 110 ? sy - 86 : sy + bh + 28, label)}>{label}</Pill>
      </div>
    );
  }
  // "type" and "tag": a labelled cursor beside the spot
  const [, , , x, y, label] = mark;
  const [sx, sy] = at(x, y);
  const bob = Math.sin((t - start) * 4) * 4;
  const above = kind === "type" ? sy - 110 : sy;
  return (
    <div style={{ opacity, translate: `0px ${bob}px` }}>
      {kind === "tag" ? <div style={{ position: "absolute", left: sx - 36, top: above - 34 }}><Pointer size={40} /></div> : null}
      <Pill style={{ ...place(sx, above, label), ...(kind === "type" ? { background: INDIGO, color: "white" } : null) }}>
        {kind === "type" ? "⌨  " : ""}{label}
      </Pill>
    </div>
  );
};

const Step = ({ it, n }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const d = durations[it.id];
  const a = actions[it.id] || { zoom: [], marks: [] };
  const cam = camera(a.zoom, t);
  const opacity = Math.min(tween(f, 0, 8), tween(f, d * FPS - 8, d * FPS, 1, 0));
  return (
    <AbsoluteFill style={{ background: INK, fontFamily }}>
      <AbsoluteFill style={{ opacity }}>
        <div style={{ position: "absolute", top: 0, left: BOX.left, width: BOX.w, height: BOX.h, overflow: "hidden" }}>
          <div style={{ position: "absolute", width: 1920, height: 1080, transformOrigin: "0 0", transform: `scale(${cam.s}) translate(${-cam.left}px, ${-cam.top}px)` }}>
            <OffthreadVideo muted src={staticFile(`${it.id}.mp4`)} style={{ width: 1920, height: 1080 }} />
          </div>
          {a.marks.map((m, i) => <Mark key={i} mark={m} next={a.marks[i + 1]} t={t} cam={cam} />)}
        </div>
        <div style={{ position: "absolute", top: BOX.h, left: BOX.left, width: BOX.w, height: 1080 - BOX.h, display: "flex", alignItems: "center", gap: 26 }}>
          <div style={{ background: LIME, color: INK, fontSize: 34, fontWeight: 800, width: 68, height: 68, borderRadius: 34, display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>{n}</div>
          <div style={{ color: "white", fontSize: 44, fontWeight: 700 }}>{it.text}</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Orb = ({ x, y, r, color, f, phase, ring }) => (
  <div style={{
    position: "absolute", left: x - r + Math.sin(f / 38 + phase) * 46, top: y - r + Math.cos(f / 47 + phase) * 38,
    width: r * 2, height: r * 2, borderRadius: "50%", filter: `blur(${ring ? 22 : 70}px)`,
    background: ring ? "transparent" : color, border: ring ? `${r / 5}px solid ${color}` : "none",
  }} />
);

// words rise in one after another; words in `mark` get the highlight
const Words = ({ text, mark = [], f, delay, size, color, markStyle }) => (
  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: size * 0.26, rowGap: size * 0.12, fontSize: size, fontWeight: 800, lineHeight: 1.14, letterSpacing: -size * 0.025, color }}>
    {text.split(" ").map((w, i) => {
      const k = tween(f, delay + i * 3, delay + i * 3 + 14, 0, 1, Easing.bezier(0.16, 1, 0.3, 1));
      return <span key={i} style={{ opacity: k, translate: `0px ${(1 - k) * 44}px`, ...(mark.includes(w) ? markStyle : null) }}>{w}</span>;
    })}
  </div>
);

const Cursor = ({ x, y, label, f, delay }) => {
  const k = tween(f, delay, delay + 24, 0, 1, Easing.bezier(0.16, 1, 0.3, 1));
  return (
    <div style={{ position: "absolute", left: x + (1 - k) * 220, top: y + (1 - k) * 160 + Math.sin(f / 14) * 6, opacity: k }}>
      <Pointer size={64} />
      <Pill style={{ left: 50, top: 52, background: LIME }}>{label}</Pill>
    </div>
  );
};

const Dark = ({ children, f, length }) => (
  <AbsoluteFill style={{ background: "#0C0A26", fontFamily, overflow: "hidden", opacity: Math.min(tween(f, 0, 6), tween(f, length - 8, length, 1, 0)) }}>
    <Orb f={f} x={230} y={170} r={330} color={`${INDIGO}CC`} phase={0} />
    <Orb f={f} x={1760} y={940} r={290} color={`${LIME}88`} phase={2} />
    <Orb f={f} x={1640} y={140} r={170} color={`${LIME}AA`} phase={4} ring />
    <Orb f={f} x={240} y={940} r={130} color={`${LAVENDER}99`} phase={1} ring />
    {children}
  </AbsoluteFill>
);

const highlight = { background: LIME, color: INK, borderRadius: 22, padding: "0 26px" };

const Cover = () => {
  const f = useCurrentFrame();
  return (
    <Dark f={f} length={INTRO * FPS}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 48, padding: "0 190px", textAlign: "center" }}>
        <div style={{ opacity: tween(f, 2, 14), color: LIME, border: `2px solid ${LIME}`, borderRadius: 999, padding: "10px 30px", fontSize: 30, fontWeight: 800, letterSpacing: 4 }}>PRACTICE 1.1</div>
        <Words f={f} delay={6} size={112} color="white" text="Set up your project folder and publish it" mark={["publish", "it"]} markStyle={{ color: LIME }} />
        <div style={{ opacity: tween(f, 36, 52), color: SOFT, fontSize: 40, fontWeight: 500 }}>Watch one part, then do it on your computer</div>
      </AbsoluteFill>
      <Cursor f={f} delay={34} x={1420} y={690} label="Follow along" />
    </Dark>
  );
};

const Section = ({ it }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily, background: `radial-gradient(circle at ${30 + f / 6}% 15%, #FBFFE0 0%, #EAF98C 45%, ${LIME} 100%)`, overflow: "hidden", opacity: Math.min(tween(f, 0, 6), tween(f, CARD * FPS - 8, CARD * FPS, 1, 0)) }}>
      <Orb f={f * 1.5} x={1650} y={880} r={300} color={`${LAVENDER}AA`} phase={1} />
      <Orb f={f * 1.5} x={220} y={230} r={150} color="#FFFFFFCC" phase={3} ring />
      <div style={{ position: "absolute", right: 90, top: -90, fontSize: 620, fontWeight: 800, color: "#14123A12", scale: String(tween(f, 0, 40, 1.12, 1)) }}>{it.part}</div>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 44, padding: "0 200px", textAlign: "center" }}>
        <div style={{ opacity: tween(f, 2, 12), background: INK, color: LIME, borderRadius: 999, padding: "12px 32px", fontSize: 30, fontWeight: 800, letterSpacing: 4 }}>PART {it.part} OF 3</div>
        <Words f={f} delay={6} size={128} color={INK} text={it.partTitle} />
        <div style={{ display: "flex", gap: 16 }}>
          {["1", "2", "3"].map((n) => <div key={n} style={{ width: n === it.part ? tween(f, 10, 30, 36, 120) : 36, height: 14, borderRadius: 7, background: n <= it.part ? INK : "#14123A33" }} />)}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Outro = () => {
  const f = useCurrentFrame();
  return (
    <Dark f={f} length={OUTRO * FPS}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 54, padding: "0 200px", textAlign: "center" }}>
        <Words f={f} delay={4} size={124} color="white" text="Is your page live?" mark={["live?"]} markStyle={highlight} />
        {["Check that your folder has a README", "GitHub Pages is public, so only publish fake data"].map((line, i) => (
          <div key={line} style={{ opacity: tween(f, 30 + i * 16, 46 + i * 16), color: SOFT, fontSize: 42, fontWeight: 500, background: "#FFFFFF14", border: "1px solid #FFFFFF26", borderRadius: 22, padding: "18px 38px", marginTop: i ? -32 : 0 }}>{line}</div>
        ))}
      </AbsoluteFill>
      <Cursor f={f} delay={44} x={1440} y={250} label="Your turn" />
    </Dark>
  );
};

const seq = [{ el: <Cover />, s: INTRO }];
let n = 0;
for (const it of items) seq.push(it.part ? { el: <Section it={it} />, s: CARD } : { el: <Step it={it} n={++n} />, s: durations[it.id] });
seq.push({ el: <Outro />, s: OUTRO });
const total = seq.reduce((sum, x) => sum + x.s, 0) * FPS;

const Video = () => {
  let from = 0;
  return (
    <AbsoluteFill>
      {seq.map((x, i) => {
        const start = from;
        from += x.s * FPS;
        return <Sequence key={i} from={start} durationInFrames={x.s * FPS}>{x.el}</Sequence>;
      })}
      <Audio src={staticFile("bg.wav")} volume={(f) => 0.16 * interpolate(f, [0, 60, total - 90, total], [0, 1, 1, 0], clamp)} />
    </AbsoluteFill>
  );
};

registerRoot(() => <Composition id="practice" component={Video} durationInFrames={total} fps={FPS} width={1920} height={1080} />);
