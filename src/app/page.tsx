import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  Check,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Search,
  Star,
} from "lucide-react";
import { Header } from "@/components/site/header";
import { Reveal, SplitText, Stagger } from "@/components/site/reveal";
import { ArrowLink } from "@/components/site/arrow-link";
import { Carousel } from "@/components/site/carousel";
import { AboutVisual } from "@/components/site/about-visual";
import { WhyUs } from "@/components/site/why-us";
import { Clients } from "@/components/site/clients";
import { Capabilities } from "@/components/site/capabilities";
import { ContactForm } from "@/components/site/contact-form";
import { BrowserFrame, ServiceMockup } from "@/components/site/mockups";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { FlowCompare } from "@/components/site/flow-compare";
import { Logo } from "@/components/site/logo";
import {
  about,
  brand,
  capabilities,
  clients,
  faqs,
  flow,
  hero,
  profile,
  recentWork,
  services,
  steps,
} from "@/content/profile";
import { cn } from "@/lib/utils";

// Every section on the white surface. On desktop each one fills a full screen
// with its content centred below the fixed header, and the page snaps from
// section to section (see SmoothScroll). On phones sections keep natural height.
const section = "relative flex scroll-mt-20 lg:scroll-mt-0 flex-col justify-center px-6 py-16 md:px-12 lg:min-h-[100svh] lg:pb-10 lg:pt-24";

