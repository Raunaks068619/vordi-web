import Image from "next/image";
import { AnimatedGradient } from "@/components/ui/animated-gradient";
import { LetterCascade } from "@/components/ui/letter-cascade";
import { SplitFlapDisplay } from "@/components/ui/split-flap-display";
import { CircuitBoard } from "@/components/ui/circuit-board";
import { GithubCalendar } from "@/components/ui/github-calendar";
import { Mic, Waypoints, Sparkles, Wand2, SquareTerminal, AppWindow, Code2, Globe, Hash } from "lucide-react";

import { Atmosphere } from "@/components/verba/atmosphere";
import { IslandShowcase } from "@/components/verba/islands";
import { MacbookScene } from "@/components/verba/macbook-scene";
import { FloatingChip } from "@/components/verba/floating-chip";
import { OutputTransforms } from "@/components/verba/output-transforms";
import { ObsidianGraph } from "@/components/verba/obsidian-graph";
import { AppMarquee } from "@/components/verba/app-marquee";
import { NotesWindow } from "@/components/verba/notes-window";
import { MailComposeWindow } from "@/components/verba/mail-compose";
import { Reveal, CountUp, HeroLines } from "@/components/verba/motion";
import { CopyBrew, Magnetic } from "@/components/verba/cta";

const RELEASE = "https://github.com/Raunaks068619/Verba/releases/latest";
const REPO = "https://github.com/Raunaks068619/Verba";
const SHELL = "mx-auto w-[min(1200px,100%-clamp(36px,8vw,120px))]";

function Kicker({ children, center }: { children: React.ReactNode; center?: boolean }) {
  return (
    <div className={`mb-5 inline-flex items-center gap-2.5 text-[12.5px] uppercase tracking-[0.12em] text-[var(--cream-faint)] ${center ? "justify-center" : ""}`}>
      <span className="h-px w-5 bg-[var(--violet-lite)]" />
      {children}
    </div>
  );
}

function Em({ children }: { children: React.ReactNode }) {
  return <span className="serif-em text-[var(--violet-lite)]">{children}</span>;
}

const FEATURES: [string, React.ReactNode][] = [
  ["Core dictation", <><b className="font-semibold text-[var(--cream)]">Push-to-talk with fn</b> (Right Option fallback), global hotkey capture system-wide, keystroke injection into any focused field, microphone probing and health checks.</>],
  ["Transcription", <><b className="font-semibold text-[var(--cream)]">Whisper via Groq</b> for fast English, OpenAI for multilingual and Hinglish, a streaming realtime path, local model support, and a hallucination guard that strips Whisper&apos;s known ghost phrases.</>],
  ["Transformer profiles", <><b className="font-semibold text-[var(--cream)]">LLM cleanup per workflow:</b> standard, Developer mode, Agentic developer mode for AI-coding prompts, Prompt Engineer mode, variable-name recognition, and a custom vocabulary that biases output toward your terms.</>],
  ["The Dynamic Island", <><b className="font-semibold text-[var(--cream)]">A morphing notch pill</b> with live waveform, thinking dots, done tick, hands-free pulse, error states, and a hover panel across transcriptions, notes, memory and stats.</>],
  ["Floating chip", <><b className="font-semibold text-[var(--cream)]">A draggable frosted-glass widget</b> that persists its position, with recording, processing, done, hands-free and contextual warning states.</>],
  ["Magic Words", <><b className="font-semibold text-[var(--cream)]">Spoken command aliases</b> with editable triggers, prefix matching, snippet expansion, and built-in app actions, all applied during cleanup.</>],
  ["Context capture", <><b className="font-semibold text-[var(--cream)]">Knows what you were doing:</b> frontmost app and window, selected text via Accessibility, optional window screenshot for context-aware cleanup. Privacy-gated, opt-in by default.</>],
  ["Memory", <><b className="font-semibold text-[var(--cream)]">Local knowledge graph + Ask Memory chat</b> over your transcripts: FTS5 search, on-device embeddings, hybrid retrieval with cited sources, local LLM routing via LM Studio or Ollama.</>],
  ["Run Log", <><b className="font-semibold text-[var(--cream)]">A local audit trail for every dictation:</b> audio, raw STT, prompts, final text, model, latency and errors, with playback.</>],
  ["Notes", <><b className="font-semibold text-[var(--cream)]">Rich-text notes workspace,</b> a detachable floating editor, and stored voice notes, all local.</>],
  ["Insights", <><b className="font-semibold text-[var(--cream)]">Usage dashboard:</b> lifetime stats, streaks, app breakdown, and an AI-inferred work profile.</>],
  ["Onboarding", <><b className="font-semibold text-[var(--cream)]">Guided permission flow</b> for Microphone, Accessibility and Input Monitoring, with runtime permission state tracking.</>],
  ["Open source", <><b className="font-semibold text-[var(--cream)]">MIT licensed.</b> Homebrew cask, DMG releases, and a signed-and-notarized release pipeline.</>],
];

