import type { Metadata } from "next";
import { ArrowRight, Clock, MessagesSquare, Rocket, Sparkles, Users } from "lucide-react";
import { Header } from "@/components/site/header";
import { WhatsappButton } from "@/components/site/whatsapp-button";
import { SiteFooter } from "@/components/site/site-footer";
import { ArrowLink } from "@/components/site/arrow-link";
import { RoleIcon } from "@/components/site/role-icon";
import { Reveal, SplitText, Stagger } from "@/components/site/reveal";
import { roles } from "@/content/careers";
import { socialWork } from "@/content/profile";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Snapp as a video editor, graphic designer, social media or copywriting intern. Work on real brands from day one and learn from professionals.",
  alternates: { canonical: "/careers" },
};

const section = "relative scroll-mt-20 px-5 py-10 sm:px-6 md:px-12 md:py-16";

const perks = [
  {
    icon: Rocket,
    title: "Real brands from day one",
    text: `No dummy projects. You'll work on the ${socialWork.length}+ Instagram pages and 30+ websites we've built and manage.`,
  },
  {
    icon: Users,
    title: "Learn from professionals",
    text: "Our team has worked at multinational companies and top agencies. You get feedback on every piece you make.",
  },
  {
    icon: Sparkles,
    title: "Work you can show off",
    text: "Everything you make goes live for real businesses, so you leave with a portfolio that speaks for itself.",
  },
];

// Where the floating role cards sit around the headline.
const floatSpots = ["left-[3%] top-[26%] -rotate-3", "left-[6%] bottom-[16%] rotate-2", "right-[3%] top-[24%] rotate-3", "right-[6%] bottom-[18%] -rotate-2"];
const tickerRoles = ["Video Editors", "Graphic Designers", "Social Media Interns", "Copywriters"];

const process = [
  { icon: Clock, title: "Apply in 5 minutes", text: "Pick a role and fill in a short form. Your progress saves as you go." },
  { icon: MessagesSquare, title: "Quick chat", text: "If it's a fit, we'll reach out on WhatsApp or email for a short conversation." },
  { icon: Rocket, title: "Start creating", text: "Get onboarded and start working on live brand projects with the team." },
];