export default function Home() {
  const cta = profile.bookingUrl || "#contact";
  const ctaExternal = Boolean(profile.bookingUrl);

  return (
    <div id="top" className="site p-3 md:p-5">
      <SmoothScroll />
      <Header />

      {/* ───────────── Hero ───────────── */}
      <section className="relative overflow-hidden rounded-[28px] bg-brand text-white">
        <HeroWall />
        <div className="relative mx-auto flex min-h-[680px] max-w-[1400px] flex-col justify-end px-6 pb-8 pt-28 md:px-12 md:pt-32 lg:min-h-[calc(100svh-1.75rem)]">
          <div className="grid items-end gap-10 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <div className="mb-6 flex animate-fade-up items-center gap-3 text-sm text-white/85">
                <span className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className="grid h-5 w-5 place-items-center bg-white/90">
                      <Star size={12} className="fill-brand text-brand" />
                    </span>
                  ))}
                </span>
                {hero.proof}
              </div>
              <h1 className="text-[2.6rem] font-light leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-[5rem] short:text-[4.2rem]">
                {hero.lines.map((l, i) => (
                  <span key={l} className="block overflow-hidden pb-[0.06em]">
                    <span
                      className={cn("block animate-[word-up_1s_cubic-bezier(0.22,1,0.36,1)_both]", i === 2 && "text-white/80")}
                      style={{ animationDelay: `${150 + i * 130}ms` }}
                    >
                      {l}
                    </span>
                  </span>
                ))}
              </h1>
            </div>
            <div className="animate-fade-up pb-2 [animation-delay:550ms]">
              <p className="max-w-sm text-[15px] leading-relaxed text-white/85">{hero.intro}</p>
              <ArrowLink href={cta} external={ctaExternal} variant="glass" className="mt-8">
                Book a Free Call
              </ArrowLink>
            </div>
          </div>

          <div className="mt-10 flex animate-fade-up items-center justify-between border-t border-white/20 pt-6 text-sm text-white/80 [animation-delay:750ms] md:mt-14">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {["W&C", "SS", "M"].map((t, i) => (
                  <span
                    key={t}
                    className={cn(
                      "grid h-9 w-9 place-items-center rounded-full border-2 border-brand text-[10px] font-semibold text-text",
                      ["bg-pastel-yellow", "bg-pastel-mint", "bg-pastel-lavender"][i]
                    )}
                  >
                    {t}
                  </span>
                ))}
              </div>
              Trusted by 20+ brands
            </div>
            <a href="#about" className="hidden items-center gap-2 hover:text-white sm:flex">
              Scroll down <ArrowDown size={15} className="animate-bounce" />
            </a>
          </div>
        </div>
      </section>

      {/* One continuous white surface: every section flows straight into the
          next with no gaps between them. */}
      <main className="relative z-10 mt-2 overflow-hidden rounded-[28px] bg-white shadow-[0_12px_40px_-12px_rgba(16,24,40,0.10)]">
        {/* ───────────── About statement ───────────── */}
        <section id="about" className={section}>
          <div className="relative z-20 mx-auto max-w-4xl text-center">
            <Reveal variant="fade">
              <p className="text-sm text-brand">Who we are</p>
            </Reveal>
            <h2 className="mt-4 text-[1.85rem] font-normal leading-[1.18] tracking-[-0.03em] md:text-[2.6rem] short:text-[2.1rem]">
              <SplitText text={about.statement} step={22} />
            </h2>
            <Reveal delay={500}>
              <ArrowLink href="#how" className="mt-8 justify-center short:mt-6">
                See How We Work
              </ArrowLink>
            </Reveal>
          </div>
          <AboutVisual image={about.image} companies={about.companies} />
        </section>

        {/* ───────────── How we save you money ───────────── */}
        <section id="how" className={section}>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="h-section">
              <SplitText text="Same Trust. Same Product. Lower Price." />
            </h2>
            <Reveal delay={250}>
              <p className="mt-5 text-text-muted">
                With an agency, you pay for the company in the middle. With us, you work directly with the professionals who do the work.
              </p>
            </Reveal>
          </div>
          <FlowCompare flow={flow} />
        </section>

        {/* ───────────── Services ───────────── */}
        <section id="services" className={section}>
          <Carousel
            title={
              <h2 className="h-section">
                <SplitText text="Everything Your Brand Needs to Grow Online" />
              </h2>
            }
          >
            {services.map((s) => (
              <article
                key={s.title}
                data-slide
                className="group relative flex min-h-[470px] w-[86%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl bg-[#F6F8FB] sm:w-[420px] short:min-h-[400px]"
              >
                <div className={cn("relative h-[240px] shrink-0 overflow-hidden short:h-[190px]", s.tint)}>
                  <ServiceMockup kind={s.mock} />
                </div>
                <div className="flex flex-1 flex-col p-7 short:p-6">
                  <h3 className="text-2xl font-normal tracking-[-0.02em]">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">{s.body}</p>
                  <ul className="mt-auto flex flex-wrap gap-2 pt-5">
                    {s.points.map((p) => (
                      <li key={p} className="rounded-full bg-white px-3 py-1.5 text-xs text-text-muted">
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
            <a
              href="#contact"
              data-slide
              className="group flex min-h-[470px] w-[86%] shrink-0 snap-start flex-col justify-between rounded-2xl bg-brand p-8 text-white sm:w-[420px] short:min-h-[400px]"
            >
              <span className="text-sm text-white/80">Not sure what you need?</span>
              <div>
                <h3 className="text-3xl font-light leading-tight tracking-[-0.03em]">Tell us your goal. We&apos;ll suggest the right mix.</h3>
                <span className="circle mt-8 bg-white text-brand transition-transform group-hover:rotate-45">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </a>
          </Carousel>
        </section>

        {/* ───────────── Steps ───────────── */}
        <section className={section}>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="h-section">
              <SplitText text="Your Project in 4 Easy Steps" />
            </h2>
            <Reveal delay={250}>
              <p className="mt-5 text-text-muted">A clear, simple process from the first message to launch day, and beyond.</p>
            </Reveal>
          </div>
          <Stagger step={120} className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 short:mt-6">
            {steps.map((s, i) => (
              <div
                key={s.title}
                className={cn("flex flex-col overflow-hidden rounded-2xl p-6 transition-transform duration-500 hover:-translate-y-1.5 sm:h-[400px] short:h-[350px] short:p-5", s.tint)}
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-sm shadow-sm">{i + 1}</span>
                <h3 className="mt-5 text-[1.6rem] font-normal leading-tight tracking-[-0.02em] short:mt-3 short:text-[1.35rem]">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text/70">{s.body}</p>
                <div className="mt-auto pt-6">
                  <StepMockup index={i} />
                </div>
              </div>
            ))}
          </Stagger>
          <Reveal delay={200} className="mt-10 flex justify-center short:mt-6">
            <ArrowLink href={cta} external={ctaExternal}>Start Your Project</ArrowLink>
          </Reveal>
        </section>

        {/* ───────────── Why choose us ───────────── */}
        <section className={section}>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="h-section">
              <SplitText text="Why Brands Choose to Work With Us" />
            </h2>
            <Reveal delay={250}>
              <p className="mt-5 text-text-muted">Agency-level skills, direct communication, and pricing that makes sense for growing businesses.</p>
            </Reveal>
          </div>
          <WhyUs />
        </section>

        {/* ───────────── Clients ───────────── */}
        <section id="clients" className={section}>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="h-section">
              <SplitText text="Brands We've Built For" />
            </h2>
            <Reveal delay={250}>
              <p className="mt-5 text-text-muted">
                <span className="lg:hidden">Swipe</span>
                <span className="hidden lg:inline">Hover a brand</span> to see what we built. A few of the businesses that trusted us with their website.
              </p>
            </Reveal>
          </div>
          <div className="mt-10 short:mt-6">
            <Clients clients={clients} />
          </div>
        </section>

        {/* ───────────── What we deliver ───────────── */}
        <section id="capabilities" className={section}>
          <div className="mx-auto mb-10 max-w-2xl text-center short:mb-6">
            <h2 className="h-section">
              <SplitText text="Delivering Digital Solutions That Grow Your Brand" />
            </h2>
            <Reveal delay={250}>
              <p className="mt-5 text-text-muted">
                <span className="lg:hidden">Tap</span>
                <span className="hidden lg:inline">Hover</span> a service to see client work built with it.
              </p>
            </Reveal>
          </div>
          <Capabilities items={capabilities} />
        </section>

        {/* ───────────── Recent work ───────────── */}
        <section id="work" className={section}>
          <Carousel
            title={
              <h2 className="h-section">
                <SplitText text="Our Recent Work & Live Projects" />
              </h2>
            }
            aside={<p className="hidden max-w-xs text-sm text-text-muted xl:block">Real stores, live right now. Click any project to see it in action.</p>}
          >
            {recentWork.map((w) => (
              <a
                key={w.name}
                href={w.url}
                target="_blank"
                rel="noopener noreferrer"
                data-slide
                className="group relative h-[400px] w-[80%] shrink-0 snap-start overflow-hidden rounded-2xl bg-canvas sm:w-[300px] short:h-[340px]"
              >
                <Image src={w.image} alt={`${w.name} website`} fill sizes="300px" className="object-cover object-left-top transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/30" />
                <div className="absolute left-4 right-4 top-4 text-white">
                  <span className="rounded-md bg-white/20 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] backdrop-blur">{w.tag}</span>
                  <h3 className="mt-3 text-xl font-normal">{w.name}</h3>
                </div>
                <span className="absolute bottom-4 left-4 flex items-center gap-1">
                  <span className="rounded-full bg-white px-4 py-2 text-xs font-medium text-text">Visit Website</span>
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-text transition-transform group-hover:rotate-45">
                    <ArrowUpRight size={14} />
                  </span>
                </span>
              </a>
            ))}
          </Carousel>
        </section>

        {/* ───────────── CTA banner ───────────── */}
        <section id="cta" className="flex flex-col px-3 py-6 md:px-5 lg:min-h-[100svh] lg:pb-5 lg:pt-24">
          <Reveal variant="scale" className="flex flex-1 flex-col">
            <div className="relative flex flex-1 flex-col justify-center overflow-hidden rounded-[22px] bg-brand px-6 py-14 text-white md:px-14 md:py-20">
              <div className="relative z-10 max-w-xl">
                <h2 className="text-[2.1rem] font-light leading-[1.08] tracking-[-0.03em] md:text-[3.2rem] lg:text-[4rem] short:text-[3.2rem]">
                  <SplitText text="Ready to Grow Your Brand Online?" delay={250} />
                </h2>
                <Reveal delay={500}>
                  <p className="mt-5 max-w-md text-white/85">
                    Websites, social media and marketing from professionals, at a price that works for growing businesses.
                  </p>
                  <ArrowLink href={cta} external={ctaExternal} variant="white" className="mt-9">
                    Get a Free Quote
                  </ArrowLink>
                </Reveal>
              </div>
              {/* A fanned stack of live client sites, back to front. */}
              <div
                aria-hidden
                className="pointer-events-none absolute -right-10 bottom-[-40px] hidden h-[560px] w-[860px] origin-bottom-right lg:block lg:scale-[0.62] xl:scale-[0.8] 2xl:scale-100"
              >
                {ctaStack.map((f, i) => (
                  <Reveal key={f.src} variant="right" delay={350 + i * 120} className={cn("absolute", f.pos)}>
                    <BrowserFrame src={f.src} className={f.frame} />
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* ───────────── FAQ + Contact ───────────── */}
        <section id="contact" className={section}>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
            <div className="min-w-0">
              <h2 className="h-section">
                <SplitText text="Let's Talk About Your Project" />
              </h2>
              <Reveal delay={250}>
                <p className="mt-5 max-w-md text-text-muted">Share a few details and we&apos;ll get back to you within 24 hours with ideas and a fixed quote.</p>
              </Reveal>
              <Stagger delay={300} className="mt-8 space-y-3 short:mt-5 short:space-y-2">
                <ContactRow href={`mailto:${profile.email}`} icon={<Mail size={17} />} label={profile.email} />
                <ContactRow href={profile.whatsapp} icon={<MessageCircle size={17} />} label={`WhatsApp ${profile.phone}`} external />
                <ContactRow href={`tel:${profile.phone.replace(/\s/g, "")}`} icon={<Phone size={17} />} label={profile.phone} />
              </Stagger>
              <Stagger delay={200} step={80} className="mt-10 divide-y divide-line border-y border-line short:mt-6">
                {faqs.map((f) => (
                  <details key={f.q} className="group py-4 short:py-3">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[15px] [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <Plus size={17} className="shrink-0 text-brand transition-transform duration-300 group-open:rotate-45" />
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-text-muted">{f.a}</p>
                  </details>
                ))}
              </Stagger>
            </div>
            <Reveal variant="right" delay={200} className="min-w-0 rounded-3xl bg-[#F6F8FB] p-5 sm:p-6 md:p-10 short:p-7">
              <ContactForm />
            </Reveal>
          </div>
        </section>

        {/* ───────────── Footer ───────────── */}
        <footer className="px-6 pb-8 pt-10 md:px-12">
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr] lg:gap-x-10">
            <FooterCol
              links={[
                { label: "LinkedIn", href: profile.linkedin },
                { label: "GitHub", href: profile.github },
                { label: "WhatsApp", href: profile.whatsapp },
                ...(profile.instagram ? [{ label: "Instagram", href: profile.instagram }] : []),
                { label: "Get in Touch", href: "#contact" },
              ]}
            />
              <FooterCol
                delay={120}
                links={[
                  { label: "Home", href: "#top" },
                  { label: "About Us", href: "#about" },
                  { label: "Our Services", href: "#services" },
                  { label: "What We Deliver", href: "#capabilities" },
                ]}
              />
              <FooterCol
                delay={240}
                links={[
                  { label: "Web Development", href: "#services" },
                  { label: "Social Media", href: "#services" },
                  { label: "Marketing", href: "#services" },
                  { label: "FAQs", href: "#contact" },
                ]}
              />
              <FooterCol
                delay={360}
                className="col-span-2 lg:col-span-1"
                links={[
                  { label: profile.email, href: `mailto:${profile.email}` },
                  { label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
                  { label: profile.location, href: "#contact" },
                  { label: "Book a Free Call", href: cta },
                ]}
              />
          </div>
          <div className="mt-14 flex flex-col gap-8 lg:mt-16 lg:flex-row lg:items-end lg:justify-between">
            <Reveal variant="left" delay={200}>
              <Logo className="[&>span]:text-[2.6rem] md:[&>span]:text-[3.6rem]" markClassName="h-12 w-12 text-brand md:h-16 md:w-16" />
            </Reveal>
            <Stagger delay={400} step={110} margin="0px" className="grid grid-cols-2 gap-6 text-xs sm:grid-cols-3 sm:gap-8">
              <div>
                <div className="text-text-faint">{brand.name}</div>
                <div className="mt-1 text-text">© {new Date().getFullYear()} All rights reserved.</div>
              </div>
              <div>
                <div className="text-text-faint">Founded by</div>
                <div className="mt-1 text-text">{brand.founder}</div>
              </div>
              <div>
                <div className="text-text-faint">Based in</div>
                <div className="mt-1 flex items-center gap-1 text-text">
                  <MapPin size={12} /> {profile.location}
                </div>
              </div>
            </Stagger>
          </div>
        </footer>
      </main>
    </div>
  );
}

/* ─────────────────────────── helpers ─────────────────────────── */

// Three slowly scrolling columns of real client screenshots under a blue wash.
// Client sites fanned out beside the closing call to action, back to front.
const ctaStack = [
  { src: "/work/fouratoms.jpg", pos: "bottom-[300px] right-[470px]", frame: "w-[320px] -rotate-[9deg]" },
  { src: "/work/caraterati.jpg", pos: "bottom-[330px] right-[150px]", frame: "w-[360px] -rotate-[3deg]" },
  { src: "/work/berrieswala.jpg", pos: "bottom-[170px] right-[-30px]", frame: "w-[340px] rotate-[6deg]" },
  { src: "/work/sindoor.jpg", pos: "bottom-[70px] right-[400px]", frame: "w-[380px] -rotate-6" },
  { src: "/work/marvac.jpg", pos: "bottom-0 right-[60px]", frame: "w-[420px] rotate-3" },
];

function HeroWall() {
  const cols = [0, 1, 2, 3].map((c) => hero.wall.filter((_, i) => i % 4 === c));
  return (
    <div aria-hidden className="absolute inset-0">
      <div className="absolute -inset-x-20 -top-40 bottom-[-160px] flex rotate-[-8deg] gap-5 opacity-90">
        {cols.map((col, c) => (
          <div key={c} className="flex-1 overflow-hidden">
            <div className={cn("flex flex-col gap-5 animate-marquee-y", c % 2 === 1 && "[animation-direction:reverse]")}>
              {[...col, ...col, ...col].map((src, i) => (
                <div key={i} className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                  <Image src={src} alt="" fill sizes="25vw" className="object-cover object-top" priority={i < 2} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B6BF2]/90 via-[#0A5FD8]/85 to-[#06328F]/95" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#06328F]/70 via-transparent to-transparent" />
    </div>
  );
}

function StepMockup({ index }: { index: number }) {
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

function ContactRow({ href, icon, label, external }: { href: string; icon: React.ReactNode; label: string; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex items-center gap-3 rounded-xl border border-line px-4 py-3.5 text-sm transition hover:border-brand short:py-2.5"
    >
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-soft text-brand">{icon}</span>
      <span className="min-w-0 truncate">{label}</span>
      <ArrowRight size={15} className="ml-auto shrink-0 text-text-faint transition group-hover:translate-x-0.5 group-hover:text-brand" />
    </a>
  );
}

function FooterCol({ links, delay = 0, className }: { links: { label: string; href: string }[]; delay?: number; className?: string }) {
  return (
    <Stagger as="ul" delay={delay} step={70} className={cn("min-w-0 border-t border-line", className)}>
      {links.map((l) => {
        const external = l.href.startsWith("http");
        return (
          <li key={l.label} className="border-b border-line">
            <a
              href={l.href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="block py-3 text-sm text-text transition [overflow-wrap:anywhere] hover:text-brand"
            >
              {l.label}
            </a>
          </li>
        );
      })}
    </Stagger>
  );
}
