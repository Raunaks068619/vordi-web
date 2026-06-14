"use client";

import { useEffect, useRef, useState } from "react";

type T = "person" | "project" | "tool" | "command" | "concept";
const TC: Record<T, string> = {
  person: "#FF6B6B",
  project: "#4ECDC4",
  tool: "#45B7D1",
  command: "#98D8C8",
  concept: "#FFA07A",
};

type Ent = { id: string; t: T };
const ENTS: Ent[] = [
  { id: "Raunak", t: "person" },
  { id: "Verba", t: "project" },
  { id: "v0.6 release", t: "project" },
  { id: "v0.7 roadmap", t: "project" },
  { id: "Memory", t: "project" },
  { id: "Knowledge Graph", t: "project" },
  { id: "Notes App", t: "project" },
  { id: "Whisper", t: "tool" },
  { id: "Groq", t: "tool" },
  { id: "Ask Memory", t: "tool" },
  { id: "Claude API", t: "tool" },
  { id: "SQLite", t: "tool" },
  { id: "CoreML", t: "tool" },
  { id: "HotKeyListener", t: "command" },
  { id: "Transform Text", t: "command" },
  { id: "Expand Snippet", t: "command" },
  { id: "Hands-free Mode", t: "command" },
  { id: "Open App", t: "command" },
  { id: "notch pill", t: "concept" },
  { id: "Hinglish", t: "concept" },
  { id: "run log", t: "concept" },
  { id: "demo Friday", t: "concept" },
  { id: "privacy-first", t: "concept" },
  { id: "on-device", t: "concept" },
  { id: "open-source", t: "concept" },
  { id: "snippets", t: "concept" },
  { id: "multilingual", t: "concept" },
];

const EDGES: [string, string][] = [
  ["Raunak", "Verba"], ["Raunak", "v0.6 release"], ["Raunak", "demo Friday"], ["Raunak", "v0.7 roadmap"],
  ["Verba", "Memory"], ["Verba", "Whisper"], ["Verba", "notch pill"], ["Verba", "open-source"],
  ["Verba", "on-device"], ["Verba", "Notes App"], ["Verba", "privacy-first"],
  ["Memory", "Ask Memory"], ["Memory", "v0.6 release"], ["Memory", "Hinglish"],
  ["Memory", "SQLite"], ["Memory", "Knowledge Graph"], ["Memory", "run log"],
  ["Whisper", "Groq"], ["Whisper", "HotKeyListener"], ["Whisper", "CoreML"],
  ["Whisper", "multilingual"],
  ["Ask Memory", "v0.6 release"], ["Ask Memory", "Claude API"],
  ["Knowledge Graph", "v0.7 roadmap"], ["Knowledge Graph", "SQLite"],
  ["Transform Text", "Claude API"], ["Transform Text", "snippets"],
  ["Expand Snippet", "snippets"], ["Expand Snippet", "HotKeyListener"],
  ["Hands-free Mode", "notch pill"], ["Hands-free Mode", "HotKeyListener"],
  ["Open App", "HotKeyListener"], ["Open App", "Claude API"],
  ["CoreML", "on-device"], ["on-device", "privacy-first"],
  ["demo Friday", "v0.6 release"], ["Notes App", "Memory"],
  ["multilingual", "Hinglish"], ["v0.7 roadmap", "Knowledge Graph"],
  ["run log", "privacy-first"],
];

const SNIPPETS: Record<string, string[]> = {
  Raunak: ["owns the v0.6 release", "mentioned in 14 dictations", "from standup, Friday 9:41"],
  "v0.6 release": ["ship the notarized DMG by Friday", "scoped Memory to Verba's data", "release notes drafted"],
  "v0.7 roadmap": ["Knowledge Graph as core UX", "richer Ask Memory queries", "plugin API exploration"],
  Memory: ["local SQLite + FTS5 corpus", "on-device embeddings", "ask everything you've said"],
  "Knowledge Graph": ["entities extracted from transcripts", "force-directed visualization", "linked to v0.7 roadmap"],
  "Notes App": ["persistent voice notes", "searchable via Ask Memory", "linked to every context"],
  Whisper: ["transcription via Groq", "CoreML on-device fallback", "streaming realtime path"],
  Groq: ["fast English dictation", "free path, no key needed", "fallback to Whisper.cpp"],
  "Ask Memory": ["hybrid retrieval + cited sources", "what did I decide about v0.6?", "powered by Claude API"],
  "Claude API": ["Transform Text pipeline", "Ask Memory reasoning", "optional, user-supplied key"],
  SQLite: ["FTS5 full-text search", "local-only, zero cloud", "WAL mode for speed"],
  CoreML: ["on-device whisper.mlpackage", "no internet required", "Apple Neural Engine path"],
  HotKeyListener: ["Right Option key default", "CGEvent tap, system-wide", "fn owned by macOS"],
  "Transform Text": ["rephrase, summarize, fix", "piped through Claude API", "instant in-place swap"],
  "Expand Snippet": ["type trigger, get full phrase", "my email -> example@gmail.com", "saved in local library"],
  "Hands-free Mode": ["say hey Verba to start", "orange waveform in the pill", "no click needed"],
  "Open App": ["open Claude and type...", "shell execute via AppleScript", "works with any app name"],
  "notch pill": ["morphs near the notch", "listening -> thinking -> done", "zero chrome, zero friction"],
  Hinglish: ["team ko bata dena...", "code-switched output", "transcribed mixed-lang naturally"],
  "run log": ["audio, raw STT, final text", "a receipt for every dictation", "searchable via memory"],
  "demo Friday": ["demo moved to 3pm", "deck in the usual folder", "tagged in run log"],
  "privacy-first": ["nothing leaves your Mac", "no account required", "transcripts stored locally"],
  "on-device": ["Whisper.cpp for offline use", "CoreML acceleration", "no API key needed"],
  "open-source": ["MIT licensed", "github.com/raunak/verba", "community plugins planned"],
  snippets: ["short trigger, full expansion", "saved locally on device", "synced across fields"],
  multilingual: ["Hindi, Spanish, French, more", "code-switching handled", "Hinglish as prime example"],
};

