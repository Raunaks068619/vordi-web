"use client";

import { useRef, useState, type ReactNode } from "react";

const BREW = "brew install --cask raunaks068619/voiceflow/verba";

export function CopyBrew({ className = "" }: { className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(BREW);
        } catch {}
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className={`inline-flex cursor-pointer items-center gap-3 rounded-full border border-[var(--hair-strong)] bg-[oklch(20%_0.03_280_/_0.4)] px-5 py-3.5 font-mono text-[13.5px] text-[var(--cream-soft)] backdrop-blur transition-colors hover:border-[var(--violet-lite)] hover:text-[var(--cream)] ${className}`}
    >
      $ brew install verba
      {copied && <span className="font-sans text-[12px] font-semibold text-[var(--success)]">copied</span>}
    </button>
  );
}

/** Magnetic button — componentry magnetic-dock feel, ported to a wrapper. */
export function Magnetic({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className={`inline-block ${className}`}
      style={{ transition: "transform 0.3s cubic-bezier(0.16,1,0.3,1)" }}
      onPointerMove={(e) => {
        if (matchMedia("(pointer:coarse)").matches) return;
        const el = ref.current!;
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        el.style.transform = `translate(${x * 0.22}px, ${y * 0.22}px)`;
      }}
      onPointerLeave={() => {
        if (ref.current) ref.current.style.transform = "";
      }}
    >
      {children}
    </div>
  );
}