export default function CareersPage() {
  return (
    <div id="top" className="site md:p-5">
      <Header />
      <WhatsappButton />

      {/* ───────────── Hero ───────────── */}
      <section data-hero className="relative overflow-hidden rounded-b-[28px] bg-brand px-5 pb-8 pt-28 text-white sm:px-6 sm:pb-10 sm:pt-32 md:rounded-[28px] md:px-12 lg:pb-14 lg:pt-40">
        <div aria-hidden className="pointer-events-none absolute -left-32 -top-40 h-[460px] w-[460px] rounded-full bg-white/10 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-52 right-[-8%] h-[520px] w-[520px] rounded-full bg-brand-dark/70 blur-3xl" />
        <div aria-hidden className="hero-dots pointer-events-none absolute inset-0" />

        {/* Floating role cards around the headline (wide screens). */}
        <Stagger delay={900} step={140} variant="scale" className="pointer-events-none absolute inset-0 hidden xl:block">
          {roles.map((r, i) => (
            <a
              key={r.slug}
              href={`/careers/${r.slug}`}
              className={cn("group pointer-events-auto absolute transition-transform duration-500 hover:scale-105", floatSpots[i])}
            >
              <span
                style={{ animationDelay: `${i * -1.3}s` }}
                className="hero-float flex items-center gap-3 rounded-2xl border border-white/25 bg-white/15 py-2.5 pl-2.5 pr-4 shadow-[0_20px_40px_-20px_rgba(26,20,16,0.45)] backdrop-blur-md transition-colors group-hover:bg-white/25"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-brand">
                  <RoleIcon icon={r.icon} size={19} />
                </span>
                <span className="text-left">
                  <span className="block whitespace-nowrap text-sm font-medium">{r.title.replace(/ Intern$/, "")}</span>
                  <span className="mt-0.5 flex items-center gap-1.5 text-[11px] text-white/75">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#7CFFB2]" /> Hiring now
                  </span>
                </span>
              </span>
            </a>
          ))}
        </Stagger>

        <div className="relative mx-auto max-w-3xl text-center">
          <Reveal variant="fade">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 py-1 pl-2.5 pr-3.5 text-[11px] backdrop-blur sm:text-xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
              </span>
              We&apos;re hiring
              <span className="text-white/50">·</span>
              <span className="ticker font-medium">
                <span>
                  {[...tickerRoles, tickerRoles[0]].map((t, i) => (
                    <span key={i}>{t}</span>
                  ))}
                </span>
              </span>
            </span>
          </Reveal>
          <h1 className="mt-4 text-[clamp(1.7rem,7.4vw,2.6rem)] font-normal leading-[1.12] tracking-[-0.035em] sm:mt-5 sm:text-5xl lg:text-[3.8rem]">
            <SplitText text="Build Brands People Love, With Us" step={50} />
          </h1>
          <Reveal delay={350}>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:mt-5 sm:text-base">
              Join Snapp as an intern and work on real websites, reels and campaigns from your first week, alongside people who&apos;ve done it at top agencies.
            </p>
          </Reveal>
          <Reveal delay={500} className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-8">
            <ArrowLink href="#roles" variant="accent">See Open Roles</ArrowLink>
            <a href="#process" className="pill-glass hidden sm:inline-flex">How hiring works</a>
          </Reveal>

          {/* Role shortcuts for smaller screens (the floating cards show on wide ones). */}
          <Stagger delay={650} step={80} className="mx-auto mt-6 grid max-w-sm grid-cols-2 gap-2 sm:flex sm:max-w-none sm:flex-wrap sm:justify-center xl:hidden">
            {roles.map((r) => (
              <a
                key={r.slug}
                href={`/careers/${r.slug}`}
                className="flex min-w-0 items-center gap-1.5 rounded-full border border-white/25 bg-white/10 py-1.5 pl-1.5 pr-3 text-[11px] backdrop-blur transition-colors hover:bg-white/20 sm:gap-2 sm:pr-3.5 sm:text-xs"
              >
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-brand">
                  <RoleIcon icon={r.icon} size={13} />
                </span>
                <span className="truncate">{r.title.replace(/ Intern$/, "")}</span>
              </a>
            ))}
          </Stagger>
        </div>

        {/* One slim glass strip instead of three big boxes. */}
        <Reveal delay={750} className="relative mx-auto mt-8 max-w-2xl sm:mt-12">
          <div className="grid grid-cols-3 divide-x divide-white/20 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md">
            {[
              { value: String(roles.length), label: "Open roles" },
              { value: `${socialWork.length}+`, label: "Brands on Instagram" },
              { value: "30+", label: "Live websites" },
            ].map((s) => (
              <div key={s.label} className="px-2 py-3 text-center sm:py-4">
                <p className="font-display text-xl font-light leading-none sm:text-3xl">{s.value}</p>
                <p className="mt-1.5 text-[10px] text-white/75 sm:text-xs">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <main className="relative z-10 mt-2 overflow-clip rounded-[28px] bg-white shadow-[0_12px_40px_-12px_rgba(16,24,40,0.10)]">
        {/* ───────────── Roles ───────────── */}
        <section id="roles" className={section}>
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <h2 className="h-section">
                <SplitText text="Open Roles" />
              </h2>
              <Reveal delay={200}>
                <p className="lead max-w-md">Pick the role that fits you best. Each application takes about 5 minutes.</p>
              </Reveal>
            </div>

            <Stagger step={110} className="mt-7 grid gap-3 sm:grid-cols-2 sm:gap-4 md:mt-10">
              {roles.map((r) => (
                <a
                  key={r.slug}
                  href={`/careers/${r.slug}`}
                  className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-[#FBF7F3] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-brand/40 hover:bg-white hover:shadow-[0_28px_60px_-28px_rgba(255,102,0,0.5)] sm:p-7"
                >
                  <span aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="relative flex items-start justify-between gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand text-white shadow-[0_10px_24px_-10px_rgba(255,102,0,0.8)] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                      <RoleIcon icon={r.icon} size={22} />
                    </span>
                    <span className="rounded-full border border-line bg-white px-3 py-1 text-[11px] text-text-muted">{r.type}</span>
                  </div>
                  <h3 className="relative mt-5 text-xl font-normal sm:mt-6 sm:text-2xl">{r.title}</h3>
                  <p className="relative mt-1.5 text-sm text-text-muted">{r.short}</p>
                  <ul className="relative mt-4 space-y-2 text-[13px] leading-relaxed text-text-muted sm:mt-5">
                    {r.youllDo.slice(0, 2).map((d) => (
                      <li key={d} className="flex gap-2.5">
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                        {d}
                      </li>
                    ))}
                  </ul>
                  <span className="relative mt-6 inline-flex items-center gap-3 text-sm font-medium text-text sm:mt-8">
                    Apply now
                    <span className="circle !h-9 !w-9 bg-accent text-white group-hover:translate-x-1 group-hover:bg-brand">
                      <ArrowRight size={16} />
                    </span>
                  </span>
                </a>
              ))}
            </Stagger>
          </div>
        </section>

        {/* ───────────── Why Snapp ───────────── */}
        <section className={`${section} !pt-0`}>
          <div className="mx-auto max-w-6xl rounded-3xl bg-canvas p-5 sm:p-8 md:p-12">
            <h2 className="h-section">
              <SplitText text="Why Intern With Snapp" />
            </h2>
            <Stagger delay={150} step={120} className="mt-6 grid gap-3 sm:gap-4 md:mt-8 md:grid-cols-3">
              {perks.map((p) => (
                <div key={p.title} className="rounded-2xl bg-white p-5 sm:p-6">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-soft text-brand">
                    <p.icon size={19} />
                  </span>
                  <h3 className="mt-4 text-base font-medium sm:text-lg">{p.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-text-muted sm:text-sm">{p.text}</p>
                </div>
              ))}
            </Stagger>
          </div>
        </section>

        {/* ───────────── How it works ───────────── */}
        <section id="process" className={`${section} !pt-0`}>
          <div className="mx-auto max-w-6xl">
            <h2 className="h-section">
              <SplitText text="How Hiring Works" />
            </h2>
            <Stagger delay={150} step={140} as="ol" className="mt-6 grid gap-3 sm:gap-4 md:mt-8 md:grid-cols-3">
              {process.map((p, i) => (
                <li key={p.title} className="relative rounded-2xl border border-line p-5 sm:p-6">
                  <span className="font-display text-4xl font-light leading-none text-brand/30">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 flex items-center gap-2 text-base font-medium sm:text-lg">
                    <p.icon size={17} className="text-brand" /> {p.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-text-muted sm:text-sm">{p.text}</p>
                </li>
              ))}
            </Stagger>
            <Reveal delay={200} className="mt-8 flex justify-center md:mt-10">
              <ArrowLink href="#roles" variant="accent">Choose Your Role</ArrowLink>
            </Reveal>
          </div>
        </section>

        <SiteFooter cta="/#contact" />
      </main>
    </div>
  );
}
