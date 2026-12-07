import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Reply, Send } from "lucide-react";
import { env } from "@/lib/env";
import { getLead, messagesFor, STATUSES, type Status } from "@/lib/outreach/leads";
import { getSettings } from "@/lib/outreach/settings";
import { renderStep } from "@/lib/outreach/templates";
import { deleteLeadAction, setStatusAction, updateLeadAction } from "../../../actions";
import { Flash, Panel, StatusBadge, fmtDate, timeAgo } from "@/components/dash/ui";
import { SubmitButton } from "@/components/dash/submit-button";

const MANUAL: Status[] = ["interested", "meeting", "won", "lost", "not_interested", "paused"];

export default async function LeadPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ ok?: string; err?: string }>;
}) {
  const { id } = await params;
  const flash = await searchParams;
  const lead = getLead(Number(id));
  if (!lead) notFound();
  const s = getSettings();
  const thread = messagesFor(lead.id);
  const canQueue = ["new", "paused", "no_reply"].includes(lead.status) && lead.step < s.templates.length && lead.kind === "outbound";
  const next =
    lead.kind === "outbound" && lead.step < s.templates.length && !["bounced", "not_interested", "replied", "interested", "meeting", "won", "lost"].includes(lead.status)
      ? renderStep(s.templates, lead.step, lead, { senderName: env.senderName, portfolioUrl: s.portfolioUrl })
      : null;
  const site = lead.website ? (lead.website.startsWith("http") ? lead.website : `https://${lead.website}`) : null;

  return (
    <>
      <Link href="/dashboard/leads" className="mb-6 inline-flex items-center gap-2 text-sm text-ivory-muted hover:text-ivory">
        <ArrowLeft size={15} /> All leads
      </Link>

      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold md:text-3xl">{lead.brand}</h1>
            <StatusBadge status={lead.status} />
          </div>
          <p className="mt-2 text-sm text-ivory-muted">
            {lead.contact_name ? `${lead.contact_name} · ` : ""}
            <a href={`mailto:${lead.email}`} className="hover:text-gold-light">{lead.email}</a>
            {site && (
              <>
                {" · "}
                <a href={site} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-gold-light">
                  {lead.website} <ArrowUpRight size={12} />
                </a>
              </>
            )}
          </p>
          <p className="mt-1 text-xs text-ivory-faint">{STATUSES[lead.status]?.help}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {canQueue && (
            <form action={setStatusAction}>
              <input type="hidden" name="id" value={lead.id} />
              <input type="hidden" name="status" value="queued" />
              <SubmitButton><Send size={14} /> {lead.step === 0 ? "Queue first email" : "Resume follow-ups"}</SubmitButton>
            </form>
          )}
          {lead.replied_at && (
            <a href={`mailto:${lead.email}?subject=${encodeURIComponent("Re: " + (thread.find((m) => m.direction === "out")?.subject?.replace(/^Re:\s*/, "") ?? ""))}`} className="btn-ghost !px-4 !py-2">
              <Reply size={14} /> Reply in your email
            </a>
          )}
        </div>
      </div>

      <Flash ok={flash.ok} err={flash.err} />

      <div className="grid gap-6 xl:grid-cols-[1fr_1.15fr]">
        <div className="space-y-6">
          <Panel title="Move to stage">
            <div className="flex flex-wrap gap-2">
              {MANUAL.map((st) => (
                <form key={st} action={setStatusAction}>
                  <input type="hidden" name="id" value={lead.id} />
                  <input type="hidden" name="status" value={st} />
                  <button
                    disabled={lead.status === st}
                    className="rounded-full border border-hair px-3 py-1.5 text-xs text-ivory-muted transition hover:border-gold/40 hover:text-ivory disabled:border-gold/40 disabled:bg-gold/10 disabled:text-gold-light"
                  >
                    {STATUSES[st].label}
                  </button>
                </form>
              ))}
            </div>
          </Panel>

          <Panel title="Details">
            <form action={updateLeadAction} className="space-y-4">
              <input type="hidden" name="id" value={lead.id} />
              <div className="grid gap-4 sm:grid-cols-2">
                <Input name="brand" label="Brand" defaultValue={lead.brand} required />
                <Input name="email" label="Email" defaultValue={lead.email} type="email" required />
                <Input name="contact_name" label="Contact name" defaultValue={lead.contact_name ?? ""} />
                <Input name="website" label="Website" defaultValue={lead.website ?? ""} />
                <Input name="niche" label="Niche" defaultValue={lead.niche ?? ""} />
                <div>
                  <span className="label">Source</span>
                  <p className="py-3 text-sm text-ivory-muted">{lead.source || "—"} · added {timeAgo(lead.created_at)}</p>
                </div>
              </div>
              <div>
                <label className="label" htmlFor="personal_note">Personal note</label>
                <textarea id="personal_note" name="personal_note" rows={3} defaultValue={lead.personal_note ?? ""} className="input" />
              </div>
              <div>
                <label className="label" htmlFor="notes">Private notes</label>
                <textarea id="notes" name="notes" rows={4} defaultValue={lead.notes ?? ""} className="input" placeholder="Call notes, budget, next steps…" />
              </div>
              <SubmitButton pendingText="Saving…">Save</SubmitButton>
            </form>
          </Panel>

          <form action={deleteLeadAction}>
            <input type="hidden" name="id" value={lead.id} />
            <SubmitButton variant="danger" confirm={`Delete ${lead.brand} and its email history?`} className="text-xs">
              Delete lead
            </SubmitButton>
          </form>
        </div>

        <div className="space-y-6">
          {next && (
            <Panel
              title={lead.step === 0 ? "First email (preview)" : `Follow-up ${lead.step} (preview)`}
              action={
                <span className="text-xs text-ivory-faint">
                  {lead.status === "contacted" && lead.next_send_at ? `due ${timeAgo(lead.next_send_at)}` : lead.status === "queued" ? "next in queue" : "not scheduled"}
                </span>
              }
            >
              <div className="rounded-xl border border-dashed border-hair bg-ink-900 p-4">
                <div className="text-sm font-semibold">{next.subject}</div>
                <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-relaxed text-ivory/80">{next.body}</pre>
              </div>
              {!lead.personal_note && lead.step === 0 && (
                <p className="mt-3 text-xs text-warn">Tip: add a personal note. Generic first emails get far fewer replies.</p>
              )}
            </Panel>
          )}

          <Panel title={`Conversation (${thread.length})`}>
            {thread.length === 0 ? (
              <p className="text-sm text-ivory-muted">Nothing sent yet.</p>
            ) : (
              <ol className="space-y-4">
                {thread.map((m) => (
                  <li
                    key={m.id}
                    className={`rounded-xl border p-4 ${
                      m.direction === "in"
                        ? m.status === "reply"
                          ? "border-ok/25 bg-ok/5"
                          : "border-warn/25 bg-warn/5"
                        : m.status === "failed"
                          ? "border-bad/25 bg-bad/5"
                          : "border-hair bg-ink-900"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold uppercase tracking-[0.12em] text-ivory-muted">
                        {m.direction === "out"
                          ? m.status === "failed"
                            ? `Failed: ${m.step === 0 ? "first email" : `follow-up ${m.step}`}`
                            : `You → ${m.step === 0 ? "first email" : `follow-up ${m.step}`}`
                          : m.status === "reply"
                            ? "They replied"
                            : m.status === "bounce"
                              ? "Bounce notice"
                              : "Auto-reply"}
                      </span>
                      <span className="text-ivory-faint">{fmtDate(m.created_at, s.timezone)}</span>
                    </div>
                    {m.subject && <div className="mt-2 text-sm font-medium">{m.subject}</div>}
                    {m.body && <pre className="mt-2 max-h-72 overflow-auto whitespace-pre-wrap font-sans text-sm leading-relaxed text-ivory/80">{m.body}</pre>}
                    {m.error && <p className="mt-2 text-xs text-bad">{m.error}</p>}
                  </li>
                ))}
              </ol>
            )}
          </Panel>
        </div>
      </div>
    </>
  );
}

function Input({ name, label, ...rest }: { name: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="label" htmlFor={name}>{label}</label>
      <input id={name} name={name} className="input" {...rest} />
    </div>
  );
}
