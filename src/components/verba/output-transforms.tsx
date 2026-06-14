"use client";

import { useEffect, useRef, useState } from "react";

const TABS = ["Verbatim", "Clean", "Hinglish", "English"];
const OUTS = [
  "uh so basically bata dena team ko ki demo kal hoga umm and everyone join on time",
  "Tell the team the demo is tomorrow, and everyone should join on time.",
  "Team ko bata dena ki demo kal hoga, aur sab time pe join kar lena.",
  "Please inform the team that the demo is tomorrow, and everyone should join on time.",
];

export function OutputTransforms() {
  const [active, setActive] = useState(0);
  const [out, setOut] = useState("");
  const [auto, setAuto] = useState(true);
  const wrapRef = useRef<HTMLDivElement>(null);
  const typer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cur = useRef(0);

  const setTab = (i: number, user?: boolean) => {
    cur.current = i;
    setActive(i);
    if (user) setAuto(false);
    if (typer.current) clearTimeout(typer.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOut(OUTS[i]);
      return;
    }
    let k = 0;
    const text = OUTS[i];
    const tick = () => {
      if (k <= text.length) {
        setOut(text.slice(0, k));
        k += 2;
        typer.current = setTimeout(tick, 14);
      }
    };
    tick();
  };

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => {
        if (es[0].isIntersecting) {
          setTab(0);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    if (wrapRef.current) io.observe(wrapRef.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setTab((cur.current + 1) % 4), 4000);
    return () => clearInterval(t);
  }, [auto]);

  return (
    <div ref={wrapRef} className="overflow-hidden rounded-[18px] border border-[var(--hair-strong)] bg-[oklch(9%_0.012_70)] shadow-[0_40px_100px_-50px_oklch(58%_0.2_290_/_0.5)]">
      <div className="flex h-[30px] items-center gap-[7px] border-b border-[var(--hair)] px-3.5">
        <i className="h-2.5 w-2.5 rounded-full bg-[oklch(28%_0.01_70)]" />
        <i className="h-2.5 w-2.5 rounded-full bg-[oklch(28%_0.01_70)]" />
        <i className="h-2.5 w-2.5 rounded-full bg-[oklch(28%_0.01_70)]" />
        <span className="ml-2 text-[11px] text-[var(--cream-faint)]">Verba · Output mode</span>
      </div>
      <div className="grid gap-3.5 bg-[oklch(8%_0.012_70)] p-[18px]">
        <div className="flex flex-wrap gap-1.5">
          {TABS.map((t, i) => (
            <button
              key={t}
              onClick={() => setTab(i, true)}
              className={`cursor-pointer rounded-[9px] border px-3.5 py-2 text-[13px] transition-colors ${
                active === i
                  ? "border-[var(--violet)] bg-[oklch(17%_0.02_280)] text-[var(--cream)]"
                  : "border-[var(--hair)] text-[var(--cream-soft)] hover:text-[var(--cream)]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="border-b border-[var(--hair)] pb-3.5 font-mono text-[12.5px] leading-[1.7] text-[var(--cream-faint)]">
          <b className="text-[var(--cream-soft)]">Heard:</b> uh so basically bata dena team ko ki demo kal hoga umm and everyone join on time
        </div>
        <div className="min-h-[3em] text-[clamp(16px,1.9vw,21px)] leading-[1.55] tracking-[-0.01em]">
          {out}
          <span className="vf-blink ml-px inline-block h-[1.05em] w-0.5 translate-y-0.5 bg-[var(--violet-lite)] align-text-bottom" />
        </div>
      </div>
    </div>
  );
}
