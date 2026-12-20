import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BadgeCheck, Check, KeyRound, LifeBuoy, Mail, MessageCircle, Phone, Plus, Users } from "lucide-react";
import { Header } from "@/components/site/header";
import { WhatsappButton } from "@/components/site/whatsapp-button";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { Pricing } from "@/components/site/pricing";
import { ContactForm } from "@/components/site/contact-form";
import { SiteFooter } from "@/components/site/site-footer";
import { ContactRow } from "@/components/site/contact-row";
import { ArrowLink } from "@/components/site/arrow-link";
import { Reveal, SplitText, Stagger } from "@/components/site/reveal";
import { pricingFaqs, pricingIncludes, profile, showPricing } from "@/content/profile";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Fixed, transparent pricing for websites, Shopify stores, social media management and ads. Agency quality at freelance prices, with 20 days of free support.",
  alternates: { canonical: "/pricing" },
  ...(showPricing ? {} : { robots: { index: false, follow: false } }),
};

const includeIcons = [BadgeCheck, Users, LifeBuoy, KeyRound];

// Pages here read top to bottom, so sections keep their natural height.
const section = "relative scroll-mt-20 px-5 py-10 sm:px-6 md:px-12 md:py-16";

export default function PricingPage() {
  if (!showPricing) notFound();
  const cta = profile.bookingUrl || "#contact";
  const ctaExternal = Boolean(profile.bookingUrl);

  return (
    <div id="top" className="site md:p-5">
      <SmoothScroll snap={false} />
      <Header />
      <WhatsappButton />

      {/* ───────────── Hero ───────────── */}
      <section data-hero className="relative overflow-hidden rounded-b-[28px] bg-brand px-5 pb-12 pt-28 text-white sm:px-6 sm:pb-16 sm:pt-32 md:rounded-[28px] md:px-12 lg:pb-20 lg:pt-40">
        <div aria-hidden className="pointer-events-none absolute -left-32 -top-40 h-[460px] w-[460px] rounded-full bg-white/10 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-52 right-[-8%] h-[520px] w-[520px] rounded-full bg-brand-dark/70 blur-3xl" />
        <div className="relative mx-auto max-w-3xl text-center">
          <Reveal variant="fade">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] backdrop-blur sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-white" /> Pricing
            </span>
          </Reveal>
          <h1 className="mt-4 text-[clamp(1.7rem,7.4vw,2.6rem)] font-normal leading-[1.12] tracking-[-0.035em] sm:mt-5 sm:text-5xl lg:text-[3.8rem]">
            <SplitText text="Simple, Fixed Pricing. No Agency Markup." step={60} />
          </h1>
          <Reveal delay={350}>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:mt-5 sm:text-base">
              The same professionals agencies hire, at freelance prices. Pick a plan below, or tell us your goal and we&apos;ll send a fixed quote within 24 hours.
            </p>
          </Reveal>
          <Reveal delay={500} className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:mt-8 sm:gap-3">
            <ArrowLink href={cta} external={ctaExternal} variant="accent">Get a Free Quote</ArrowLink>
            <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="pill-glass gap-2">
              <MessageCircle size={16} /> WhatsApp Us
            </a>
          </Reveal>
          <Stagger delay={650} step={90} className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[12px] text-white/85 sm:mt-10 sm:text-[13px]">
            {["No hidden costs", "50% to start", "Monthly plans, no lock-in"].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5">
                <Check size={14} className="text-pastel-lime" /> {t}
              </span>
            ))}
          </Stagger>
        </div>
      </section>

      <main className="relative z-10 mt-2 overflow-hidden rounded-[28px] bg-white shadow-[0_12px_40px_-12px_rgba(16,24,40,0.10)]">
        {/* ───────────── Plans ───────────── */}
        <section id="pricing" className={section}>
          <div className="mx-auto mb-6 max-w-2xl text-center sm:mb-8">
            <h2 className="h-section">
              <SplitText text="Choose What Your Brand Needs" />
            </h2>
          </div>
          <Pricing />
        </section>

        {/* ───────────── Included in every plan ───────────── */}
        <section className={section}>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="h-section">
              <SplitText text="Included in Every Plan" />
            </h2>
            <Reveal delay={250}>
              <p className="lead mt-4 md:mt-5">No small print. This is how we work with every brand, whatever the budget.</p>
            </Reveal>
          </div>
          <Stagger step={90} className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-10 sm:gap-3 lg:grid-cols-4 lg:gap-4">
            {pricingIncludes.map((item, i) => {
              const Icon = includeIcons[i % includeIcons.length];
              return (
                <div key={item.title} className="rounded-2xl bg-[#FBF7F3] p-4 sm:p-6">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-brand text-white sm:h-11 sm:w-11">
                    <Icon size={18} />
                  </span>
                  <h3 className="mt-3 text-sm font-medium tracking-[-0.01em] sm:mt-5 sm:text-base">{item.title}</h3>
                  <p className="mt-1 text-[12px] leading-relaxed text-text-muted sm:mt-1.5 sm:text-sm">{item.body}</p>
                </div>
              );
            })}
          </Stagger>
        </section>

        {/* ───────────── FAQ + Contact ───────────── */}
        <section id="contact" className={section}>
          <div className="grid gap-8 md:gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
            <div className="min-w-0">
              <h2 className="h-section">
                <SplitText text="Get Your Fixed Quote" />
              </h2>
              <Reveal delay={250}>
                <p className="lead mt-4 max-w-md md:mt-5">
                  Chosen a plan? It&apos;s already filled in. Add a few details and we&apos;ll reply within 24 hours with a fixed price.
                </p>
              </Reveal>
              <Stagger delay={300} className="mt-6 space-y-2.5 md:mt-8 md:space-y-3">
                <ContactRow href={`mailto:${profile.email}`} icon={<Mail size={17} />} label={profile.email} />
                <ContactRow href={profile.whatsapp} icon={<MessageCircle size={17} />} label={`WhatsApp ${profile.phone}`} external />
                <ContactRow href={`tel:${profile.phone.replace(/\s/g, "")}`} icon={<Phone size={17} />} label={profile.phone} />
              </Stagger>
              <Stagger delay={200} step={80} className="mt-7 divide-y divide-line border-y border-line md:mt-10">
                {pricingFaqs.map((f) => (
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
