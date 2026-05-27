"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon, LogoMark, MenuIcon, CloseIcon } from "@/components/icons";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/studio", label: "Studio" },
  { href: "/voices", label: "Voices" },
  { href: "/pricing", label: "Pricing" },
  { href: "/docs", label: "Docs" },
];

export function NavBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const headerBg = useTransform(scrollY, [0, 80], ["rgba(7,13,26,0)", "rgba(7,13,26,0.78)"]);
  const headerBorder = useTransform(scrollY, [0, 80], ["rgba(255,255,255,0)", "rgba(255,255,255,0.06)"]);
  const headerBlur = useTransform(scrollY, [0, 80], [0, 16]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <motion.header
      style={{
        backgroundColor: headerBg,
        borderColor: headerBorder,
        backdropFilter: headerBlur.get() ? `saturate(140%) blur(${headerBlur.get()}px)` : undefined,
      }}
      className="fixed inset-x-0 top-0 z-50 border-b transition-colors"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <LogoMark />
          <span className="font-display text-base font-semibold tracking-tight text-ink-50">
            Sarika
            <span className="ml-1 align-baseline text-xs font-medium text-ink-300">TTS</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => {
            const active = pathname === l.href || (l.href !== "/" && pathname.startsWith(l.href));
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                  active ? "text-white" : "text-ink-300 hover:text-ink-50",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-lg bg-white/[0.06] ring-1 ring-white/10"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  />
                )}
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/docs"
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-ink-300 transition-colors hover:text-ink-50"
          >
            Sign in
          </Link>
          <Link href="/studio">
            <Button variant="primary" size="sm" rightIcon={<ArrowRightIcon />}>
              Open studio
            </Button>
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((s) => !s)}
          className="grid h-10 w-10 place-items-center rounded-xl border border-white/[0.06] bg-white/[0.03] text-ink-50 md:hidden"
        >
          <MenuIcon open={open} size={20} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 0.61, 0.36, 1] }}
            className="md:hidden"
          >
            <div className="mx-4 mb-3 rounded-2xl border border-white/[0.06] bg-ink-900/95 p-2 shadow-soft backdrop-blur-xl">
              <nav className="grid">
                {LINKS.map((l) => {
                  const active = pathname === l.href || (l.href !== "/" && pathname.startsWith(l.href));
                  return (
                    <Link
                      key={l.href}
                      href={l.href}
                      className={cn(
                        "rounded-xl px-3 py-2.5 text-sm transition-colors",
                        active ? "bg-white/[0.06] text-white" : "text-ink-200 hover:bg-white/[0.04]",
                      )}
                    >
                      {l.label}
                    </Link>
                  );
                })}
              </nav>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Link
                  href="/docs"
                  className="grid h-9 place-items-center rounded-xl border border-white/[0.12] text-sm font-medium text-ink-50"
                  onClick={() => setOpen(false)}
                >
                  Sign in
                </Link>
                <Link href="/studio" onClick={() => setOpen(false)}>
                  <Button variant="primary" size="sm" className="w-full" rightIcon={<ArrowRightIcon />}>
                    Studio
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

// Keep the icon import warning silent when only mobile branch uses it.
void CloseIcon;
