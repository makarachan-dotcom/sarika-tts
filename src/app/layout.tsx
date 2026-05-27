import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Noto_Sans_Khmer } from "next/font/google";
import { cn } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});
const display = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});
const khmer = Noto_Sans_Khmer({
  subsets: ["khmer", "latin"],
  display: "swap",
  variable: "--font-khmer",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sarika-tts.local"),
  title: {
    default: "Sarika TTS — Khmer-first natural voice synthesis",
    template: "%s · Sarika TTS",
  },
  description:
    "A premium Khmer-first text-to-speech studio. Newsroom-grade voices, hardware-accelerated visualisation, and a thumb-perfect mobile UX.",
  openGraph: {
    title: "Sarika TTS",
    description:
      "Premium Khmer-first text-to-speech: newsroom voices, expressive emotion control, hardware-accelerated visualisation.",
    type: "website",
  },
  applicationName: "Sarika TTS",
  authors: [{ name: "Sarika TTS" }],
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#070d1a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={cn(inter.variable, display.variable, mono.variable, khmer.variable, "dark")}
    >
      <body className="min-h-screen bg-ink-950 font-sans text-ink-50 no-tap-highlight">
        {children}
      </body>
    </html>
  );
}
