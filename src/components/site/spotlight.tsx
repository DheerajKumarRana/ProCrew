"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { BadgeCheck, BriefcaseBusiness, ExternalLink, Heart, LifeBuoy, Maximize2, MessageCircle, Shuffle } from "lucide-react";
import { profile, workSites } from "@/content/profile";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { ArrowLink } from "./arrow-link";
import { SplitText } from "./reveal";
import { WorkPreview } from "./work-preview";

// Sites the spotlight cycles through with the shuffle button.
const featured = ["Caraterati", "Woof & Cook", "Sindoor Saubhagya", "Marvac", "Four Atoms"]
  .map((n) => workSites.find((s) => s.name === n))
  .filter((s): s is (typeof workSites)[number] => Boolean(s));
// Bar heights for the little traffic chart (decorative).
const bars = [6, 10, 8, 13, 9, 15, 12, 18, 11, 16, 21, 14, 19, 24, 17, 22, 27, 20, 25, 30, 23, 28, 32, 26, 31, 35];
const trust = [
  { icon: BriefcaseBusiness, text: "Direct access to working professionals" },
  { icon: BadgeCheck, text: "Fixed price, no agency markup" },
  { icon: LifeBuoy, text: "20 days of support after launch" },
];

/**
 * Closing call to action. A live client site grows into place inside a
 * browser frame, then the composition assembles around it: a toolbar to like,
 * shuffle, preview or visit the site, a traffic card, and a brief card whose
 * arrow draws itself to the finished result.
 */
