import "server-only";
import { db, nowIso } from "./db";

export const STATUSES = {
  new: { label: "Draft", tone: "muted", help: "Added but not queued. Review the personal note, then queue it." },
  queued: { label: "Queued", tone: "info", help: "Will receive the first email in the next sending window." },
  contacted: { label: "Contacted", tone: "gold", help: "Emailed; follow-ups go out automatically until they reply." },
  no_reply: { label: "No reply", tone: "muted", help: "Every email in the sequence was sent without a reply." },
  replied: { label: "Replied", tone: "ok", help: "They replied. Follow-ups stopped. Answer them personally!" },
  interested: { label: "Interested", tone: "ok", help: "Positive reply, keep the conversation going." },
  meeting: { label: "Call booked", tone: "ok", help: "A call or meeting is scheduled." },
  won: { label: "Won", tone: "gold", help: "They became a client." },
  lost: { label: "Lost", tone: "muted", help: "Talked, but it didn't go ahead." },
  not_interested: { label: "Not interested", tone: "bad", help: "Said no or asked to stop. Never emailed again." },
  bounced: { label: "Bounced", tone: "bad", help: "The address doesn't exist. Never emailed again." },
  paused: { label: "Paused", tone: "warn", help: "Automation skips this lead until you resume it." },
  inbound: { label: "Inbound enquiry", tone: "gold", help: "Came in through your website contact form." },
} as const;

export type Status = keyof typeof STATUSES;
export const isStatus = (s: string): s is Status => s in STATUSES;

export type Lead = {
  id: number;
  brand: string;
  contact_name: string | null;
  email: string;
  website: string | null;
  niche: string | null;
  personal_note: string | null;
  source: string | null;
  kind: "outbound" | "inbound";
  status: Status;
  step: number;
  next_send_at: string | null;
  last_sent_at: string | null;
  replied_at: string | null;
  reply_snippet: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
};

export type Message = {
  id: number;
  lead_id: number;
  direction: "out" | "in";
  step: number | null;
  subject: string | null;
  body: string | null;
  message_id: string | null;
  status: "sent" | "failed" | "reply" | "bounce" | "auto";
  error: string | null;
  created_at: string;
};

export type LeadInput = {
  brand: string;
  email: string;
  contact_name?: string | null;
  website?: string | null;
  niche?: string | null;
  personal_note?: string | null;
  source?: string | null;
  kind?: "outbound" | "inbound";
  status?: Status;
  notes?: string | null;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const isEmail = (s: string) => EMAIL_RE.test(s.trim());

const clean = (v: string | null | undefined) => {
  const t = (v ?? "").trim();
  return t ? t : null;
};

/** Inserts a lead. Returns null when the email is invalid or already exists. */
export function addLead(input: LeadInput): Lead | null {
  const email = input.email.trim().toLowerCase();
  if (!isEmail(email) || !input.brand.trim()) return null;
  const now = nowIso();
  const res = db()
    .prepare(
      `INSERT OR IGNORE INTO leads
        (brand, contact_name, email, website, niche, personal_note, source, kind, status, notes, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      input.brand.trim(),
      clean(input.contact_name),
      email,
      clean(input.website),
      clean(input.niche),
      clean(input.personal_note),
      clean(input.source),
      input.kind ?? "outbound",
      input.status ?? "new",
      clean(input.notes),
      now,
      now
    );
  if (!res.changes) return null;
  return getLead(Number(res.lastInsertRowid));
}

export function getLead(id: number): Lead | null {
  return (db().prepare("SELECT * FROM leads WHERE id = ?").get(id) as Lead | undefined) ?? null;
}

export function findLeadByEmail(email: string): Lead | null {
  return (
    (db().prepare("SELECT * FROM leads WHERE email = ? COLLATE NOCASE").get(email.trim()) as Lead | undefined) ?? null
  );
}

export function listLeads(opts: { status?: string; q?: string } = {}): Lead[] {
  const where: string[] = [];
  const args: string[] = [];
  if (opts.status && opts.status !== "all") {
    if (opts.status === "active") where.push("status IN ('queued','contacted')");
    else if (opts.status === "positive") where.push("status IN ('replied','interested','meeting','won','inbound')");
    else {
      where.push("status = ?");
      args.push(opts.status);
    }
  }
  if (opts.q) {
    where.push("(brand LIKE ? OR email LIKE ? OR contact_name LIKE ? OR website LIKE ? OR niche LIKE ?)");
    const like = `%${opts.q}%`;
    args.push(like, like, like, like, like);
  }
  const sql = `SELECT * FROM leads ${where.length ? "WHERE " + where.join(" AND ") : ""}
               ORDER BY COALESCE(replied_at, last_sent_at, created_at) DESC LIMIT 1000`;
  return db().prepare(sql).all(...args) as Lead[];
}

export function updateLead(id: number, patch: Partial<Omit<Lead, "id" | "created_at">>) {
  const entries = Object.entries(patch).filter(([, v]) => v !== undefined);
  if (!entries.length) return;
  const sets = entries.map(([k]) => `${k} = ?`).join(", ");
  const values = entries.map(([, v]) => (v as string | number | null) ?? null);
  db()
    .prepare(`UPDATE leads SET ${sets}, updated_at = ? WHERE id = ?`)
    .run(...values, nowIso(), id);
}

export function deleteLead(id: number) {
  db().prepare("DELETE FROM leads WHERE id = ?").run(id);
}

export function messagesFor(leadId: number): Message[] {
  return db().prepare("SELECT * FROM messages WHERE lead_id = ? ORDER BY id ASC").all(leadId) as Message[];
}

export function addMessage(m: Omit<Message, "id" | "created_at"> & { created_at?: string }) {
  db()
    .prepare(
      `INSERT INTO messages (lead_id, direction, step, subject, body, message_id, status, error, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(m.lead_id, m.direction, m.step, m.subject, m.body, m.message_id, m.status, m.error, m.created_at ?? nowIso());
}

export function statusCounts(): Record<string, number> {
  const rows = db().prepare("SELECT status, COUNT(*) AS n FROM leads GROUP BY status").all() as {
    status: string;
    n: number;
  }[];
  return Object.fromEntries(rows.map((r) => [r.status, r.n]));
}

/** Statuses after which automation must never email the lead again. */
export const STOPPED: Status[] = ["replied", "interested", "meeting", "won", "lost", "not_interested", "bounced", "inbound"];
