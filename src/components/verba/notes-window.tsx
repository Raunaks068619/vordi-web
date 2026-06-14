"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Sidebar, PenLine, Search, Sparkles, CaseSensitive, X, Plus, Maximize2, Mic } from "lucide-react";

/* notes that appear one after another, simulating voice dictation */
const NOTES = [
  {
    title: "Release notes — v0.6",
    color: "#7C4AED",
    lines: [
      "Memory is now scoped to Verba's own transcriptions only.",
      "The agent-sync importer is parked until v0.7.",
      "Notarised DMG ships Friday. Review pricing slide before the demo at 3pm.",
      "",
      "Known issue: HotKeyListener falls back to Right Option when fn is reserved by macOS. Patch in next build.",
    ],
  },
  {
    title: "Standup — Friday",
    color: "#0E8FFF",
    lines: [
      "Demo moved to 3pm. Deck is in the shared folder.",
      "Review the pricing slide before the call.",
      "",
      "Action items:",
      "• Finish notarised build by EOD",
      "• Share changelog in #releases",
      "• Follow up with Priya on the memory spec",
    ],
  },
  {
    title: "Ideas — memory UI",
    color: "#47DD8A",
    lines: [
      "Knowledge graph should be the hero on the dashboard.",
      "Nodes glow on hover and surface recent context cards.",
      "",
      "Ask Memory: hybrid retrieval + cited sources.",
      "Route to local LLM if Ollama is running, else Claude API.",
    ],
  },
];

const CHAR_SPEED = 22; // ms per character
const PAUSE_BETWEEN = 1800; // ms between notes

