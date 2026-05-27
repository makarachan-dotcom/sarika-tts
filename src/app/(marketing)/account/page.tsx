import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { readSessionToken } from "@/lib/telegram";
import { Reveal } from "@/components/motion/Reveal";
import { SignOutButton } from "@/components/auth/SignOutButton";

export const metadata: Metadata = {
  title: "Account · Sarika TTS",
};

export const dynamic = "force-dynamic";

export default function AccountPage() {
  const cookie = cookies().get("sarika_session")?.value;
  const user = readSessionToken(cookie);
  if (!user) redirect("/sign-in");

  const display = user.first_name ?? user.username ?? `Telegram #${user.id}`;
  const handle = user.username ? `@${user.username}` : null;

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-24">
      <Reveal>
        <div className="rounded-3xl border border-white/[0.06] bg-ink-900/60 p-8 backdrop-blur-xl shadow-soft">
          <div className="mb-6 flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-ink-300">
            <span className="h-1 w-1 rounded-full bg-royal-400" />
            <span>Sarika · Account</span>
          </div>

          <div className="flex items-start gap-5">
            {user.photo_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.photo_url}
                alt=""
                className="h-16 w-16 rounded-2xl object-cover ring-1 ring-white/10"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-royal-400/30 font-display text-2xl font-semibold text-royal-100">
                {display.slice(0, 1).toUpperCase()}
              </div>
            )}

            <div className="flex-1">
              <h1 className="font-display text-3xl font-semibold text-ink-50">{display}</h1>
              {handle && <p className="text-sm text-ink-300">{handle}</p>}
              <p className="mt-1 text-xs text-ink-400">
                Signed in via Telegram · ID {user.id}
              </p>
            </div>
          </div>

          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            <Stat label="Plan" value="Free" />
            <Stat label="API access" value="Public preview" />
            <Stat label="Monthly characters" value="20 000 / 100 000" />
            <Stat label="Joined" value={new Date(user.auth_date * 1000).toLocaleDateString()} />
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/studio"
              className="rounded-xl bg-royal-400 px-4 py-2 text-sm font-medium text-ink-950 transition-colors hover:bg-royal-300"
            >
              Open studio
            </Link>
            <Link
              href="/docs#api"
              className="rounded-xl border border-white/[0.12] px-4 py-2 text-sm font-medium text-ink-100 transition-colors hover:bg-white/[0.04]"
            >
              View API docs
            </Link>
            <SignOutButton />
          </div>
        </div>
      </Reveal>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/[0.05] bg-white/[0.02] px-4 py-3">
      <dt className="text-[10px] uppercase tracking-[0.25em] text-ink-400">{label}</dt>
      <dd className="mt-1 font-display text-base font-semibold text-ink-50">{value}</dd>
    </div>
  );
}
