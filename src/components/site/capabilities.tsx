"use client";
import Image from "next/image";
import { useState } from "react";
import type { Capability } from "@/content/profile";
import { cn } from "@/lib/utils";
import { ServiceMockup } from "./mockups";
import { Reveal, Stagger } from "./reveal";

const mockTint = { web: "bg-pastel-sky", social: "bg-pastel-lavender", marketing: "bg-pastel-mint" } as const;

/** Service list: hovering a service shows client work built with it. */
export function Capabilities({ items }: { items: Capability[] }) {
  const [active, setActive] = useState(0);
  const current = items[active];

  return (
    <div className="grid items-center gap-4 sm:gap-6 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
      <Stagger as="ul" step={60} variant="left" className="flex flex-col gap-0.5 sm:gap-3">
        {items.map((it, i) => (
          <li key={it.name}>
            <button
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className={cn(
                "rounded-xl px-3 py-1.5 text-left text-[1.15rem] tracking-[-0.02em] transition-all duration-300 sm:px-4 sm:py-2.5 sm:text-3xl md:text-[2.4rem] short:py-1.5 short:text-[1.8rem]",
                i === active ? "bg-canvas text-text" : "text-text/25 hover:text-text/60"
              )}
            >
              {it.name}
            </button>
          </li>
        ))}
      </Stagger>

      <Reveal variant="scale" delay={150} className="order-first lg:order-none">
        <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-canvas sm:aspect-[4/3] lg:aspect-auto lg:h-[min(54vh,480px)]">
          {items.map((it, i) => {
            const on = i === active;
            const fx = cn(
              "transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
              on ? "scale-100 opacity-100" : "pointer-events-none scale-[1.06] opacity-0"
            );
            return it.image ? (
              <Image
                key={it.name}
                src={it.image}
                alt={`${it.client} website`}
                fill
                sizes="(min-width:1024px) 55vw, 100vw"
                className={cn("object-cover object-top", fx)}
              />
            ) : (
              <div key={it.name} aria-hidden={!on} className={cn("group absolute inset-0", mockTint[it.mock ?? "web"], fx)}>
                <div className="absolute inset-x-[12%] bottom-0 top-[14%]">
                  <div className="relative h-full [&>div]:!inset-x-0">
                    <ServiceMockup kind={it.mock ?? "web"} />
                  </div>
                </div>
              </div>
            );
          })}
          <span key={active} className="rv in absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[11px] text-text backdrop-blur sm:bottom-4 sm:left-4 sm:px-4 sm:py-1.5 sm:text-xs" data-rv="up">
            {current.client ? `Built for ${current.client}` : "Sample preview"}
          </span>
        </div>
      </Reveal>
    </div>
  );
}
