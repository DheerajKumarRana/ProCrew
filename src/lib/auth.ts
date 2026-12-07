import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { env } from "@/lib/env";

const COOKIE = "dk_dash";
const MAX_AGE_S = 60 * 60 * 24 * 14; // 14 days

function secret() {
  // Falls back to a key derived from the password, so changing the password logs everyone out.
  return env.authSecret || createHash("sha256").update(`dash:${env.dashboardPassword}`).digest("hex");
}

const sign = (payload: string) => createHmac("sha256", secret()).update(payload).digest("hex");

function safeEqual(a: string, b: string) {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

export function checkPassword(input: string) {
  return Boolean(env.dashboardPassword) && safeEqual(input, env.dashboardPassword);
}

export async function startSession() {
  const expires = String(Date.now() + MAX_AGE_S * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production" && !process.env.ALLOW_HTTP_COOKIE,
    path: "/",
    maxAge: MAX_AGE_S,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function isAuthed(): Promise<boolean> {
  if (!env.dashboardPassword) return false;
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw) return false;
  const [expires, sig] = raw.split(".");
  if (!expires || !sig || Number(expires) < Date.now()) return false;
  return safeEqual(sig, sign(expires));
}

/** The dashboard only exists when OUTREACH_ENABLED=true (i.e. on your machine). */
export function requireEnabled() {
  if (!env.outreachEnabled) notFound();
}

export async function requireAuth() {
  requireEnabled();
  if (!(await isAuthed())) redirect("/dashboard/login");
}
