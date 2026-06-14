"use client";

import { useEffect, useRef } from "react";

type Ent = { l: string; t: keyof typeof TC };
const ENTS: Ent[] = [
  { l: "v0.6 release", t: "project" }, { l: "Raunak", t: "person" }, { l: "Whisper", t: "tool" },
  { l: "demo Friday", t: "concept" }, { l: "HotKeyListener", t: "command" }, { l: "Memory", t: "project" },
  { l: "pricing slide", t: "concept" }, { l: "Groq", t: "tool" }, { l: "notch pill", t: "concept" },
  { l: "Ask Memory", t: "tool" }, { l: "run log", t: "concept" }, { l: "Hinglish", t: "concept" },
];
const TC = {
  person: "#FF6B6B", project: "#4ECDC4", tool: "#45B7D1", concept: "#FFA07A",
  command: "#98D8C8", place: "#F7DC6F", other: "#BB86FC",
} as const;

export function KnowledgeGraph() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const gc = ref.current;
    if (!gc) return;
    const gx = gc.getContext("2d")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    type Node = Ent & { x: number; y: number; r: number; ph: number; hub: boolean };
    let GN: Node[] = [], GE: [number, number][] = [], GW = 0, GH = 0, dpr = 1, raf = 0, g0 = 0;

    const init = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      GW = gc.clientWidth; GH = gc.clientHeight;
      gc.width = GW * dpr; gc.height = GH * dpr;
      gx.setTransform(dpr, 0, 0, dpr, 0, 0);
      GN = ENTS.map((e, i) => ({
        ...e,
        x: GW * (0.12 + 0.76 * (((i + 1) * 0.7548776662) % 1)),
        y: GH * (0.12 + 0.74 * (((i + 1) * 0.5698402909) % 1)),
        r: e.t === "project" || e.t === "person" ? 5 : 3.4,
        ph: i * 0.8,
        hub: e.t === "project" || e.t === "person",
      }));
      GE = [];
      for (let i = 0; i < GN.length; i++) {
        const a = GN[i];
        GN.map((b, j) => ({ j, d: Math.hypot(a.x - b.x, a.y - b.y) }))
          .filter((o) => o.j !== i)
          .sort((p, q) => p.d - q.d)
          .slice(0, 2)
          .forEach((o) => {
            if (!GE.some((e) => e[0] === o.j && e[1] === i)) GE.push([i, o.j]);
          });
      }
    };
    const draw = (ts: number) => {
      const t = (ts - g0) / 1000;
      gx.clearRect(0, 0, GW, GH);
      const P = GN.map((n) => ({ x: n.x + Math.sin(t * 0.45 + n.ph) * 8, y: n.y + Math.cos(t * 0.38 + n.ph * 1.2) * 8 }));
      gx.lineWidth = 1;
      GE.forEach(([a, b], i) => {
        const g = 0.5 + 0.5 * Math.sin(t * 0.8 + i * 1.6);
        gx.strokeStyle = `oklch(62% 0.16 290 / ${0.1 + g * 0.22})`;
        gx.beginPath();
        gx.moveTo(P[a].x, P[a].y);
        gx.lineTo(P[b].x, P[b].y);
        gx.stroke();
      });
      GN.forEach((n, i) => {
        const p = P[i];
        gx.fillStyle = TC[n.t] || TC.other;
        if (n.hub) { gx.shadowColor = TC[n.t]; gx.shadowBlur = 12; }
        gx.beginPath();
        gx.arc(p.x, p.y, n.r, 0, 7);
        gx.fill();
        gx.shadowBlur = 0;
        gx.fillStyle = n.hub ? "oklch(95% 0.01 280 / 0.95)" : "oklch(72% 0.01 280 / 0.78)";
        gx.font = `${n.hub ? 600 : 400} ${n.hub ? 12.5 : 11}px ${getComputedStyle(document.body).fontFamily}`;
        gx.fillText(n.l, p.x + n.r + 6, p.y + 4);
      });
      if (!reduced) raf = requestAnimationFrame(draw);
    };

    init();
    raf = requestAnimationFrame((ts) => { g0 = ts; draw(ts); });
    const onResize = () => { if (GN.length) init(); };
    addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="relative aspect-[4/3.3] overflow-hidden rounded-[18px] border border-[var(--hair-strong)] bg-[oklch(9%_0.018_280)]">
      <canvas ref={ref} className="block h-full w-full" />
      <div className="absolute inset-x-4 bottom-4 rounded-[13px] border border-[oklch(45%_0.1_295_/_0.4)] bg-[oklch(16%_0.03_290_/_0.85)] px-4 py-3 text-[13px] leading-[1.5] backdrop-blur-md">
        <b className="text-[var(--violet-lite)]">Ask Memory:</b> &quot;What did I decide about the v0.6 release?&quot; → answered from your own transcripts, with sources.
      </div>
    </div>
  );
}
