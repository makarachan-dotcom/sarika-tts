import { NextRequest } from "next/server";
import { cookies } from "next/headers";
import {
  TelegramAuthError,
  makeSessionToken,
  verifyTelegramAuth,
  type TelegramUser,
} from "@/lib/telegram";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const COOKIE_NAME = "sarika_session";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 7;

function pickString(obj: Record<string, string | string[]>, key: string): string | undefined {
  const v = obj[key];
  if (Array.isArray(v)) return v[0];
  return v;
}

function fromParams(params: URLSearchParams): TelegramUser | null {
  const id = params.get("id");
  const hash = params.get("hash");
  const auth_date = params.get("auth_date");
  if (!id || !hash || !auth_date) return null;
  return {
    id: Number(id),
    auth_date: Number(auth_date),
    hash,
    first_name: params.get("first_name") ?? undefined,
    last_name: params.get("last_name") ?? undefined,
    username: params.get("username") ?? undefined,
    photo_url: params.get("photo_url") ?? undefined,
  };
}

async function readPayload(req: NextRequest): Promise<TelegramUser | null> {
  const ct = req.headers.get("content-type") ?? "";
  if (ct.includes("application/json")) {
    try {
      const body = (await req.json()) as Record<string, string | string[]>;
      const id = Number(pickString(body, "id"));
      const auth_date = Number(pickString(body, "auth_date"));
      const hash = pickString(body, "hash");
      if (!hash || !id || !auth_date) return null;
      return {
        id,
        auth_date,
        hash,
        first_name: pickString(body, "first_name"),
        last_name: pickString(body, "last_name"),
        username: pickString(body, "username"),
        photo_url: pickString(body, "photo_url"),
      };
    } catch {
      return null;
    }
  }
  if (ct.includes("application/x-www-form-urlencoded")) {
    const text = await req.text();
    return fromParams(new URLSearchParams(text));
  }
  return fromParams(req.nextUrl.searchParams);
}

export async function GET(req: NextRequest) {
  return handle(req, true);
}

export async function POST(req: NextRequest) {
  return handle(req, false);
}

async function handle(req: NextRequest, redirect: boolean) {
  const payload = await readPayload(req);
  if (!payload) {
    return Response.json({ error: { code: "missing_payload" } }, { status: 400 });
  }

  try {
    const user = verifyTelegramAuth(payload);
    const session = makeSessionToken(user);
    cookies().set(COOKIE_NAME, session, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: COOKIE_MAX_AGE,
      path: "/",
    });
    if (redirect) {
      const url = req.nextUrl.searchParams.get("redirect") ?? "/studio";
      return Response.redirect(new URL(url, req.nextUrl.origin), 303);
    }
    return Response.json({ ok: true, user });
  } catch (e) {
    const reason = e instanceof TelegramAuthError ? e.reason : "unknown";
    return Response.json({ error: { code: reason } }, { status: 401 });
  }
}

export async function DELETE() {
  cookies().delete(COOKIE_NAME);
  return Response.json({ ok: true });
}
