import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isAuthed, requireEnabled } from "@/lib/auth";
import { env } from "@/lib/env";
import { loginAction } from "../actions";
import { SubmitButton } from "@/components/dash/submit-button";

export const metadata: Metadata = { title: "Dashboard login", robots: { index: false } };
// Env is read at request time, so this page must never be prerendered at build.
export const dynamic = "force-dynamic";

export default async function Login({ searchParams }: { searchParams: Promise<{ err?: string }> }) {
  requireEnabled();
  if (await isAuthed()) redirect("/dashboard");
  const { err } = await searchParams;
  const noPassword = !env.dashboardPassword;

  return (
    <main className="dash grid place-items-center px-6">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-gold/40 font-display text-xs font-bold tracking-widest text-gold">
            PC
          </span>
          <h1 className="mt-5 text-2xl font-bold">Outreach dashboard</h1>
          <p className="mt-2 text-sm text-ivory-muted">Private. Only you can see this.</p>
        </div>
        {noPassword ? (
          <div className="card p-6 text-sm text-ivory-muted">
            Set <code className="text-gold">DASHBOARD_PASSWORD</code> in <code className="text-gold">.env.local</code>, then restart the
            server.
          </div>
        ) : (
          <form action={loginAction} className="card space-y-4 p-6">
            <div>
              <label className="label" htmlFor="password">Password</label>
              <input id="password" name="password" type="password" required autoFocus className="input" autoComplete="current-password" />
            </div>
            {err === "wrong" && <p role="alert" className="text-sm text-bad">Wrong password.</p>}
            <SubmitButton className="w-full" pendingText="Checking…">Sign in</SubmitButton>
          </form>
        )}
      </div>
    </main>
  );
}
