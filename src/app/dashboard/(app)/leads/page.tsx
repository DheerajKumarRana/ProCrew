import Link from "next/link";
import { Plus, Search, Upload } from "lucide-react";
import { listLeads, statusCounts } from "@/lib/outreach/leads";
import { getSettings } from "@/lib/outreach/settings";
import { addLeadAction, bulkAction, importCsvAction } from "../../actions";
import { Flash, PageHead, StatusBadge, timeAgo } from "@/components/dash/ui";
import { SubmitButton } from "@/components/dash/submit-button";
import { cn } from "@/lib/utils";

type SP = { status?: string; q?: string; ok?: string; err?: string };

export default async function LeadsPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const status = sp.status || "all";
  const q = (sp.q || "").trim();
  const leads = listLeads({ status, q });
  const counts = statusCounts();
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const steps = getSettings().templates.length;
  const n = (...k: string[]) => k.reduce((sum, key) => sum + (counts[key] ?? 0), 0);

  const tabs = [
    { key: "all", label: "All", n: total },
    { key: "new", label: "Drafts", n: n("new") },
    { key: "queued", label: "Queued", n: n("queued") },
    { key: "contacted", label: "Contacted", n: n("contacted") },
    { key: "positive", label: "Replied", n: n("replied", "interested", "meeting", "won", "inbound") },
    { key: "no_reply", label: "No reply", n: n("no_reply") },
    { key: "paused", label: "Paused", n: n("paused") },
    { key: "not_interested", label: "Not interested", n: n("not_interested") },
    { key: "bounced", label: "Bounced", n: n("bounced") },
  ];
  const here = `/dashboard/leads?${new URLSearchParams({ ...(status !== "all" && { status }), ...(q && { q }) }).toString()}`;

  return (
    <>
      <PageHead title="Leads" desc="Every brand you're reaching out to, what's been sent, and who replied.">
        <a href="#add" className="btn-gold !px-4 !py-2"><Plus size={15} /> Add lead</a>
        <a href="#import" className="btn-ghost !px-4 !py-2"><Upload size={15} /> Import CSV</a>
      </PageHead>

      <Flash ok={sp.ok} err={sp.err} />

      <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <nav className="flex flex-wrap gap-1" aria-label="Filter by status">
          {tabs.map((t) => (
            <Link
              key={t.key}
              href={`/dashboard/leads?${new URLSearchParams({ ...(t.key !== "all" && { status: t.key }), ...(q && { q }) }).toString()}`}
              className={cn(
                "shrink-0 rounded-full px-3.5 py-1.5 text-xs transition",
                status === t.key ? "bg-gold/15 text-gold-light" : "text-ivory-muted hover:bg-ink-800 hover:text-ivory"
              )}
            >
              {t.label} <span className="ml-1 opacity-60">{t.n}</span>
            </Link>
          ))}
        </nav>
        <form className="relative" role="search">
          {status !== "all" && <input type="hidden" name="status" value={status} />}
          <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ivory-faint" />
          <input name="q" defaultValue={q} placeholder="Search brand, email, niche…" className="input !py-2 pl-9 lg:w-72" />
        </form>
      </div>

      <form action={bulkAction} className="card overflow-hidden">
        <input type="hidden" name="returnTo" value={here} />
        <div className="flex flex-wrap items-center gap-3 border-b border-hair px-4 py-3 text-sm">
          <span className="text-ivory-muted">With selected:</span>
          <SubmitButton variant="ghost" name="op" value="queue" className="!py-1.5 text-xs">Queue</SubmitButton>
          <SubmitButton variant="ghost" name="op" value="pause" className="!py-1.5 text-xs">Pause</SubmitButton>
          <SubmitButton variant="danger" name="op" value="delete" className="!py-1.5 text-xs" confirm="Delete the selected leads and their email history?">Delete</SubmitButton>
          <span className="ml-auto text-xs text-ivory-faint">{leads.length} shown</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead className="text-xs uppercase tracking-[0.1em] text-ivory-faint">
              <tr className="border-b border-hair">
                <th className="w-10 px-4 py-3"><span className="sr-only">Select</span></th>
                <th className="px-2 py-3 font-medium">Brand</th>
                <th className="px-2 py-3 font-medium">Contact</th>
                <th className="px-2 py-3 font-medium">Status</th>
                <th className="px-2 py-3 font-medium">Emails</th>
                <th className="px-2 py-3 font-medium">Last sent</th>
                <th className="px-2 py-3 font-medium">Next / reply</th>
              </tr>
            </thead>
            <tbody>
              {leads.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-14 text-center text-ivory-muted">
                    {total === 0 ? "No leads yet. Add one below or import a CSV." : "No leads match this filter."}
                  </td>
                </tr>
              )}
              {leads.map((l) => (
                <tr key={l.id} className="border-b border-hair last:border-0 hover:bg-ink-800/40">
                  <td className="px-4 py-3">
                    <input type="checkbox" name="ids" value={l.id} aria-label={`Select ${l.brand}`} className="h-4 w-4 accent-[#D4AF6A]" />
                  </td>
                  <td className="px-2 py-3">
                    <Link href={`/dashboard/leads/${l.id}`} className="font-medium hover:text-gold-light">{l.brand}</Link>
                    <div className="text-xs text-ivory-faint">{l.niche || l.website || ""}</div>
                  </td>
                  <td className="px-2 py-3">
                    <div className="text-ivory/85">{l.contact_name || "—"}</div>
                    <div className="text-xs text-ivory-faint">{l.email}</div>
                  </td>
                  <td className="px-2 py-3">
                    <StatusBadge status={l.status} />
                    {l.status === "new" && !l.personal_note && (
                      <div className="mt-1 text-[11px] text-warn">no personal note</div>
                    )}
                  </td>
                  <td className="px-2 py-3 text-ivory-muted">{l.kind === "inbound" ? "—" : `${l.step} / ${steps}`}</td>
                  <td className="px-2 py-3 text-ivory-muted">{timeAgo(l.last_sent_at)}</td>
                  <td className="px-2 py-3 text-ivory-muted">
                    {l.replied_at ? (
                      <span className="line-clamp-1 max-w-[240px] text-ok/90" title={l.reply_snippet ?? ""}>
                        ↩ {l.reply_snippet || "replied"}
                      </span>
                    ) : l.status === "contacted" && l.next_send_at ? (
                      l.step < steps ? `follow-up ${timeAgo(l.next_send_at)}` : "waiting for reply"
                    ) : (
                      "—"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </form>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <form id="add" action={addLeadAction} className="card scroll-mt-8 space-y-4 p-6">
          <h2 className="font-display text-lg font-semibold">Add a lead</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field name="brand" label="Brand *" required placeholder="Aurora Living" />
            <Field name="email" label="Email *" type="email" required placeholder="founder@brand.com" />
            <Field name="contact_name" label="Contact name" placeholder="Priya Sharma" />
            <Field name="website" label="Website" placeholder="auroraliving.com" />
            <Field name="niche" label="Niche" placeholder="home decor" />
            <Field name="source" label="Where you found them" placeholder="Instagram, LinkedIn…" />
          </div>
          <div>
            <label className="label" htmlFor="personal_note">Personal note (first line of the email)</label>
            <textarea
              id="personal_note"
              name="personal_note"
              rows={3}
              className="input"
              placeholder="Something specific about their store, e.g. “Your new festive collection looks great, but the product page takes ~6s to load on mobile.”"
            />
            <p className="mt-1.5 text-xs text-ivory-faint">This one line makes the biggest difference to reply rates. Make it specific to them.</p>
          </div>
          <label className="flex items-center gap-2 text-sm text-ivory-muted">
            <input type="checkbox" name="queue" className="h-4 w-4 accent-[#D4AF6A]" /> Queue it now (otherwise saved as a draft)
          </label>
          <SubmitButton pendingText="Adding…">Add lead</SubmitButton>
        </form>

        <form id="import" action={importCsvAction} className="card scroll-mt-8 space-y-4 p-6">
          <h2 className="font-display text-lg font-semibold">Import from CSV</h2>
          <p className="text-sm text-ivory-muted">
            Columns (header names are flexible): <code className="text-gold-light">brand, email, contact_name, website, niche, personal_note, source</code>.
            Only <code className="text-gold-light">email</code> is required. Duplicates are skipped.
          </p>
          <input type="file" name="file" accept=".csv,text/csv" className="block w-full text-sm text-ivory-muted file:mr-4 file:rounded-full file:border-0 file:bg-ink-700 file:px-4 file:py-2 file:text-ivory hover:file:bg-ink-600" />
          <div>
            <label className="label" htmlFor="csv">…or paste CSV</label>
            <textarea
              id="csv"
              name="csv"
              rows={5}
              className="input font-mono text-xs"
              placeholder={"brand,email,contact_name,website,niche,personal_note\nAurora Living,priya@auroraliving.com,Priya,auroraliving.com,home decor,Loved your festive drop"}
            />
          </div>
          <label className="flex items-center gap-2 text-sm text-ivory-muted">
            <input type="checkbox" name="queue" className="h-4 w-4 accent-[#D4AF6A]" /> Queue all imported leads (otherwise drafts)
          </label>
          <SubmitButton pendingText="Importing…">Import</SubmitButton>
        </form>
      </div>
    </>
  );
}

function Field({ name, label, ...rest }: { name: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="label" htmlFor={name}>{label}</label>
      <input id={name} name={name} className="input" {...rest} />
    </div>
  );
}
