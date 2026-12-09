import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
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

  profile,
  workSites,
  services,
  steps,
} from "@/content/profile";
import { cn } from "@/lib/utils";

// Every section on the white surface. On desktop each one fills a full screen
// with its content centred below the fixed header, and the page snaps from
// section to section (see SmoothScroll). On phones sections keep natural height.
const section = "relative flex scroll-mt-20 lg:scroll-mt-0 flex-col justify-center px-5 py-10 sm:px-6 md:px-12 md:py-16 lg:min-h-[100svh] lg:pb-10 lg:pt-24";

export default function Home() {
  const cta = profile.bookingUrl || "#contact";
  const ctaExternal = Boolean(profile.bookingUrl);

  return (
    <div id="top" className="site md:p-5">
      <SmoothScroll />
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
          >
            {services.map((s) => (
              <article
                key={s.title}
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
              </article>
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

        {/* ───────────── Footer ───────────── */}
        <footer className="px-5 pb-7 pt-6 sm:px-6 sm:pb-8 sm:pt-8 md:px-12 md:pt-10">
          <div className="grid grid-cols-2 gap-x-5 gap-y-6 sm:gap-x-6 sm:gap-y-8 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr] lg:gap-x-10">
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
                className="col-span-2 lg:col-span-1"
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
          <div className="mt-8 flex flex-col gap-6 md:mt-14 md:gap-8 lg:mt-16 lg:flex-row lg:items-end lg:justify-between">
            <Reveal variant="left" delay={200}>
              <Logo className="[&>span]:text-[1.6rem] sm:[&>span]:text-[2.6rem] md:[&>span]:text-[3.6rem]" markClassName="h-8 w-8 text-brand sm:h-12 sm:w-12 md:h-16 md:w-16" />
            </Reveal>
            <Stagger delay={400} step={110} margin="0px" className="grid grid-cols-2 gap-5 text-[11px] sm:grid-cols-3 sm:gap-8 sm:text-xs">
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

function ContactRow({ href, icon, label, external }: { href: string; icon: React.ReactNode; label: string; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex items-center gap-3 rounded-xl border border-line px-3.5 py-3 text-[13px] transition hover:border-brand sm:px-4 sm:py-3.5 sm:text-sm short:py-2.5"
    >
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-soft text-brand sm:h-8 sm:w-8">{icon}</span>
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
              className="block py-2.5 text-[13px] text-text transition [overflow-wrap:anywhere] hover:text-brand sm:py-3 sm:text-sm"
            >
              {l.label}
            </a>
          </li>
        );
      })}
    </Stagger>
  );
}