type HoverInfo = { id: string; x: number; y: number; canvasW: number };

export function ObsidianGraph() {
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const hoverRef = useRef<string | null>(null);
  const nodePositionsRef = useRef<Record<string, { x: number; y: number; canvasW: number }>>({});
  const [hoverInfo, setHoverInfo] = useState<HoverInfo | null>(null);

  useEffect(() => {
    const canvas = cv.current!;
    const ctx = canvas.getContext("2d")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    type N = Ent & { x: number; y: number; vx: number; vy: number; r: number; deg: number };
    let W = 0, H = 0, dpr = 1, raf = 0;
    const adj = new Map<string, Set<string>>();
    ENTS.forEach((e) => adj.set(e.id, new Set()));
    EDGES.forEach(([a, b]) => { adj.get(a)?.add(b); adj.get(b)?.add(a); });
    let nodes: N[] = [];

    const init = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = ENTS.map((e, i) => {
        const deg = adj.get(e.id)!.size;
        const a = (i / ENTS.length) * Math.PI * 2;
        const radius = W * 0.28 * (0.5 + Math.random() * 0.5);
        return { ...e, x: W / 2 + Math.cos(a) * radius, y: H / 2 + Math.sin(a) * radius * 0.7, vx: 0, vy: 0, r: 3.5 + deg * 1.4, deg };
      });
    };
    const byId = (id: string) => nodes.find((n) => n.id === id)!;

    const step = () => {
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d2 = dx * dx + dy * dy || 1, d = Math.sqrt(d2);
          const f = 3200 / d2;
          const fx = (dx / d) * f, fy = (dy / d) * f;
          a.vx += fx; a.vy += fy; b.vx -= fx; b.vy -= fy;
        }
        a.vx += (W / 2 - a.x) * 0.0014;
        a.vy += (H / 2 - a.y) * 0.0014;
      }
      EDGES.forEach(([s, t]) => {
        const a = byId(s), b = byId(t);
        const dx = b.x - a.x, dy = b.y - a.y; const d = Math.hypot(dx, dy) || 1;
        const f = (d - 110) * 0.01;
        const fx = (dx / d) * f, fy = (dy / d) * f;
        a.vx += fx; a.vy += fy; b.vx -= fx; b.vy -= fy;
      });
      nodes.forEach((n) => {
        n.vx *= 0.85; n.vy *= 0.85;
        n.x += n.vx * 0.5; n.y += n.vy * 0.5;
        n.x = Math.max(n.r + 8, Math.min(W - n.r - 80, n.x));
        n.y = Math.max(n.r + 8, Math.min(H - n.r - 8, n.y));
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const hv = hoverRef.current;
      const lit = (id: string) => !hv || id === hv || adj.get(hv)?.has(id);
      // edges
      EDGES.forEach(([s, t]) => {
        const a = byId(s), b = byId(t);
        const on = !hv || (hv === s || hv === t);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = on ? "oklch(70% 0.16 290 / 0.45)" : "oklch(60% 0.05 290 / 0.07)";
        ctx.lineWidth = on ? 1.3 : 0.8;
        ctx.stroke();
      });
      // nodes
      nodes.forEach((n) => {
        const on = lit(n.id);
        const col = TC[n.t];
        ctx.globalAlpha = on ? 1 : 0.22;
        ctx.shadowColor = col; ctx.shadowBlur = on ? (n.id === hv ? 24 : 10) : 3;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r * (n.id === hv ? 1.4 : 1), 0, 7);
        ctx.fillStyle = col; ctx.fill();
        ctx.shadowBlur = 0;
        const big = n.deg >= 3 || n.id === hv;
        ctx.fillStyle = on ? (big ? "oklch(96% 0.01 280 / 0.96)" : "oklch(78% 0.01 280 / 0.82)") : "oklch(70% 0.01 280 / 0.35)";
        ctx.font = `${big ? 600 : 400} ${big ? 13 : 11}px ${getComputedStyle(document.body).fontFamily}`;
        ctx.fillText(n.id, n.x + n.r + 5, n.y + 4);
        ctx.globalAlpha = 1;
      });
      // write positions to ref each frame — no setState, no re-renders
      nodes.forEach(n => { nodePositionsRef.current[n.id] = { x: n.x, y: n.y, canvasW: W }; });
      if (!reduced) { step(); raf = requestAnimationFrame(draw); }
    };

    init();
    for (let i = 0; i < 180; i++) step();
    raf = requestAnimationFrame(draw);

    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      const mx = e.clientX - r.left, my = e.clientY - r.top;
      let found: string | null = null;
      for (const n of nodes) {
        if (Math.hypot(mx - n.x, my - n.y) < n.r + 14) { found = n.id; break; }
      }
      if (found !== hoverRef.current) {
        hoverRef.current = found;
        if (found) {
          const pos = nodePositionsRef.current[found];
          if (pos) setHoverInfo({ id: found, x: pos.x, y: pos.y, canvasW: pos.canvasW });
        } else {
          setHoverInfo(null);
        }
      }
    };
    const onLeave = () => { hoverRef.current = null; setHoverInfo(null); };
    const el = wrap.current!;
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    const onResize = () => init();
    addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      removeEventListener("resize", onResize);
    };
  }, []);

  const snippets = hoverInfo ? (SNIPPETS[hoverInfo.id] || []) : [];
  const ent = hoverInfo ? ENTS.find(e => e.id === hoverInfo.id) : null;
  const entColor = ent ? TC[ent.t] : "#9c73f6";
  // smart flip: if node is in right 55% of canvas, show tooltip to the left
  const flipLeft = hoverInfo ? hoverInfo.x / hoverInfo.canvasW > 0.55 : false;

  return (
    <div ref={wrap} className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-[var(--hair-strong)] bg-[radial-gradient(120%_120%_at_70%_10%,oklch(14%_0.03_285),oklch(8%_0.02_280))]">
      <canvas ref={cv} className="pointer-events-none absolute inset-0 h-full w-full" />

      {/* tooltip card pinned to hovered node */}
      {hoverInfo && (
        <div
          className="pointer-events-none absolute z-20 w-[220px] rounded-[14px] border p-4 shadow-[0_16px_48px_-12px_rgba(0,0,0,0.8)]"
          style={{
            left: flipLeft ? `${hoverInfo.x - 236}px` : `${hoverInfo.x + 16}px`,
            top: `${Math.max(8, hoverInfo.y - 60)}px`,
            background: "oklch(13% 0.025 285 / 0.96)",
            borderColor: entColor + "44",
            backdropFilter: "blur(12px)",
            animation: "tooltipIn 0.18s cubic-bezier(0.34,1.32,0.52,1) both",
          }}
        >
          <div className="mb-2.5 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full flex-none" style={{ background: entColor, boxShadow: `0 0 6px ${entColor}` }} />
            <span className="text-[13px] font-semibold" style={{ color: "oklch(95% 0.01 280)" }}>{hoverInfo.id}</span>
            <span className="ml-auto text-[10px] uppercase tracking-wide" style={{ color: entColor + "cc" }}>{ent?.t}</span>
          </div>
          <div className="space-y-1.5">
            {snippets.map((s, i) => (
              <div key={i} className="flex items-start gap-2 text-[12px] leading-[1.45]" style={{ color: "oklch(72% 0.01 280)" }}>
                <span className="mt-[5px] h-[4px] w-[4px] flex-none rounded-full" style={{ background: entColor + "88" }} />
                {s}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* legend */}
      <div className="pointer-events-none absolute left-4 top-4 flex flex-wrap gap-x-3 gap-y-1.5 text-[11px] text-[var(--cream-faint)]">
        {(["person", "project", "tool", "command", "concept"] as T[]).map((t) => (
          <span key={t} className="inline-flex items-center gap-1.5"><i className="h-2 w-2 rounded-full" style={{ background: TC[t] }} />{t}</span>
        ))}
      </div>
      <div className="pointer-events-none absolute bottom-4 left-4 text-[12px] text-[var(--cream-soft)]">
        {hoverInfo ? <>Hovering <b className="text-[var(--cream)]">{hoverInfo.id}</b> — its context, pulled from your transcripts</> : "Hover a node to surface its context"}
      </div>

      <style>{`@keyframes tooltipIn { from { opacity:0; transform: scale(0.88) translateY(4px); } to { opacity:1; transform: scale(1) translateY(0); } }`}</style>
    </div>
  );
}
