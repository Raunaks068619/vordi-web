"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Player, type PlayerRef } from "@remotion/player";
import { VerbaDemo, DEMO } from "@/remotion/verba-demo";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

const INTRO = 0.12; // first 12% of scroll = lid opens + screen reveals; rest scrubs the demo

export function MacbookScene() {
  const outer = useRef<HTMLDivElement>(null);
  const deck = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const progressBar = useRef<HTMLDivElement>(null);
  const player = useRef<PlayerRef>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    player.current?.pause?.();
    let raf = 0;
    const tick = () => {
      const el = outer.current;
      if (el && deck.current) {
        const rect = el.getBoundingClientRect();
        const vh = innerHeight || 800;
        const p = clamp(-rect.top / (rect.height - vh));
        // intro: lid scales up + flattens, logo fades, screen reveals
        const e = easeOut(clamp(p / INTRO));
        deck.current.style.transform = `perspective(1700px) rotateX(${lerp(14, 0, e)}deg) scale(${lerp(0.78, 1, e)})`;
        if (logo.current) logo.current.style.opacity = String(clamp(1 - (p - 0.05) / 0.06));
        if (screen.current) screen.current.style.opacity = String(clamp((p - 0.08) / 0.06));
        // scrub the composition with scroll
        const scrub = clamp((p - INTRO) / (1 - INTRO));
        player.current?.seekTo?.(scrub * (DEMO.durationInFrames - 1));
        if (progressBar.current) progressBar.current.style.transform = `scaleX(${scrub})`;
      }
      raf = requestAnimationFrame(tick);
    };
    if (!reduced) raf = requestAnimationFrame(tick);
    else if (deck.current) {
      deck.current.style.transform = "perspective(1700px) scale(0.95)";
      if (logo.current) logo.current.style.opacity = "0";
      if (screen.current) screen.current.style.opacity = "1";
      player.current?.seekTo?.(60);
    }
    return () => cancelAnimationFrame(raf);
  }, [mounted]);

  return (
    <section id="demo" ref={outer} className="relative h-[680vh]">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-4">
        {/* soft stage glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[60vh] w-[70vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60" style={{ background: "radial-gradient(closest-side, oklch(56% 0.2 290 / 0.5), transparent)" }} />

        <div ref={deck} className="relative w-[min(1080px,86vw)] will-change-transform" style={{ transformOrigin: "center 60%" }}>
          {/* lid / screen — no hardware notch; the Verba dynamic notch lives inside the screen */}
          <div className="relative rounded-[22px] border border-[oklch(40%_0.02_280)] bg-gradient-to-b from-[#1c1c22] to-[#0d0d12] p-[12px] shadow-[0_60px_140px_-40px_oklch(58%_0.2_290_/_0.55)]">
            {/* screen */}
            <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] bg-[#0c0820]">
              {/* logo state */}
              <div ref={logo} className="absolute inset-0 z-10 grid place-items-center bg-[radial-gradient(120%_90%_at_30%_0%,#2a1b54,#120c28_60%,#0c0820)]">
                <div className="flex flex-col items-center gap-5">
                  <Image src="/verba-dark.png" alt="Verba" width={96} height={96} className="rounded-[22px] shadow-[0_20px_60px_-12px_oklch(58%_0.2_290_/_0.7)]" />
                  <div className="serif-em text-[clamp(20px,2.4vw,34px)] text-[var(--cream)]" style={{ fontStyle: "italic" }}>Verba</div>
                  <div className="text-[13px] text-[var(--cream-faint)]">keep scrolling to play</div>
                </div>
              </div>
              {/* scroll-scrubbed demo */}
              <div ref={screen} className="absolute inset-0 opacity-0">
                {mounted && (
                  <Player
                    ref={player}
                    component={VerbaDemo}
                    durationInFrames={DEMO.durationInFrames}
                    fps={DEMO.fps}
                    compositionWidth={DEMO.width}
                    compositionHeight={DEMO.height}
                    style={{ width: "100%", height: "100%", pointerEvents: "none" }}
                  />
                )}
              </div>
            </div>
            {/* scrub progress bar */}
            <div className="absolute inset-x-[12px] bottom-[12px] h-[3px] overflow-hidden rounded-full bg-[oklch(100%_0_0_/_0.08)]">
              <div ref={progressBar} className="h-full origin-left rounded-full bg-[var(--violet-lite)]" style={{ transform: "scaleX(0)" }} />
            </div>
          </div>
          {/* base / deck */}
          <div className="relative mx-auto" style={{ width: "104%", marginLeft: "-2%" }}>
            <div className="h-[14px] rounded-b-[10px] bg-gradient-to-b from-[#23232a] to-[#0e0e13] shadow-[0_30px_50px_-20px_rgba(0,0,0,0.8)]" />
            <div className="mx-auto h-[6px] w-[12%] rounded-b-[8px] bg-[#0b0b10]" />
          </div>
        </div>

        {/* caption */}
        <div className="pointer-events-none absolute bottom-[6vh] left-1/2 -translate-x-1/2 text-center text-[13px] text-[var(--cream-faint)]">
          scroll to drive it — dictation · command execution · snippet expansion, all on-device
        </div>
      </div>
    </section>
  );
}
