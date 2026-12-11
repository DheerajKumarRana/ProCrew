"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Clock, Info, Sparkles } from "lucide-react";
import {
  hero,
  pricing,
  pricingAddons,
  socialWork,
  workSites,
  type Plan,
  type PricingGroup,
} from "@/content/profile";
import { cn } from "@/lib/utils";
import { PLAN_EVENT, type PlanDetail } from "./contact-form";

type Currency = "inr" | "usd";
type GroupId = PricingGroup["id"];

const money = (n: number, c: Currency) =>
  c === "inr" ? `₹${n.toLocaleString("en-IN")}` : `$${n.toLocaleString("en-US")}`;

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");

/**
 * Pricing explorer: a service switch (Web / Social / Marketing, also driven by
 * the URL hash, e.g. /pricing#social), a ₹ / $ switch, three plan cards and
 * the add-ons list. Picking a plan pre-fills the contact form below.
 */
export function Pricing() {
  const [tab, setTab] = useState<GroupId>("web");
  const [currency, setCurrency] = useState<Currency>("inr");
  const top = useRef<HTMLDivElement>(null);
  const group = pricing.find((g) => g.id === tab)!;

  useEffect(() => {
    // Visitors outside India see dollars first (they can still switch).
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (zone && !/Calcutta|Kolkata/.test(zone)) setCurrency("usd");

    // /pricing#social (e.g. from the footer) opens that tab and brings it into view.
    const fromHash = () => {
      const id = window.location.hash.slice(1) as GroupId;
      if (!pricing.some((g) => g.id === id)) return;
      setTab(id);
      requestAnimationFrame(() => top.current?.scrollIntoView({ block: "start" }));
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const choose = (id: GroupId) => {
    setTab(id);
    history.replaceState(null, "", `#${id}`);
  };

  const pick = (plan: Plan) => {
    const price = plan.custom ? "custom quote" : `${plan.from ? "from " : ""}${money(plan[currency], currency)}${plan.period ?? ""}`;
    const detail: PlanDetail = {
      service: group.service,
      message: `Hi, I'm interested in the ${group.label} "${plan.name}" plan (${price}). `,
    };
    window.dispatchEvent(new CustomEvent(PLAN_EVENT, { detail }));
  };

  return (
    <div ref={top} className="scroll-mt-24">
      {/* ── Switches ── */}
      <div className="flex flex-col items-center gap-3 sm:gap-4">
        <div role="tablist" aria-label="Service" className="relative grid w-full max-w-md grid-cols-3 rounded-full bg-canvas p-1">
          {/* Sliding highlight behind the active tab. */}
          <span
            aria-hidden
            className="absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-full bg-brand shadow-[0_8px_20px_-8px_rgba(11,107,242,0.7)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translateX(${pricing.findIndex((g) => g.id === tab) * 100}%)` }}
          />
          {pricing.map((g) => (
            <button
              key={g.id}
              role="tab"
              type="button"
              aria-selected={g.id === tab}
              aria-controls="plans"
              onClick={() => choose(g.id)}
              className={cn(
                "relative z-10 rounded-full px-2 py-2 text-[12px] font-medium transition-colors duration-300 sm:py-2.5 sm:text-sm",
                g.id === tab ? "text-white" : "text-text-muted hover:text-text"
              )}
            >
              {g.id === "web" ? "Website" : g.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5 text-[12px] text-text-muted sm:text-[13px]">
          <span>Show prices in</span>
          <div className="relative grid grid-cols-2 rounded-full border border-line bg-white p-0.5" role="radiogroup" aria-label="Currency">
            <span
              aria-hidden
              className="absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-navy transition-transform duration-300"
              style={{ transform: `translateX(${currency === "inr" ? 0 : 100}%)` }}
            />
            {(["inr", "usd"] as const).map((c) => (
              <button
                key={c}
                type="button"
                role="radio"
                aria-checked={currency === c}
                onClick={() => setCurrency(c)}
                className={cn("relative z-10 w-14 rounded-full py-1 text-xs font-medium transition-colors", currency === c ? "text-white" : "text-text-muted")}
              >
                {c === "inr" ? "₹ INR" : "$ USD"}
              </button>
            ))}
          </div>
        </div>

        {/* key: the intro fades in again when the tab changes. */}
        <p key={tab} className="lead max-w-xl animate-fade-up text-center">
          {group.intro}
        </p>
      </div>

      {/* ── Plans ── */}
      <div id="plans" role="tabpanel" className="mt-6 grid items-stretch gap-3 sm:mt-8 md:grid-cols-3 md:gap-4 lg:gap-5">
        {group.plans.map((plan, i) => (
          <PlanCard key={`${tab}-${plan.name}`} plan={plan} index={i} currency={currency} onPick={() => pick(plan)} />
        ))}
      </div>

      <p className="mx-auto mt-4 flex max-w-2xl items-start justify-center gap-2 text-center text-[11px] leading-relaxed text-text-faint sm:mt-5 sm:text-xs">
        <Info size={14} className="mt-px shrink-0" />
        {group.note}
      </p>

      <Proof tab={tab} />

      {/* ── Add-ons ── */}
      <div className="mt-12 rounded-2xl bg-[#F6F8FB] p-4 sm:mt-16 sm:rounded-3xl sm:p-7 md:p-9">
        <div className="flex flex-col gap-1.5 md:flex-row md:items-end md:justify-between md:gap-6">
          <h3 className="text-lg font-normal tracking-[-0.02em] sm:text-2xl">Add-ons</h3>
          <p className="text-[13px] text-text-muted sm:text-sm">Add any of these to a plan, or order them on their own.</p>
        </div>
        <ul className="mt-4 grid gap-2 sm:mt-6 sm:grid-cols-2 sm:gap-2.5 lg:grid-cols-3">
          {pricingAddons.map((a) => (
            <li key={a.name} className="flex items-center justify-between gap-3 rounded-xl bg-white px-3.5 py-3 sm:px-4 sm:py-3.5">
              <span className="text-[13px] text-text sm:text-sm">{a.name}</span>
              <span key={currency} className="shrink-0 animate-fade-up text-[13px] font-semibold text-navy sm:text-sm">
                {money(a[currency], currency)}
                {a.unit && <span className="font-normal text-text-faint">{a.unit}</span>}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function PlanCard({ plan, index, currency, onPick }: { plan: Plan; index: number; currency: Currency; onPick: () => void }) {
  const hot = plan.popular;
  return (
    <article
      style={{ animationDelay: `${index * 90}ms` }}
      className={cn(
        "relative flex animate-fade-up flex-col rounded-2xl p-5 sm:rounded-3xl sm:p-7",
        hot ? "bg-navy text-white shadow-[0_30px_60px_-30px_rgba(10,42,102,0.8)] md:-my-3 md:py-10" : "border border-line bg-white"
      )}
    >
      {hot && (
        <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[10px] font-semibold text-white sm:right-6 sm:top-6 sm:text-[11px]">
          <Sparkles size={11} /> Most popular
        </span>
      )}
      <h3 className="pr-24 text-base font-medium tracking-[-0.01em] sm:text-lg">{plan.name}</h3>
      <p className={cn("mt-1 text-[13px] leading-relaxed sm:text-sm", hot ? "text-white/70" : "text-text-muted")}>{plan.blurb}</p>

      <div className="mt-4 min-h-[64px] sm:mt-6 sm:min-h-[76px]">
        <span className={cn("block text-[11px] sm:text-xs", hot ? "text-white/60" : "text-text-faint")}>
          {plan.custom ? "Priced on your goals" : plan.from ? "Starting from" : "Fixed price"}
        </span>
        {/* key: the number slides in again when the currency changes. */}
        <span key={currency} className="mt-0.5 flex animate-fade-up items-baseline gap-1">
          <span className="text-[2rem] font-semibold leading-none tracking-[-0.03em] sm:text-[2.6rem]">
            {plan.custom ? "Custom" : money(plan[currency], currency)}
          </span>
          {plan.period && <span className={cn("text-[13px] sm:text-sm", hot ? "text-white/60" : "text-text-faint")}>{plan.period}</span>}
        </span>
      </div>

      <span className={cn("mt-3 inline-flex items-center gap-1.5 self-start rounded-full px-2.5 py-1 text-[11px] sm:text-xs", hot ? "bg-white/10 text-white/85" : "bg-brand-soft text-brand")}>
        <Clock size={12} /> {plan.timeline}
      </span>

      <ul className={cn("mt-5 space-y-2.5 border-t pt-5 sm:mt-6 sm:space-y-3 sm:pt-6", hot ? "border-white/15" : "border-line")}>
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-[13px] leading-snug sm:text-sm">
            <span className={cn("mt-px grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full", hot ? "bg-accent text-white" : "bg-brand-soft text-brand")}>
              <Check size={11} strokeWidth={3} />
            </span>
            <span className={hot ? "text-white/90" : "text-text"}>{f}</span>
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        onClick={onPick}
        className={cn(
          "group mt-6 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[13px] font-semibold transition-colors duration-300 sm:mt-8 sm:text-sm",
          hot ? "bg-accent text-white shadow-[0_10px_28px_-10px_rgba(242,106,10,0.75)] hover:bg-accent-dark" : "bg-brand text-white hover:bg-brand-dark"
        )}
      >
        {plan.custom ? "Talk to Us" : "Choose This Plan"}
        <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:rotate-45" />
      </a>
    </article>
  );
}

/** A line of real work under the plans, matched to the open tab. */
function Proof({ tab }: { tab: GroupId }) {
  if (tab === "marketing") return null;
  const social = tab === "social";
  const faces = social ? socialWork.slice(0, 6) : workSites.slice(0, 6);
  return (
    <div key={tab} className="mt-6 flex animate-fade-up flex-col items-center justify-center gap-2.5 sm:mt-8 sm:flex-row sm:gap-3">
      <div className="flex -space-x-2.5">
        {faces.map((f, i) => (
          <span
            key={f.name}
            className={cn(
              "grid h-8 w-8 place-items-center rounded-full border-2 border-white text-[10px] font-semibold text-navy sm:h-9 sm:w-9 sm:text-[11px]",
              ["bg-pastel-sky/50", "bg-pastel-lavender/60", "bg-pastel-mint/60", "bg-pastel-yellow/60", "bg-pastel-lime/60", "bg-brand-soft"][i]
            )}
            style={{ zIndex: 10 - i }}
          >
            {initials(f.name)}
          </span>
        ))}
      </div>
      <p className="text-center text-[12px] text-text-muted sm:text-[13px]">
        {social ? (
          <>
            <span className="font-semibold text-text">{socialWork.length} brands</span> trust us with their Instagram.{" "}
            <a href="/#social" className="text-brand underline-offset-4 hover:underline">See them</a>
          </>
        ) : (
          <>
            <span className="font-semibold text-text">{hero.stats[0].value}+ websites & stores</span> live right now.{" "}
            <a href="/#work" className="text-brand underline-offset-4 hover:underline">See our work</a>
          </>
        )}
      </p>
    </div>
  );
}
