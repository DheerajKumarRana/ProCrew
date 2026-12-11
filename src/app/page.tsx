import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  Phone,
  Plus,
} from "lucide-react";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { WorkGallery } from "@/components/site/work-gallery";
import { Journey } from "@/components/site/journey";
import { Spotlight } from "@/components/site/spotlight";
import { Reveal, SplitText, Stagger } from "@/components/site/reveal";
import { ArrowLink } from "@/components/site/arrow-link";
import { Carousel } from "@/components/site/carousel";
import { AboutVisual } from "@/components/site/about-visual";
import { WhyUs } from "@/components/site/why-us";
import { Clients } from "@/components/site/clients";
import { Capabilities } from "@/components/site/capabilities";
import { ContactForm } from "@/components/site/contact-form";
import { ServiceMockup } from "@/components/site/mockups";
import { FlowCompare } from "@/components/site/flow-compare";
import { SiteFooter } from "@/components/site/site-footer";
import { ContactRow } from "@/components/site/contact-row";
import { SocialWork } from "@/components/site/social-work";
import {
  about,
  capabilities,
  clients,
  faqs,
  flow,
  profile,
  workSites,
  services,
  socialWork,
  steps,
} from "@/content/profile";
import { cn } from "@/lib/utils";

// Every section on the white surface. On desktop each one fills a full screen
// with its content centred below the fixed header; the page scrolls normally.
// On phones sections keep natural height.
const section = "relative flex scroll-mt-20 lg:scroll-mt-0 flex-col justify-center px-5 py-10 sm:px-6 md:px-12 md:py-16 lg:min-h-[100svh] lg:pb-10 lg:pt-24";

