"use client";
import Image from "next/image";
import { useState } from "react";
import { reasons } from "@/content/profile";
import { cn } from "@/lib/utils";
import { Reveal, Stagger } from "./reveal";

/** Image + list. Hovering (or tapping) a point opens it and swaps the image. */
export function WhyUs() {
  const [active, setActive] = useState(0);
  const current = reasons[active];

  return (
    <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14 short:mt-6">
      <Reveal variant="scale">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-canvas lg:aspect-auto lg:h-[min(52vh,500px)]">
          {reasons.map((r, i) => (
            <Image
              key={r.title}
              src={r.image}
              alt={`${r.card.label} website built by our team`}
              fill
              sizes="(min-width:1024px) 60vw, 100vw"
              className={cn(
                "object-cover object-top transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                i === active ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"
              )}
            />
          ))}
          {/* Status card: re-keyed so it animates in again for every point. */}
          <div key={active} className="rv in absolute bottom-5 right-5 w-60 rounded-2xl bg-white p-4 shadow-xl" data-rv="up">
            <div className="text-xs text-text-muted">{current.card.label}</div>
            <div className="mt-2 flex items-center gap-2 text-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              {current.card.status}
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-canvas">
              <div className="h-full origin-left animate-[grow_1.1s_cubic-bezier(0.22,1,0.36,1)_both] rounded-full bg-brand" />
            </div>
            <div className="mt-2 flex justify-between text-[11px] text-text-faint">
              <span>Design</span>
              <span>Build</span>
              <span>Launch</span>
            </div>
          </div>
        </div>
      </Reveal>

      <Stagger delay={150} variant="right" className="flex flex-col">
        {reasons.map((r, i) => {
          const open = i === active;
          return (
            <div key={r.title} className={cn("border-t-2 transition-colors duration-500", open ? "border-brand" : "border-line")}>
              <button
                type="button"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                aria-expanded={open}
                className={cn("w-full py-5 text-left text-lg transition-colors duration-300 short:py-3.5", open ? "text-brand" : "text-text-muted hover:text-text")}
              >
                {r.title}
              </button>
              <div className={cn("grid transition-all duration-500 ease-out", open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                <div className="overflow-hidden">
                  <div className={cn("pb-6 transition-transform duration-500 short:pb-4", open ? "translate-y-0" : "-translate-y-2")}>
                    <div className="text-5xl font-normal tracking-[-0.03em] text-text short:text-4xl">{r.value}</div>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-text-muted">{r.body}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </Stagger>
    </div>
  );
}