function useCyclingTyper() {
  const [noteIdx, setNoteIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [phase, setPhase] = useState<"typing" | "pause">("typing");
  const raf = useRef<ReturnType<typeof setTimeout>>(null);

  const note = NOTES[noteIdx];
  const fullText = note.lines.join("\n");

  useEffect(() => {
    if (phase === "typing") {
      if (charIdx < fullText.length) {
        raf.current = setTimeout(() => setCharIdx((c) => c + 1), CHAR_SPEED);
      } else {
        raf.current = setTimeout(() => setPhase("pause"), PAUSE_BETWEEN);
      }
    } else {
      // reset and move to next note
      raf.current = setTimeout(() => {
        setCharIdx(0);
        setNoteIdx((i) => (i + 1) % NOTES.length);
        setPhase("typing");
      }, 600);
    }
    return () => { if (raf.current) clearTimeout(raf.current); };
  }, [charIdx, phase, fullText.length]);

  return { note, displayed: fullText.slice(0, charIdx), typing: phase === "typing" };
}

export function NotesWindow() {
  const { note, displayed, typing } = useCyclingTyper();
  const [blink, setBlink] = useState(true);

  // cursor blink
  useEffect(() => {
    const t = setInterval(() => setBlink((b) => !b), 520);
    return () => clearInterval(t);
  }, []);

  const lines = displayed.split("\n");

  return (
    <div
      className="relative overflow-hidden rounded-[20px] shadow-[0_60px_120px_-30px_rgba(0,0,0,0.65),0_0_0_1px_rgba(0,0,0,0.14)]"
      style={{ background: "#f2f0eb", fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif" }}
    >
      {/* traffic lights + tab bar */}
      <div className="flex items-center gap-0 border-b border-black/[0.07]" style={{ background: "#eae8e3" }}>
        {/* traffic lights */}
        <div className="flex items-center gap-[6px] px-4 py-3.5">
          <div className="h-[12px] w-[12px] rounded-full bg-[#ff5f57]" />
          <div className="h-[12px] w-[12px] rounded-full bg-[#febc2e]" />
          <div className="h-[12px] w-[12px] rounded-full bg-[#28c840]" />
        </div>

        {/* tabs */}
        <div className="flex flex-1 items-center overflow-hidden">
          {/* active tab */}
          <div
            className="flex min-w-0 max-w-[200px] flex-none items-center gap-2 rounded-t-[9px] px-3 py-2 text-[13px]"
            style={{ background: "#f2f0eb", borderTop: "1px solid rgba(0,0,0,0.08)", borderLeft: "1px solid rgba(0,0,0,0.08)", borderRight: "1px solid rgba(0,0,0,0.08)", marginBottom: -1 }}
          >
            <Image src="/verba-dark.png" alt="Verba" width={14} height={14} className="flex-none rounded-[3px]" style={{ filter: "invert(1)" }} />
            <span className="truncate font-medium text-[#1a1a1a]">{note.title}</span>
            <X size={11} className="ml-auto flex-none text-[#888] hover:text-[#333]" />
          </div>
          <button className="ml-1 flex h-6 w-6 items-center justify-center rounded-md text-[#888] hover:bg-black/[0.06] hover:text-[#333]">
            <Plus size={13} />
          </button>
        </div>

        {/* window controls right */}
        <div className="flex items-center gap-1 px-3">
          <button className="flex h-6 w-6 items-center justify-center rounded-md text-[#888] hover:bg-black/[0.06]">
            <Maximize2 size={12} />
          </button>
          <button className="flex h-6 w-6 items-center justify-center rounded-md text-[#888] hover:bg-black/[0.06]">
            <X size={12} />
          </button>
        </div>
      </div>

      {/* body: sidebar + editor */}
      <div className="flex" style={{ minHeight: 320 }}>
        {/* icon sidebar */}
        <div className="flex w-[44px] flex-col items-center gap-1 border-r border-black/[0.07] py-3" style={{ background: "#eae8e3" }}>
          {[
            { Icon: Sidebar, active: false },
            { Icon: PenLine, active: true },
            { Icon: Search, active: false },
            { Icon: Sparkles, active: false },
          ].map(({ Icon, active }, i) => (
            <button
              key={i}
              className="flex h-8 w-8 items-center justify-center rounded-[8px] transition-colors"
              style={{ background: active ? "rgba(0,0,0,0.09)" : "transparent", color: active ? "#1a1a1a" : "#888" }}
            >
              <Icon size={15} />
            </button>
          ))}
          <button className="mt-auto flex h-8 w-8 items-center justify-center rounded-[8px] text-[#888]">
            <CaseSensitive size={15} />
          </button>
        </div>

        {/* editor area */}
        <div className="flex-1 overflow-hidden px-5 py-5">
          {/* dictation status pill */}
          <div
            className="mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11.5px] font-medium"
            style={{
              background: typing ? "rgba(124,74,237,0.1)" : "rgba(0,0,0,0.05)",
              color: typing ? "#7C4AED" : "#888",
              border: `1px solid ${typing ? "rgba(124,74,237,0.2)" : "rgba(0,0,0,0.08)"}`,
            }}
          >
            <Mic size={11} style={{ color: typing ? note.color : "#aaa" }} />
            {typing ? "Listening…" : "Done"}
            {typing && (
              <span className="flex gap-[3px]">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="inline-block h-[5px] w-[2px] rounded-full"
                    style={{
                      background: note.color,
                      animation: `vf-wave 0.7s ease-in-out ${i * 0.1}s infinite`,
                    }}
                  />
                ))}
              </span>
            )}
          </div>

          {/* typed text */}
          <div className="space-y-1 text-[15px] leading-[1.65] text-[#1a1a1a]">
            {lines.map((line, i) => {
              const isLast = i === lines.length - 1;
              if (!line) return <div key={i} className="h-3" />;
              return (
                <p key={i}>
                  {line}
                  {isLast && (
                    <span
                      className="ml-[1px] inline-block w-[2px] rounded-sm align-middle"
                      style={{
                        height: "1.1em",
                        background: note.color,
                        opacity: blink ? 1 : 0,
                        transition: "opacity 0.1s",
                      }}
                    />
                  )}
                </p>
              );
            })}
          </div>
        </div>
      </div>

      {/* footer toolbar */}
      <div
        className="flex items-center justify-between border-t border-black/[0.07] px-4 py-3"
        style={{ background: "#eae8e3" }}
      >
        <div className="flex items-center gap-2 text-[12px] text-[#888]">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ background: note.color, boxShadow: `0 0 8px ${note.color}` }}
          />
          <span>{note.title}</span>
        </div>
        <button
          className="flex items-center gap-1.5 rounded-[10px] px-3.5 py-2 text-[13px] font-semibold text-white shadow-sm transition-transform active:scale-95"
          style={{ background: "#1a1a1a" }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
          Copy
        </button>
      </div>
    </div>
  );
}
