// Sends a contact-form enquiry to the Google Apps Script web app, which adds
// it as a new row in the leads Google Sheet. Setup: scripts/google-sheet-leads.gs
import "server-only";
import { env } from "@/lib/env";

export type Lead = {
  name: string;
  email: string;
  website: string;
  service: string;
  budget: string;
  message: string;
};

export const sheetConfigured = () => Boolean(env.leadsSheet.url && env.leadsSheet.secret);

export async function saveLeadToSheet(lead: Lead) {
  // text/plain avoids a CORS preflight; Apps Script reads the raw body either way.
  const res = await fetch(env.leadsSheet.url, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ secret: env.leadsSheet.secret, ...lead }),
    redirect: "follow",
    signal: AbortSignal.timeout(15_000),
  });
  const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
  if (!res.ok || !data?.ok) {
    throw new Error(`Leads sheet rejected the enquiry (HTTP ${res.status}): ${data?.error ?? "response was not JSON"}`);
  }
}
