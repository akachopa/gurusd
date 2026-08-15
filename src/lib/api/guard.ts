import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth/session";
import type { SessionUser } from "@/types";

const buckets = new Map<string, { count: number; ts: number }>();

function rateLimit(key: string, limit = 20) {
  const now = Date.now();
  const current = buckets.get(key);
  if (!current || now - current.ts > 60_000) {
    buckets.set(key, { count: 1, ts: now });
    return true;
  }
  current.count += 1;
  return current.count <= limit;
}

export async function requireApiUser() {
  const user = await getSessionUser();
  if (!user) {
    return { user: null as SessionUser | null, error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  }
  if (!rateLimit(user.id)) {
    return {
      user: null as SessionUser | null,
      error: NextResponse.json({ error: "Terlalu banyak permintaan. Coba beberapa saat lagi." }, { status: 429 }),
    };
  }
  return { user, error: null };
}
