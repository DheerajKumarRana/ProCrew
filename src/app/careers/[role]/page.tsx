import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ChevronRight, Clock, Save } from "lucide-react";
import { Header } from "@/components/site/header";
import { WhatsappButton } from "@/components/site/whatsapp-button";
import { SiteFooter } from "@/components/site/site-footer";
import { ApplicationForm } from "@/components/site/application-form";
import { RoleIcon } from "@/components/site/role-icon";
import { RoleArt } from "@/components/site/role-art";
import { Reveal, SplitText } from "@/components/site/reveal";
import { getRole, roles } from "@/content/careers";

type Props = { params: Promise<{ role: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => roles.map((r) => ({ role: r.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const role = getRole((await params).role);
  if (!role) return {};
  return {
    title: `${role.title}: Apply`,
    description: `${role.summary} Apply in about 5 minutes.`,
    alternates: { canonical: `/careers/${role.slug}` },
  };
}

export default async function RolePage({ params }: Props) {
  const role = getRole((await params).role);
  if (!role) notFound();
  const others = roles.filter((r) => r.slug !== role.slug);

  return (
    <div id="top" className="site md:p-5">
      <Header />
      <WhatsappButton />

      {/* ───────────── Hero ───────────── */}
      <section data-hero className="relative overflow-hidden rounded-b-[28px] bg-brand px-5 pb-8 pt-28 text-white sm:px-6 sm:pb-10 sm:pt-32 md:rounded-[28px] md:px-12 lg:pb-12 lg:pt-36">
        <div aria-hidden className="pointer-events-none absolute -left-32 -top-40 h-[460px] w-[460px] rounded-full bg-white/10 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-52 right-[-8%] h-[520px] w-[520px] rounded-full bg-brand-dark/70 blur-3xl" />
        <div className="relative mx-auto max-w-6xl">
          <Reveal variant="fade">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-white/75 sm:text-[13px]">
              <a href="/careers" className="hover:text-white">Careers</a>
              <ChevronRight size={14} />
              <span className="text-white">{role.title}</span>
            </nav>
          </Reveal>
          {/* Text on the left, the job's animated illustration on the right. */}
          <div className="mt-5 grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,360px)] lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-14">
            <div className="max-w-2xl">
              <Reveal variant="scale" delay={100}>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-brand shadow-lg sm:h-14 sm:w-14">
                  <RoleIcon icon={role.icon} size={24} />
                </span>
              </Reveal>
              <h1 className="mt-4 text-[clamp(1.8rem,7.4vw,2.6rem)] font-normal leading-[1.1] tracking-[-0.035em] sm:mt-5 sm:text-5xl lg:text-[3.6rem]">
                <SplitText text={role.title} step={60} />
              </h1>
              <Reveal delay={300}>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80 sm:mt-4 sm:text-base">{role.summary}</p>
              </Reveal>
              <Reveal delay={450} className="mt-5 flex flex-wrap gap-2 sm:mt-6">
              {[role.type, "About 5 minutes", "Progress auto-saves"].map((t, i) => (
                <span key={t} className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[11px] backdrop-blur sm:text-xs">
                  {i === 1 ? <Clock size={13} /> : i === 2 ? <Save size={13} /> : <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                  {t}
                </span>
              ))}
              </Reveal>
            </div>
            <RoleArt icon={role.icon} className="hidden md:block" />
          </div>
        </div>
      </section>

      {/* overflow-clip (not hidden) so the sticky progress bar keeps working. */}
      <main className="relative z-10 mt-2 overflow-clip rounded-[28px] bg-white shadow-[0_12px_40px_-12px_rgba(16,24,40,0.10)]">
        <section className="px-5 py-8 sm:px-6 md:px-12 md:py-14">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12">
            <div className="min-w-0">
              <ApplicationForm slug={role.slug} />
            </div>

            {/* About the role: beside the form on desktop, after it on phones. */}
            <aside className="space-y-4 lg:sticky lg:top-[84px] lg:self-start">
              <Reveal variant="right" className="rounded-3xl bg-[#FBF7F3] p-5 sm:p-6">
                <h2 className="text-base font-medium">What you&apos;ll do</h2>
                <ul className="mt-3 space-y-2.5 text-[13px] leading-relaxed text-text-muted">
                  {role.youllDo.map((d) => (
                    <li key={d} className="flex gap-2.5">
                      <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-brand text-white">
                        <Check size={10} strokeWidth={3.5} />
                      </span>
                      {d}
                    </li>
                  ))}
                </ul>
                <h2 className="mt-6 text-base font-medium">What we look for</h2>
                <ul className="mt-3 space-y-2.5 text-[13px] leading-relaxed text-text-muted">
                  {role.lookingFor.map((d) => (
                    <li key={d} className="flex gap-2.5">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      {d}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal variant="right" delay={150} className="rounded-3xl border border-line p-5 sm:p-6">
                <h2 className="text-base font-medium">Other open roles</h2>
                <ul className="mt-2 divide-y divide-line">
                  {others.map((r) => (
                    <li key={r.slug}>
                      <a href={`/careers/${r.slug}`} className="group flex items-center gap-3 py-3 text-sm text-text-muted transition-colors hover:text-text">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                          <RoleIcon icon={r.icon} size={15} />
                        </span>
                        {r.title}
                        <ArrowRight size={15} className="ml-auto shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </aside>
          </div>
        </section>

        <SiteFooter cta="/#contact" />
      </main>
    </div>
  );
}
