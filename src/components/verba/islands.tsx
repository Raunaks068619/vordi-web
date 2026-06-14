"use client";

import { useEffect, useRef, useState } from "react";

const MARK = (
  <span className="mark">
    <i /><i /><i /><i /><i />
  </span>
);
const WAVE = (
  <span className="wave">
    <i /><i /><i /><i /><i />
  </span>
);
const DOTS = (
  <span className="dots">
    <i /><i /><i />
  </span>
);
const CHECK = (
  <span className="check">
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
      <path d="M3 8l3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

const LABELS: Record<string, string> = {
  idle: "Ready",
  listening: "Listening",
  thinking: "Thinking",
  done: "Done",
  handsfree: "Hands free",
  error: "Permissions",
};

/* ---------- hero notch: types text, anchored at top of the mock ---------- */
const LINES = [
  "Ship the release notes and the notarized DMG by Friday.",
  "Refactor HotKeyListener to fall back to Right Option when fn is owned by macOS.",
  "Tell the team the demo moved to Friday 3pm, deck is in the usual folder.",
];

export function HeroNotch() {
  const [state, setState] = useState("idle");
  const [typed, setTyped] = useState("");

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setTyped(LINES[0]);
      return;
    }
    let li = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const wait = (ms: number) => new Promise<void>((r) => timers.push(setTimeout(r, ms)));
    let alive = true;

    const typeLine = (text: string) =>
      new Promise<void>((resolve) => {
        let i = 0;
        const tick = () => {
          if (!alive) return;
          if (i <= text.length) {
            setTyped(text.slice(0, i));
            i += Math.random() < 0.25 ? 2 : 1;
            timers.push(setTimeout(tick, 26 + Math.random() * 38));
          } else resolve();
        };
        tick();
      });

    (async function loop() {
      while (alive) {
        setState("listening");
        await typeLine(LINES[li % LINES.length]);
        if (!alive) return;
        setState("thinking");
        await wait(1100);
        if (!alive) return;
        setState("done");
        await wait(1400);
        if (!alive) return;
        setState("idle");
        li++;
        await wait(1600);
      }
    })();

    return () => {
      alive = false;
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div className="relative w-full">
      {/* mac screen mock */}
      <div className="relative overflow-hidden rounded-[22px] border border-[var(--hair-strong)] bg-gradient-to-b from-[oklch(16%_0.02_280)] to-[oklch(12%_0.02_280)] shadow-[0_40px_120px_-40px_oklch(58%_0.2_290_/_0.5)]">
        {/* notch-anchored island */}
        <div
          className="vf-island z-10"
          data-state={state}
          style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", borderRadius: "0 0 18px 18px", height: 32 }}
        >
          {MARK}
          <span className="label">{LABELS[state]}</span>
          {WAVE}
          {DOTS}
          {CHECK}
        </div>
        <div className="flex h-[30px] items-center gap-[7px] border-b border-[var(--hair)] px-3.5">
          <i className="h-[11px] w-[11px] rounded-full bg-[oklch(30%_0.02_280)]" />
          <i className="h-[11px] w-[11px] rounded-full bg-[oklch(30%_0.02_280)]" />
          <i className="h-[11px] w-[11px] rounded-full bg-[oklch(30%_0.02_280)]" />
        </div>
        <div className="px-[clamp(20px,4vw,44px)] py-[clamp(28px,5vw,52px)]">
          <div className="min-h-[3.2em] max-w-[38ch] text-[clamp(16px,2.2vw,22px)] leading-[1.6]">
            {typed}
            <span className="vf-blink ml-px inline-block h-[1.1em] w-0.5 translate-y-0.5 bg-[var(--cyan)] align-text-bottom" />
          </div>
          <div className="mt-5 flex items-center gap-3 text-[13px] text-[var(--cream-faint)]">
            <span className="rounded-[7px] border border-b-[3px] border-[oklch(64%_0.17_52)] bg-[var(--orange)] px-2.5 py-1 font-mono text-[12px] font-bold text-[oklch(20%_0.03_278)]">
              fn
            </span>
            <span>held down anywhere on macOS, right now</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- island showcase: chips + auto-cycle + expanded panel ---------- */
const STATES = ["idle", "listening", "thinking", "done", "handsfree", "error", "expanded"] as const;
const CHIP_LABEL: Record<string, string> = {
  idle: "Ready",
  listening: "Listening",
  thinking: "Thinking",
  done: "Done",
  handsfree: "Hands-free",
  error: "Error",
  expanded: "Expanded",
};

export function IslandShowcase() {
  const [state, setState] = useState<string>("idle");
  const [auto, setAuto] = useState(true);
  const boxRef = useRef<HTMLDivElement>(null);
  const idx = useRef(0);

  useEffect(() => {
    if (!auto) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    let timer: ReturnType<typeof setInterval> | null = null;
    const io = new IntersectionObserver(
      (es) => {
        if (es[0].isIntersecting && !timer) {
          timer = setInterval(() => {
            idx.current = (idx.current + 1) % STATES.length;
            setState(STATES[idx.current]);
          }, 2600);
        } else if (!es[0].isIntersecting && timer) {
          clearInterval(timer);
          timer = null;
        }
      },
      { threshold: 0.3 },
    );
    if (boxRef.current) io.observe(boxRef.current);
    return () => {
      if (timer) clearInterval(timer);
      io.disconnect();
    };
  }, [auto]);

  const pick = (s: string) => {
    setAuto(false);
    setState(s);
  };

  const expanded = state === "expanded";
  const pillState = expanded ? "listening" : state;

  return (
    <div
      ref={boxRef}
      className="relative grid min-h-[500px] place-content-center justify-items-center overflow-hidden rounded-[26px] border border-[var(--hair-strong)] bg-[radial-gradient(120%_100%_at_50%_0%,oklch(20%_0.04_280),oklch(11%_0.03_278))] px-5 pb-[92px] pt-14 shadow-[inset_0_1px_0_oklch(100%_0_0_/_0.05)]"
    >
      <div
        className={`vf-island ${expanded ? "expanded" : ""}`}
        data-state={pillState}
        style={{ transform: expanded ? "scale(1.04)" : "scale(1.5)", transition: "transform 0.45s cubic-bezier(0.34,1.32,0.52,1), width 0.55s cubic-bezier(0.34,1.32,0.52,1), border-radius 0.55s cubic-bezier(0.34,1.32,0.52,1), box-shadow 0.5s ease" }}
      >
        {expanded ? (
          <>
            <div className="flex items-center gap-2.5 border-b border-[oklch(100%_0_0_/_0.07)] px-3.5 py-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--blue)] shadow-[0_0_8px_var(--blue)]" />
              <span className="text-[11px] font-semibold text-[oklch(86%_0.05_248)]">Listening</span>
              <span className="ml-auto">{WAVE}</span>
            </div>
            <div className="grid gap-1.5 p-2.5">
              {[
                ["✓", "Ship the release notes by Friday", "2m", "var(--success)"],
                ["✓", "Refactor HotKeyListener fallback", "14m", "var(--success)"],
                ["○", "(no transcript)", "1h", "var(--cream-faint)"],
              ].map(([ic, txt, tm, col], i) => (
                <div key={i} className="flex items-center gap-2 rounded-[7px] border border-[oklch(100%_0_0_/_0.05)] bg-[oklch(100%_0_0_/_0.035)] px-2.5 py-1.5">
                  <span className="text-[10px]" style={{ color: col as string }}>{ic}</span>
                  <span className="flex-1 truncate text-[11px] text-[oklch(80%_0_0_/_0.7)]">{txt}</span>
                  <span className="text-[9px] text-[oklch(60%_0_0_/_0.6)]">{tm}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-1.5 p-2">
              <i className="h-1 w-1 rounded-full bg-[oklch(100%_0_0_/_0.66)]" />
              <i className="h-1 w-1 rounded-full bg-[oklch(100%_0_0_/_0.16)]" />
              <i className="h-1 w-1 rounded-full bg-[oklch(100%_0_0_/_0.16)]" />
              <i className="h-1 w-1 rounded-full bg-[oklch(100%_0_0_/_0.16)]" />
            </div>
          </>
        ) : (
          <>
            {MARK}
            <span className="label">{LABELS[state]}</span>
            {WAVE}
            {DOTS}
            {CHECK}
          </>
        )}
      </div>

      <div className="absolute bottom-4 left-1/2 z-[4] flex max-w-[94%] -translate-x-1/2 flex-wrap justify-center gap-[7px] rounded-2xl bg-[oklch(11%_0.03_278_/_0.72)] p-2 backdrop-blur-md">
        {STATES.map((s) => (
          <button
            key={s}
            onClick={() => pick(s)}
            className={`cursor-pointer rounded-full border px-3 py-[7px] text-[12px] transition-colors ${
              state === s
                ? "border-[var(--violet)] bg-[var(--violet)] text-white"
                : "border-[var(--hair-strong)] bg-[oklch(18%_0.03_280_/_0.7)] text-[var(--cream-soft)] hover:text-[var(--cream)]"
            }`}
          >
            {CHIP_LABEL[s]}
          </button>
        ))}
      </div>
    </div>
  );
}