export default function Home() {
  const cta = profile.bookingUrl || "#contact";
  const ctaExternal = Boolean(profile.bookingUrl);

  return (
    <div id="top" className="site md:p-5">
      <Header />

      <Hero cta={cta} ctaExternal={ctaExternal} />

      {/* One continuous white surface: every section flows straight into the
          next with no gaps between them. */}
      <main className="relative z-10 mt-2 overflow-hidden rounded-[28px] bg-white shadow-[0_12px_40px_-12px_rgba(16,24,40,0.10)]">
        {/* ───────────── About statement ───────────── */}
        <section id="about" className={section}>
          <div className="relative z-20 mx-auto max-w-4xl text-center">
            <Reveal variant="fade">
              <p className="text-xs text-brand sm:text-sm">Who we are</p>
            </Reveal>
            <h2 className="mt-2.5 text-[1.15rem] font-normal leading-[1.45] tracking-[-0.015em] sm:text-[1.6rem] sm:leading-[1.38] md:mt-4 md:text-[2.6rem] md:leading-[1.18] md:tracking-[-0.03em] short:text-[2.1rem]">
              <SplitText text={about.statement} step={22} />
            </h2>
            <Reveal delay={500}>
              <ArrowLink href="#how" className="mt-6 justify-center md:mt-8 short:mt-6">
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
              <p className="lead mt-4 md:mt-5">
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
            aside={
              <a href="/pricing" className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-brand sm:text-sm">
                See plans & pricing
                <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:rotate-45" />
              </a>
            }
          >
            {services.map((s) => (
              <a
                key={s.title}
                href={`/services#${s.mock}`}
                data-slide
                className="group relative flex min-h-[380px] w-[80%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl bg-[#F6F8FB] sm:min-h-[470px] sm:w-[420px] short:min-h-[400px]"
              >
                <div className={cn("relative h-[170px] shrink-0 overflow-hidden sm:h-[240px] short:h-[190px]", s.tint)}>
                  <ServiceMockup kind={s.mock} />
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-7 short:p-6">
                  <h3 className="text-xl font-normal tracking-[-0.02em] sm:text-2xl">{s.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-text-muted sm:mt-2 sm:text-sm">{s.body}</p>
                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-4 sm:gap-2 sm:pt-5">
                    {s.points.map((p) => (
                      <li key={p} className="rounded-full bg-white px-2.5 py-1 text-[11px] text-text-muted sm:px-3 sm:py-1.5 sm:text-xs">
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </a>
            ))}
            <a
              href="#contact"
              data-slide
              className="group flex min-h-[380px] w-[80%] shrink-0 snap-start flex-col justify-between rounded-2xl bg-brand p-6 text-white sm:min-h-[470px] sm:w-[420px] sm:p-8 short:min-h-[400px]"
            >
              <span className="text-sm text-white/80">Not sure what you need?</span>
              <div>
                <h3 className="text-2xl font-light leading-tight tracking-[-0.03em] sm:text-3xl">Tell us your goal. We&apos;ll suggest the right mix.</h3>
                <span className="circle mt-6 bg-white text-brand sm:mt-8 transition-transform group-hover:rotate-45">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </a>
          </Carousel>
        </section>

        {/* ───────────── Steps ───────────── */}
        <section id="steps" className={section}>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="h-section">
              <SplitText text="Your Project in 4 Easy Steps" />
            </h2>
            <Reveal delay={250}>
              <p className="lead mt-4 md:mt-5">A clear, simple process from the first message to launch day, and beyond.</p>
            </Reveal>
          </div>
          <Journey />
          <Reveal delay={200} className="mt-8 flex justify-center md:mt-12 short:mt-7">
            <ArrowLink href={cta} external={ctaExternal} variant="accent">Start Your Project</ArrowLink>
          </Reveal>
        </section>

        {/* ───────────── Why choose us ───────────── */}
        <section className={section}>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="h-section">
              <SplitText text="Why Brands Choose to Work With Us" />
            </h2>
            <Reveal delay={250}>
              <p className="lead mt-4 md:mt-5">Agency-level skills, direct communication, and pricing that makes sense for growing businesses.</p>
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
              <p className="lead mt-4 md:mt-5">
                <span className="lg:hidden">Swipe</span>
                <span className="hidden lg:inline">Hover a brand</span> to see what we built. A few of the businesses that trusted us with their website.
              </p>
            </Reveal>
          </div>
          <div className="mt-6 md:mt-10 short:mt-6">
            <Clients clients={clients} />
          </div>
        </section>

        {/* ───────────── Social media work ───────────── */}
        <section id="social" className={section}>
          <div className="mb-6 flex flex-col gap-2.5 md:mb-10 md:flex-row md:items-end md:justify-between md:gap-5 short:mb-6">
            <h2 className="h-section max-w-xl">
              <SplitText text="Brands We Grow on Instagram" />
            </h2>
            <Reveal variant="fade" delay={250}>
              <p className="lead max-w-sm md:text-sm">
                Content, reels and page management for jewellers, schools, clinics, food brands and more. Tap a brand to see their page.
              </p>
            </Reveal>
          </div>
          <SocialWork accounts={socialWork} cta="/pricing#social" />
        </section>

        {/* ───────────── What we deliver ───────────── */}
        <section id="capabilities" className={section}>
          <div className="mx-auto mb-6 max-w-2xl text-center md:mb-10 short:mb-6">
            <h2 className="h-section">
              <SplitText text="Delivering Digital Solutions That Grow Your Brand" />
            </h2>
            <Reveal delay={250}>
              <p className="lead mt-4 md:mt-5">
                <span className="lg:hidden">Tap</span>
                <span className="hidden lg:inline">Hover</span> a service to see client work built with it.
              </p>
            </Reveal>
          </div>
          <Capabilities items={capabilities} />
        </section>

        {/* ───────────── Recent work ───────────── */}
        <section id="work" className={section}>
          <div className="mb-5 flex flex-col gap-2.5 md:mb-8 md:flex-row md:items-end md:justify-between md:gap-5 short:mb-5">
            <h2 className="h-section max-w-2xl">
              <SplitText text="Our Recent Work & Live Projects" />
            </h2>
            <Reveal variant="fade" delay={250}>
              <p className="lead max-w-xs md:text-sm">Real stores and websites, live right now, for brands in India and abroad.</p>
            </Reveal>
          </div>
          <WorkGallery sites={workSites} />
        </section>

        {/* ───────────── CTA ───────────── */}
        <section id="cta" className="flex flex-col px-2 py-3 sm:px-3 sm:py-6 md:px-5 lg:min-h-[100svh] lg:pb-5 lg:pt-24">
          <Reveal variant="scale" className="flex flex-1 flex-col">
            <div className="relative flex flex-1 flex-col justify-center overflow-hidden rounded-[20px] bg-brand text-white sm:rounded-[22px]">
              <div aria-hidden className="pointer-events-none absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-white/10 blur-3xl" />
              <div aria-hidden className="pointer-events-none absolute -bottom-48 right-[-10%] h-[560px] w-[560px] rounded-full bg-navy/60 blur-3xl" />
              <Spotlight cta={cta} ctaExternal={ctaExternal} />
            </div>
          </Reveal>
        </section>

        {/* ───────────── FAQ + Contact ───────────── */}
        <section id="contact" className={section}>
          <div className="grid gap-8 md:gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
            <div className="min-w-0">
              <h2 className="h-section">
                <SplitText text="Let's Talk About Your Project" />
              </h2>
              <Reveal delay={250}>
                <p className="lead mt-4 max-w-md md:mt-5">Share a few details and we&apos;ll get back to you within 24 hours with ideas and a fixed quote.</p>
              </Reveal>
              <Stagger delay={300} className="mt-6 space-y-2.5 md:mt-8 md:space-y-3 short:mt-5 short:space-y-2">
                <ContactRow href={`mailto:${profile.email}`} icon={<Mail size={17} />} label={profile.email} />
                <ContactRow href={profile.whatsapp} icon={<MessageCircle size={17} />} label={`WhatsApp ${profile.phone}`} external />
                <ContactRow href={`tel:${profile.phone.replace(/\s/g, "")}`} icon={<Phone size={17} />} label={profile.phone} />
              </Stagger>
              <Stagger delay={200} step={80} className="mt-7 divide-y divide-line border-y border-line md:mt-10 short:mt-6">
                {faqs.map((f) => (
                  <details key={f.q} className="group py-3.5 sm:py-4 short:py-3">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-sm sm:gap-6 sm:text-[15px] [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <Plus size={17} className="shrink-0 text-brand transition-transform duration-300 group-open:rotate-45" />
                    </summary>
                    <p className="mt-2.5 text-[13px] leading-relaxed text-text-muted sm:mt-3 sm:text-sm">{f.a}</p>
                  </details>
                ))}
              </Stagger>
            </div>
            <Reveal variant="right" delay={200} className="min-w-0 rounded-2xl bg-[#F6F8FB] p-4 sm:rounded-3xl sm:p-6 md:p-10 short:p-7">
              <ContactForm />
            </Reveal>
          </div>
        </section>

        <SiteFooter cta={cta} />
      </main>
    </div>
  );
}
