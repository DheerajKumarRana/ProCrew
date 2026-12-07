"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { ImapFlow } from "imapflow";
import { checkPassword, endSession, requireAuth, requireEnabled, startSession } from "@/lib/auth";
import { env, imapConfigured, smtpConfigured } from "@/lib/env";
import { sendMail, verifySmtp } from "@/lib/mail";
import { logEvent, nowIso } from "@/lib/outreach/db";
import { tick } from "@/lib/outreach/engine";
import { addLead, deleteLead, getLead, isEmail, isStatus, updateLead } from "@/lib/outreach/leads";
import { getSettings, saveSettings, type Template } from "@/lib/outreach/settings";
import { renderStep, SAMPLE_LEAD } from "@/lib/outreach/templates";

function back(path: string, flash: { ok?: string; err?: string }): never {
  const qs = new URLSearchParams(flash as Record<string, string>).toString();
  revalidatePath("/dashboard", "layout");
  redirect(`${path}${path.includes("?") ? "&" : "?"}${qs}`);
}

const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const returnTo = (fd: FormData, fallback: string) => {
  const r = str(fd, "returnTo");
  return r.startsWith("/dashboard") ? r : fallback;
};

// ─── Session ─────────────────────────────────────────────

export async function loginAction(fd: FormData) {
  requireEnabled();
  if (!env.dashboardPassword) redirect("/dashboard/login?err=nopass");
  // Slow down guessing.
  await new Promise((r) => setTimeout(r, 400));
  if (!checkPassword(str(fd, "password"))) redirect("/dashboard/login?err=wrong");
  await startSession();
  redirect("/dashboard");
}

export async function logoutAction() {
  await endSession();
  redirect("/dashboard/login");
}

// ─── Automation ──────────────────────────────────────────

export async function toggleAutomation(fd: FormData) {
  await requireAuth();
  const on = !getSettings().automationOn;
  if (on && !smtpConfigured()) back(returnTo(fd, "/dashboard"), { err: "Add SMTP_USER and SMTP_PASS to .env.local first." });
  saveSettings({ automationOn: on });
  logEvent("info", on ? "Automation turned ON." : "Automation turned OFF.");
  back(returnTo(fd, "/dashboard"), { ok: on ? "Automation is on. Emails go out during your sending window." : "Automation paused. Nothing will be sent." });
}

export async function sendNowAction(fd: FormData) {
  await requireAuth();
  const r = await tick({ sendNow: true });
  if (r.error) back(returnTo(fd, "/dashboard"), { err: r.error });
  back(returnTo(fd, "/dashboard"), r.sent ? { ok: "Sent 1 email. See the activity log." } : { err: r.skipped || "Nothing was sent." });
}

export async function checkRepliesAction(fd: FormData) {
  await requireAuth();
  if (!imapConfigured()) back(returnTo(fd, "/dashboard"), { err: "Inbox isn't configured. Add SMTP_USER / SMTP_PASS to .env.local." });
  const r = await tick({ checkNow: true });
  if (r.error) back(returnTo(fd, "/dashboard"), { err: `Inbox check failed: ${r.error}` });
  const i = r.inbox;
  back(returnTo(fd, "/dashboard"), {
    ok: i ? `Checked ${i.scanned} emails: ${i.replies} new replies, ${i.bounces} bounces, ${i.autoReplies} auto-replies.` : "Inbox checked.",
  });
}

// ─── Leads ───────────────────────────────────────────────

export async function addLeadAction(fd: FormData) {
  await requireAuth();
  const email = str(fd, "email");
  if (!str(fd, "brand") || !isEmail(email)) back("/dashboard/leads", { err: "A brand name and a valid email are required." });
  const lead = addLead({
    brand: str(fd, "brand"),
    email,
    contact_name: str(fd, "contact_name"),
    website: str(fd, "website"),
    niche: str(fd, "niche"),
    personal_note: str(fd, "personal_note"),
    source: str(fd, "source") || "Manual",
    status: fd.get("queue") ? "queued" : "new",
  });
  if (!lead) back("/dashboard/leads", { err: `${email} is already in your list.` });
  back("/dashboard/leads", { ok: `Added ${lead.brand}${lead.status === "queued" ? " and queued it" : ""}.` });
}

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(cell);
      cell = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell);
      if (row.some((x) => x.trim())) rows.push(row);
      row = [];
      cell = "";
    } else cell += c;
  }
  row.push(cell);
  if (row.some((x) => x.trim())) rows.push(row);
  return rows;
}

const HEADER_ALIASES: Record<string, string[]> = {
  brand: ["brand", "company", "store", "business", "brand name", "company name"],
  email: ["email", "email address", "e-mail", "mail"],
  contact_name: ["contact_name", "name", "contact", "first name", "first_name", "full name", "founder"],
  website: ["website", "url", "site", "domain", "store url"],
  niche: ["niche", "industry", "category", "vertical"],
  personal_note: ["personal_note", "note", "personal note", "personalization", "icebreaker", "observation", "line"],
  source: ["source", "where found", "found on"],
};

