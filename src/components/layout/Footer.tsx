import Link from "next/link";
import { LogoMark } from "@/components/icons";

const COLS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Studio", href: "/studio" },
      { label: "Voices", href: "/voices" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Documentation", href: "/docs" },
      { label: "Streaming API", href: "/docs#streaming" },
      { label: "Status", href: "/docs#status" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/docs#about" },
      { label: "Newsroom", href: "/docs#press" },
      { label: "Contact", href: "/docs#contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-white/[0.06] bg-ink-950/80">
      <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.4fr_repeat(3,_1fr)] lg:px-8">
        <div>
          <Link href="/" className="flex items-center gap-2.5">
            <LogoMark size={32} />
            <span className="font-display text-lg font-semibold tracking-tight text-ink-50">
              Sarika TTS
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm text-ink-300">
            A Khmer-first text-to-speech studio with newsroom-grade voices, designed for clarity,
            performance, and joyful use.
          </p>
          <p className="mt-6 font-khmer text-sm text-ink-400">
            បង្កើតឡើងដោយការគោរពចំពោះភាសាខ្មែរ។
          </p>
        </div>
        {COLS.map((c) => (
          <div key={c.title}>
            <div className="text-xs font-semibold uppercase tracking-wider text-ink-400">
              {c.title}
            </div>
            <ul className="mt-4 grid gap-2.5 text-sm">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-ink-200 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-3 border-t border-white/[0.04] px-4 py-6 text-xs text-ink-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>© {new Date().getFullYear()} Sarika TTS. Independent fan project. Not affiliated with sarika.gov.kh.</p>
        <p className="font-mono text-[10px] uppercase tracking-wider text-ink-500">
          v0.1 · all audio synthesised locally
        </p>
      </div>
    </footer>
  );
}