export function Spotlight({ cta, ctaExternal }: { cta: string; ctaExternal: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [liked, setLiked] = useState(false);
  const [preview, setPreview] = useState(false);
  const site = featured[index];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, (ctx) => {
        if (ctx.conditions!.reduce) return;
        const q = gsap.utils.selector(root);
        gsap
          .timeline({
            defaults: { ease: "power2.out" },
            scrollTrigger: { trigger: root.current, start: "top 72%", once: true },
          })
          .from(q(".sp-media"), { scale: 0.66, yPercent: 12, duration: 1.1, ease: "power3.out" }, 0)
          .from(q(".sp-open"), { scale: 0, duration: 0.5, ease: "back.out(1.8)" }, 0.7)
          .from(q(".sp-toolbar"), { x: -60, autoAlpha: 0, duration: 0.55 }, 0.45)
          .from(q(".sp-traffic"), { y: 56, autoAlpha: 0, duration: 0.55 }, 0.55)
          .from(q(".sp-bar"), { scaleY: 0, duration: 0.4, stagger: 0.025, transformOrigin: "50% 100%" }, 0.7)
          .from(q(".sp-brief"), { x: 38, y: 26, scale: 0.7, autoAlpha: 0, duration: 0.6, ease: "back.out(1.2)" }, 0.65)
          .from(q(".sp-actions > *"), { x: 30, autoAlpha: 0, duration: 0.5, stagger: 0.1 }, 0.7)
          .from(q(".sp-trust > *"), { x: 20, autoAlpha: 0, duration: 0.45, stagger: 0.08 }, 0.9)
          .fromTo(q(".sp-connector"), { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.6, ease: "none" }, 1.05)
          .from(q(".sp-result"), { scale: 0.85, autoAlpha: 0, duration: 0.4 }, 1.55);
      });
    },
    { scope: root }
  );

  const tool = "grid h-8 w-9 place-items-center sm:h-10 sm:w-11 text-text-muted transition-colors hover:text-brand";

  return (
    <div ref={root} className="relative grid flex-1 items-center gap-8 px-5 py-9 sm:px-6 md:gap-12 md:px-14 md:py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 short:py-10">
      {/* ── The composition ── */}
      <figure className="relative order-2 mx-auto w-full max-w-[640px] lg:order-none">
        <div className="relative aspect-[1.2/1]">
          <div className="sp-media absolute left-[8%] top-[3%] w-[78%] origin-bottom">
            <button
              type="button"
              onClick={() => setPreview(true)}
              aria-label={`Preview ${site.name}`}
              className="block w-full overflow-hidden rounded-2xl bg-white text-left shadow-[0_30px_60px_-20px_rgba(3,20,70,0.6)]"
            >
              <span className="flex items-center gap-1.5 px-3 py-2.5">
                <span className="h-2 w-2 rounded-full bg-[#FF5F57]" />
                <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" />
                <span className="h-2 w-2 rounded-full bg-[#28C840]" />
                <span className="ml-3 truncate text-[10px] text-text-faint">{site.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</span>
              </span>
              <span className="relative block aspect-[16/10] bg-canvas">
                <Image key={site.image} src={site.image} alt={`${site.name} website`} fill sizes="(min-width:1024px) 480px, 80vw" className="animate-[rv-fade_0.5s_ease] object-cover object-top" />
              </span>
            </button>
            <button
              type="button"
              onClick={() => setPreview(true)}
              aria-label={`Open a large preview of ${site.name}`}
              className="sp-open absolute -right-3 -top-3 grid h-11 w-11 sm:-right-5 sm:-top-5 sm:h-14 sm:w-14 place-items-center rounded-full bg-white text-brand shadow-[0_10px_30px_-8px_rgba(3,20,70,0.5)]"
            >
              <Maximize2 size={20} className="transition-transform duration-300 hover:scale-110" />
            </button>
          </div>

          <div role="group" aria-label="Featured project tools" className="sp-toolbar absolute left-0 top-[18%] grid w-9 rounded-full sm:top-[20%] sm:w-11 bg-white/90 py-1.5 shadow-[0_10px_30px_-10px_rgba(3,20,70,0.45)] backdrop-blur">
            <button type="button" aria-label={liked ? "Unlike this project" : "Like this project"} aria-pressed={liked} onClick={() => setLiked((v) => !v)} className={tool}>
              <Heart key={String(liked)} size={17} className={cn(liked && "animate-[rv-scale_0.4s_cubic-bezier(0.22,1,0.36,1)] fill-[#F0506E] text-[#F0506E]")} />
            </button>
            <button type="button" aria-label="Show another project" onClick={() => setIndex((i) => (i + 1) % featured.length)} className={tool}>
              <Shuffle size={17} />
            </button>
            <button type="button" aria-label={`Preview ${site.name}`} onClick={() => setPreview(true)} className={tool}>
              <Maximize2 size={17} />
            </button>
            <a href={site.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${site.name}`} className={tool}>
              <ExternalLink size={17} />
            </a>
          </div>

          {/* Decorative traffic card. */}
          <div aria-hidden className="sp-traffic absolute bottom-[5%] left-0 z-10 hidden w-[46%] sm:block overflow-hidden rounded-xl bg-white px-3.5 pb-3.5 pt-3 text-text shadow-[0_16px_36px_-12px_rgba(3,20,70,0.5)]">
            <div className="mb-2 flex items-center justify-between text-[10px] sm:text-[11px]">
              <span>Store visits</span>
              <span className="flex items-center gap-1.5 text-emerald-600">
                <span className="relative flex h-2 w-2">
                  <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Growing
              </span>
            </div>
            <div className="flex h-9 items-end justify-between gap-[2px]">
              {bars.map((h, i) => (
                <i key={i} className={cn("sp-bar block w-full max-w-[4px] rounded-full", i < 17 ? "bg-brand" : "bg-brand/25")} style={{ height: h }} />
              ))}
            </div>
            <span className="absolute inset-x-0 bottom-0 h-[3px] w-[65%] rounded-r-full bg-brand" />
          </div>

          {/* Brief → result, joined by an arrow that draws itself. */}
          <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block">
            <path
              className="sp-connector"
              d="M 88 54 H 95.5 Q 98.5 54 98.5 57 V 84 Q 98.5 87 95.5 87 H 82 M 84.5 85 L 82 87 L 84.5 89"
              fill="none"
              stroke="white"
              strokeOpacity="0.75"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <div aria-hidden className="sp-brief absolute left-[70%] top-[40%] z-10 hidden w-[28%] rounded-xl bg-white p-2 text-text shadow-[0_16px_36px_-12px_rgba(3,20,70,0.5)] sm:block">
            <span className="block rounded-lg bg-canvas p-2">
              <span className="block h-1.5 w-3/5 rounded bg-text/70" />
              <span className="mt-1 block h-1 w-4/5 rounded bg-text/20" />
              <span className="mt-2 grid grid-cols-3 gap-1">
                <span className="h-4 rounded bg-pastel-yellow" />
                <span className="h-4 rounded bg-pastel-mint" />
                <span className="h-4 rounded bg-pastel-lavender" />
              </span>
            </span>
            <strong className="mt-1.5 block px-0.5 text-[11px] font-medium leading-tight lg:text-xs">Your brief</strong>
            <small className="block px-0.5 text-[9px] text-text-muted lg:text-[10px]">A rough idea is enough</small>
          </div>
          <div aria-hidden className="sp-result absolute left-[54%] top-[77%] z-10 hidden w-[27%] rounded-xl bg-white p-1.5 text-text shadow-[0_16px_36px_-12px_rgba(3,20,70,0.5)] sm:block">
            <span className="relative block aspect-[1.9] overflow-hidden rounded-lg bg-canvas">
              <Image key={site.image} src={site.image} alt="" fill sizes="180px" className="animate-[rv-fade_0.5s_ease] object-cover object-top" />
            </span>
            <strong className="block px-1 pb-0.5 pt-1.5 text-[11px] font-medium lg:text-xs">Live in weeks.</strong>
          </div>
        </div>
        <figcaption className="mt-2.5 pl-[8%] text-[11px] text-white/70 sm:mt-3 sm:text-xs">
          {site.name} · {site.tag}. Use the toolbar to shuffle through more of our work.
        </figcaption>
      </figure>

      {/* ── The pitch ── */}
      <div className="relative z-10 max-w-xl">
        <h2 className="text-[1.6rem] font-light leading-[1.15] tracking-[-0.03em] sm:text-[2.4rem] md:text-[3.2rem] md:leading-[1.08] lg:text-[3.6rem] short:text-[3rem]">
          <SplitText text="Ready to Grow Your Brand Online?" delay={250} />
        </h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-white/85 sm:mt-4 sm:text-[15px] md:mt-5 md:text-base">
          Websites, social media and marketing from professionals, at a price that works for growing businesses.
        </p>
        <div className="sp-actions mt-6 flex md:mt-9 flex-wrap items-center gap-x-6 gap-y-4 sm:gap-x-7 sm:gap-y-5 short:mt-7">
          <ArrowLink href={cta} external={ctaExternal} variant="accent">
            Get a Free Quote
          </ArrowLink>
          <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2.5 text-[13px] font-medium sm:gap-3 sm:text-sm">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-white/40 sm:h-11 sm:w-11 transition-colors group-hover:bg-white group-hover:text-brand">
              <MessageCircle size={17} />
            </span>
            Chat on WhatsApp
          </a>
        </div>
        <div className="sp-trust mt-7 grid grid-cols-1 gap-3 border-t border-white/20 pt-5 md:mt-10 md:gap-4 md:pt-6 sm:grid-cols-3 short:mt-7">
          {trust.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2.5 text-[12px] leading-snug text-white/80 sm:text-xs">
              <Icon size={17} strokeWidth={1.7} className="shrink-0 text-white sm:size-[19px]" />
              {text}
            </div>
          ))}
        </div>
      </div>

      {preview && <WorkPreview site={site} onClose={() => setPreview(false)} />}
    </div>
  );
}
