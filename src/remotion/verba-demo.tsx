"use client";

import { AbsoluteFill, Series, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Sparkles, Mic } from "lucide-react";

export const DEMO = { width: 1280, height: 800, fps: 30, durationInFrames: 510 };

// palette — exact from voiceflow-notch.html / notch-anatomy.html
const BLUE = "#3b82f6";
const VIOLET = "#a78bfa";
const GREEN = "#22c55e";
const ORANGE = "#FF8C1A";
const BRAND_VIOLET = "#7c4aed";
const FONT = "-apple-system, BlinkMacSystemFont, 'SF Pro Display', system-ui, sans-serif";

// state widths (Swift): idle 248 · listening/thinking 354 · done 320
const W = { idle: 248, listening: 354, thinking: 354, done: 320, running: 354 };
type NState = keyof typeof W;

function typed(text: string, frame: number, start: number, cps = 27) {
  return text.slice(0, Math.max(0, Math.min(text.length, Math.floor(((frame - start) / 30) * cps))));
}
function Caret({ color = BLUE }: { color?: string }) {
  const f = useCurrentFrame();
  return <span style={{ display: "inline-block", width: 2, height: "1em", marginLeft: 2, background: color, verticalAlign: "text-bottom", opacity: Math.floor(f / 14) % 2 ? 0 : 1 }} />;
}

/* the real 5-bar VF mark (heights 4·10·14·8·4) */
function VFMark({ opacity = 0.9, size = 1 }: { opacity?: number; size?: number }) {
  return (
    <svg width={18 * size} height={14 * size} viewBox="0 0 18 14" fill="none" style={{ flexShrink: 0 }}>
      {[[0, 5, 4], [4, 2, 10], [7.75, 0, 14], [11.5, 3, 8], [15.5, 5, 4]].map(([x, y, h], i) => (
        <rect key={i} x={x} y={y} width="2.5" height={h} rx="1.25" fill="white" opacity={opacity} />
      ))}
    </svg>
  );
}

/* blue waveform that mirrors the logo silhouette (heights 4·10·14·8·4) */
function Wave({ color = BLUE }: { color?: string }) {
  const f = useCurrentFrame();
  const base = [4, 10, 14, 8, 4];
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 2.5, height: 16 }}>
      {base.map((h, i) => {
        const s = 0.22 + 0.78 * (0.5 + 0.5 * Math.sin(f * 0.55 + i * 1.1));
        return <div key={i} style={{ width: 2.5, height: h, borderRadius: 1.25, background: color, transform: `scaleY(${s})` }} />;
      })}
    </div>
  );
}

function Dots() {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 4, height: 16 }}>
      {[0, 1, 2].map((i) => {
        const ph = (f * 0.09 - i * 0.32) % 1;
        const up = ph > 0 && ph < 0.5 ? Math.sin(ph * Math.PI) : 0;
        return <div key={i} style={{ width: 5, height: 5, borderRadius: 5, background: "rgba(255,255,255,0.9)", transform: `translateY(${-4 * up}px)`, opacity: 0.35 + 0.65 * up }} />;
      })}
    </div>
  );
}

