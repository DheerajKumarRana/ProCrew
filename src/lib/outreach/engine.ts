import "server-only";
import { env, imapConfigured, smtpConfigured } from "@/lib/env";
import { sendMail } from "@/lib/mail";
import { db, logEvent, nowIso } from "./db";
import { checkInbox, type InboxResult } from "./inbox";
import { addMessage, messagesFor, updateLead, type Lead } from "./leads";
import { getSettings, getState, saveSettings, setState, type Settings } from "./settings";
import { renderStep } from "./templates";

const DAY = 86_400_000;
const g = globalThis as unknown as { __outreachBusy?: boolean; __outreachTimer?: NodeJS.Timeout };

/** Hour, weekday and calendar day of `date` in the given IANA time zone. */
export function zoned(date: Date, timeZone: string) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      hour: "numeric",
      weekday: "short",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    })
      .formatToParts(date)
      .map((p) => [p.type, p.value])
  );
  const weekday = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.weekday);
  return { hour: Number(parts.hour), weekday, day: `${parts.year}-${parts.month}-${parts.day}` };
}

export function windowOpen(s: Settings, at = new Date()) {
  const z = zoned(at, s.timezone);
  return s.workdays.includes(z.weekday) && z.hour >= s.windowStartHour && z.hour < s.windowEndHour;
}

export function sentToday(s: Settings): number {
  const since = new Date(Date.now() - 1.5 * DAY).toISOString();
  const rows = db()
    .prepare("SELECT created_at FROM messages WHERE direction = 'out' AND status = 'sent' AND created_at >= ?")
    .all(since) as { created_at: string }[];
  const today = zoned(new Date(), s.timezone).day;
  return rows.filter((r) => zoned(new Date(r.created_at), s.timezone).day === today).length;
}

function nextDueLead(s: Settings): Lead | null {
  const now = nowIso();
  const followUp = db()
    .prepare(
      `SELECT * FROM leads WHERE status = 'contacted' AND next_send_at IS NOT NULL AND next_send_at <= ?
       AND step < ? ORDER BY next_send_at ASC LIMIT 1`
    )
    .get(now, s.templates.length) as Lead | undefined;
  if (followUp) return followUp;
  return (
    (db()
      .prepare("SELECT * FROM leads WHERE status = 'queued' AND kind = 'outbound' ORDER BY created_at ASC LIMIT 1")
      .get() as Lead | undefined) ?? null
  );
}

/** Sends the next email in this lead's sequence. */
async function sendStep(lead: Lead, s: Settings): Promise<boolean> {
  const step = lead.step;
  const email = renderStep(s.templates, step, lead, { senderName: env.senderName, portfolioUrl: s.portfolioUrl });
  const thread = messagesFor(lead.id)
    .filter((m) => m.direction === "out" && m.status === "sent" && m.message_id)
    .map((m) => m.message_id as string);

  try {
    const messageId = await sendMail({
      to: lead.email,
      subject: email.subject,
      text: email.body,
      inReplyTo: email.isReply ? thread[thread.length - 1] : undefined,
      references: email.isReply ? thread : undefined,
      unsubscribe: true,
    });
    const now = new Date();
    const moreSteps = step + 1 < s.templates.length;
    // After the last email, wait a week for a late reply before calling it "no reply".
    const waitDays = moreSteps ? s.followUpDays[step] ?? 3 : 7;
    addMessage({ lead_id: lead.id, direction: "out", step, subject: email.subject, body: email.body, message_id: messageId, status: "sent", error: null });
    updateLead(lead.id, {
      step: step + 1,
      status: "contacted",
      last_sent_at: now.toISOString(),
      next_send_at: new Date(now.getTime() + waitDays * DAY).toISOString(),
    });
    logEvent("info", `Sent ${step === 0 ? "first email" : `follow-up ${step}`} to ${lead.email} (${lead.brand}).`);
    return true;
  } catch (err) {
    const e = err as { message?: string; code?: string; responseCode?: number };
    const message = e.message || String(err);
    addMessage({ lead_id: lead.id, direction: "out", step, subject: email.subject, body: email.body, message_id: null, status: "failed", error: message });
    if (e.code === "EAUTH") {
      saveSettings({ automationOn: false });
      logEvent("error", `Gmail rejected the login, so automation was turned off. Check SMTP_USER / SMTP_PASS (use an App Password). ${message}`);
    } else if (e.responseCode && e.responseCode >= 550 && e.responseCode < 560) {
      updateLead(lead.id, { status: "bounced", next_send_at: null });
      logEvent("warn", `${lead.email} was rejected by the mail server (${e.responseCode}). Marked as bounced.`);
    } else {
      updateLead(lead.id, { status: "paused", notes: `${lead.notes ? lead.notes + "\n" : ""}Send failed: ${message}` });
      logEvent("error", `Couldn't send to ${lead.email}: ${message}. Lead paused.`);
    }
    return false;
  }
}

