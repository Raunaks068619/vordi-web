"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const C_STATES = ["idle", "recording", "processing", "done", "handsfree"] as const;
const C_LABEL: Record<string, string> = {
  idle: "Idle",
  recording: "Recording",
  processing: "Processing",
  done: "Done",
  handsfree: "Hands-free",
};

export function FloatingChip() {
  const [cstate, setCstate] = useState<string>("idle");
  const [auto, setAuto] = useState(true);
  const arenaRef = useRef<HTMLDivElement>(null);
  const chipRef = useRef<HTMLDivElement>(null);
  const idx = useRef(0);

  useEffect(() => {
    if (!auto) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval> | null = null;
    const io = new IntersectionObserver(
      (es) => {
        if (es[0].isIntersecting && !timer) {
          timer = setInterval(() => {
            idx.current = (idx.current + 1) % C_STATES.length;
            setCstate(C_STATES[idx.current]);
          }, 2400);
        } else if (!es[0].isIntersecting && timer) {
          clearInterval(timer);
          timer = null;
        }
      },
      { threshold: 0.3 },
    );
    if (arenaRef.current) io.observe(arenaRef.current);
    return () => {
      if (timer) clearInterval(timer);
      io.disconnect();
    };
  }, [auto]);

  // drag
  useEffect(() => {
    const chip = chipRef.current,
      arena = arenaRef.current;
    if (!chip || !arena) return;
    let dragging = false,
      ox = 0,
      oy = 0;
    const down = (e: PointerEvent) => {
      dragging = true;
      chip.setPointerCapture(e.pointerId);
      const r = chip.getBoundingClientRect();
      ox = e.clientX - r.left;
      oy = e.clientY - r.top;
      chip.style.transition = "none";
      setAuto(false);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const a = arena.getBoundingClientRect();
      let x = e.clientX - a.left - ox + chip.offsetWidth / 2;
      let y = e.clientY - a.top - oy + chip.offsetHeight / 2;
      x = Math.max(chip.offsetWidth / 2 + 6, Math.min(a.width - chip.offsetWidth / 2 - 6, x));
      y = Math.max(chip.offsetHeight / 2 + 6, Math.min(a.height - chip.offsetHeight / 2 - 6, y));
      chip.style.left = x + "px";
      chip.style.top = y + "px";
    };
    const up = () => {
      dragging = false;
      chip.style.transition = "";
    };
    chip.addEventListener("pointerdown", down);
    chip.addEventListener("pointermove", move);
    chip.addEventListener("pointerup", up);
    return () => {
      chip.removeEventListener("pointerdown", down);
      chip.removeEventListener("pointermove", move);
      chip.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <>
      <div
        ref={arenaRef}
        className="relative h-[360px] overflow-hidden rounded-[26px] border border-[var(--hair-strong)] bg-[radial-gradient(100%_120%_at_50%_120%,oklch(22%_0.05_290),oklch(11%_0.03_278))]"
      >
        <span className="absolute left-1/2 top-[18px] -translate-x-1/2 text-[12.5px] text-[var(--cream-faint)]">
          drag me anywhere in this box
        </span>
        <div ref={chipRef} className="vf-chip" data-cstate={cstate}>
          <span className="side left">⟲</span>
          <span className="core">
            <span className="hfdot" />
            <Image src="/verba-dark.png" alt="" width={17} height={17} />
            <span className="cwave">
              <i /><i /><i /><i /><i /><i /><i />
            </span>
            <span className="ccheck">✓</span>
            <span className="clabel">{cstate === "handsfree" ? "HANDS FREE" : "Done"}</span>
          </span>
          <span className="side right">⚙</span>
        </div>
        <span className="absolute bottom-2.5 right-4 text-[11px] text-[var(--cream-faint)]">
          persists its position across launches
        </span>
      </div>
      <div className="mt-7 flex flex-wrap justify-center gap-2">
        {C_STATES.map((s) => (
          <button
            key={s}
            onClick={() => {
              setAuto(false);
              setCstate(s);
            }}
            className={`cursor-pointer rounded-full border px-3 py-[7px] text-[12px] transition-colors ${
              cstate === s
                ? "border-[var(--violet)] bg-[var(--violet)] text-white"
                : "border-[var(--hair-strong)] bg-[oklch(18%_0.03_280_/_0.7)] text-[var(--cream-soft)] hover:text-[var(--cream)]"
            }`}
          >
            {C_LABEL[s]}
          </button>
        ))}
      </div>
    </>
  );
}