function Tick({ color = GREEN }: { color?: string }) {
  return (
    <svg width="16" height="12" viewBox="0 0 16 12" fill="none" style={{ flexShrink: 0 }}>
      <path d="M1.5 6L6 10.5L14.5 1.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * The Dynamic Notch — ONE black shape that morphs width.
 * Content is anchored LEFT (logo never sits over the camera).
 * [ VFmark ] [ status label ] [ spacer ] [ indicator ]
 */
function Notch({ state, width }: { state: NState; width: number }) {
  const label = state === "listening" ? "Listening" : state === "thinking" ? "Thinking" : state === "running" ? "Running" : state === "done" ? "Done" : "";
  const glow = state === "listening" ? BLUE : state === "thinking" || state === "running" ? VIOLET : state === "done" ? GREEN : "transparent";
  const glowOp = state === "idle" ? 0 : state === "done" ? 0.48 : state === "listening" ? 0.48 : 0.42;
  const f = useCurrentFrame();
  const breathe = state === "idle" ? 0.42 + 0.58 * (0.5 + 0.5 * Math.sin(f * 0.16)) : 1;
  return (
    <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", zIndex: 50 }}>
      {/* ambient glow under the pill */}
      <div style={{ position: "absolute", bottom: -2, left: "12%", right: "12%", height: 24, borderRadius: "50%", filter: "blur(13px)", background: glow, opacity: glowOp, zIndex: -1 }} />
      <div style={{ width, height: 38, background: "#000", borderRadius: "0 0 22px 22px", display: "flex", alignItems: "center", padding: "0 13px", overflow: "hidden" }}>
        <VFMark opacity={breathe} />
        {label && <span style={{ marginLeft: 10, fontSize: 12.5, fontWeight: 500, color: "rgba(255,255,255,0.9)", whiteSpace: "nowrap" }}>{label}</span>}
        <span style={{ flex: 1 }} />
        {state === "listening" && <Wave />}
        {(state === "thinking" || state === "running") && <Dots />}
        {state === "done" && <Tick />}
      </div>
    </div>
  );
}

/* dark macOS desktop (radial blue/violet glows + linear base, from the reference) */
function Desktop({ children }: { children: React.ReactNode }) {
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 55% 40% at 15% 75%, rgba(29,80,180,.5) 0%,transparent 55%), radial-gradient(ellipse 45% 35% at 85% 20%, rgba(110,40,180,.4) 0%,transparent 50%), radial-gradient(ellipse 35% 25% at 60% 60%, rgba(20,60,120,.25) 0%,transparent 50%), linear-gradient(160deg,#0d1728 0%,#080c18 60%,#0a0814 100%)", fontFamily: FONT }}>
      <div style={{ height: 32, display: "flex", alignItems: "center", gap: 18, padding: "0 16px", fontSize: 13.5, color: "rgba(255,255,255,0.85)" }}>
        <span style={{ fontSize: 15 }}></span>
        <span style={{ fontWeight: 600 }}>Verba</span>
        <span style={{ opacity: 0.6 }}>File</span>
        <span style={{ opacity: 0.6 }}>Edit</span>
        <div style={{ marginLeft: "auto", display: "flex", gap: 16, opacity: 0.75, fontSize: 13 }}><span>100%</span><span>Fri 9:41</span></div>
      </div>
      {children}
    </AbsoluteFill>
  );
}

function Win({ title, accent, children, dark, style }: { title: string; accent: string; children: React.ReactNode; dark?: boolean; style?: React.CSSProperties }) {
  return (
    <div style={{ background: dark ? "#0d1117" : "#fbfaf7", color: dark ? "#e6edf3" : "#1a1714", borderRadius: 16, overflow: "hidden", boxShadow: "0 50px 130px -30px rgba(0,0,0,0.62)", border: dark ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(0,0,0,0.08)", ...style }}>
      <div style={{ height: 42, display: "flex", alignItems: "center", gap: 8, padding: "0 16px", borderBottom: dark ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(0,0,0,0.07)" }}>
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => <div key={c} style={{ width: 12, height: 12, borderRadius: 6, background: c }} />)}
        <span style={{ marginLeft: 10, fontSize: 13, fontWeight: 600, color: dark ? "#8b949e" : "#5a5450" }}>{title}</span>
        <div style={{ marginLeft: "auto", width: 8, height: 8, borderRadius: 8, background: accent }} />
      </div>
      <div style={{ padding: 28 }}>{children}</div>
    </div>
  );
}

function Heard({ text, show, hide }: { text: string; show: number; hide: number }) {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [show, show + 10, hide, hide + 12], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", top: 60, left: "50%", transform: "translateX(-50%)", background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 14, padding: "11px 20px", color: "#fff", fontSize: 20, fontStyle: "italic", opacity: o, whiteSpace: "nowrap" }}>
      {text}
    </div>
  );
}

/* ---------- Scene 1: dictation ---------- */
function SceneDictation() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const state: NState = frame < 12 ? "idle" : frame < 120 ? "listening" : frame < 135 ? "thinking" : "done";
  const wTo = W[state];
  const wSpring = spring({ frame: frame - 12, fps, config: { damping: 18, stiffness: 130 } });
  const width = frame < 12 ? W.idle : interpolate(Math.min(1, wSpring + (frame >= 120 ? 1 : 0)), [0, 1], [W.idle, wTo], { extrapolateRight: "clamp" });
  const text = typed("Verba turns your voice into clean text, right where you're working.", frame, 30, 26);
  const winIn = spring({ frame: frame - 6, fps, config: { damping: 18 } });
  const speaking = state === "listening" || state === "thinking";
  return (
    <Desktop>
      <Notch state={state} width={width} />
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", paddingTop: 36 }}>
        <div style={{ width: 780, transform: `translateY(${(1 - winIn) * 26}px)`, opacity: winIn }}>
          <Win title="Notes — Untitled" accent={BRAND_VIOLET}>
            <div style={{ fontSize: 11, letterSpacing: 1.2, textTransform: "uppercase", color: "#9b948c", marginBottom: 16 }}>Today</div>
            <div style={{ fontSize: 27, lineHeight: 1.5, minHeight: 130, fontWeight: 450 }}>
              {text}
              {speaking && frame >= 30 ? <Caret /> : null}
            </div>
            <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 9, fontSize: 13, color: "#9b948c" }}>
              <span style={{ fontFamily: "ui-monospace, monospace", fontWeight: 700, fontSize: 12, background: ORANGE, color: "#0b0820", padding: "3px 8px", borderRadius: 6 }}>fn</span>
              held to dictate · release to send
            </div>
          </Win>
        </div>
      </div>
    </Desktop>
  );
}

