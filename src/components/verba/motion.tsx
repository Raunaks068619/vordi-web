"use client";

import { motion } from "framer-motion";
import { Children, useEffect, useRef, useState, type ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "span" | "section" | "h2" | "h3" | "p";
}) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </MotionTag>
  );
}

/** Scroll-driven count-up; robust against IntersectionObserver throttling. */
export function CountUp({
  to,
  suffix = "",
  decimals,
  className,
}: {
  to: number;
  suffix?: string;
  decimals?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);
  const done = useRef(false);
  const dec = decimals ?? (to % 1 !== 0 ? 1 : 0);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const run = () => {
      if (done.current || !ref.current) return;
      const vh = innerHeight || document.documentElement.clientHeight || 800;
      const r = ref.current.getBoundingClientRect();
      if (r.top < vh * 0.92 && r.bottom > 0) {
        done.current = true;
        if (reduced) { setVal(to); return; }
        let t0: number | null = null;
        const step = (ts: number) => {
          if (t0 === null) t0 = ts;
          const p = Math.min(1, (ts - t0) / 1300);
          setVal(to * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        removeEventListener("scroll", run);
      }
    };
    addEventListener("scroll", run, { passive: true });
    addEventListener("resize", run, { passive: true });
    run();
    return () => {
      removeEventListener("scroll", run);
      removeEventListener("resize", run);
    };
  }, [to]);

  return (
    <span ref={ref} className={className}>
      {val.toFixed(dec)}
      {suffix}
    </span>
  );
}

/** Line-by-line hero rise on mount (hero is always above the fold). */
export function HeroLines({ children }: { children: ReactNode }) {
  const lines = Children.toArray(children);

  return (
    <span className="block">
      {lines.map((ln, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className="block"
            initial={{ y: "115%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.05, ease: EASE, delay: 0.15 + i * 0.09 }}
          >
            {ln}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
