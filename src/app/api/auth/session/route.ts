import { cookies } from "next/headers";
import { readSessionToken } from "@/lib/telegram";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const cookie = cookies().get("sarika_session")?.value;
  const user = readSessionToken(cookie);
  if (!user) return Response.json({ user: null }, { status: 200 });
  return Response.json({ user });
}
