"use client";

import { useState } from "react";
import { TelegramLoginWidget } from "@/components/auth/TelegramLogin";

export function SignInClient({ botUsername }: { botUsername: string }) {
  const [error, setError] = useState<string | null>(null);
  return (
    <div className="flex flex-col items-start gap-3">
      <TelegramLoginWidget
        botUsername={botUsername}
        size="large"
        onSuccess={() => {
          window.location.href = "/studio";
        }}
        onError={(reason) => setError(reason)}
      />
      {error && (
        <p role="alert" className="text-xs text-rose-300">
          Sign-in failed: {error}
        </p>
      )}
      <p className="text-xs text-ink-400">
        Pop-up blocked? Click again after allowing pop-ups for Telegram.
      </p>
    </div>
  );
}
