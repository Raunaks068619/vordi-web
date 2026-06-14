"use client";

type App = { name: string; icon: string };

const APPS: App[] = [
  {
    name: "Slack",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/4d/a0/1e/4da01e9f-525c-e211-efac-035ff02a5048/slack_icon_prod-0-0-1x_U007epad-0-1-sRGB-85-220.png/256x256bb.jpg",
  },
  {
    name: "WhatsApp",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5d/fc/69/5dfc6928-acee-faaa-5c06-9b3b13197ebd/AppIcon-0-0-1x_U007epad-0-0-0-1-0-0-sRGB-0-85-220.png/256x256bb.jpg",
  },
  {
    name: "Notion",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/02/f7/f1/02f7f1d6-4561-0649-fa1b-b709dfa49004/AppIconProd-0-0-1x_U007epad-0-0-0-1-0-0-P3-85-220.png/256x256bb.jpg",
  },
  {
    name: "ChatGPT",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/e7/f6/e3/e7f6e3fb-8e24-ba31-03ff-aba23d60841f/AppIcon-0-0-1x_U007epad-0-0-0-1-0-P3-85-220.png/256x256bb.jpg",
  },
  {
    name: "Claude",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/2e/3a/d1/2e3ad179-9b94-5349-c0ac-a7cb14d60082/AppIcon-0-0-1x_U007epad-0-1-85-220.png/256x256bb.jpg",
  },
  {
    name: "Telegram",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/1f/69/31/1f693117-6b3a-eacf-6b77-943856b02239/Telegram-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/256x256bb.jpg",
  },
  {
    name: "Gmail",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/3b/85/cc/3b85cc37-0072-8f8c-3f03-0083be4c777c/gmail_2026_ios-0-0-1x_U007epad-0-0-0-1-0-0-sRGB-0-0-85-220.png/256x256bb.jpg",
  },
  {
    name: "Discord",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/9b/cd/b5/9bcdb52f-9826-d630-f3ed-c3a9ff10376c/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/256x256bb.jpg",
  },
  {
    name: "Linear",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/69/af/4d/69af4d1d-9651-4ed9-5679-5193cbdff80c/Linear-0-1x_U007epad-0-0-0-1-0-0-85-220-0.png/256x256bb.jpg",
  },
  {
    name: "Obsidian",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/31/58/75/31587532-04dc-bfbe-247b-74ebfb8766d9/AppIcon-0-0-1x_U007epad-0-1-85-220.png/256x256bb.jpg",
  },
  {
    name: "VS Code",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/cd/c7/95/cdc79529-1d99-9a6b-7bab-1202465a4aad/AppIcon-0-0-1x_U007epad-0-1-85-220.png/256x256bb.jpg",
  },
  {
    name: "Notes",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/96/85/52/96855209-27d3-bfb0-0516-105a2223ef50/notes-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/256x256bb.jpg",
  },
  {
    name: "Messages",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/0e/08/07/0e080793-1b66-d9b3-0bbe-8222669abf79/messages-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/256x256bb.jpg",
  },
];

function DockIcon({ name, icon }: App) {
  return (
    <div className="group flex flex-none flex-col items-center gap-2">
      <div
        className="relative transition-transform duration-200 ease-out group-hover:scale-125 group-hover:-translate-y-3"
        style={{ willChange: "transform" }}
      >
        {/* icon image — Apple CDN already has the macOS rounded-square shape baked in */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={icon}
          alt={name}
          width={64}
          height={64}
          className="rounded-[14px]"
          style={{
            boxShadow:
              "0 8px 24px -6px rgba(0,0,0,0.55), 0 2px 6px -2px rgba(0,0,0,0.3)",
          }}
        />
        {/* macOS dock reflection under each icon */}
        <div
          aria-hidden
          className="absolute -bottom-[2px] left-[10%] h-[3px] w-[80%] rounded-full opacity-30 blur-[2px]"
          style={{ background: "radial-gradient(ellipse, #fff 0%, transparent 70%)" }}
        />
      </div>
      <span className="text-[11px] text-[var(--cream-soft)] opacity-0 transition-opacity duration-150 group-hover:opacity-100">
        {name}
      </span>
    </div>
  );
}

export function AppMarquee() {
  return (
    /* overflow-visible so hover-scale isn't clipped; mask handles left/right fade */
    <div className="relative w-full [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)]">
      {/* dock glass shelf — py-6 gives room above/below so 125% scale + translateY stays visible */}
      <div
        className="mx-auto mb-2 max-w-5xl rounded-[20px] px-5 py-6"
        style={{
          background:
            "linear-gradient(to bottom, oklch(100% 0 0 / 0.06), oklch(100% 0 0 / 0.03))",
          border: "1px solid oklch(100% 0 0 / 0.09)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
        }}
      >
        <div className="flex animate-[appmarq_48s_linear_infinite] w-max items-end gap-5 hover:[animation-play-state:paused]">
          {[...APPS, ...APPS].map((a, i) => (
            <DockIcon key={i} {...a} />
          ))}
        </div>
      </div>
      {/* macOS dock separator line */}
      <div className="mx-auto mt-1 h-px w-32 rounded-full bg-[oklch(100%_0_0_/_0.12)]" />
    </div>
  );
}