const MAGIC: [string, string, string, boolean][] = [
  ['"git wip"', 'git add -A && git commit -m "wip" && git push', "terminal", true],
  ['"describe pods"', "kubectl describe pods", "k8s", true],
  ['"my address"', "Unit 4, Indiqube Mantri, Malad West, Mumbai 400064", "snippet", true],
  ['"open codex"', "Launches Codex, then pastes your prompt", "action", true],
  ['"todo"', "// TODO(raunak):", "code", false],
];

// App-usage breakdown — real iTunes CDN icons where available
const APP_USAGE: { name: string; count: number; words: number; img?: string; icon?: React.ReactNode; tint: string }[] = [
  { name: "Claude",        count: 165, words: 5044, img: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/2e/3a/d1/2e3ad179-9b94-5349-c0ac-a7cb14d60082/AppIcon-0-0-1x_U007epad-0-1-85-220.png/128x128bb.jpg", tint: "#cc785c" },
  { name: "Code",          count: 85,  words: 1448, img: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/cd/c7/95/cdc79529-1d99-9a6b-7bab-1202465a4aad/AppIcon-0-0-1x_U007epad-0-1-85-220.png/128x128bb.jpg", tint: "oklch(63% 0.19 248)" },
  { name: "Verba",         count: 40,  words: 451,  tint: "oklch(58% 0.2 295)" },
  { name: "Google Chrome", count: 25,  words: 366,  img: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/de/27/f4/de27f449-3f44-1c55-9b34-49a3f00e51d0/AppIcon-0-0-1x_U007epad-0-0-0-1-0-0-sRGB-0-85-220.png/128x128bb.jpg", tint: "oklch(65% 0.18 145)" },
  { name: "Slack",         count: 5,   words: 87,   img: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/4d/a0/1e/4da01e9f-525c-e211-efac-035ff02a5048/slack_icon_prod-0-0-1x_U007epad-0-1-sRGB-85-220.png/128x128bb.jpg", tint: "#4A154B" },
  { name: "Terminal",      count: 4,   words: 44,   icon: <SquareTerminal size={16} />, tint: "oklch(60% 0.01 280)" },
];

export default function Home() {
  return (
    <>
      <Atmosphere />

      {/* NAV */}
      <nav className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-[clamp(18px,4vw,52px)] py-3.5">
        <a href="#hero" className="flex items-center gap-2.5">
          <Image src="/verba-dark.png" alt="Verba" width={30} height={30} className="rounded-lg shadow-[0_4px_18px_oklch(58%_0.2_290_/_0.45)]" />
          <b className="serif-em text-[23px] text-[var(--cream)]">Verba</b>
        </a>
        <div className="hidden items-center gap-7 text-[14px] md:flex">
          <a href="#overlay" className="text-[var(--cream-soft)] transition-colors hover:text-[var(--cream)]">Overlay</a>
          <a href="#memory" className="text-[var(--cream-soft)] transition-colors hover:text-[var(--cream)]">Memory</a>
          <a href="#notes" className="text-[var(--cream-soft)] transition-colors hover:text-[var(--cream)]">Notes</a>
          <a href="#features" className="text-[var(--cream-soft)] transition-colors hover:text-[var(--cream)]">Features</a>
          <a href={REPO} className="text-[var(--cream-soft)] transition-colors hover:text-[var(--cream)]">GitHub</a>
        </div>
        <Magnetic>
          <a href={RELEASE} className="inline-flex items-center gap-2 rounded-full bg-[var(--cream)] px-5 py-2.5 text-[14px] font-semibold text-[oklch(9%_0.03_278)] transition-shadow hover:shadow-[0_12px_30px_-10px_oklch(58%_0.2_290_/_0.6)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--violet)]" /> Download
          </a>
        </Magnetic>
      </nav>

      {/* HERO */}
      <header id="hero" className="relative min-h-screen overflow-hidden">
        {/* componentry animated-gradient (Ghost preset), recolored to the Verba theme */}
        <div className="absolute inset-0">
          <AnimatedGradient config={{ preset: "Ghost", speed: 5 }} noise={{ opacity: 0.32 }} style={{ width: "100%", height: "100%" }} />
        </div>
        {/* recolor the grayscale ghost into violet → blue, keeping its smoky luminance */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "linear-gradient(135deg, #7a4fe0 0%, #3a2a9a 42%, #1f6cb0 100%)", mixBlendMode: "color", opacity: 0.92 }}
        />
        {/* veil: darkest behind the headline so the font reads */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(closest-side at 50% 40%, oklch(7% 0.03 278 / 0.6), oklch(7% 0.03 278 / 0.28) 62%, oklch(7% 0.03 278 / 0.72) 120%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3"
          style={{ background: "linear-gradient(to bottom, transparent, var(--background))" }}
        />
        <div className="relative z-10 mx-auto flex max-w-[1200px] flex-col items-center px-6 pb-24 pt-[15vh]">
          <div className="flex flex-col items-center px-2 text-center">
            <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[var(--hair-strong)] bg-[oklch(20%_0.03_280_/_0.4)] px-4 py-1.5 text-[13px] text-[var(--cream-soft)] backdrop-blur">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--cyan)] shadow-[0_0_10px_var(--cyan)]" />
              Free &amp; open source · Local-first · macOS 13+
            </div>
            <h1 className="max-w-[15ch] text-[clamp(46px,8.8vw,118px)] font-bold leading-[1.0] tracking-[-0.04em] text-[var(--cream)]">
              <HeroLines>
                <span>Voice to text</span>
                <span>that <Em>remembers.</Em></span>
              </HeroLines>
            </h1>
            <p className="mt-7 max-w-[52ch] text-[clamp(17px,1.7vw,21px)] leading-[1.55] text-[var(--cream-soft)]">
              Hold <span className="inline-block -translate-y-0.5 rounded-md bg-[var(--orange)] px-2 py-0.5 font-mono text-[0.8em] font-bold text-[oklch(9%_0.03_278)]">fn</span>, speak in any app, and get clean text. Then search and ask everything you&apos;ve ever said — a private, on-device memory no other dictation app gives you. Free and open source.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <Magnetic>
                <a href={RELEASE} className="inline-flex items-center gap-2.5 rounded-full bg-[var(--violet)] px-7 py-4 text-[16px] font-semibold text-white transition-shadow hover:shadow-[0_16px_40px_-12px_var(--violet)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" /> Download for macOS
                </a>
              </Magnetic>
              <CopyBrew />
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* PRODUCT DEMO — 3D macbook that scales on scroll, then plays the Remotion demo */}
        <MacbookScene />

        {/* OVERLAY — choose the Dynamic Island or the Floating Chip */}
        <section id="overlay" className="py-[clamp(90px,14vh,180px)]">
          <div className={SHELL}>
            <Reveal>
              <div className="mx-auto mb-[clamp(40px,6vh,64px)] max-w-[64ch] text-center">
                <Kicker center>Pick how it shows up</Kicker>
                <h2 className="text-[clamp(34px,5.2vw,70px)] font-bold leading-[1.04] tracking-[-0.035em]">
                  At the edge, <Em>never in the way.</Em>
                </h2>
                <p className="mx-auto mt-5 max-w-[58ch] text-[clamp(16px,1.5vw,19px)] leading-[1.6] text-[var(--cream-soft)]">
                  Verba never opens a window or steals focus. Choose the surface that fits how you work, switch any time in Settings.
                </p>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2">
              {/* Dynamic Island */}
              <Reveal>
                <div className="flex h-full flex-col rounded-[22px] border border-[var(--hair)] bg-[oklch(11%_0.018_280)] p-[clamp(20px,2.4vw,30px)]">
                  <div className="mb-1.5 flex items-center gap-2.5">
                    <span className="grid h-7 w-7 place-items-center rounded-[8px] bg-[oklch(63%_0.19_248_/_0.16)] text-[var(--blue)]">◉</span>
                    <h3 className="text-[19px] font-semibold tracking-[-0.01em]">Dynamic Island</h3>
                  </div>
                  <p className="mb-6 max-w-[42ch] text-[14.5px] leading-[1.6] text-[var(--cream-soft)]">
                    Morphs near the notch through listening, thinking and done, with a live waveform and a hover panel for recents.
                  </p>
                  <div className="mt-auto"><IslandShowcase /></div>
                </div>
              </Reveal>
              {/* Floating Chip */}
              <Reveal delay={0.06}>
                <div className="flex h-full flex-col rounded-[22px] border border-[var(--hair)] bg-[oklch(11%_0.018_280)] p-[clamp(20px,2.4vw,30px)]">
                  <div className="mb-1.5 flex items-center gap-2.5">
                    <span className="grid h-7 w-7 place-items-center rounded-[8px] bg-[oklch(58%_0.2_295_/_0.16)] text-[var(--violet-lite)]">▭</span>
                    <h3 className="text-[19px] font-semibold tracking-[-0.01em]">Floating Chip</h3>
                  </div>
                  <p className="mb-6 max-w-[42ch] text-[14.5px] leading-[1.6] text-[var(--cream-soft)]">
                    A draggable frosted-glass widget that snaps wherever you leave it and remembers its spot across launches.
                  </p>
                  <div className="mt-auto"><FloatingChip /></div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* KNOWLEDGE GRAPH — the moat. Obsidian-style graph + cinematic context trail on hover */}
        <section id="memory" className="py-[clamp(90px,14vh,180px)]">
          <div className={SHELL}>
            <Reveal>
              <div className="mx-auto mb-[clamp(36px,5vh,60px)] max-w-[66ch] text-center">
                <Kicker center>Memory &amp; knowledge graph</Kicker>
                <h2 className="text-[clamp(34px,5.2vw,70px)] font-bold leading-[1.04] tracking-[-0.035em]">
                  Everything you said becomes <Em>something you know.</Em>
                </h2>
                <p className="mx-auto mt-5 max-w-[60ch] text-[clamp(16px,1.5vw,19px)] leading-[1.6] text-[var(--cream-soft)]">
                  Every dictation joins a local, on-device graph — people, projects, tools and ideas, automatically linked. Hover any node to pull its real context from your transcripts. No other dictation app does this.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <ObsidianGraph />
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mx-auto mt-4 max-w-[820px] rounded-[14px] border border-[oklch(45%_0.1_295_/_0.4)] bg-[oklch(16%_0.03_290_/_0.6)] px-4 py-3 text-center text-[14px] leading-[1.5] text-[var(--cream-soft)] backdrop-blur">
                <b className="text-[var(--violet-lite)]">Ask Memory:</b> &quot;What did I decide about the v0.6 release?&quot; → answered from your own transcripts, with cited sources, on-device.
              </div>
            </Reveal>
          </div>
        </section>

        {/* UNDER THE HOOD — circuit-board pipeline explainer */}
        <section id="pipeline" className="py-[clamp(80px,12vh,160px)]">
          <div className={SHELL}>
            <Reveal>
              <div className="mx-auto mb-[clamp(36px,5vh,60px)] max-w-[64ch] text-center">
                <Kicker center>Under the hood</Kicker>
                <h2 className="text-[clamp(34px,5.2vw,70px)] font-bold leading-[1.04] tracking-[-0.035em]">
                  From a held key to <Em>typed text.</Em>
                </h2>
                <p className="mx-auto mt-5 max-w-[58ch] text-[clamp(16px,1.5vw,19px)] leading-[1.6] text-[var(--cream-soft)]">
                  Every dictation runs the same on-device circuit: transcribe, transform, expand your snippets, then execute, all before your fingers would have finished the first word.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <div className="overflow-x-auto rounded-[20px] border border-[var(--hair-strong)] bg-[oklch(8%_0.02_280)] p-3 [scrollbar-width:none]">
                <div className="mx-auto w-fit">
                  <CircuitBoard
                    variant="dark"
                    width={720}
                    height={360}
                    gridSize={24}
                    gridColor="oklch(100% 0 0 / 0.04)"
                    traceColor="#7c4aed"
                    pulseColor="#2ee8ff"
                    nodeColor="#9c73f6"
                    pulseSpeed={2.2}
                    traceWidth={2}
                    nodes={[
                      { id: "voice", x: 60, y: 180, label: "Voice", icon: <Mic size={15} />, status: "active", size: "md" },
                      { id: "stt", x: 210, y: 180, label: "Transcribe", icon: <Waypoints size={15} />, status: "processing", size: "md" },
                      { id: "transform", x: 380, y: 80, label: "Transform", icon: <Sparkles size={15} />, status: "active", size: "md" },
                      { id: "snippet", x: 380, y: 280, label: "Snippets", icon: <Wand2 size={15} />, status: "active", size: "md" },
                      { id: "execute", x: 550, y: 180, label: "Execute", icon: <SquareTerminal size={15} />, status: "processing", size: "md" },
                      { id: "app", x: 680, y: 180, label: "Your app", icon: <AppWindow size={15} />, status: "active", size: "md" },
                    ]}
                    connections={[
                      { from: "voice", to: "stt", animated: true },
                      { from: "stt", to: "transform", animated: true },
                      { from: "stt", to: "snippet", animated: true },
                      { from: "transform", to: "execute", animated: true },
                      { from: "snippet", to: "execute", animated: true },
                      { from: "execute", to: "app", animated: true, pulseColor: "#47dd8a" },
                    ]}
                  />
                </div>
              </div>
            </Reveal>
            <div className="mt-9 grid gap-px overflow-hidden rounded-[16px] border border-[var(--hair)] bg-[var(--hair)] sm:grid-cols-3">
              {[
                ["Transform", <Sparkles key="i" size={16} />, "The cleanup profile rewrites the raw transcript: punctuation, casing, Developer or Prompt Engineer mode.", '"refactor the hot key listener" → clean prose or code'],
                ["Snippets", <Wand2 key="i" size={16} />, "Magic Words expand spoken triggers into canned text and commands, inline, mid-sentence.", '"git wip" → git add -A && git commit -m "wip"'],
                ["Execute", <SquareTerminal key="i" size={16} />, "The result is injected into the focused field, or a built-in action launches the target app.", '"open codex" → launches Codex, pastes the prompt'],
              ].map(([t, ic, d, ex], i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <div className="h-full bg-[oklch(11%_0.018_280)] p-[clamp(20px,2.4vw,28px)]">
                    <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-[9px] bg-[oklch(58%_0.2_295_/_0.16)] text-[var(--violet-lite)]">{ic}</div>
                    <strong className="mb-1.5 block text-[16px] tracking-[-0.01em]">{t}</strong>
                    <p className="text-[14px] leading-[1.6] text-[var(--cream-soft)]">{d}</p>
                    <p className="mt-3 font-mono text-[12px] leading-[1.55] text-[var(--cream-faint)]">{ex}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* TRANSFORMS */}
        <Section id="transforms" flip={false} kicker="Output transforms" heading={<>One voice, shaped <Em>four ways.</Em></>} body="Per-workflow LLM cleanup rewrites the same raw transcript into exactly the register you need. Verbatim for accuracy, Clean for messages, Hinglish for how you actually talk, full English for everyone else. Developer and Prompt Engineer profiles tune it further.">
          <OutputTransforms />
        </Section>

        {/* APP MARQUEE — runs in every app */}
        <div className="border-y border-[var(--hair)] py-[clamp(32px,5vh,56px)]">
          <p className="mb-7 text-center text-[12.5px] text-[var(--cream-faint)]">Dictate and run commands into the focused field of any app. No plugins, no integrations.</p>
          <AppMarquee />
        </div>

        {/* MAIL INJECTION */}
        <Section id="inject" flip={false} kicker="Works everywhere" heading={<>Dictate into <Em>any field,</Em> any app.</>} body="Verba types directly into whichever text field is focused — no plugins, no app integrations required. Email recipients, Slack messages, Linear tickets, code comments — if you can click into it, you can speak into it.">
          <MailComposeWindow />
        </Section>

        {/* MAGIC WORDS */}
        <Section id="magic" flip kicker="Magic Words" heading={<>Say it once,<br />type it <LetterCascade text="forever." className="serif-em inline-block text-[var(--violet-lite)]" /></>} body="Spoken triggers expand into snippets, commands and canned text during cleanup, so they land naturally in the sentence. Prefix matches append whatever you say after the trigger. Built-in app actions launch Codex, Claude or ChatGPT by voice.">
          <div className="overflow-hidden rounded-[18px] border border-[var(--hair-strong)] bg-[oklch(9%_0.012_70)] shadow-[0_40px_100px_-50px_oklch(58%_0.2_290_/_0.5)]">
            <div className="flex h-[30px] items-center gap-[7px] border-b border-[var(--hair)] px-3.5">
              <i className="h-2.5 w-2.5 rounded-full bg-[oklch(28%_0.01_70)]" /><i className="h-2.5 w-2.5 rounded-full bg-[oklch(28%_0.01_70)]" /><i className="h-2.5 w-2.5 rounded-full bg-[oklch(28%_0.01_70)]" />
              <span className="ml-2 text-[11px] text-[var(--cream-faint)]">Verba · Magic Words</span>
            </div>
            <div className="bg-[oklch(8%_0.012_70)] p-2">
              {MAGIC.map(([trig, exp, tag, on], i) => (
                <div key={i} className={`flex items-center gap-3 rounded-[11px] px-3.5 py-3.5 transition-colors hover:bg-[oklch(14%_0.015_280)] ${i > 0 ? "border-t border-[var(--hair)]" : ""}`}>
                  <span className="whitespace-nowrap font-mono text-[13px] text-[var(--violet-lite)]">{trig}</span>
                  <span className="text-[var(--cream-faint)]">→</span>
                  <span className="flex-1 truncate text-[13px] text-[var(--cream-soft)]">{exp}</span>
                  <span className="rounded-[5px] bg-[oklch(20%_0.03_280)] px-[7px] py-[3px] text-[9px] uppercase tracking-[0.06em] text-[var(--cream-faint)]">{tag}</span>
                  <span className={`relative h-5 w-[34px] flex-none rounded-full ${on ? "bg-[var(--violet)]" : "bg-[oklch(30%_0.01_70)]"}`}>
                    <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white ${on ? "right-0.5" : "left-0.5"}`} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* NOTES */}
        <Section id="notes" flip kicker="Notes" heading={<>Turn rough <Em>thoughts</Em> into saved notes.</>} body="Dictate into a floating note, keep it saved locally, and reopen it from Recents whenever you need it. Trigger it hands-free by saying &quot;open Verba Notes&quot; — no clicking, no window-hunting.">
          <NotesWindow />
        </Section>

        {/* INSIGHTS */}
        <section id="insights" className="py-[clamp(80px,12vh,150px)]">
          <div className={SHELL}>
            <Reveal>
              <Kicker>Insights</Kicker>
              <h2 className="mb-[clamp(36px,5vh,56px)] text-[clamp(34px,5.2vw,70px)] font-bold tracking-[-0.035em]">Know your own <Em>voice.</Em></h2>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[20px] border border-[var(--hair)] bg-[var(--hair)] sm:grid-cols-2 lg:grid-cols-4">
                {[
                  [<CountUp key="a" to={3.2} suffix="x" />, "Faster than typing, on average"],
                  [<CountUp key="b" to={142} suffix="k" />, "Words dictated, lifetime"],
                  [<CountUp key="c" to={4} />, "Output modes, two processing modes"],
                  [<CountUp key="d" to={100} suffix="%" />, "On-device storage, your own keys"],
                ].map(([v, l], i) => (
                  <div key={i} className="bg-[oklch(11%_0.018_280)] px-[clamp(22px,3vw,36px)] py-[clamp(26px,4vw,44px)]">
                    <div className="text-[clamp(40px,5vw,68px)] font-bold leading-none tracking-[-0.04em]">{v}</div>
                    <div className="mt-2.5 text-[14px] text-[var(--cream-soft)]">{l}</div>
                  </div>
                ))}
              </div>
            </Reveal>

            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
              {/* activity heatmap — componentry github-calendar, themed purple */}
              <Reveal delay={0.05}>
                <div className="h-full rounded-[20px] border border-[var(--hair)] bg-[oklch(11%_0.018_280)] p-[clamp(22px,2.6vw,30px)]">
                  <div className="mb-1 flex items-baseline justify-between">
                    <h3 className="text-[18px] font-semibold tracking-[-0.01em]">Daily streak</h3>
                    <span className="text-[12px] text-[var(--cream-faint)]">last 12 months</span>
                  </div>
                  <p className="mb-5 text-[13.5px] leading-[1.55] text-[var(--cream-soft)]">
                    A contribution-style heatmap of the days you showed up and spoke.
                  </p>
                  <GithubCalendar username="Raunaks068619" colorSchema="purple" variant="city-lights" shape="rounded" showTotal glowIntensity={6} />
                </div>
              </Reveal>

              {/* app usage — the real Insights breakdown, dark-themed */}
              <Reveal delay={0.1}>
                <div className="h-full rounded-[20px] border border-[var(--hair)] bg-[oklch(11%_0.018_280)] p-[clamp(22px,2.6vw,30px)]">
                  <div className="mb-5 flex items-center justify-between">
                    <h3 className="text-[18px] font-semibold tracking-[-0.01em]">App usage</h3>
                    <span className="rounded-full bg-[var(--secondary)] px-2.5 py-1 text-[11px] text-[var(--cream-soft)]">6 apps</span>
                  </div>
                  <div className="grid gap-[18px]">
                    {APP_USAGE.map((a) => (
                      <div key={a.name} className="grid grid-cols-[32px_1fr] items-center gap-3">
                        <span className="h-8 w-8 flex-none overflow-hidden rounded-[9px]">
                          {a.img
                            ? <img src={a.img} alt={a.name} width={32} height={32} className="h-full w-full object-cover" />
                            : a.icon
                              ? <span className="grid h-full w-full place-items-center" style={{ background: `color-mix(in oklab, ${a.tint} 20%, transparent)`, color: a.tint }}>{a.icon}</span>
                              : <Image src="/verba-dark.png" alt="" width={32} height={32} className="rounded-[9px]" />
                          }
                        </span>
                        <div>
                          <div className="flex items-baseline justify-between">
                            <span className="text-[14.5px] font-semibold">{a.name}</span>
                            <span className="font-mono text-[13px] text-[var(--cream-soft)]">{a.count}</span>
                          </div>
                          <div className="mt-1.5 h-[7px] overflow-hidden rounded-full bg-[oklch(100%_0_0_/_0.06)]">
                            <div className="h-full rounded-full" style={{ width: `${(a.count / 165) * 100}%`, background: "linear-gradient(90deg, var(--violet), var(--violet-lite))" }} />
                          </div>
                          <div className="mt-1 text-[12px] text-[var(--cream-faint)]">{a.words.toLocaleString()} words</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* FEATURE INDEX */}
        <section id="features" className="relative overflow-hidden py-[clamp(90px,14vh,170px)]">
          <div className={`relative z-10 ${SHELL}`}>
            <Reveal>
              <div className="mb-[clamp(44px,7vh,72px)] max-w-[60ch]">
                <Kicker>The full spec</Kicker>
                <h2 className="text-[clamp(34px,5.2vw,70px)] font-bold tracking-[-0.035em]">Everything <Em>in the box.</Em></h2>
                <p className="mt-4 max-w-[54ch] text-[clamp(16px,1.5vw,19px)] leading-[1.6] text-[var(--cream-soft)]">Pure Swift and SwiftUI, no Electron. A menu-bar app with no Dock icon by design.</p>
              </div>
            </Reveal>
            <div className="border-t border-[var(--hair)]">
              {FEATURES.map(([name, what], i) => (
                <Reveal key={i}>
                  <div className="grid grid-cols-[44px_1fr] items-baseline gap-x-[clamp(16px,3vw,42px)] border-b border-[var(--hair)] py-[clamp(20px,3vh,30px)] transition-colors hover:bg-[oklch(100%_0_0_/_0.02)] md:grid-cols-[56px_220px_1fr]">
                    <span className="font-mono text-[13px] text-[var(--violet-lite)]">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-[clamp(17px,2vw,21px)] font-semibold tracking-[-0.015em] max-md:col-start-2">{name}</span>
                    <span className="col-start-2 text-[14.5px] leading-[1.65] text-[var(--cream-soft)] md:col-start-3">{what}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* PRIVACY */}
        <section className="border-y border-[var(--hair)] py-[clamp(70px,10vh,110px)] text-center">
          <div className={SHELL}>
            <Reveal>
              <h2 className="mx-auto max-w-[22ch] text-[clamp(34px,5.2vw,70px)] font-bold tracking-[-0.035em]">Your voice stays <Em>on your Mac.</Em></h2>
              <p className="mx-auto mt-5 max-w-[56ch] text-[clamp(16px,1.5vw,19px)] leading-[1.6] text-[var(--cream-soft)]">Run logs, memory, embeddings and notes live in Application Support, never a server. Cloud transcription uses your own keys; local models need none.</p>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="mt-9 flex flex-wrap justify-center gap-[clamp(18px,4vw,44px)] text-[14px] text-[var(--cream-soft)]">
                {["Local-first storage", "Your own API keys", "Local LLM support", "Opt-in context capture", "MIT licensed"].map((m) => (
                  <span key={m} className="inline-flex items-center gap-2.5"><i className="h-1.5 w-1.5 rounded-full bg-[var(--violet-lite)]" />{m}</span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* FINAL */}
        <section id="final" className="relative px-6 py-[clamp(110px,17vh,220px)] text-center">
          <Reveal>
            <Image src="/verba-dark.png" alt="Verba" width={78} height={78} className="mx-auto mb-[clamp(30px,5vh,48px)] rounded-[20px] shadow-[0_24px_70px_-20px_oklch(58%_0.2_290_/_0.7)]" />
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mx-auto max-w-[13ch] text-[clamp(42px,7.5vw,104px)] font-bold leading-[1.0] tracking-[-0.04em]">Free, local,<br />and it <Em>remembers.</Em></h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 flex justify-center"><SplitFlapDisplay text="START TALKING" columns={13} size="sm" accentColor="#7C4AED" /></div>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-7 max-w-[44ch] text-[clamp(16px,1.5vw,19px)] text-[var(--cream-soft)]">Open source, MIT-licensed, installed in under a minute. Your voice, your memory, your Mac.</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3.5">
              <Magnetic>
                <a href={RELEASE} className="inline-flex items-center gap-2.5 rounded-full bg-[var(--violet)] px-7 py-4 text-[16px] font-semibold text-white transition-shadow hover:shadow-[0_16px_40px_-12px_var(--violet)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" /> Download for macOS
                </a>
              </Magnetic>
              <CopyBrew />
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="flex flex-wrap items-center justify-between gap-5 border-t border-[var(--hair)] px-[clamp(18px,4vw,52px)] py-12 text-[13.5px] text-[var(--cream-faint)]">
        <span className="flex items-center gap-2.5"><Image src="/verba-dark.png" alt="" width={22} height={22} className="rounded-md" /> Verba · voice typing for macOS</span>
        <div className="flex gap-5">
          <a href={REPO} className="text-[var(--cream-soft)] hover:text-[var(--cream)]">GitHub</a>
          <a href={`${REPO}/releases`} className="text-[var(--cream-soft)] hover:text-[var(--cream)]">Releases</a>
          <a href={`${REPO}/blob/main/PERMISSIONS.md`} className="text-[var(--cream-soft)] hover:text-[var(--cream)]">Permissions</a>
          <a href={`${REPO}/blob/main/LICENSE`} className="text-[var(--cream-soft)] hover:text-[var(--cream)]">MIT</a>
        </div>
      </footer>
    </>
  );
}

/* Alternating feature section — apple-product-launch split module. */
function Section({ id, kicker, heading, body, flip, children }: { id: string; kicker: string; heading: React.ReactNode; body: string; flip: boolean; children: React.ReactNode; }) {
  return (
    <section id={id} className="py-[clamp(60px,9vh,120px)]">
      <div className={`${SHELL} grid grid-cols-1 items-center gap-[clamp(36px,6vw,88px)] lg:grid-cols-2`}>
        <div className={flip ? "lg:order-2" : ""}>
          <Reveal>
            <Kicker>{kicker}</Kicker>
            <h3 className="text-[clamp(28px,3.6vw,46px)] font-bold leading-[1.08] tracking-[-0.03em]">{heading}</h3>
            <p className="mt-[18px] max-w-[46ch] text-[16px] leading-[1.65] text-[var(--cream-soft)]">{body}</p>
          </Reveal>
        </div>
        <Reveal delay={0.06} className={flip ? "lg:order-1" : ""}>{children}</Reveal>
      </div>
    </section>
  );
}
