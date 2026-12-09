"use client";
import type { CSSProperties } from "react";
import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal, Stagger } from "./reveal";
import { useInView } from "./use-in-view";

type Tone = "muted" | "blue";
type Kind = "you" | "agency" | "team" | "product";

const kindOf = (label: string): Kind =>
  /agency|company/i.test(label) ? "agency" : /professional|team/i.test(label) ? "team" : /product/i.test(label) ? "product" : "you";

const usualDownsides = ["Extra layer in between", "Markup on the price", "Messages passed along"];

/**
 * "Same trust, lower price": the agency chain next to the direct chain, drawn
 * as icon nodes joined by flowing connectors, with a price bar underneath that
 * shows the same work cost and where the agency markup goes.
 */
export function FlowCompare({ flow }: { flow: { traditional: string[]; ours: string[]; points: string[] } }) {
  return (
    <div className="mx-auto mt-8 grid w-full max-w-5xl gap-4 md:mt-10 md:gap-5 md:grid-cols-2 short:mt-6">
      <Reveal variant="left">
        <Card tone="muted" title="The usual way" badge="Higher cost" steps={flow.traditional} chips={usualDownsides} />
      </Reveal>
      <Reveal variant="right" delay={150}>
        <Card tone="blue" title="Our way" badge="Saves money" steps={flow.ours} chips={flow.points} />
      </Reveal>
    </div>
  );
}

function Card({ tone, title, badge, steps, chips }: { tone: Tone; title: string; badge: string; steps: string[]; chips: string[] }) {
  const [ref, inView] = useInView<HTMLDivElement>("0px 0px -15% 0px");
  const blue = tone === "blue";
  return (
    <div
      ref={ref}
      className={cn(
        "fc flex h-full flex-col rounded-2xl p-5 sm:rounded-3xl sm:p-8 short:p-6",
        blue ? "bg-brand text-white" : "border border-line bg-[#F6F8FB] text-text",
        inView && "in"
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <span className={cn("text-base sm:text-lg", !blue && "text-text-muted")}>{title}</span>
        <span className={cn("rounded-full px-2.5 py-1 text-[11px] sm:px-3 sm:text-xs", blue ? "bg-white/15" : "bg-white text-text-muted")}>{badge}</span>
      </div>

      <ol className="mt-5 flex flex-col sm:mt-7 lg:mt-9 lg:flex-row lg:items-start short:mt-6" aria-label={`${title}: ${steps.join(", then ")}`}>
        {steps.map((label, i) => (
          <FlowItem key={label} label={label} i={i} tone={tone} last={i === steps.length - 1} />
        ))}
      </ol>

      <PriceBar tone={tone} />

      <Stagger delay={blue ? 1500 : 1800} step={110} variant="scale" className="mt-auto flex flex-wrap gap-1.5 pt-5 sm:gap-2 sm:pt-7 short:pt-5">
        {chips.map((c) => (
          <span
            key={c}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] sm:px-3.5 sm:py-1.5 sm:text-xs",
              blue ? "bg-white text-text" : "bg-white text-text-muted ring-1 ring-inset ring-line"
            )}
          >
            {blue ? <Check size={13} className="text-brand" /> : <Minus size={13} className="text-pastel-orange" />} {c}
          </span>
        ))}
      </Stagger>
    </div>
  );
}

