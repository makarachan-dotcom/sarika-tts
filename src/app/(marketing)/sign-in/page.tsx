import type { Metadata } from "next";
import Link from "next/link";
import { SignInClient } from "@/components/auth/SignInClient";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Sign in · Sarika TTS",
  description: "Sign in with Telegram to save voice presets and access the public API.",
};

export default function SignInPage() {
  const botUsername = process.env.NEXT_PUBLIC_TELEGRAM_BOT_USERNAME ?? "";

  return (
    <main className="relative mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-2xl flex-col items-center justify-center px-6 py-24">
      <Reveal>
        <div className="rounded-3xl border border-white/[0.06] bg-ink-900/60 p-8 backdrop-blur-xl shadow-soft">
          <div className="mb-6 flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-ink-300">
            <span className="h-1 w-1 rounded-full bg-royal-400" />
            <span>Sarika · Sign in</span>
          </div>
          <h1 className="font-display text-4xl font-semibold text-ink-50">
            Sign in with Telegram
          </h1>
          <p className="mt-3 max-w-md font-khmer text-base text-ink-200">
            ចូលជាមួយ Telegram ដើម្បីរក្សាទុកការកំណត់សំឡេង និងប្រើប្រាស់ API សាធារណៈ។
          </p>
          <p className="mt-2 max-w-md text-sm text-ink-300">
            We use Telegram&apos;s Login Widget. Your Telegram ID and display name are kept on your account; no
            messages are read.
          </p>

          <div className="mt-8">
            {botUsername ? (
              <SignInClient botUsername={botUsername} />
            ) : (
              <div className="rounded-2xl border border-amber-500/30 bg-amber-500/[0.05] p-4 text-sm text-amber-200">
                Telegram login isn&apos;t configured for this deployment yet (set
                <code className="ml-1 rounded bg-black/30 px-1.5 py-0.5 text-xs">NEXT_PUBLIC_TELEGRAM_BOT_USERNAME</code>
                and <code className="rounded bg-black/30 px-1.5 py-0.5 text-xs">TELEGRAM_BOT_TOKEN</code>
                ).
              </div>
            )}
          </div>

          <div className="mt-8 grid gap-3 border-t border-white/[0.05] pt-6 text-xs text-ink-400">
            <p>
              Want to keep using Sarika without signing in?{" "}
              <Link href="/studio" className="text-royal-400 underline-offset-4 hover:underline">
                Open the studio anonymously
              </Link>
              .
            </p>
            <p>
              Your domain must be registered with the Telegram bot. If the widget shows
              &ldquo;bot domain invalid&rdquo;, send <code className="rounded bg-black/30 px-1.5 py-0.5 text-xs">/setdomain</code>
              to @BotFather and paste this site&apos;s host.
            </p>
          </div>
        </div>
      </Reveal>
    </main>
  );
}


