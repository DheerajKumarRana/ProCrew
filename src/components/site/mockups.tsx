import Image from "next/image";
import { Heart, Search } from "lucide-react";
import type { ServiceMock } from "@/content/profile";
import { cn } from "@/lib/utils";

export function BrowserFrame({ src, className }: { src: string; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-xl bg-white shadow-2xl shadow-black/30", className)}>
      <div className="flex gap-1.5 px-3 py-2.5">
        <span className="h-2 w-2 rounded-full bg-[#FF5F57]" />
        <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" />
        <span className="h-2 w-2 rounded-full bg-[#28C840]" />
      </div>
      <div className="relative aspect-[16/10]">
        <Image src={src} alt="" fill sizes="420px" className="object-cover object-top" />
      </div>
    </div>
  );
}

export function ServiceMockup({ kind }: { kind: ServiceMock }) {
  if (kind === "web") {
    return (
      <div className="absolute inset-x-8 bottom-0 top-8 transition-transform duration-500 group-hover:-translate-y-1">
        <BrowserFrame src="/work/caraterati.jpg" className="h-full rounded-b-none" />
      </div>
    );
  }
  if (kind === "social") {
    const tiles = ["bg-pastel-yellow", "bg-pastel-orange", "bg-pastel-mint", "bg-brand", "bg-pastel-lime", "bg-pastel-sky"];
    return (
      <div className="absolute inset-x-10 bottom-0 top-8 rounded-t-2xl bg-white p-4 shadow-xl transition-transform duration-500 group-hover:-translate-y-1">
        <div className="flex items-center gap-3">
          <span className="h-10 w-10 rounded-full bg-gradient-to-br from-pastel-orange to-pastel-lavender p-0.5">
            <span className="block h-full w-full rounded-full border-2 border-white bg-pastel-yellow" />
          </span>
          <div className="flex-1">
            <div className="h-2.5 w-24 rounded bg-text/80" />
            <div className="mt-1.5 h-2 w-16 rounded bg-line" />
          </div>
          <span className="rounded-md bg-brand px-3 py-1 text-[10px] text-white">Follow</span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-1.5">
          {tiles.map((t, i) => (
            <div key={i} className={cn("relative aspect-square rounded-md", t)}>
              {i % 2 === 0 && <Heart size={11} className="absolute bottom-1.5 right-1.5 fill-white text-white" />}
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (kind === "seo") {
    return (
      <div className="absolute inset-x-10 bottom-0 top-8 rounded-t-2xl bg-white p-4 shadow-xl transition-transform duration-500 group-hover:-translate-y-1">
        <div className="flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-[10px] text-text-muted">
          <Search size={11} /> best shopify store near me
        </div>
        {[0, 1, 2].map((i) => (
          <div key={i} className={cn("mt-2.5 rounded-lg p-2", i === 0 && "bg-brand-soft")}>
            <div className="flex items-center gap-1.5">
              <span className={cn("grid h-4 w-4 place-items-center rounded-full text-[8px] font-semibold", i === 0 ? "bg-brand text-white" : "bg-canvas text-text-faint")}>{i + 1}</span>
              <div className={cn("h-2 rounded", i === 0 ? "w-28 bg-brand" : "w-24 bg-text/30")} />
            </div>
            <div className="mt-1.5 h-1.5 w-full rounded bg-line" />
            <div className="mt-1 h-1.5 w-2/3 rounded bg-line" />
          </div>
        ))}
      </div>
    );
  }
  const bars = [35, 52, 44, 68, 60, 82, 74, 95];
  return (
    <div className="absolute inset-x-10 bottom-0 top-8 rounded-t-2xl bg-white p-5 shadow-xl transition-transform duration-500 group-hover:-translate-y-1">
      <div className="flex items-center justify-between">
        <span className="text-xs text-text">Campaign performance</span>
        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] text-emerald-700">Growing</span>
      </div>
      <div className="mt-4 flex h-24 items-end gap-2">
        {bars.map((h, i) => (
          <div key={i} className={cn("flex-1 rounded-t-[4px]", i === bars.length - 1 ? "bg-brand" : "bg-pastel-sky")} style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-[10px] text-text-muted">
        {["Reach", "Clicks", "Sales"].map((l) => (
          <div key={l} className="rounded-md bg-canvas px-2 py-1.5">
            {l}
            <div className="mt-1 h-1.5 w-8 rounded bg-brand/60" />
          </div>
        ))}
      </div>
    </div>
  );
}

