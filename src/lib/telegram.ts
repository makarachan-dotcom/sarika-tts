import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export type TelegramUser = {
  id: number;
  first_name?: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
  auth_date: number;
  hash: string;
};

export type VerifiedTelegramUser = Omit<TelegramUser, "hash">;

export class TelegramAuthError extends Error {
  constructor(public reason: string) {
    super(reason);
    this.name = "TelegramAuthError";
  }
}

const AUTH_TTL_SECONDS = 24 * 60 * 60;

export function verifyTelegramAuth(input: TelegramUser): VerifiedTelegramUser {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) throw new TelegramAuthError("missing_bot_token");
  if (!input || typeof input !== "object") throw new TelegramAuthError("invalid_payload");
  if (typeof input.hash !== "string" || !input.hash) throw new TelegramAuthError("missing_hash");

  const { hash, ...rest } = input;
  const dataCheckString = Object.entries(rest)
    .filter(([, v]) => v !== undefined && v !== null && v !== "")
    .map(([k, v]) => [k, String(v)] as const)
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([k, v]) => `${k}=${v}`)
    .join("\n");

  const secret = createHash("sha256").update(token).digest();
  const computed = createHmac("sha256", secret).update(dataCheckString).digest("hex");

  const a = Buffer.from(hash, "hex");
  const b = Buffer.from(computed, "hex");
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    throw new TelegramAuthError("invalid_signature");
  }

  if (typeof input.auth_date !== "number") throw new TelegramAuthError("missing_auth_date");
  const now = Math.floor(Date.now() / 1000);
  if (now - input.auth_date > AUTH_TTL_SECONDS) {
    throw new TelegramAuthError("auth_expired");
  }

  return rest as VerifiedTelegramUser;
}

export function makeSessionToken(user: VerifiedTelegramUser): string {
  const token = process.env.TELEGRAM_BOT_TOKEN ?? "";
  const payload = Buffer.from(JSON.stringify(user)).toString("base64url");
  const sig = createHmac("sha256", token).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function readSessionToken(token: string | undefined | null): VerifiedTelegramUser | null {
  if (!token) return null;
  const secret = process.env.TELEGRAM_BOT_TOKEN;
  if (!secret) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = createHmac("sha256", secret).update(payload).digest("base64url");
  if (sig !== expected) return null;
  try {
    return JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as VerifiedTelegramUser;
  } catch {
    return null;
  }
}
