"use client";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChartColumn,
  Clapperboard,
  Code,
  Gauge,
  Images,
  Layers,
  Link2,
  MapPin,
  FileText,
  LayoutTemplate,
  Mail,
  Megaphone,
  MessagesSquare,
  MousePointerClick,
  Repeat,
  Search,
  ShoppingBag,
  Target,
  UserRound,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { groupPlans, pricing, pricingAddons, serviceDetails, socialWork, workSites, profile, type ServiceDetail, type ServiceIcon } from "@/content/profile";
import { cn } from "@/lib/utils";
import { ServiceMockup } from "./mockups";
import { InstagramIcon, WhatsappIcon } from "./brand-icons";
import { PLAN_EVENT, type PlanDetail } from "./contact-form";

const icons: Record<ServiceIcon, LucideIcon> = {
  bag: ShoppingBag, layout: LayoutTemplate, code: Code, layers: Layers, gauge: Gauge, wrench: Wrench,
  calendar: CalendarDays, images: Images, reel: Clapperboard, profile: UserRound, chat: MessagesSquare, chart: ChartColumn,
  megaphone: Megaphone, search: Search, repeat: Repeat, mail: Mail, target: Target, click: MousePointerClick,
  pin: MapPin, file: FileText, link: Link2,
};

type Id = ServiceDetail["id"];
const pad = (n: number) => String(n + 1).padStart(2, "0");
// Staggered entrance: panels are display:none until chosen, so these CSS
// animations replay every time a tab opens.
const enter = (i: number): CSSProperties => ({ animationDelay: `${i * 70}ms` });

/** Lowest fixed price for a service, from the pricing plans (or, for services
 *  sold as an add-on such as SEO, from the add-on list). */
function startingPrice(id: Id) {
  const group = pricing.find((g) => g.id === id);
  const plans = group ? groupPlans(group).filter((p) => !p.custom) : [];
  if (!plans.length) {
    const addon = pricingAddons.find((a) => a.name.toLowerCase().startsWith(id));
    return addon ? { inr: `₹${addon.inr.toLocaleString("en-IN")}`, period: addon.unit ?? "" } : null;
  }
  const p = plans.reduce((a, b) => (b.inr < a.inr ? b : a));
  return { inr: `₹${p.inr.toLocaleString("en-IN")}`, period: p.period ?? "" };
}

/**
 * Services, one tab at a time. Desktop: a sticky numbered rail on the left
 * (the open tab fills as you read through it) beside the service panel.
 * Phones: a sticky pill bar under the header. Tabs follow the URL hash
 * (/services#social) and every panel stays in the HTML for search engines.
 */
