"use client";

import { useState } from "react";

export function SignOutButton() {
  const [pending, setPending] = useState(false);
  return (
    <button
      type="button"
      disabled={pending}
      onClick={async () => {
        setPending(true);
        await fetch("/api/auth/telegram", { method: "DELETE" }).catch(() => null);
        window.location.href = "/";
      }}
      className="rounded-xl border border-white/[0.08] px-4 py-2 text-sm font-medium text-ink-300 transition-colors hover:bg-white/[0.04] disabled:opacity-60"
    >
      {pending ? "Signing out…" : "Sign out"}
    </button>
  );
}
