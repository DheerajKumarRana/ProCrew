import Link from "next/link";
import { Inbox, Pause, Play, RefreshCw, Send } from "lucide-react";
import { db } from "@/lib/outreach/db";
import { automationStatus, zoned } from "@/lib/outreach/engine";
import { statusCounts, type Lead } from "@/lib/outreach/leads";
import { checkRepliesAction, sendNowAction, toggleAutomation } from "../actions";
import { Flash, PageHead, Panel, StatusBadge, fmtDate, timeAgo } from "@/components/dash/ui";
import { SubmitButton } from "@/components/dash/submit-button";

const DAYS = 14;
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default async function Overview({ searchParams }: { searchParams: Promise<{ ok?: string; err?: string }> }) {
  const flash = await searchParams;
  const st = automationStatus();
  const s = st.settings;
  const counts = statusCounts();
  const c = (...k: string[]) => k.reduce((n, key) => n + (counts[key] ?? 0), 0);

  const q = (sql: string, ...a: string[]) => (db().prepare(sql).get(...a) as { n: number }).n;
  const totalLeads = q("SELECT COUNT(*) AS n FROM leads");
  const contacted = q("SELECT COUNT(*) AS n FROM leads WHERE step > 0");
  const emailsSent = q("SELECT COUNT(*) AS n FROM messages WHERE direction = 'out' AND status = 'sent'");
  const replied = q("SELECT COUNT(*) AS n FROM leads WHERE step > 0 AND replied_at IS NOT NULL");
  const bounced = c("bounced");
  const positive = c("interested", "meeting", "won");
  const replyRate = contacted ? Math.round((replied / contacted) * 100) : 0;

  // Last 14 days of sends and replies, bucketed by day in your time zone.
  const since = new Date(Date.now() - (DAYS + 1) * 86_400_000).toISOString();
  const msgs = db()
    .prepare("SELECT direction, status, created_at FROM messages WHERE created_at >= ? AND status IN ('sent','reply')")
    .all(since) as { direction: string; status: string; created_at: string }[];
  const days = Array.from({ length: DAYS }, (_, i) => {
    const d = new Date(Date.now() - (DAYS - 1 - i) * 86_400_000);
    const z = zoned(d, s.timezone);
    return { key: z.day, label: `${Number(z.day.slice(8))}`, weekday: WEEKDAYS[z.weekday], sent: 0, replies: 0 };
  });
  const byKey = new Map(days.map((d) => [d.key, d]));
  for (const m of msgs) {
    const d = byKey.get(zoned(new Date(m.created_at), s.timezone).day);
    if (!d) continue;
    if (m.status === "sent") d.sent++;
    else d.replies++;
  }
  const peak = Math.max(1, ...days.map((d) => Math.max(d.sent, d.replies)));

  const recentReplies = db()
    .prepare("SELECT * FROM leads WHERE replied_at IS NOT NULL ORDER BY replied_at DESC LIMIT 6")
    .all() as Lead[];
  const events = db().prepare("SELECT * FROM events ORDER BY id DESC LIMIT 14").all() as {
    id: number;
    level: string;
    text: string;
    created_at: string;
  }[];

  const funnel = [
    { label: "Contacted", n: contacted },
    { label: "Replied", n: replied },
    { label: "Interested or call", n: positive },
    { label: "Won", n: c("won") },
  ];

  const pad = (h: number) => `${String(h).padStart(2, "0")}:00`;
  const windowText = `${s.workdays.map((d) => WEEKDAYS[d]).join(", ")} · ${pad(s.windowStartHour)}–${pad(s.windowEndHour)} (${s.timezone})`;

  return (
    <>
      <PageHead title="Overview" desc="Who you've emailed, who replied, and what the automation is doing.">
        <form action={checkRepliesAction}>
          <SubmitButton variant="ghost" pendingText="Checking…">
            <Inbox size={15} /> Check replies
          </SubmitButton>
        </form>
        <form action={sendNowAction}>
          <SubmitButton variant="ghost" pendingText="Sending…" confirm="Send the next due email right now?">
            <Send size={15} /> Send next now
          </SubmitButton>
        </form>
      </PageHead>

      <Flash ok={flash.ok} err={flash.err} />

      {(!st.smtpOk || totalLeads === 0) && (
        <div className="mb-6 rounded-xl border border-gold/30 bg-gold/5 p-5 text-sm">
          <p className="font-semibold text-gold-light">Getting started</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-ivory-muted">
            <li className={st.smtpOk ? "line-through opacity-60" : ""}>
              Add your Gmail address and an App Password to <code>.env.local</code>, then restart (see README).
            </li>
            <li className={totalLeads ? "line-through opacity-60" : ""}>
              Add leads on the <Link href="/dashboard/leads" className="text-gold underline">Leads</Link> page, each with a personal note.
            </li>
            <li>
              Send yourself a test from <Link href="/dashboard/templates" className="text-gold underline">Email templates</Link>, then turn
              automation on.
            </li>
          </ol>
        </div>
      )}

      {/* Automation status */}
      <section className="card mb-6 flex flex-col gap-6 p-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-4">
          <span className={`mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full ${s.automationOn ? "bg-ok/15 text-ok" : "bg-ink-700 text-ivory-muted"}`}>
            {s.automationOn ? <Play size={16} /> : <Pause size={16} />}
          </span>
          <div>
            <div className="font-display text-lg font-semibold">
              Automation is {s.automationOn ? "on" : "off"}
              {s.automationOn && (
                <span className={`ml-3 align-middle text-xs font-normal ${st.windowOpen ? "text-ok" : "text-ivory-muted"}`}>
                  {st.windowOpen ? "● sending window open" : "○ outside sending window"}
                </span>
              )}
            </div>
            <p className="mt-1 text-sm text-ivory-muted">{windowText}</p>
            <p className="mt-1 text-xs text-ivory-faint">
              Last run {timeAgo(st.lastTick)} · inbox checked {timeAgo(st.lastInboxCheck)}
              {st.nextSendNotBefore && Date.parse(st.nextSendNotBefore) > Date.now() && <> · next send {timeAgo(st.nextSendNotBefore)}</>}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <Meter label="Sent today" value={st.sentToday} max={s.dailyLimit} />
          <div className="text-sm">
            <div className="font-display text-xl font-bold">{st.queued}</div>
            <div className="text-xs text-ivory-muted">queued</div>
          </div>
          <div className="text-sm">
            <div className="font-display text-xl font-bold">{st.followUpsDue}</div>
            <div className="text-xs text-ivory-muted">follow-ups due</div>
          </div>
          <form action={toggleAutomation}>
            <SubmitButton
              variant={s.automationOn ? "ghost" : "gold"}
              confirm={s.automationOn ? undefined : `Start sending automatically (up to ${s.dailyLimit}/day)?`}
            >
              {s.automationOn ? (<><Pause size={15} /> Pause</>) : (<><Play size={15} /> Turn on</>)}
            </SubmitButton>
          </form>
        </div>
      </section>

      {/* KPIs */}
      <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        <Kpi label="Leads" value={totalLeads} />
        <Kpi label="Emails sent" value={emailsSent} />
        <Kpi label="Brands contacted" value={contacted} />
        <Kpi label="Replied" value={replied} />
        <Kpi label="Reply rate" value={`${replyRate}%`} hint={contacted ? `${replied} of ${contacted}` : "no sends yet"} />
        <Kpi label="Bounced" value={bounced} hint={bounced && contacted ? `${Math.round((bounced / contacted) * 100)}% (keep under 3%)` : undefined} />
      </div>

      <div className="mb-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        {/* 14-day activity */}
        <Panel
          title="Last 14 days"
          action={
            <div className="flex items-center gap-4 text-xs text-ivory-muted">
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-series-sent" /> Emails sent</span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-series-reply" /> Replies</span>
            </div>
          }
        >
          <div className="relative flex h-48 items-end gap-1.5 border-b border-hair">
            {/* recessive gridline at the peak */}
            <div className="pointer-events-none absolute inset-x-0 top-0 border-t border-dashed border-hair" />
            <span className="absolute -top-2 right-0 bg-ink-850 pl-1 text-[10px] text-ivory-faint">{peak}</span>
            {days.map((d) => (
              <div key={d.key} className="group relative flex h-full flex-1 items-end justify-center gap-[2px]" tabIndex={0}>
                <div className="w-full max-w-[14px] rounded-t-[4px] bg-series-sent transition-opacity group-hover:opacity-80" style={{ height: `${(d.sent / peak) * 100}%`, minHeight: d.sent ? 3 : 0 }} />
                <div className="w-full max-w-[14px] rounded-t-[4px] bg-series-reply transition-opacity group-hover:opacity-80" style={{ height: `${(d.replies / peak) * 100}%`, minHeight: d.replies ? 3 : 0 }} />
                <div className="pointer-events-none absolute bottom-full z-10 mb-2 hidden whitespace-nowrap rounded-lg border border-hair bg-ink-950 px-3 py-2 text-xs shadow-xl group-hover:block group-focus:block">
                  <div className="font-semibold">{d.weekday} {d.label}</div>
                  <div className="text-ivory-muted">{d.sent} sent · {d.replies} replies</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2 flex gap-1.5">
            {days.map((d, i) => (
              <div key={d.key} className="flex-1 text-center text-[10px] text-ivory-faint">
                {i % 2 === DAYS % 2 ? "" : d.label}
              </div>
            ))}
          </div>
          <details className="mt-4 text-xs text-ivory-muted">
            <summary className="cursor-pointer hover:text-ivory">View as table</summary>
            <table className="mt-3 w-full text-left">
              <thead><tr className="text-ivory-faint"><th className="py-1 font-normal">Day</th><th className="font-normal">Sent</th><th className="font-normal">Replies</th></tr></thead>
              <tbody>
                {days.map((d) => (
                  <tr key={d.key} className="border-t border-hair"><td className="py-1">{d.weekday} {d.key}</td><td>{d.sent}</td><td>{d.replies}</td></tr>
                ))}
              </tbody>
            </table>
          </details>
        </Panel>

        {/* Funnel */}
        <Panel title="Pipeline">
          <div className="space-y-4">
            {funnel.map((f, i) => {
              const pct = funnel[0].n ? (f.n / funnel[0].n) * 100 : 0;
              return (
                <div key={f.label}>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span className="text-ivory/85">{f.label}</span>
                    <span className="font-display font-semibold">
                      {f.n}
                      {i > 0 && funnel[0].n > 0 && <span className="ml-2 text-xs font-normal text-ivory-faint">{Math.round(pct)}%</span>}
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-ink-700">
                    <div className="h-full rounded-full bg-series-sent" style={{ width: `${Math.max(pct, f.n ? 2 : 0)}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 border-t border-hair pt-5 text-sm">
            <Link href="/dashboard/leads?status=inbound" className="rounded-lg bg-ink-800 p-3 hover:bg-ink-700">
              <div className="font-display text-lg font-bold">{c("inbound")}</div>
              <div className="text-xs text-ivory-muted">website enquiries</div>
            </Link>
            <Link href="/dashboard/leads?status=new" className="rounded-lg bg-ink-800 p-3 hover:bg-ink-700">
              <div className="font-display text-lg font-bold">{c("new")}</div>
              <div className="text-xs text-ivory-muted">drafts to review</div>
            </Link>
          </div>
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Latest replies" action={<Link href="/dashboard/leads?status=positive" className="text-xs text-gold hover:underline">All replies →</Link>}>
          {recentReplies.length === 0 ? (
            <p className="text-sm text-ivory-muted">No replies yet. They&apos;ll appear here automatically.</p>
          ) : (
            <ul className="divide-y divide-hair">
              {recentReplies.map((l) => (
                <li key={l.id}>
                  <Link href={`/dashboard/leads/${l.id}`} className="block py-3 hover:bg-ink-800/50">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-medium">
                        {l.brand} <span className="text-xs font-normal text-ivory-faint">{l.contact_name || l.email}</span>
                      </span>
                      <span className="flex items-center gap-2">
                        <StatusBadge status={l.status} />
                        <span className="text-xs text-ivory-faint">{timeAgo(l.replied_at)}</span>
                      </span>
                    </div>
                    {l.reply_snippet && <p className="mt-1 line-clamp-2 text-sm text-ivory-muted">{l.reply_snippet}</p>}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title="Activity log" action={<RefreshCw size={14} className="text-ivory-faint" aria-hidden />}>
          {events.length === 0 ? (
            <p className="text-sm text-ivory-muted">Nothing yet.</p>
          ) : (
            <ul className="space-y-2.5 text-sm">
              {events.map((e) => (
                <li key={e.id} className="flex gap-3">
                  <span
                    className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${e.level === "error" ? "bg-bad" : e.level === "warn" ? "bg-warn" : "bg-ivory-faint"}`}
                    aria-label={e.level}
                  />
                  <span className={`flex-1 ${e.level === "error" ? "text-bad" : "text-ivory/80"}`}>{e.text}</span>
                  <span className="shrink-0 text-xs text-ivory-faint" title={fmtDate(e.created_at, s.timezone)}>{timeAgo(e.created_at)}</span>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </>
  );
}

function Kpi({ label, value, hint }: { label: string; value: number | string; hint?: string }) {
  return (
    <div className="card p-5">
      <div className="text-xs uppercase tracking-[0.12em] text-ivory-muted">{label}</div>
      <div className="mt-2 font-display text-3xl font-bold">{value}</div>
      {hint && <div className="mt-1 text-xs text-ivory-faint">{hint}</div>}
    </div>
  );
}

function Meter({ label, value, max }: { label: string; value: number; max: number }) {
  const pct = Math.min(100, (value / Math.max(1, max)) * 100);
  return (
    <div className="w-36">
      <div className="flex justify-between text-xs text-ivory-muted">
        <span>{label}</span>
        <span className="text-ivory">{value} / {max}</span>
      </div>
      <div className="mt-2 h-2 rounded-full bg-ink-700">
        <div className="h-full rounded-full bg-series-sent" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
