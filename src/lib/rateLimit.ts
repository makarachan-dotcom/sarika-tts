import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export type RateLimitVerdict = {
  success: boolean;
  remaining: number;
  reset: number;
  limit: number;
};

const url = process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN;

let limiter: Ratelimit | null = null;
if (url && token) {
  const redis = new Redis({ url, token });
  limiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(20, "1 m"),
    analytics: true,
    prefix: "sarika-tts:rl",
  });
}

type Bucket = { count: number; reset: number };
const memory = new Map<string, Bucket>();
const MEMORY_WINDOW_MS = 60_000;
const MEMORY_MAX = 20;

export async function limitTts(identifier: string): Promise<RateLimitVerdict> {
  if (limiter) {
    const r = await limiter.limit(identifier);
    return {
      success: r.success,
      remaining: r.remaining,
      reset: r.reset,
      limit: r.limit,
    };
  }
  return memoryLimit(identifier);
}

function memoryLimit(id: string): RateLimitVerdict {
  const now = Date.now();
  const cur = memory.get(id);
  if (!cur || now > cur.reset) {
    const reset = now + MEMORY_WINDOW_MS;
    memory.set(id, { count: 1, reset });
    return { success: true, remaining: MEMORY_MAX - 1, reset, limit: MEMORY_MAX };
  }
  cur.count += 1;
  const remaining = Math.max(0, MEMORY_MAX - cur.count);
  return {
    success: cur.count <= MEMORY_MAX,
    remaining,
    reset: cur.reset,
    limit: MEMORY_MAX,
  };
}

export function rateLimitHeaders(v: RateLimitVerdict): HeadersInit {
  return {
    "x-ratelimit-limit": String(v.limit),
    "x-ratelimit-remaining": String(v.remaining),
    "x-ratelimit-reset": String(Math.ceil(v.reset / 1000)),
  };
}
