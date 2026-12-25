// Sends website enquiries and job applications to the Google Apps Script web
// app, which adds them as rows in the leads Google Sheet.
// Setup: scripts/google-sheet-leads.gs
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

export type SheetColumn = { header: string; value: string };

export const sheetConfigured = () => Boolean(env.leadsSheet.url && env.leadsSheet.secret);

async function post(payload: Record<string, unknown>) {
  // text/plain avoids a CORS preflight; Apps Script reads the raw body either way.
  const res = await fetch(env.leadsSheet.url, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ secret: env.leadsSheet.secret, ...payload }),
    redirect: "follow",
    signal: AbortSignal.timeout(30_000), // saving a resume to Drive can take a few seconds
  });
  const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
  if (!res.ok || !data?.ok) {
    throw new Error(`Leads sheet rejected the request (HTTP ${res.status}): ${data?.error ?? "response was not JSON"}`);
  }
}

/** A contact-form enquiry: one row in the "Leads" tab. */
export const saveLeadToSheet = (lead: Lead) => post({ ...lead });

/** A file the sheet script saves to Drive; its link goes in the column named `header`. */
export type SheetFile = { header: string; name: string; mimeType: string; data: string };

/** A job application: one row in the role's own tab, one column per question. */
export const saveApplicationToSheet = (tab: string, columns: SheetColumn[], files: SheetFile[] = []) =>
  post({ type: "application", tab, columns, files });
