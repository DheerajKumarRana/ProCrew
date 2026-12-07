import { CircleCheck, TriangleExclamationPoint } from "lucide-react";
import { STATUSES, type Status } from "@/lib/outreach/leads";
import { cn } from "@/lib/utils";

const tones: Record<string, string> = {
  muted: "border-hair bg-ink-700 text-ivory-muted",
  info: "border-info/30 bg-info/10 text-info",
  gold: "border-gold/30 bg-gold/10 text-gold-light",
  ok: "border-ok/30 bg-ok/10 text-ok",
  warn: "border-warn/30 bg-warn/10 text-warn",
  bad: "border-bad/30 bg-bad/10 text-bad",
};

export function StatusBadge({ status }: { status: Status }) {
  const s = STATUSES[status] ?? STATUSES.new;
  return (
    <span
      title={s.help}
      className={cn("inline-flex whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-medium", tones[s.tone])}
    >
      {s.label}
    </span>
  );
}

export function Flash({ ok, err }: { ok?: string; err?: string }) {
  if (!ok && !err) return null;
  return (
    <div
      role={err ? "alert" : "status"}
      className={cn(
        "mb-6 flex items-start gap-3 rounded-xl border px-4 py-3 text-sm",
        err ? "border-bad/30 bg-bad/10 text-bad" : "border-ok/30 bg-ok/10 text-ok"
      )}
    >
      {err ? <TriangleExclamationPoint size={16} className="mt-0.5 shrink-0" /> : <CircleCheck size={16} className="mt-0.5 shrink-0" />}
      <span className="whitespace-pre-line">{err || ok}</span>
    </div>
  );
}

export function PageHead({ title, desc, children }: { title: string; desc?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 className="text-2xl font-bold md:text-3xl">{title}</h1>
        {desc && <p className="mt-2 max-w-2xl text-sm text-ivory-muted">{desc}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-3">{children}</div>}
    </div>
  );
}

export function Panel({ title, action, children, className }: { title?: string; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("card p-6", className)}>
      {(title || action) && (
        <div className="mb-5 flex items-center justify-between gap-4">
          {title && <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-ivory-muted">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function timeAgo(iso: string | null | undefined): string {
  if (!iso) return "—";
  const diff = Date.now() - Date.parse(iso);
  const future = diff < 0;
  const m = Math.round(Math.abs(diff) / 60_000);
  const txt = m < 1 ? "just now" : m < 60 ? `${m}m` : m < 1440 ? `${Math.round(m / 60)}h` : `${Math.round(m / 1440)}d`;
  if (txt === "just now") return txt;
  return future ? `in ${txt}` : `${txt} ago`;
}

export function fmtDate(iso: string | null | undefined, tz = "Asia/Kolkata"): string {
  if (!iso) return "—";
  return new Intl.DateTimeFormat("en-IN", { timeZone: tz, dateStyle: "medium", timeStyle: "short" }).format(new Date(iso));
}