export function ServicesExplorer() {
  const [tab, setTab] = useState<Id>(serviceDetails[0].id);
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const index = serviceDetails.findIndex((s) => s.id === tab);

  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1) as Id;
      if (serviceDetails.some((s) => s.id === id)) {
        setTab(id);
        requestAnimationFrame(() => root.current?.scrollIntoView({ block: "start" }));
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  // Reading progress through the open panel, drawn on its rail tab.
  useEffect(() => {
    const onScroll = () => {
      const panel = document.getElementById(`panel-${tab}`);
      if (!panel || !bar.current) return;
      const r = panel.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
      bar.current.style.transform = `scaleY(${p})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [tab]);

  const open = (id: Id) => {
    setTab(id);
    history.replaceState(null, "", `#${id}`);
    // Switching while deep in a panel: start the new one from its top.
    if (root.current && root.current.getBoundingClientRect().top < 0) {
      root.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Arrow keys move between tabs (WAI-ARIA tabs pattern).
  const onKey = (e: KeyboardEvent) => {
    const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = serviceDetails[(index + step + serviceDetails.length) % serviceDetails.length];
    open(next.id);
    (e.currentTarget.querySelector(`[data-tab="${next.id}"]`) as HTMLElement | null)?.focus();
  };

  return (
    <div ref={root} className="scroll-mt-24 lg:grid lg:grid-cols-[290px_1fr] lg:gap-10 xl:grid-cols-[330px_1fr] xl:gap-14">
      {/* ── Phone tab bar ── */}
      <div className="sticky top-[68px] z-30 -mx-5 mb-5 bg-white/90 px-5 py-2.5 backdrop-blur-md sm:-mx-6 sm:px-6 lg:hidden">
        <div role="tablist" aria-label="Services" onKeyDown={onKey} className="no-scrollbar flex gap-1.5 overflow-x-auto">
          {serviceDetails.map((s, i) => (
            <button
              key={s.id}
              data-tab={s.id}
              role="tab"
              type="button"
              aria-selected={s.id === tab}
              aria-controls={`panel-${s.id}`}
              tabIndex={s.id === tab ? 0 : -1}
              onClick={() => open(s.id)}
              className={cn(
                "flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-medium transition-colors duration-300",
                s.id === tab ? "bg-brand text-white" : "bg-canvas text-text-muted"
              )}
            >
              <span className={s.id === tab ? "text-white/60" : "text-text-faint"}>{pad(i)}</span>
              {s.title}
            </button>
          ))}
        </div>
      </div>

      {/* ── Desktop rail ── */}
      <aside className="hidden lg:block">
        <div className="sticky top-28">
          <p className="text-xs text-text-faint">Our services</p>
          <div role="tablist" aria-label="Services" aria-orientation="vertical" onKeyDown={onKey} className="mt-3 space-y-2">
            {serviceDetails.map((s, i) => {
              const active = s.id === tab;
              return (
                <button
                  key={s.id}
                  data-tab={s.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  aria-controls={`panel-${s.id}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => open(s.id)}
                  className={cn(
                    "group relative flex w-full items-start gap-4 overflow-hidden rounded-2xl p-4 text-left transition-colors duration-300 xl:p-5",
                    active ? "bg-brand text-white shadow-[0_18px_40px_-20px_rgba(11,107,242,0.8)]" : "bg-[#F6F8FB] hover:bg-brand-soft"
                  )}
                >
                  {/* Reading progress for the open tab. */}
                  {active && <span ref={bar} aria-hidden className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-accent" />}
                  <span className={cn("font-display text-3xl font-light leading-none tracking-[-0.04em] xl:text-4xl", active ? "text-white/50" : "text-text-faint group-hover:text-brand")}>
                    {pad(i)}
                  </span>
                  <span className="min-w-0 pt-0.5">
                    <span className="block text-base font-medium tracking-[-0.01em] xl:text-lg">{s.title}</span>
                    <span className={cn("mt-0.5 block text-[13px] leading-snug", active ? "text-white/75" : "text-text-muted")}>{s.short}</span>
                  </span>
                  <ArrowRight size={16} className={cn("ml-auto mt-1 shrink-0 transition-transform duration-300", active ? "translate-x-0" : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100")} />
                </button>
              );
            })}
          </div>
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex items-center gap-3 rounded-2xl border border-line p-4 text-sm transition-colors hover:border-brand"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#25D366] text-white">
              <WhatsappIcon className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-medium">Not sure what you need?</span>
              <span className="block text-[13px] text-text-muted">Chat with us on WhatsApp</span>
            </span>
          </a>
        </div>
      </aside>

      {/* ── Panels (all rendered; only the open one is shown) ── */}
      <div className="min-w-0">
        {serviceDetails.map((s, i) => (
          <Panel
            key={s.id}
            s={s}
            i={i}
            hidden={s.id !== tab}
            next={serviceDetails[(i + 1) % serviceDetails.length]}
            onNext={open}
          />
        ))}
      </div>
    </div>
  );
}

function Panel({ s, i, hidden, next, onNext }: { s: ServiceDetail; i: number; hidden: boolean; next: ServiceDetail; onNext: (id: Id) => void }) {
  const price = startingPrice(s.id);
  const group = pricing.find((g) => g.id === s.id);
  const quote = () => {
    const detail: PlanDetail = { service: group?.service ?? (s.id === "seo" ? "SEO" : "Something else"), message: `Hi, I'm interested in ${s.title}. ` };
    window.dispatchEvent(new CustomEvent(PLAN_EVENT, { detail }));
  };

  return (
    <section id={`panel-${s.id}`} role="tabpanel" aria-labelledby={`panel-${s.id}-title`} hidden={hidden}>
      {/* ── Intro ── */}
      <div className={cn("relative grid animate-fade-up overflow-hidden rounded-2xl sm:rounded-3xl md:grid-cols-[1.1fr_1fr]", s.tint)}>
        <div className="relative z-10 p-5 sm:p-8 md:p-9">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-[11px] text-navy backdrop-blur sm:text-xs">
            <span className="font-semibold">{pad(i)}</span>
            <span className="h-3 w-px bg-navy/20" />
            {s.short}
          </span>
          <h2 id={`panel-${s.id}-title`} className="mt-4 text-[1.7rem] font-normal leading-[1.1] tracking-[-0.03em] text-text sm:text-[2.4rem] xl:text-[2.8rem]">
            {s.title}
          </h2>
          <p className="mt-2 text-[15px] font-medium text-navy sm:text-lg">{s.tagline}</p>
          <p className="mt-3 text-[13px] leading-relaxed text-text/75 sm:text-sm">{s.body}</p>

          {price && (
            <p className="mt-5 text-[13px] text-text/70 sm:text-sm">
              From <span className="text-xl font-semibold text-text sm:text-2xl">{price.inr}</span>
              {price.period}
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-2 sm:mt-5">
            <a href="#contact" onClick={quote} className="pill-accent gap-1.5">
              Get a Free Quote <ArrowUpRight size={16} />
            </a>
            <a href={group ? `/pricing#${s.id}` : "/pricing"} className="pill gap-1.5 bg-white/80 text-text hover:bg-white">
              See Pricing
            </a>
          </div>
        </div>
        {/* Animated mockup of the service. */}
        <div className="group relative h-[210px] sm:h-[280px] md:h-[300px] md:self-end">
          <ServiceMockup kind={s.mock} />
        </div>
      </div>

      {/* ── Stats ── */}
      <div className="mt-2.5 grid grid-cols-3 gap-2.5 sm:mt-3 sm:gap-3">
        {s.stats.map((st, k) => (
          <div key={st.label} style={enter(k + 1)} className="animate-fade-up rounded-2xl border border-line p-3 sm:p-5">
            <div className="text-[15px] font-semibold tracking-[-0.02em] text-brand sm:text-2xl">{st.value}</div>
            <div className="mt-0.5 text-[11px] text-text-muted sm:text-[13px]">{st.label}</div>
          </div>
        ))}
      </div>

      {/* ── What we do ── */}
      <Heading k={2}>What we do</Heading>
      <div className="grid grid-cols-2 gap-2 sm:gap-3 xl:grid-cols-3">
        {s.offerings.map((o, k) => {
          const Icon = icons[o.icon];
          return (
            <div key={o.title} style={enter(k + 3)} className="animate-fade-up">
              <div className="group relative h-full overflow-hidden rounded-2xl bg-[#F6F8FB] p-3.5 transition-colors duration-500 sm:p-5">
                {/* Service colour washes up from the bottom on hover. */}
                <span aria-hidden className={cn("absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100", s.tint)} />
                <div className="relative flex items-start justify-between">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-white text-brand shadow-sm transition-transform duration-500 group-hover:-rotate-6 sm:h-11 sm:w-11">
                    <Icon size={18} />
                  </span>
                  <span className="hidden text-[11px] font-medium text-text-faint sm:block">{pad(k)}</span>
                </div>
                <h3 className="relative mt-3 text-[13px] font-medium leading-snug tracking-[-0.01em] sm:mt-5 sm:text-base">{o.title}</h3>
                <p className="relative mt-1 text-[11.5px] leading-relaxed text-text-muted transition-colors group-hover:text-text/75 sm:text-[13px]">{o.body}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── How it works ── */}
      <Heading k={3}>How it works</Heading>
      <ol className="relative grid gap-4 sm:grid-cols-4 sm:gap-3">
        {/* Connecting line behind the step numbers. */}
        <span aria-hidden className="absolute left-[15px] top-4 h-[calc(100%-2rem)] w-px bg-line sm:left-4 sm:right-4 sm:top-[15px] sm:h-px sm:w-auto" />
        {s.process.map((p, k) => (
          <li key={p.title} style={enter(k + 6)} className="relative flex animate-fade-up gap-3 sm:block">
            <span className={cn("relative grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-semibold", k === s.process.length - 1 ? "bg-accent text-white" : "bg-brand text-white")}>
              {k + 1}
            </span>
            <div className="sm:mt-3">
              <h4 className="text-sm font-medium sm:text-[15px]">{p.title}</h4>
              <p className="mt-0.5 text-[12.5px] leading-relaxed text-text-muted sm:text-[13px]">{p.body}</p>
            </div>
          </li>
        ))}
      </ol>

      {/* ── Tools + best for ── */}
      <div className="mt-8 grid gap-3 sm:mt-12 md:grid-cols-2">
        <ChipCard title="Tools we use" items={s.tools} />
        <ChipCard title="Best for" items={s.bestFor} tone="brand" />
      </div>

      <Proof id={s.id} />

      {/* ── Next service ── */}
      <button
        type="button"
        onClick={() => onNext(next.id)}
        className="group mt-8 flex w-full items-center justify-between gap-4 rounded-2xl border border-line p-4 text-left transition-colors hover:border-brand sm:mt-12 sm:p-6"
      >
        <span>
          <span className="block text-[11px] text-text-faint sm:text-xs">Next service</span>
          <span className="mt-0.5 block text-lg font-normal tracking-[-0.02em] sm:text-2xl">{next.title}</span>
        </span>
        <span className="circle bg-brand text-white transition-transform duration-300 group-hover:translate-x-1">
          <ArrowRight size={18} />
        </span>
      </button>
    </section>
  );
}

function Heading({ children, k }: { children: React.ReactNode; k: number }) {
  return (
    <h3 style={enter(k)} className="mb-3 mt-8 flex animate-fade-up items-center gap-3 text-base font-medium tracking-[-0.01em] sm:mb-4 sm:mt-12 sm:text-xl">
      {children}
      <span className="h-px flex-1 bg-line" />
    </h3>
  );
}

function ChipCard({ title, items, tone }: { title: string; items: string[]; tone?: "brand" }) {
  return (
    <div className="rounded-2xl border border-line p-4 sm:p-6">
      <h3 className="text-sm font-medium sm:text-[15px]">{title}</h3>
      <ul className="mt-3 flex flex-wrap gap-1.5 sm:gap-2">
        {items.map((t) => (
          <li key={t} className={cn("rounded-full px-2.5 py-1 text-[11px] sm:px-3 sm:py-1.5 sm:text-xs", tone ? "bg-brand-soft text-brand" : "bg-canvas text-text-muted")}>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Real client work for the service: live sites or Instagram pages. */
function Proof({ id }: { id: Id }) {
  if (id === "web") {
    return (
      <>
        <Heading k={9}>Recent websites</Heading>
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-4">
          {workSites.slice(0, 4).map((w) => (
            <a key={w.name} href={w.url} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden rounded-xl border border-line bg-white">
              <div className="aspect-[4/3] overflow-hidden bg-canvas">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={w.image} alt={`${w.name} website`} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                <span className="min-w-0">
                  <span className="block truncate text-[12px] font-medium sm:text-[13px]">{w.name}</span>
                  <span className="block text-[10px] text-text-faint sm:text-[11px]">{w.tag}</span>
                </span>
                <ArrowUpRight size={14} className="shrink-0 text-text-faint transition group-hover:rotate-45 group-hover:text-brand" />
              </div>
            </a>
          ))}
        </div>
        <a href="/#work" className="mt-3 inline-flex items-center gap-1 text-[13px] font-medium text-brand sm:text-sm">
          See all our work <ArrowUpRight size={15} />
        </a>
      </>
    );
  }
  if (id === "social") {
    return (
      <>
        <Heading k={9}>Brands we manage</Heading>
        <ul className="flex flex-wrap gap-1.5 sm:gap-2">
          {socialWork.map((a) => (
            <li key={a.handle}>
              <a
                href={`https://www.instagram.com/${a.handle}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[12px] transition-colors hover:border-brand hover:text-brand sm:text-[13px]"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-[#D62976]" />
                {a.name}
              </a>
            </li>
          ))}
        </ul>
      </>
    );
  }
  return null;
}
