import "server-only";
import { ImapFlow } from "imapflow";
import { simpleParser, type ParsedMail } from "mailparser";
import { env, imapConfigured } from "@/lib/env";
import { db, logEvent } from "./db";
import { addMessage, findLeadByEmail, getLead, updateLead, type Lead } from "./leads";

const NEGATIVE =
  /\b(unsubscribe|remove me|not interested|no thanks|no thank you|stop (emailing|sending|contacting)|do not (email|contact)|don'?t (email|contact)|take me off)\b/i;
const AUTO_SUBJECT = /(out of (the )?office|automatic reply|auto[- ]?reply|autoreply|on (annual )?leave|vacation)/i;
const BOUNCE_FROM = /(mailer-daemon|postmaster)/i;
const BOUNCE_SUBJECT =
  /(undeliver|delivery status notification|delivery (has )?failed|delivery failure|returned mail|failure notice|address not found|mail delivery)/i;
const EMAIL_IN_TEXT = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;

/** Keeps only what they wrote, dropping the quoted thread below it. */
export function stripQuoted(text: string): string {
  const lines = text.replace(/\r/g, "").split("\n");
  const out: string[] = [];
  for (const line of lines) {
    if (/^On .+wrote:\s*$/i.test(line) || /^-{2,}\s*Original Message/i.test(line) || /^From:\s.+/i.test(line)) break;
    if (line.startsWith(">")) continue;
    out.push(line);
  }
  return out.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

export type InboxResult = { scanned: number; replies: number; bounces: number; autoReplies: number };

/** Reads new inbox messages since `since` and records replies, bounces and auto-replies. */
export async function checkInbox(since: Date): Promise<InboxResult> {
  if (!imapConfigured()) throw new Error("IMAP is not configured. Set SMTP_USER/SMTP_PASS (or IMAP_*) in .env.local.");
  const result: InboxResult = { scanned: 0, replies: 0, bounces: 0, autoReplies: 0 };

  const client = new ImapFlow({
    host: env.imap.host,
    port: env.imap.port,
    secure: true,
    auth: { user: env.imap.user, pass: env.imap.pass },
    logger: false,
  });

  const parsed: ParsedMail[] = [];
  await client.connect();
  try {
    const lock = await client.getMailboxLock("INBOX");
    try {
      const uids = await client.search({ since }, { uid: true });
      if (uids && uids.length) {
        // Newest 300 at most per run keeps a first sync fast.
        const recent = uids.slice(-300);
        for await (const msg of client.fetch(recent, { uid: true, source: true }, { uid: true })) {
          if (msg.source) parsed.push(await simpleParser(msg.source));
        }
      }
    } finally {
      lock.release();
    }
  } finally {
    await client.logout().catch(() => {});
  }

  return processMessages(parsed, result);
}

/** Records replies, bounces and auto-replies from already-parsed emails. */
export function processMessages(
  parsed: ParsedMail[],
  result: InboxResult = { scanned: 0, replies: 0, bounces: 0, autoReplies: 0 }
): InboxResult {
  const seen = db().prepare("SELECT 1 FROM messages WHERE direction = 'in' AND message_id = ?");
  const outByMid = db().prepare("SELECT lead_id FROM messages WHERE direction = 'out' AND message_id = ?");
  const me = env.smtp.user.toLowerCase();

  for (const mail of parsed) {
    result.scanned++;
    const mid = mail.messageId || null;
    if (mid && seen.get(mid)) continue;

    const from = mail.from?.value?.[0]?.address?.toLowerCase() || "";
    if (!from || from === me) continue;
    const subject = mail.subject || "";
    const text = mail.text || "";

    // 1. Bounces: find which lead the failed address belongs to.
    if (BOUNCE_FROM.test(from) || BOUNCE_SUBJECT.test(subject)) {
      const failed = new Set<string>();
      const header = mail.headers.get("x-failed-recipients");
      if (typeof header === "string") header.split(",").forEach((e) => failed.add(e.trim().toLowerCase()));
      (text.match(EMAIL_IN_TEXT) || []).forEach((e) => failed.add(e.toLowerCase()));
      for (const addr of failed) {
        const lead = findLeadByEmail(addr);
        if (lead && lead.step > 0 && lead.status !== "bounced") {
          updateLead(lead.id, { status: "bounced", next_send_at: null });
          addMessage({ lead_id: lead.id, direction: "in", step: null, subject, body: text.slice(0, 2000), message_id: mid, status: "bounce", error: null, created_at: (mail.date ?? new Date()).toISOString() });
          logEvent("warn", `Bounce: ${lead.email} (${lead.brand}) doesn't exist. Marked as bounced.`);
          result.bounces++;
          break;
        }
      }
      continue;
    }

    // 2. Match the sender to a lead, by thread first, then by address.
    const refs = [mail.inReplyTo, ...(Array.isArray(mail.references) ? mail.references : mail.references ? [mail.references] : [])]
      .filter(Boolean) as string[];
    let lead: Lead | null = null;
    for (const r of refs) {
      const row = outByMid.get(r) as { lead_id: number } | undefined;
      if (row) {
        lead = getLead(row.lead_id);
        break;
      }
    }
    if (!lead) {
      const byAddr = findLeadByEmail(from);
      if (byAddr && byAddr.step > 0) lead = byAddr;
    }
    if (!lead) continue;

    const when = (mail.date ?? new Date()).toISOString();
    const autoHeader = String(mail.headers.get("auto-submitted") ?? "no").toLowerCase();
    const isAuto = (autoHeader && autoHeader !== "no") || AUTO_SUBJECT.test(subject) || mail.headers.has("x-autoreply");

    if (isAuto) {
      addMessage({ lead_id: lead.id, direction: "in", step: null, subject, body: stripQuoted(text).slice(0, 2000), message_id: mid, status: "auto", error: null, created_at: when });
      logEvent("info", `Auto-reply from ${lead.brand} (out of office?). Sequence continues.`);
      result.autoReplies++;
      continue;
    }

    // 3. A real reply: stop the sequence and surface it.
    const said = stripQuoted(text);
    const negative = NEGATIVE.test(said) || /^\s*no\.?\s*$/i.test(said);
    const keepManual = ["interested", "meeting", "won", "lost"].includes(lead.status);
    updateLead(lead.id, {
      status: negative ? "not_interested" : keepManual ? lead.status : "replied",
      replied_at: when,
      reply_snippet: said.slice(0, 500),
      next_send_at: null,
    });
    addMessage({ lead_id: lead.id, direction: "in", step: null, subject, body: said.slice(0, 5000), message_id: mid, status: "reply", error: null, created_at: when });
    logEvent("info", `${negative ? "Opt-out" : "Reply"} from ${lead.contact_name || lead.email} at ${lead.brand}.`);
    result.replies++;
  }

  return result;
}
