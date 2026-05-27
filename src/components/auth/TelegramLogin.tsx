"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

declare global {
  interface Window {
    onTelegramAuth?: (user: TelegramAuthUser) => void;
  }
}

export type TelegramAuthUser = {
  id: number;
  first_name?: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
  auth_date: number;
  hash: string;
};

export function TelegramLoginWidget({
  botUsername,
  size = "large",
  cornerRadius = 12,
  requestAccess = true,
  className,
  onSuccess,
  onError,
}: {
  botUsername: string;
  size?: "large" | "medium" | "small";
  cornerRadius?: number;
  requestAccess?: boolean;
  className?: string;
  onSuccess?: (user: TelegramAuthUser) => void;
  onError?: (reason: string) => void;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    ref.current.innerHTML = "";

    window.onTelegramAuth = (user) => {
      void (async () => {
        try {
          const res = await fetch("/api/auth/telegram", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(user),
          });
          if (!res.ok) {
            const body = (await res.json().catch(() => ({}))) as { error?: { code?: string } };
            onError?.(body?.error?.code ?? `http_${res.status}`);
            return;
          }
          onSuccess?.(user);
        } catch (e) {
          onError?.(e instanceof Error ? e.message : "network_error");
        }
      })();
    };

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://telegram.org/js/telegram-widget.js?22";
    script.dataset.telegramLogin = botUsername;
    script.dataset.size = size;
    script.dataset.radius = String(cornerRadius);
    script.dataset.onauth = "onTelegramAuth(user)";
    script.dataset.requestAccess = requestAccess ? "write" : "";
    ref.current.appendChild(script);

    return () => {
      delete window.onTelegramAuth;
    };
  }, [botUsername, size, cornerRadius, requestAccess, onSuccess, onError]);

  return <div ref={ref} className={cn("inline-flex", className)} />;
}