export type TickResult = {
  sent: number;
  inbox?: InboxResult;
  skipped?: string;
  error?: string;
};

/**
 * One automation cycle: checks the inbox when due, then sends at most one
 * email if automation is on, the window is open, and limits allow.
 *
 * `sendNow` ignores the on/off switch, sending window and spacing (but still
 * respects the daily limit); `checkNow` forces an inbox check.
 */
export async function tick(opts: { sendNow?: boolean; checkNow?: boolean } = {}): Promise<TickResult> {
  if (g.__outreachBusy) return { sent: 0, skipped: "Another run is in progress." };
  g.__outreachBusy = true;
  const result: TickResult = { sent: 0 };
  try {
    const s = getSettings();
    setState("lastTick", nowIso());

    // Leads whose last email went unanswered for a week.
    db()
      .prepare("UPDATE leads SET status = 'no_reply', next_send_at = NULL, updated_at = ? WHERE status = 'contacted' AND step >= ? AND next_send_at <= ?")
      .run(nowIso(), s.templates.length, nowIso());

    // Inbox
    const lastInbox = getState("lastInboxCheck");
    const inboxDue = !lastInbox || Date.now() - Date.parse(lastInbox) > s.inboxIntervalMinutes * 60_000;
    if (imapConfigured() && (opts.checkNow || inboxDue)) {
      const since = lastInbox ? new Date(Date.parse(lastInbox) - 2 * DAY) : new Date(Date.now() - 30 * DAY);
      try {
        result.inbox = await checkInbox(since);
        setState("lastInboxCheck", nowIso());
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        setState("lastInboxCheck", nowIso()); // don't retry every minute
        logEvent("error", `Inbox check failed: ${msg}`);
        result.error = msg;
      }
    }

    // Sending
    if (!smtpConfigured()) return { ...result, skipped: "SMTP not configured." };
    if (!opts.sendNow) {
      if (opts.checkNow) return result;
      if (!s.automationOn) return { ...result, skipped: "Automation is off." };
      if (!windowOpen(s)) return { ...result, skipped: "Outside the sending window." };
      const notBefore = getState("nextSendNotBefore");
      if (notBefore && Date.now() < Date.parse(notBefore)) return { ...result, skipped: "Spacing out sends." };
    }
    if (sentToday(s) >= s.dailyLimit) return { ...result, skipped: `Daily limit of ${s.dailyLimit} reached.` };

    let lead = nextDueLead(s);
    if (!lead) return { ...result, skipped: "Nothing due to send." };

    // Before a follow-up, make sure they haven't just replied.
    const checkedAt = getState("lastInboxCheck");
    if (lead.step > 0 && imapConfigured() && (!checkedAt || Date.now() - Date.parse(checkedAt) > 2 * 60_000)) {
      try {
        const r = await checkInbox(new Date(Date.now() - 3 * DAY));
        setState("lastInboxCheck", nowIso());
        result.inbox = result.inbox ?? r;
      } catch {
        return { ...result, skipped: "Inbox unreachable; holding follow-ups until replies can be checked." };
      }
      lead = nextDueLead(s);
      if (!lead) return { ...result, skipped: "Nothing due to send." };
    }

    if (await sendStep(lead, s)) result.sent = 1;
    const gap = s.gapMinMinutes + Math.random() * Math.max(0, s.gapMaxMinutes - s.gapMinMinutes);
    setState("nextSendNotBefore", new Date(Date.now() + gap * 60_000).toISOString());
    return result;
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    logEvent("error", `Automation error: ${msg}`);
    return { ...result, error: msg };
  } finally {
    g.__outreachBusy = false;
  }
}

/** Starts the once-a-minute background loop (called from instrumentation). */
export function startScheduler() {
  if (g.__outreachTimer) return;
  g.__outreachTimer = setInterval(() => {
    tick().catch((err) => console.error("[outreach] tick failed", err));
  }, 60_000);
  // First run shortly after boot.
  setTimeout(() => tick().catch(() => {}), 5_000);
  console.log("[outreach] scheduler started: checking every minute");
}

export function automationStatus() {
  const s = getSettings();
  const q = (sql: string, ...a: string[]) => (db().prepare(sql).get(...a) as { n: number }).n;
  return {
    settings: s,
    smtpOk: smtpConfigured(),
    imapOk: imapConfigured(),
    windowOpen: windowOpen(s),
    sentToday: sentToday(s),
    queued: q("SELECT COUNT(*) AS n FROM leads WHERE status = 'queued'"),
    followUpsDue: q(
      "SELECT COUNT(*) AS n FROM leads WHERE status = 'contacted' AND next_send_at <= ? AND step < " + s.templates.length,
      nowIso()
    ),
    lastTick: getState("lastTick"),
    lastInboxCheck: getState("lastInboxCheck"),
    nextSendNotBefore: getState("nextSendNotBefore"),
  };
}
