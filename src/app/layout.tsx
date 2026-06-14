import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/verba/smooth-scroll";

const geistSans = Geist({ variable: "--font-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Verba — Voice to text that remembers",
  description:
    "A free, open-source, local-first dictation app for macOS. Speak in any app and get clean text, then search and ask everything you've ever said — a private, on-device memory no other voice tool gives you.",
  openGraph: {
    title: "Verba — Voice to text that remembers",
    description: "Free, open-source, local-first dictation for macOS — with a memory of everything you've said.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="min-h-full">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