/* Claude's sunburst mark (approximated) */
function Sunburst({ size = 22, color = "#cc785c" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x="11.1" y={i % 2 ? "4" : "2"} width="1.8" height={i % 2 ? 6 : 8} rx="0.9" fill={color} transform={`rotate(${i * 30} 12 12)`} />
      ))}
    </svg>
  );
}

const DOCK: { name: string; img: string; highlight?: boolean }[] = [
  { name: "Claude",  img: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/2e/3a/d1/2e3ad179-9b94-5349-c0ac-a7cb14d60082/AppIcon-0-0-1x_U007epad-0-1-85-220.png/128x128bb.jpg", highlight: true },
  { name: "ChatGPT", img: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/e7/f6/e3/e7f6e3fb-8e24-ba31-03ff-aba23d60841f/AppIcon-0-0-1x_U007epad-0-0-0-1-0-P3-85-220.png/128x128bb.jpg" },
  { name: "Notion",  img: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/02/f7/f1/02f7f1d6-4561-0649-fa1b-b709dfa49004/AppIconProd-0-0-1x_U007epad-0-0-0-1-0-0-P3-85-220.png/128x128bb.jpg" },
  { name: "VS Code", img: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/cd/c7/95/cdc79529-1d99-9a6b-7bab-1202465a4aad/AppIcon-0-0-1x_U007epad-0-1-85-220.png/128x128bb.jpg" },
  { name: "Notes",   img: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/96/85/52/96855209-27d3-bfb0-0516-105a2223ef50/notes-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/128x128bb.jpg" },
  { name: "Slack",   img: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/4d/a0/1e/4da01e9f-525c-e211-efac-035ff02a5048/slack_icon_prod-0-0-1x_U007epad-0-1-sRGB-85-220.png/128x128bb.jpg" },
];

/* the Claude desktop app, recreated — opens with the dictated prompt in its input */
function ClaudeApp({ prompt, typing }: { prompt: string; typing: boolean }) {
  return (
    <div style={{ background: "#262624", color: "#e8e6e3", borderRadius: 16, overflow: "hidden", boxShadow: "0 60px 140px -30px rgba(0,0,0,0.7)", border: "1px solid rgba(255,255,255,0.08)", display: "grid", gridTemplateColumns: "210px 1fr", height: 460 }}>
      {/* sidebar */}
      <div style={{ background: "#1f1e1d", borderRight: "1px solid rgba(255,255,255,0.06)", padding: 14, fontSize: 13, display: "flex", flexDirection: "column", gap: 4 }}>
        <div style={{ display: "flex", gap: 6, marginBottom: 6 }}>
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => <div key={c} style={{ width: 11, height: 11, borderRadius: 6, background: c }} />)}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.06)", borderRadius: 9, padding: "8px 10px", color: "#fff", fontWeight: 500 }}>
          <Sparkles size={15} /> New chat
        </div>
        {["Projects", "Artifacts", "Customize"].map((t) => (
          <div key={t} style={{ padding: "7px 10px", color: "#a8a59f" }}>{t}</div>
        ))}
        <div style={{ marginTop: 10, fontSize: 11, color: "#6f6c66", padding: "0 10px 4px" }}>Recents</div>
        {["v0.6 release plan", "Standup notes", "Launch checklist"].map((t) => (
          <div key={t} style={{ padding: "6px 10px", color: "#928f89", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{t}</div>
        ))}
        <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 8, padding: "8px 6px", color: "#a8a59f" }}>
          <div style={{ width: 22, height: 22, borderRadius: 99, background: "#cc785c", display: "grid", placeItems: "center", color: "#fff", fontSize: 11, fontWeight: 700 }}>Y</div>
          You · Max
        </div>
      </div>
      {/* main */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 48px", gap: 26 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: "Georgia, serif", fontSize: 34, color: "#e8e6e3" }}>
          <Sunburst size={30} /> Back at it
        </div>
        <div style={{ width: "100%", maxWidth: 560, background: "#30302e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 16, padding: "18px 18px 12px" }}>
          <div style={{ fontSize: 18, color: "#e8e6e3", minHeight: 26 }}>
            {prompt}{typing ? <Caret color="#cc785c" /> : null}
          </div>
          <div style={{ display: "flex", alignItems: "center", marginTop: 14, color: "#928f89", fontSize: 13 }}>
            <span style={{ marginRight: "auto" }}>+</span>
            <span style={{ marginRight: 14 }}>Opus 4.8</span>
            <Mic size={16} />
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["Write", "Learn", "Code"].map((c) => (
            <span key={c} style={{ fontSize: 13, color: "#cfccc6", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 9, padding: "6px 14px" }}>{c}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Scene 2: command execution — open an app, type into it ---------- */
function SceneCommand() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const state: NState = frame < 10 ? "idle" : frame < 78 ? "listening" : frame < 96 ? "running" : "done";
  const wSpring = spring({ frame: frame - 10, fps, config: { damping: 18, stiffness: 130 } });
  const width = frame < 10 ? W.idle : interpolate(Math.min(1, wSpring + (frame >= 78 ? 1 : 0)), [0, 1], [W.idle, W[state]], { extrapolateRight: "clamp" });
  const heard = typed('"open Claude and draft a release checklist"', frame, 20, 24);
  const dockIn = spring({ frame: frame - 10, fps, config: { damping: 18 } });
  // dock fades out, Claude window springs in around f96
  const dockOut = interpolate(frame, [92, 104], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const claudePulse = frame > 60 && frame < 100;
  const win = spring({ frame: frame - 100, fps, config: { damping: 15, stiffness: 110 } });
  const win01 = Math.max(0, Math.min(1, win));
  const prompt = typed("draft a release checklist for the v0.6 release", frame, 110, 32);
  return (
    <Desktop>
      <Notch state={state} width={width} />
      <Heard text={heard + (frame < 78 ? " " : "")} show={16} hide={94} />

      {/* app dock — the apps Verba can open and run commands in */}
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", paddingTop: 30, opacity: dockOut }}>
        <div style={{ display: "flex", gap: 26 }}>
          {DOCK.map((a, i) => {
            const isHighlight = !!a.highlight;
            const pulse = isHighlight && claudePulse ? 1 + 0.08 * Math.sin(frame * 0.4) : 1;
            const appear = Math.max(0, Math.min(1, dockIn - i * 0.05));
            return (
              <div key={a.name} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, transform: `translateY(${(1 - appear) * 24}px) scale(${pulse})`, opacity: appear }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={a.img} alt={a.name} style={{ width: 76, height: 76, borderRadius: 18, boxShadow: isHighlight && claudePulse ? "0 0 0 3px rgba(204,120,92,0.55), 0 18px 40px -12px rgba(204,120,92,0.8)" : "0 14px 30px -14px rgba(0,0,0,0.7)" }} />
                <span style={{ fontSize: 13, color: isHighlight ? "#fff" : "rgba(255,255,255,0.65)" }}>{a.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Claude opens with the dictated text in its input */}
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", paddingTop: 36 }}>
        <div style={{ width: 880, transform: `scale(${0.84 + win01 * 0.16}) translateY(${(1 - win01) * 60}px)`, opacity: win01 }}>
          <ClaudeApp prompt={prompt} typing={frame >= 110 && prompt.length < 46} />
        </div>
      </div>
    </Desktop>
  );
}

/* ---------- Scene 3: snippet expansion ---------- */
function SceneSnippet() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const state: NState = frame < 10 ? "idle" : frame < 92 ? "listening" : frame < 104 ? "thinking" : "done";
  const wSpring = spring({ frame: frame - 10, fps, config: { damping: 18, stiffness: 130 } });
  const width = frame < 10 ? W.idle : interpolate(Math.min(1, wSpring + (frame >= 92 ? 1 : 0)), [0, 1], [W.idle, W[state]], { extrapolateRight: "clamp" });
  const heard = typed('"my personal email"', frame, 18, 18);
  const expandStart = 100;
  const expanded = frame >= expandStart;
  const exp = spring({ frame: frame - expandStart, fps, config: { damping: 15, stiffness: 110 } });
  const winIn = spring({ frame: frame - 6, fps, config: { damping: 18 } });
  return (
    <Desktop>
      <Notch state={state} width={width} />
      <Heard text={heard + (frame < 80 ? " " : "")} show={16} hide={98} />
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", paddingTop: 46 }}>
        <div style={{ width: 760, transform: `translateY(${(1 - winIn) * 26}px)`, opacity: winIn }}>
          <Win title="New Message" accent={ORANGE}>
            <div style={{ display: "grid", gap: 16, fontSize: 18 }}>
              <div style={{ display: "flex", gap: 14, borderBottom: "1px solid rgba(0,0,0,0.08)", paddingBottom: 14 }}>
                <span style={{ color: "#9b948c", width: 56 }}>To</span>
                {!expanded ? (
                  <span style={{ background: "rgba(124,74,237,0.16)", color: BRAND_VIOLET, padding: "3px 10px", borderRadius: 8, fontFamily: "ui-monospace, monospace", fontSize: 16 }}>my personal email</span>
                ) : (
                  <span style={{ display: "inline-block", transform: `scale(${0.9 + Math.min(1, exp) * 0.1})`, color: "#1a1714", fontWeight: 500 }}>example@gmail.com</span>
                )}
              </div>
              <div style={{ display: "flex", gap: 14, borderBottom: "1px solid rgba(0,0,0,0.08)", paddingBottom: 14 }}>
                <span style={{ color: "#9b948c", width: 56 }}>Subject</span>
                <span>v0.6 release notes</span>
              </div>
              <div style={{ color: "#5a5450", lineHeight: 1.6 }}>Spoken triggers expand into snippets, addresses and commands right where the words land.</div>
            </div>
          </Win>
        </div>
      </div>
    </Desktop>
  );
}

export function VerbaDemo() {
  return (
    <AbsoluteFill style={{ background: "#0b0820" }}>
      <Series>
        <Series.Sequence durationInFrames={180}><SceneDictation /></Series.Sequence>
        <Series.Sequence durationInFrames={180}><SceneCommand /></Series.Sequence>
        <Series.Sequence durationInFrames={150}><SceneSnippet /></Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
}
