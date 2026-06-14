"use client";

import { useEffect, useRef, useState } from "react";

const EMAIL = "example@gmail.com";
const CHAR_SPEED = 48;
const HOLD_MS = 1600;
const RESET_MS = 700;

export function MailComposeWindow() {
  const [phase, setPhase] = useState<"typing" | "done" | "reset">("typing");
  const [charIdx, setCharIdx] = useState(0);
  const [blink, setBlink] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout>>(null);

  useEffect(() => {
    const t = setInterval(() => setBlink((b) => !b), 520);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (phase === "typing") {
      if (charIdx < EMAIL.length) {
        timer.current = setTimeout(() => setCharIdx((c) => c + 1), CHAR_SPEED);
      } else {
        timer.current = setTimeout(() => setPhase("done"), 200);
      }
    } else if (phase === "done") {
      timer.current = setTimeout(() => setPhase("reset"), HOLD_MS);
    } else {
      timer.current = setTimeout(() => {
        setCharIdx(0);
        setPhase("typing");
      }, RESET_MS);
    }
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [phase, charIdx]);

  const done = phase === "done";
  const displayed = EMAIL.slice(0, charIdx);

  return (
    <div
      className="overflow-hidden rounded-[20px]"
      style={{
        background: "#f2f0eb",
        boxShadow: "0 60px 120px -30px rgba(0,0,0,0.60), 0 0 0 1px rgba(0,0,0,0.13)",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif",
      }}
    >
      {/* title bar */}
      <div
        className="flex items-center gap-[6px] border-b border-black/[0.08] px-4 py-[13px]"
        style={{ background: "#eae8e3" }}
      >
        <div className="h-[12px] w-[12px] rounded-full bg-[#ff5f57]" />
        <div className="h-[12px] w-[12px] rounded-full bg-[#febc2e]" />
        <div className="h-[12px] w-[12px] rounded-full bg-[#28c840]" />
        <span className="ml-3 text-[13px] font-medium text-[#1a1a1a]">New Message</span>
      </div>

      {/* To field — highlighted on done */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          padding: "14px 20px",
          borderBottom: `1px solid ${done ? "rgba(124,74,237,0.45)" : "rgba(0,0,0,0.07)"}`,
          boxShadow: done
            ? "0 0 0 3px rgba(124,74,237,0.13), inset 0 0 0 1px rgba(124,74,237,0.28)"
            : "none",
          background: done ? "rgba(124,74,237,0.04)" : "transparent",
          transition: "box-shadow 0.3s ease, border-color 0.3s ease, background 0.3s ease",
        }}
      >
        <span style={{ width: 40, textAlign: "right", fontSize: 13, color: "#999", flexShrink: 0 }}>To</span>
        <span style={{ flex: 1, fontSize: 14, fontWeight: 600, color: "#1a1a1a", letterSpacing: "-0.01em" }}>
          {displayed}
          {phase === "typing" && charIdx <= EMAIL.length && (
            <span
              style={{
                display: "inline-block",
                width: 2,
                height: "1em",
                background: "#7C4AED",
                borderRadius: 1,
                verticalAlign: "middle",
                marginLeft: 1,
                opacity: blink ? 1 : 0,
                transition: "opacity 0.1s",
              }}
            />
          )}
        </span>
        {done && (
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: "#7C4AED",
              background: "rgba(124,74,237,0.1)",
              border: "1px solid rgba(124,74,237,0.22)",
              borderRadius: 20,
              padding: "2px 10px",
              letterSpacing: "0.01em",
              animation: "vfMailBadge 0.25s cubic-bezier(0.34,1.5,0.64,1) both",
            }}
          >
            ✓ injected
          </span>
        )}
      </div>

      {/* Subject */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          padding: "14px 20px",
          borderBottom: "1px solid rgba(0,0,0,0.07)",
        }}
      >
        <span style={{ width: 40, textAlign: "right", fontSize: 13, color: "#999", flexShrink: 0 }}>Subject</span>
        <span style={{ flex: 1, fontSize: 13.5, color: "#444" }}>v0.6 release — quick review before 3pm?</span>
      </div>

      {/* Body */}
      <div style={{ minHeight: 120, padding: "16px 20px 16px 76px" }}>
        <p style={{ fontSize: 14, lineHeight: 1.65, color: "#333", whiteSpace: "pre-line", margin: 0 }}>
          {`Hey,\n\nAttaching the pricing slide for the demo. Can you take a look before 3pm?\n\nThanks`}
        </p>
      </div>

      {/* Footer */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 14px",
          borderTop: "1px solid rgba(0,0,0,0.08)",
          background: "#eae8e3",
        }}
      >
        <button
          style={{
            background: "#1a1a1a",
            color: "#fff",
            border: "none",
            borderRadius: 9,
            padding: "7px 18px",
            fontSize: 13,
            fontWeight: 600,
            cursor: "default",
            boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
          }}
        >
          Send
        </button>
        <span style={{ fontSize: 11.5, color: "#999" }}>Saved as draft</span>
      </div>

      <style>{`
        @keyframes vfMailBadge {
          from { opacity: 0; transform: scale(0.8) translateY(2px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
}
