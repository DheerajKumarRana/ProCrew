"use client";
import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Quote } from "lucide-react";
import type { Client } from "@/content/profile";
import { cn } from "@/lib/utils";
import { Stagger } from "./reveal";

const tints = ["bg-pastel-lavender", "bg-pastel-mint", "bg-pastel-yellow", "bg-pastel-lime", "bg-pastel-sky"];

/**
 * Client cards. Desktop: the hovered card expands to show its quote (or
 * project summary). Phones/tablets: a swipeable row where every card shows
 * its text, since there is no hover.
 */
export function Clients({ clients }: { clients: Client[] }) {
  const groups = [
    { key: "india", label: "India", items: clients.filter((c) => !c.country) },
    { key: "intl", label: "International", items: clients.filter((c) => c.country) },
  ].filter((g) => g.items.length);
  const [tab, setTab] = useState(groups[0]?.key);
  const current = groups.find((g) => g.key === tab) ?? groups[0];

  return (
    <>
      {groups.length > 1 && (
        <div role="tablist" aria-label="Client regions" className="mx-auto mb-6 flex w-fit gap-1 rounded-full bg-canvas p-1 sm:mb-8 short:mb-5">
          {groups.map((g) => (
            <button
              key={g.key}
              type="button"
              role="tab"
              aria-selected={g.key === current.key}
              onClick={() => setTab(g.key)}
              className={cn(
                "rounded-full px-4 py-1.5 text-[13px] transition-all duration-300 sm:px-5 sm:py-2 sm:text-sm",
                g.key === current.key ? "bg-brand text-white shadow-sm" : "text-text-muted hover:text-text"
              )}
            >
              {g.label} <span className="opacity-60">({g.items.length})</span>
            </button>
          ))}
        </div>
      )}
      {/* Re-mount per tab so the row restarts its reveal and first-card state. */}
      <ClientRow key={current.key} clients={current.items} />
    </>
  );
}

function ClientRow({ clients }: { clients: Client[] }) {
  const [active, setActive] = useState(0);
  return (
    <Stagger
      step={110}
      className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto sm:gap-4 px-5 sm:-mx-6 sm:scroll-px-6 sm:px-6 md:-mx-12 md:scroll-px-12 md:px-12 lg:mx-0 lg:h-[min(52vh,440px)] lg:snap-none lg:overflow-visible lg:px-0"
    >
      {clients.map((c, i) => {
        const open = i === active;
        return (
          <div
            key={c.name}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            className={cn(
              "flex w-[72%] shrink-0 snap-start flex-col transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[46%] lg:w-auto lg:min-w-0 lg:shrink",
              open ? "lg:flex-[3.2]" : "lg:flex-1"
            )}
          >
            <div className={cn("relative h-[300px] overflow-hidden rounded-2xl sm:h-[380px] lg:h-auto lg:flex-1", !c.image && tints[i % tints.length])}>
              {c.image ? (
                <Image src={c.image} alt={`${c.name} website`} fill sizes="(min-width:1024px) 50vw, 100vw" className={cn("object-cover object-top transition-transform duration-700", !open && "lg:scale-110")} />
              ) : (
                <div className="absolute inset-0 grid place-items-center p-4 [container-type:inline-size] lg:p-3">
                  <span className="text-center text-[clamp(1rem,15cqi,1.875rem)] font-normal tracking-[-0.03em] text-text/80">{c.name}</span>
                </div>
              )}
              {c.image && (
                <div className={cn("absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent transition-opacity duration-500", !open && "lg:opacity-0")} />
              )}
              <div
                className={cn(
                  "absolute inset-x-0 bottom-0 p-4 transition-all duration-500 sm:p-6",
                  c.image ? "text-white" : "text-text",
                  !open && "lg:translate-y-4 lg:opacity-0"
                )}
              >
                {c.quote ? (
                  <>
                    <Quote size={20} className="mb-2 opacity-70" />
                    <p className="max-w-lg text-base leading-snug sm:text-lg">&ldquo;{c.quote}&rdquo;</p>
                  </>
                ) : (
                  <p className="max-w-lg text-sm leading-snug sm:text-base">{c.summary}</p>
                )}
                {c.url && (
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-medium text-text sm:mt-4 sm:px-4 sm:py-2 sm:text-xs"
                  >
                    Visit website <ArrowUpRight size={13} />
                  </a>
                )}
              </div>
            </div>
            <button type="button" onClick={() => setActive(i)} className="mt-2.5 text-left sm:mt-3">
              <div className="truncate text-sm text-text sm:text-[15px]">{c.person || c.name}</div>
              <div className="truncate text-xs text-text-faint">{c.person ? `${c.role}, ${c.name}` : c.country ? `${c.service} · ${c.country}` : c.service}</div>
            </button>
          </div>
        );
      })}
    </Stagger>
  );
}
