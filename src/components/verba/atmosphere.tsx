"use client";

import { useEffect, useRef } from "react";

export function Atmosphere() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const cx = cv.getContext("2d")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, dpr = 1, raf = 0, t0 = 0;
    let stars: { x: number; y: number; z: number; r: number; tw: number; hue: number }[] = [];
    let mx = 0, my = 0, tmx = 0, tmy = 0;

    const init = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = cv.width = innerWidth * dpr;
      H = cv.height = innerHeight * dpr;
      cv.style.width = innerWidth + "px";
      cv.style.height = innerHeight + "px";
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(200, Math.floor((innerWidth * innerHeight) / 9000));
      stars = Array.from({ length: n }, (_, i) => ({
        x: ((i * 0.7548776662) % 1) * innerWidth,
        y: ((i * 0.5698402909) % 1) * innerHeight,
        z: 0.3 + ((i * 0.123) % 1) * 0.7,
        r: 0.4 + ((i * 0.318) % 1) * 1.3,
        tw: (i * 0.41) % (Math.PI * 2),
        hue: i % 7 === 0 ? 295 : i % 5 === 0 ? 248 : 280,
      }));
    };
    const draw = (ts: number) => {
      const t = (ts - t0) / 1000;
      mx += (tmx - mx) * 0.05;
      my += (tmy - my) * 0.05;
      cx.clearRect(0, 0, innerWidth, innerHeight);
      for (const s of stars) {
        const tw = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 1.1 + s.tw));
        const px = s.x + mx * s.z * 26,
          py = s.y + my * s.z * 26;
        cx.beginPath();
        cx.fillStyle = `oklch(${85 + s.z * 10}% ${s.hue === 280 ? 0.02 : 0.14} ${s.hue} / ${tw * s.z * 0.85})`;
        cx.arc(px, py, s.r * s.z, 0, 7);
        cx.fill();
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    };
    init();
    raf = requestAnimationFrame((ts) => { t0 = ts; draw(ts); });
    const onResize = () => init();
    const onMove = (e: PointerEvent) => {
      tmx = (e.clientX / innerWidth - 0.5) * 2;
      tmy = (e.clientY / innerHeight - 0.5) * 2;
    };
    addEventListener("resize", onResize);
    addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", onResize);
      removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <>
      <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0" />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(60% 50% at 52% 6%, oklch(40% 0.16 268 / 0.4), transparent 70%), radial-gradient(70% 60% at 50% 112%, oklch(56% 0.22 290 / 0.45), transparent 72%), radial-gradient(40% 40% at 88% 36%, oklch(48% 0.18 330 / 0.18), transparent 70%)",
        }}
      />
    </>
  );
}
