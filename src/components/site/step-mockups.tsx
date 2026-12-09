import { BadgeCheck, CalendarDays, Check, Search } from "lucide-react";
import { cn } from "@/lib/utils";

/** Small UI sketches shown inside each of the four project steps. */
export function StepMockup({ index }: { index: number }) {
  const card = "rounded-xl bg-white p-4 shadow-sm";
  if (index === 0) {
    return (
      <div className={card}>
        {["Your name", "Email", "What do you need?"].map((f, i) => (
          <div key={f} className={cn("mb-2.5 last:mb-0", i === 2 && "short:hidden", i === 1 && "short:mb-0")}>
            <div className="text-[10px] text-text-muted">{f}</div>
            <div className="mt-1 h-7 rounded-md border border-line" />
          </div>
        ))}
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className={card}>
        <div className="flex items-center gap-2 text-[11px] text-text">
          <CalendarDays size={14} className="text-brand" /> Project timeline
        </div>
        <div className="mt-3 grid grid-cols-4 gap-1.5">
          {["Wk 1", "Wk 2", "Wk 3", "Wk 4"].map((w, i) => (
            <div key={w} className={cn("rounded-md border py-2 text-center text-[10px]", i === 0 ? "border-brand bg-brand-soft text-brand" : "border-line text-text-muted")}>
              {w}
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between rounded-md bg-canvas px-3 py-2 text-[11px]">
          <span className="text-text-muted">Fixed price</span>
          <Check size={13} className="text-emerald-600" />
        </div>
      </div>
    );
  }
  if (index === 2) {
    const stages = ["Design", "Build", "Review", "Launch"];
    return (
      <div className={card}>
        <div className="flex items-center gap-2 rounded-md border border-line px-2.5 py-1.5 text-[10px] text-text-faint">
          <Search size={11} /> Project status
        </div>
        <div className="mt-4 flex items-center">
          {stages.map((s, i) => (
            <div key={s} className="flex flex-1 flex-col items-center gap-1.5">
              <div className="flex w-full items-center">
                <span className={cn("h-px flex-1", i === 0 ? "bg-transparent" : i <= 2 ? "bg-emerald-400" : "bg-line")} />
                <span className={cn("h-2.5 w-2.5 rounded-full", i < 2 ? "bg-emerald-500" : i === 2 ? "bg-brand ring-4 ring-brand/20" : "bg-line")} />
                <span className={cn("h-px flex-1", i === stages.length - 1 ? "bg-transparent" : i < 2 ? "bg-emerald-400" : "bg-line")} />
              </div>
              <span className="text-[9px] text-text-muted">{s}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className={cn(card, "flex flex-col items-center py-6")}>
      <span className="grid h-12 w-12 place-items-center rounded-full bg-pastel-yellow/60 text-pastel-orange">
        <BadgeCheck size={26} />
      </span>
      <span className="mt-3 text-sm text-text">Project live</span>
      <span className="text-[11px] text-text-muted">20 days support active</span>
    </div>
  );
}