export async function importCsvAction(fd: FormData) {
  await requireAuth();
  let text = str(fd, "csv");
  const file = fd.get("file");
  if (file instanceof File && file.size > 0) {
    if (file.size > 2_000_000) back("/dashboard/leads", { err: "That file is over 2 MB. Split it into smaller files." });
    text = await file.text();
  }
  if (!text) back("/dashboard/leads", { err: "Choose a CSV file or paste CSV text." });

  const rows = parseCsv(text.replace(/^﻿/, ""));
  if (rows.length < 2) back("/dashboard/leads", { err: "The CSV needs a header row and at least one lead." });
  const header = rows[0].map((h) => h.trim().toLowerCase());
  const col: Record<string, number> = {};
  for (const [field, aliases] of Object.entries(HEADER_ALIASES)) {
    const idx = header.findIndex((h) => aliases.includes(h));
    if (idx >= 0) col[field] = idx;
  }
  if (col.email === undefined) back("/dashboard/leads", { err: `No "email" column found. Columns seen: ${header.join(", ")}` });

  const queue = Boolean(fd.get("queue"));
  let added = 0, dupes = 0, invalid = 0;
  for (const r of rows.slice(1)) {
    const get = (f: string) => (col[f] !== undefined ? (r[col[f]] ?? "").trim() : "");
    const email = get("email");
    if (!isEmail(email)) {
      invalid++;
      continue;
    }
    const brand = get("brand") || get("website").replace(/^https?:\/\/(www\.)?/, "").split(/[/.]/)[0] || email.split("@")[1];
    const lead = addLead({
      brand,
      email,
      contact_name: get("contact_name"),
      website: get("website"),
      niche: get("niche"),
      personal_note: get("personal_note"),
      source: get("source") || "CSV import",
      status: queue ? "queued" : "new",
    });
    if (lead) added++;
    else dupes++;
  }
  logEvent("info", `Imported ${added} leads from CSV.`);
  back("/dashboard/leads", {
    ok: `Imported ${added} lead${added === 1 ? "" : "s"}${queue ? " (queued)" : " as drafts"}. ${dupes} already existed, ${invalid} had no valid email.`,
  });
}

export async function updateLeadAction(fd: FormData) {
  await requireAuth();
  const id = Number(str(fd, "id"));
  const lead = getLead(id);
  if (!lead) back("/dashboard/leads", { err: "Lead not found." });
  const email = str(fd, "email");
  if (!isEmail(email) || !str(fd, "brand")) back(`/dashboard/leads/${id}`, { err: "A brand name and a valid email are required." });
  try {
    updateLead(id, {
      brand: str(fd, "brand"),
      email: email.toLowerCase(),
      contact_name: str(fd, "contact_name") || null,
      website: str(fd, "website") || null,
      niche: str(fd, "niche") || null,
      personal_note: str(fd, "personal_note") || null,
      notes: str(fd, "notes") || null,
    });
  } catch {
    back(`/dashboard/leads/${id}`, { err: `${email} belongs to another lead.` });
  }
  back(`/dashboard/leads/${id}`, { ok: "Saved." });
}

/** Moves a lead to a status, keeping the sequence consistent. */
function applyStatus(id: number, status: string) {
  const lead = getLead(id);
  if (!lead || !isStatus(status)) return false;
  if (status === "queued") {
    // "Queue / resume": a lead mid-sequence resumes its follow-ups instead of restarting.
    if (lead.step === 0) updateLead(id, { status: "queued", next_send_at: null });
    else updateLead(id, { status: "contacted", next_send_at: nowIso() });
  } else if (status === "contacted") {
    updateLead(id, { status, next_send_at: lead.next_send_at ?? nowIso() });
  } else {
    updateLead(id, { status, next_send_at: null });
  }
  return true;
}

export async function setStatusAction(fd: FormData) {
  await requireAuth();
  const id = Number(str(fd, "id"));
  const status = str(fd, "status");
  if (!applyStatus(id, status)) back(returnTo(fd, `/dashboard/leads/${id}`), { err: "Couldn't update that lead." });
  back(returnTo(fd, `/dashboard/leads/${id}`), { ok: "Status updated." });
}

export async function bulkAction(fd: FormData) {
  await requireAuth();
  const ids = fd.getAll("ids").map(Number).filter(Boolean);
  const op = str(fd, "op");
  const to = returnTo(fd, "/dashboard/leads");
  if (!ids.length) back(to, { err: "Select at least one lead first." });
  if (op === "delete") ids.forEach(deleteLead);
  else if (op === "queue") ids.forEach((id) => {
    const l = getLead(id);
    if (l && ["new", "paused"].includes(l.status)) applyStatus(id, "queued");
  });
  else if (op === "pause") ids.forEach((id) => {
    const l = getLead(id);
    if (l && ["queued", "contacted"].includes(l.status)) applyStatus(id, "paused");
  });
  else back(to, { err: "Unknown action." });
  back(to, { ok: `${op === "delete" ? "Deleted" : op === "queue" ? "Queued" : "Paused"} ${ids.length} lead${ids.length === 1 ? "" : "s"}.` });
}

