"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Camera, Check, Clock, Code2, Copy, Info, PenTool, ShoppingBag, Sparkles, X } from "lucide-react";
import {
  hero,
  pricing,
  pricingAddons,
  socialWork,
  workSites,
  type Plan,
  type PricingGroup,
  type PricingTrack,
} from "@/content/profile";
import { cn } from "@/lib/utils";
import { PLAN_EVENT, type PlanDetail } from "./contact-form";

type GroupId = PricingGroup["id"];

const money = (n: number) => `₹${n.toLocaleString("en-IN")}`;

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
  const [tab, setTab] = useState<GroupId>(pricing[0].id);
  const [trackId, setTrackId] = useState<string>("");
  const top = useRef<HTMLDivElement>(null);
  const group = pricing.find((g) => g.id === tab)!;
  // Tabs split by platform (websites) show one track's plans at a time.
  const track: PricingTrack | undefined = group.tracks?.find((t) => t.id === trackId) ?? group.tracks?.[0];
  const plans = track?.plans ?? group.plans ?? [];

  useEffect(() => {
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
    const price = plan.custom ? "custom quote" : `${plan.from ? "from " : ""}${money(plan.inr)}${plan.period ?? ""}`;
    const detail: PlanDetail = {
      service: group.service,
      message: `Hi, I'm interested in the ${track ? track.label : group.label} "${plan.name}" plan (${price}). `,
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

        {/* key: the intro fades in again when the tab changes. */}
        <p key={tab} className="lead max-w-xl animate-fade-up text-center">
          {group.intro}
        </p>

        {group.tracks && track && (
          <div role="radiogroup" aria-label="Platform" className="mt-1 grid w-full max-w-xl grid-cols-2 gap-2 sm:gap-3">
            {group.tracks.map((t) => {
              const on = t.id === track.id;
              const Icon = t.id === "shopify" ? ShoppingBag : Code2;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setTrackId(t.id)}
                  className={cn(
                    "flex items-start gap-2.5 rounded-2xl border-2 p-3 text-left transition-all duration-300 sm:gap-3 sm:p-4",
                    on ? "border-brand bg-brand-soft/60 shadow-[0_12px_30px_-18px_rgba(11,107,242,0.8)]" : "border-line bg-white hover:border-brand/40"
                  )}
                >
                  <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors sm:h-10 sm:w-10", on ? "bg-brand text-white" : "bg-canvas text-text-muted")}>
                    <Icon size={17} />
                  </span>
                  <span className="min-w-0">
                    <span className={cn("block text-[13px] font-semibold sm:text-[15px]", on ? "text-navy" : "text-text")}>{t.label}</span>
                    <span className="mt-0.5 block text-[11px] leading-snug text-text-muted sm:text-xs">{t.hint}</span>
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* ── Plans ── */}
      <div
        id="plans"
        role="tabpanel"
        className={cn(
          "mx-auto mt-6 grid items-stretch gap-3 sm:mt-8 md:gap-4 lg:gap-5",
          plans.length === 2 ? "max-w-4xl md:grid-cols-2" : "md:grid-cols-3"
        )}
      >
        {plans.map((plan, i) => (
          <PlanCard key={`${tab}-${track?.id}-${plan.name}`} plan={plan} index={i} onPick={() => pick(plan)} />
        ))}
      </div>

      <p className="mx-auto mt-4 flex max-w-2xl items-start justify-center gap-2 text-center text-[11px] leading-relaxed text-text-faint sm:mt-5 sm:text-xs">
        <Info size={14} className="mt-px shrink-0" />
        {group.note}
      </p>

      {group.tracks && <WhichDesign />}

      {group.explainer && (
        <div key={`ex-${tab}`} className="mx-auto mt-8 flex max-w-4xl animate-fade-up gap-3 rounded-2xl bg-[#F6F8FB] p-4 sm:mt-10 sm:gap-4 sm:p-6">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-brand shadow-sm sm:h-10 sm:w-10">
            <Camera size={17} />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-navy sm:text-[15px]">{group.explainer.title}</p>
            <p className="mt-1.5 text-[12px] leading-relaxed text-text-muted sm:text-[13px]">{group.explainer.body}</p>
            {group.explainer.note && <p className="mt-1.5 text-[11px] leading-relaxed text-text-faint sm:text-xs">{group.explainer.note}</p>}
          </div>
        </div>
      )}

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
              <span className="shrink-0 text-[13px] font-semibold text-navy sm:text-sm">
                {money(a.inr)}
                {a.unit && <span className="font-normal text-text-faint">{a.unit}</span>}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function PlanCard({ plan, index, onPick }: { plan: Plan; index: number; onPick: () => void }) {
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
        <span className="mt-0.5 flex items-baseline gap-1">
          <span className="text-[2rem] font-semibold leading-none tracking-[-0.03em] sm:text-[2.6rem]">
            {plan.custom ? "Custom" : money(plan.inr)}
          </span>
          {plan.period && <span className={cn("text-[13px] sm:text-sm", hot ? "text-white/60" : "text-text-faint")}>{plan.period}</span>}
        </span>
      </div>

      <span className={cn("mt-3 inline-flex items-center gap-1.5 self-start rounded-full px-2.5 py-1 text-[11px] sm:text-xs", hot ? "bg-white/10 text-white/85" : "bg-brand-soft text-brand")}>
        <Clock size={12} /> {plan.timeline}
      </span>

      <div className={cn("mt-5 flex-1 space-y-4 border-t pt-5 sm:mt-6 sm:space-y-5 sm:pt-6", hot ? "border-white/15" : "border-line")}>
        {plan.features && <Checks items={plan.features} hot={hot} />}
        {plan.sections?.map((sec) => (
          <div key={sec.title}>
            <p className={cn("text-[10px] font-semibold uppercase tracking-[0.12em] sm:text-[11px]", hot ? "text-white/55" : "text-text-faint")}>
              {sec.title}
            </p>
            {sec.chips ? (
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {sec.items.map((item) => (
                  <li
                    key={item}
                    className={cn(
                      "rounded-full px-2.5 py-1 text-[11px] sm:text-xs",
                      hot ? "bg-white/10 text-white/90" : "bg-[#F1F5FB] text-text"
                    )}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            ) : (
              <Checks items={sec.items} hot={hot} className="mt-2.5" />
            )}
          </div>
        ))}
        {plan.missing && (
          <ul className="space-y-2">
            {plan.missing.map((m) => (
              <li key={m} className="flex items-start gap-2.5 text-[13px] leading-snug text-text-faint sm:text-sm">
                <span className="mt-px grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-canvas">
                  <X size={11} strokeWidth={3} />
                </span>
                {m}
              </li>
            ))}
          </ul>
        )}
        {plan.footnote && (
          <p className={cn("border-t pt-3 text-[12px] sm:pt-4 sm:text-[13px]", hot ? "border-white/15 text-white/70" : "border-line text-text-muted")}>
            {plan.footnote}
          </p>
        )}
      </div>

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

function Checks({ items, hot, className }: { items: string[]; hot?: boolean; className?: string }) {
  return (
    <ul className={cn("space-y-2.5 sm:space-y-3", className)}>
      {items.map((f) => (
        <li key={f} className="flex items-start gap-2.5 text-[13px] leading-snug sm:text-sm">
          <span className={cn("mt-px grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full", hot ? "bg-accent text-white" : "bg-brand-soft text-brand")}>
            <Check size={11} strokeWidth={3} />
          </span>
          <span className={hot ? "text-white/90" : "text-text"}>{f}</span>
        </li>
      ))}
    </ul>
  );
}

/** Website tab: explains the two ways we design, so the choice is easy. */
function WhichDesign() {
  const ways = [
    {
      Icon: Copy,
      title: "Reference",
      when: "You already know websites you like",
      body: "Send us 4–5 websites you like, plus screenshots of the exact sections you want from each (for example, the banner from one and the product page from another). We combine them into your site with your logo, colours and content. Quicker and lower cost.",
    },
    {
      Icon: PenTool,
      title: "Custom Design",
      when: "You want a look made only for your brand",
      body: "We design your key pages in Figma first. You see exactly how the site will look, ask for changes, approve it, and only then we build.",
    },
  ];
  return (
    <div className="mx-auto mt-8 max-w-4xl animate-fade-up sm:mt-10">
      <h3 className="text-center text-base font-medium tracking-[-0.01em] sm:text-lg">Reference or Custom Design: which one is for me?</h3>
      <div className="mt-4 grid gap-2.5 sm:mt-5 sm:grid-cols-2 sm:gap-3">
        {ways.map(({ Icon, title, when, body }) => (
          <div key={title} className="flex gap-3 rounded-2xl bg-[#F6F8FB] p-4 sm:gap-4 sm:p-5">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-brand shadow-sm sm:h-10 sm:w-10">
              <Icon size={17} />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-navy sm:text-[15px]">{title}</p>
              <p className="mt-0.5 text-[12px] font-medium text-brand sm:text-[13px]">{when}</p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-text-muted sm:text-[13px]">{body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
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
