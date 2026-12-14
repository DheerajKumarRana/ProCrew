import type { Metadata } from "next";
import { ArrowDown, Mail, MessageCircle, Phone, Plus } from "lucide-react";
import { Header } from "@/components/site/header";
import { WhatsappButton } from "@/components/site/whatsapp-button";
import { ServicesExplorer } from "@/components/site/services-explorer";
import { ContactForm } from "@/components/site/contact-form";
import { ContactRow } from "@/components/site/contact-row";
import { SiteFooter } from "@/components/site/site-footer";
import { ArrowLink } from "@/components/site/arrow-link";
import { Reveal, SplitText, Stagger } from "@/components/site/reveal";
import { faqs, profile, serviceDetails } from "@/content/profile";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web development, Shopify stores, social media management and performance marketing from professionals who've worked at MNCs and top agencies, at freelance prices.",
  alternates: { canonical: "/services" },
};

const section = "relative scroll-mt-20 px-5 py-10 sm:px-6 md:px-12 md:py-16";

export default function ServicesPage() {
  const cta = profile.bookingUrl || "#contact";
  const ctaExternal = Boolean(profile.bookingUrl);

  return (
    <div id="top" className="site md:p-5">
      <Header />
      <WhatsappButton />

      {/* ───────────── Hero ───────────── */}
      <section data-hero className="relative overflow-hidden rounded-b-[28px] bg-brand px-5 pb-8 pt-28 text-white sm:px-6 sm:pb-10 sm:pt-32 md:rounded-[28px] md:px-12 lg:pb-12 lg:pt-40">
        <div aria-hidden className="pointer-events-none absolute -left-32 -top-40 h-[460px] w-[460px] rounded-full bg-white/10 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-52 right-[-8%] h-[520px] w-[520px] rounded-full bg-brand-dark/70 blur-3xl" />
        <div className="relative mx-auto max-w-3xl text-center">
          <Reveal variant="fade">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] backdrop-blur sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-white" /> Services
            </span>
          </Reveal>
          <h1 className="mt-4 text-[clamp(1.7rem,7.4vw,2.6rem)] font-normal leading-[1.12] tracking-[-0.035em] sm:mt-5 sm:text-5xl lg:text-[3.8rem]">
            <SplitText text="One Team for Your Social Media, Ads, Website & SEO" step={50} />
          </h1>
          <Reveal delay={350}>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:mt-5 sm:text-base">
              Everything your brand needs to grow online, from professionals who&apos;ve worked at multinational companies and top agencies.
            </p>
          </Reveal>
          <Reveal delay={500} className="mt-6 flex justify-center sm:mt-8">
            <ArrowLink href={cta} external={ctaExternal} variant="accent">Get a Free Quote</ArrowLink>
          </Reveal>
        </div>

        {/* Shortcuts into each service tab. */}
        <Stagger delay={650} step={100} className="relative mx-auto mt-8 grid max-w-6xl gap-2 sm:mt-12 sm:grid-cols-2 sm:gap-3 lg:grid-cols-4">
          {serviceDetails.map((s, i) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="group flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-3 backdrop-blur-md transition-colors hover:bg-white/20 sm:p-4"
            >
              <span className="font-display text-2xl font-light leading-none text-white/50 sm:text-3xl">{String(i + 1).padStart(2, "0")}</span>
              <span className="min-w-0 text-left">
                <span className="block text-sm font-medium sm:text-[15px]">{s.title}</span>
                <span className="block truncate text-[11px] text-white/70 sm:text-xs">{s.short}</span>
              </span>
              <ArrowDown size={16} className="ml-auto shrink-0 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          ))}
        </Stagger>
      </section>

      {/* overflow-clip (not hidden) so the sticky tab rail keeps working. */}
      <main className="relative z-10 mt-2 overflow-clip rounded-[28px] bg-white shadow-[0_12px_40px_-12px_rgba(16,24,40,0.10)]">
        <section id="services" className={section}>
          <ServicesExplorer />
        </section>

        {/* ───────────── FAQ + Contact ───────────── */}
        <section id="contact" className={section}>
          <div className="grid gap-8 md:gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
            <div className="min-w-0">
              <h2 className="h-section">
                <SplitText text="Let's Talk About Your Project" />
              </h2>
              <Reveal delay={250}>
                <p className="lead mt-4 max-w-md md:mt-5">Tell us what you need and we&apos;ll reply within 24 hours with ideas and a fixed quote.</p>
              </Reveal>
              <Stagger delay={300} className="mt-6 space-y-2.5 md:mt-8 md:space-y-3">
                <ContactRow href={`mailto:${profile.email}`} icon={<Mail size={17} />} label={profile.email} />
                <ContactRow href={profile.whatsapp} icon={<MessageCircle size={17} />} label={`WhatsApp ${profile.phone}`} external />
                <ContactRow href={`tel:${profile.phone.replace(/\s/g, "")}`} icon={<Phone size={17} />} label={profile.phone} />
              </Stagger>
              <Stagger delay={200} step={80} className="mt-7 divide-y divide-line border-y border-line md:mt-10">
                {faqs.map((f) => (
                  <details key={f.q} className="group py-3.5 sm:py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-sm sm:gap-6 sm:text-[15px] [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <Plus size={17} className="shrink-0 text-brand transition-transform duration-300 group-open:rotate-45" />
                    </summary>
                    <p className="mt-2.5 text-[13px] leading-relaxed text-text-muted sm:mt-3 sm:text-sm">{f.a}</p>
                  </details>
                ))}
              </Stagger>
            </div>
            <Reveal variant="right" delay={200} className="min-w-0 rounded-2xl bg-[#FBF7F3] p-4 sm:rounded-3xl sm:p-6 md:p-10">
              <ContactForm />
            </Reveal>
          </div>
        </section>

        <SiteFooter cta={cta} />
      </main>
    </div>
  );
}