export async function deleteLeadAction(fd: FormData) {
  await requireAuth();
  deleteLead(Number(str(fd, "id")));
  back("/dashboard/leads", { ok: "Lead deleted." });
}

// ─── Templates & settings ────────────────────────────────

export async function saveTemplatesAction(fd: FormData) {
  await requireAuth();
  const templates: Template[] = [];
  for (let i = 0; i < 3; i++) {
    const subject = str(fd, `subject_${i}`);
    const body = String(fd.get(`body_${i}`) ?? "").replace(/\r\n/g, "\n").trim();
    if (i === 0 && (!subject || !body)) back("/dashboard/templates", { err: "The first email needs a subject and a body." });
    if (body) templates.push({ subject, body });
  }
  saveSettings({ templates });
  back("/dashboard/templates", { ok: `Saved. Your sequence has ${templates.length} email${templates.length === 1 ? "" : "s"}.` });
}

export async function resetTemplatesAction() {
  await requireAuth();
  const { DEFAULT_TEMPLATES } = await import("@/lib/outreach/settings");
  saveSettings({ templates: DEFAULT_TEMPLATES });
  back("/dashboard/templates", { ok: "Templates reset to the defaults." });
}

const clampInt = (v: string, min: number, max: number, dflt: number) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : dflt;
};

export async function saveSettingsAction(fd: FormData) {
  await requireAuth();
  const cur = getSettings();
  const tz = str(fd, "timezone") || cur.timezone;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: tz });
  } catch {
    back("/dashboard/settings", { err: `"${tz}" isn't a valid time zone. Try Asia/Kolkata or America/New_York.` });
  }
  const gapMin = clampInt(str(fd, "gapMinMinutes"), 2, 120, cur.gapMinMinutes);
  const startH = clampInt(str(fd, "windowStartHour"), 0, 23, cur.windowStartHour);
  const workdays = fd.getAll("workdays").map(Number).filter((d) => d >= 0 && d <= 6);
  if (!workdays.length) back("/dashboard/settings", { err: "Pick at least one sending day." });
  saveSettings({
    dailyLimit: clampInt(str(fd, "dailyLimit"), 1, 200, cur.dailyLimit),
    gapMinMinutes: gapMin,
    gapMaxMinutes: Math.max(gapMin, clampInt(str(fd, "gapMaxMinutes"), 2, 240, cur.gapMaxMinutes)),
    windowStartHour: startH,
    windowEndHour: Math.max(startH + 1, clampInt(str(fd, "windowEndHour"), 1, 24, cur.windowEndHour)),
    workdays,
    timezone: tz,
    followUpDays: [clampInt(str(fd, "followUp1"), 1, 30, 3), clampInt(str(fd, "followUp2"), 1, 30, 5)],
    inboxIntervalMinutes: clampInt(str(fd, "inboxIntervalMinutes"), 2, 240, cur.inboxIntervalMinutes),
    portfolioUrl: str(fd, "portfolioUrl") || cur.portfolioUrl,
  });
  back("/dashboard/settings", { ok: "Settings saved." });
}

export async function testConnectionAction() {
  await requireAuth();
  const lines: string[] = [];
  let failed = false;
  if (!smtpConfigured()) {
    lines.push("✗ Sending (SMTP): SMTP_USER / SMTP_PASS not set in .env.local");
    failed = true;
  } else {
    try {
      await verifySmtp();
      lines.push(`✓ Sending (SMTP): connected as ${env.smtp.user}`);
    } catch (e) {
      failed = true;
      lines.push(`✗ Sending (SMTP): ${(e as Error).message}`);
    }
  }
  if (!imapConfigured()) {
    lines.push("✗ Inbox (IMAP): not configured");
    failed = true;
  } else {
    const client = new ImapFlow({ host: env.imap.host, port: env.imap.port, secure: true, auth: { user: env.imap.user, pass: env.imap.pass }, logger: false });
    try {
      await client.connect();
      await client.logout();
      lines.push(`✓ Inbox (IMAP): connected to ${env.imap.host}`);
    } catch (e) {
      failed = true;
      lines.push(`✗ Inbox (IMAP): ${(e as Error).message}. For Gmail, enable IMAP in Gmail settings.`);
    }
  }
  back("/dashboard/settings", failed ? { err: lines.join("\n") } : { ok: lines.join("\n") });
}

export async function sendTestEmailAction() {
  await requireAuth();
  if (!smtpConfigured()) back("/dashboard/templates", { err: "Add SMTP_USER and SMTP_PASS to .env.local first." });
  const s = getSettings();
  const email = renderStep(s.templates, 0, SAMPLE_LEAD, { senderName: env.senderName, portfolioUrl: s.portfolioUrl });
  try {
    await sendMail({ to: env.smtp.user, subject: `[TEST] ${email.subject}`, text: email.body });
  } catch (e) {
    back("/dashboard/templates", { err: `Test failed: ${(e as Error).message}` });
  }
  back("/dashboard/templates", { ok: `Test email sent to ${env.smtp.user}. Check how it looks in your inbox.` });
}