function FlowItem({ label, i, tone, last }: { label: string; i: number; tone: Tone; last: boolean }) {
  const kind = kindOf(label);
  const blue = tone === "blue";
  const markup = !blue && kind === "agency";
  const done = blue && kind === "product";
  const tile = blue
    ? done
      ? "bg-white text-brand shadow-[0_14px_30px_-12px_rgba(3,25,80,0.55)]"
      : "bg-white/[0.12] text-white ring-1 ring-inset ring-white/25"
    : markup
      ? "bg-[#FFF3EA] text-pastel-orange ring-1 ring-inset ring-pastel-orange"
      : "bg-white text-text ring-1 ring-inset ring-line";

  return (
    <>
      <li className="fc-node group flex items-center gap-3 lg:w-[88px] lg:shrink-0 lg:flex-col lg:gap-2.5 lg:text-center" style={{ "--i": i } as CSSProperties}>
        <span
          className={cn(
            "relative grid size-10 shrink-0 place-items-center rounded-xl sm:size-11 sm:rounded-2xl transition-transform duration-300 group-hover:-translate-y-1 lg:size-16 lg:rounded-[20px] short:size-12 short:rounded-2xl",
            tile
          )}
        >
          <NodeIcon kind={kind} />
          {markup && <Coins />}
          {done && (
            <span className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-[#22B07D] text-white ring-2 ring-brand">
              <Check size={12} strokeWidth={3} />
            </span>
          )}
        </span>
        <span className="text-[13px] leading-snug sm:text-sm lg:text-[13px]">
          {label}
          {markup && <span className="block text-[11px] font-medium text-pastel-orange">+ markup</span>}
        </span>
      </li>
      {!last && (
        <li
          aria-hidden
          className={cn(
            "fc-link ml-[19px] h-5 w-0.5 sm:ml-[21px] sm:h-6 lg:mx-1 lg:mt-[31px] lg:h-0.5 lg:w-auto lg:min-w-4 lg:flex-1 short:mt-[23px]",
            blue ? "text-white" : "text-text-faint"
          )}
          style={{ "--i": i } as CSSProperties}
        >
          <span className="fc-line" />
          <span className="fc-dot" />
        </li>
      )}
    </>
  );
}

function PriceBar({ tone }: { tone: Tone }) {
  const blue = tone === "blue";
  const sd = (ms: number) => ({ "--sd": `${ms}ms` }) as CSSProperties;
  return (
    <div className="mt-5 sm:mt-7 lg:mt-8 short:mt-5">
      <div className={cn("flex items-baseline justify-between text-xs", blue ? "text-white/75" : "text-text-muted")}>
        <span>What you pay</span>
        <span className={cn("font-medium", blue ? "text-white" : "text-pastel-orange")}>{blue ? "Lower" : "Higher"}</span>
      </div>
      <div className="mt-2 flex h-6 gap-[3px] sm:h-7" role="img" aria-label={blue ? "Price: the work only, no markup" : "Price: the work plus an agency markup"}>
        <span className={cn("fc-seg w-[62%] rounded-l-lg", blue ? "rounded-r-lg bg-white" : "bg-[#C5D0DE]")} style={sd(blue ? 1200 : 1350)} />
        {blue ? (
          <span className="fc-save grid flex-1 place-items-center rounded-lg border border-dashed border-white/60 text-[11px] text-white/90" style={sd(1650)}>
            You save
          </span>
        ) : (
          <span className="fc-seg fc-hatch flex-1 rounded-r-lg" style={sd(1750)} />
        )}
      </div>
      <div className={cn("mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[11px]", blue ? "text-white/75" : "text-text-muted")}>
        <span className="flex items-center gap-1.5">
          <span className={cn("size-2.5 rounded-sm", blue ? "bg-white" : "bg-[#C5D0DE]")} /> The work
        </span>
        {blue ? (
          <span className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm border border-dashed border-white/70" /> No agency markup
          </span>
        ) : (
          <span className="flex items-center gap-1.5">
            <span className="fc-hatch size-2.5 rounded-sm" /> Agency markup
          </span>
        )}
      </div>
    </div>
  );
}

/** Coins rising off the agency node: the cut taken in the middle. */
function Coins() {
  return (
    <>
      {[
        { n: 0, cx: "12px", cr: "20deg", pos: "right-0" },
        { n: 1, cx: "-12px", cr: "-20deg", pos: "left-0" },
      ].map((c) => (
        <svg
          key={c.n}
          aria-hidden
          className={cn("fc-coin absolute -top-2", c.pos)}
          style={{ "--n": c.n, "--cx": c.cx, "--cr": c.cr } as CSSProperties}
          width="15"
          height="15"
          viewBox="0 0 16 16"
        >
          <circle cx="8" cy="8" r="7" fill="#FFB547" stroke="#E57A1E" strokeWidth="1.2" />
          <circle cx="8" cy="8" r="4.2" fill="none" stroke="#E57A1E" strokeWidth="1" opacity="0.7" />
          <path d="M8 5.6v4.8" stroke="#E57A1E" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      ))}
    </>
  );
}

function NodeIcon({ kind }: { kind: Kind }) {
  const p = {
    width: 26,
    height: 26,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    className: "lg:size-[30px] short:size-[26px]",
  } as const;
  const tint = { fill: "currentColor", fillOpacity: 0.16 };
  switch (kind) {
    case "you":
      return (
        <svg {...p}>
          <circle cx="12" cy="8" r="3.6" {...tint} />
          <path d="M4.5 20c.9-3.7 3.8-5.8 7.5-5.8s6.6 2.1 7.5 5.8" {...tint} />
        </svg>
      );
    case "agency":
      return (
        <svg {...p}>
          <path d="M5 21V6.2L12 3.5l7 2.7V21" {...tint} />
          <path d="M9 8.5h.01M15 8.5h.01M9 12h.01M15 12h.01M9 15.5h.01M15 15.5h.01" strokeWidth="2.4" />
          <path d="M10.6 21v-3h2.8v3M3 21h18" />
        </svg>
      );
    case "team":
      return (
        <svg {...p}>
          <circle cx="16.6" cy="8.4" r="2.7" />
          <path d="M15.2 13.5c.5-.1.9-.1 1.4-.1 2.6 0 4.4 1.6 5 4.4" />
          <circle cx="9" cy="8" r="3.3" {...tint} />
          <path d="M2.6 19.6c.7-3.3 3.1-5.1 6.4-5.1s5.7 1.8 6.4 5.1" {...tint} />
        </svg>
      );
    case "product":
      return (
        <svg {...p}>
          <rect x="3" y="4" width="18" height="15.5" rx="2.6" {...tint} />
          <path d="M3 8.6h18" />
          <path d="M5.8 6.3h.01M7.9 6.3h.01" strokeWidth="2" />
          <path d="m9 14 2.1 2.1L15.3 12" strokeWidth="1.9" />
        </svg>
      );
  }
}
