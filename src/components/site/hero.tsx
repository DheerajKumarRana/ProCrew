"use client";
import Image from "next/image";
import { useRef } from "react";
import { ArrowDown, BadgePercent, BriefcaseBusiness, LifeBuoy, Star } from "lucide-react";
import { hero } from "@/content/profile";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { ArrowLink } from "./arrow-link";

const featureIcons = { team: BriefcaseBusiness, price: BadgePercent, support: LifeBuoy };

/**
 * Brand-blue hero. Client sites sit in a tilted 3D wall on the right that
 * rises in on load, leans toward the pointer, and flattens out (columns
 * drifting apart) as the visitor scrolls on. Stats count up beside the CTA.
 */
export function Hero({ cta, ctaExternal }: { cta: string; ctaExternal: boolean }) {
  const root = useRef<HTMLElement>(null);
  const cols = [0, 1, 2].map((c) => hero.wall.filter((_, i) => i % 3 === c));

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, (ctx) => {
        const { reduce, wide } = ctx.conditions as { reduce: boolean; wide: boolean };
        const q = gsap.utils.selector(root);
        if (reduce) {
          gsap.set(q(".hero-mosaic"), { autoAlpha: 1 });
          return;
        }

        // Load: the wall rises into place, stats count up, promises pop in.
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        intro
          .fromTo(q(".hero-mosaic"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2, ease: "power1.out" }, 0.15)
          .from(q(".hero-stage"), { yPercent: 14, rotationX: 28, duration: 1.8 }, 0.15)
          .from(q(".hero-feature"), { autoAlpha: 0, x: 26, duration: 0.6, stagger: 0.12 }, 0.8)
          .from(q(".hero-feature-icon"), { scale: 0.4, duration: 0.6, stagger: 0.12, ease: "back.out(1.7)" }, 0.86);
        q<HTMLElement>("[data-count]").forEach((el) => {
          const end = Number(el.dataset.count);
          const n = { v: 0 };
          intro.to(n, { v: end, duration: 2, ease: "power2.out", onUpdate: () => (el.textContent = String(Math.round(n.v))) }, 0.5);
        });

        // Scroll: the wall flattens and its columns slide in opposite directions.
        const unfurl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 },
        });
        unfurl.fromTo(
          q(".hero-grid"),
          { rotationX: 20, rotationY: -26, rotationZ: -12, z: -140 },
          { rotationX: 5, rotationY: -6, rotationZ: -5, z: 0 },
          0
        );
        q(".hero-col").forEach((col, i) => {
          unfurl.fromTo(col, { yPercent: i === 1 ? -20 : -4 }, { yPercent: i === 1 ? -4 : -22 }, 0);
        });

        // Desktop pointer: the whole wall leans gently toward the cursor.
        if (!wide) return;
        const tilt = q(".hero-tilt")[0];
        const rotY = gsap.quickTo(tilt, "rotationY", { duration: 0.9, ease: "power3.out" });
        const rotX = gsap.quickTo(tilt, "rotationX", { duration: 0.9, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          const r = root.current!.getBoundingClientRect();
          rotY(((e.clientX - r.left) / r.width - 0.5) * 10);
          rotX(-((e.clientY - r.top) / r.height - 0.5) * 8);
        };
        const leave = () => {
          rotY(0);
          rotX(0);
        };
        const el = root.current!;
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        return () => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        };
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} data-hero className="relative overflow-hidden rounded-b-[28px] bg-brand text-white md:rounded-[28px]">
      {/* The 3D wall: full-bleed behind the copy on phones, the right half on desktop. */}
      <div
        aria-hidden
        className="hero-mosaic invisible absolute inset-0 flex items-center [perspective:1100px] lg:left-[42%] lg:right-[-10%] lg:[mask-image:linear-gradient(90deg,transparent,#000_18%,#000_92%,transparent),linear-gradient(180deg,transparent,#000_12%,#000_88%,transparent)] lg:[mask-composite:intersect]"
      >
        <div className="hero-stage w-full [transform-style:preserve-3d]">
          <div className="hero-tilt flex justify-center [transform-style:preserve-3d]">
            <div className="hero-grid grid h-[880px] w-[115%] shrink-0 grid-cols-3 gap-4 [transform-style:preserve-3d] [transform:rotateX(20deg)_rotateY(-26deg)_rotateZ(-12deg)_translateZ(-140px)] lg:gap-5">
              {cols.map((col, c) => (
                <div key={c} className="hero-col min-w-0 will-change-transform">
                  <div className={cn("animate-marquee-y", c === 1 && "[animation-direction:reverse]")}>
                    {[0, 1].map((copy) => (
                      <div key={copy} className="grid gap-4 pb-4 lg:gap-5 lg:pb-5">
                        {col.map((src, i) => (
                          <div
                            key={src}
                            className="relative aspect-[16/10] overflow-hidden rounded-xl bg-white/10 shadow-[0_18px_40px_-14px_rgba(3,20,70,0.55)] ring-1 ring-white/25"
                          >
                            <Image
                              src={src}
                              alt=""
                              fill
                              sizes="(min-width:1024px) 22vw, 40vw"
                              className="object-cover object-top"
                              priority={copy === 0 && i < 2}
                            />
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Phones: a full blue wash keeps the copy readable. Desktop: solid blue
          on the left fading out so the wall shows through on the right. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-br from-[#FF6600]/90 via-[#F25A00]/80 to-[#1A1410]/95 lg:bg-none lg:[background:linear-gradient(90deg,#FF6600_0%,#FF6600_36%,rgba(255,102,0,0.72)_50%,rgba(255,102,0,0.12)_70%,rgba(255,102,0,0)_100%)]"
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#1A1410]/80 to-transparent" />

      <div className="relative mx-auto flex min-h-[600px] max-w-[1400px] flex-col px-5 pb-6 pt-[100px] sm:px-6 md:px-12 md:pb-8 md:pt-36 lg:h-[calc(100svh-2.5rem)] lg:min-h-[560px] lg:pb-6 lg:pt-28">
        <div className="my-auto max-w-[680px] py-4 md:py-6 lg:py-0">
          <div className="mb-4 flex animate-fade-up items-center gap-2.5 text-xs text-white/85 sm:mb-5 sm:gap-3 sm:text-sm md:mb-6">
            <span className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className="grid h-4 w-4 place-items-center bg-white/90 sm:h-5 sm:w-5">
                  <Star size={11} className="fill-brand text-brand" />
                </span>
              ))}
            </span>
            {hero.proof}
          </div>
          <h1 className="text-[clamp(1.7rem,7.6vw,2.75rem)] font-light leading-[1.08] tracking-[-0.04em] sm:text-6xl sm:leading-[1.02] lg:text-[min(4.6rem,8.5svh)]">
            {hero.lines.map((l, i) => (
              <span key={l} className="block overflow-hidden pb-[0.06em]">
                <span
                  className={cn("block animate-[word-up_1s_cubic-bezier(0.22,1,0.36,1)_both]", i === 2 && "text-white/75")}
                  style={{ animationDelay: `${150 + i * 130}ms` }}
                >
                  {l}
                </span>
              </span>
            ))}
          </h1>
          <p className="mt-4 max-w-md animate-fade-up text-sm leading-relaxed sm:mt-5 sm:text-[15px] md:mt-6 text-white/85 [animation-delay:450ms] short:mt-4">
            {hero.intro}
          </p>
          <div className="mt-6 flex animate-fade-up flex-wrap items-center gap-x-8 gap-y-5 md:mt-8 [animation-delay:600ms] short:mt-6">
            <ArrowLink href={cta} external={ctaExternal} variant="accent">
              Book a Free Call
            </ArrowLink>
            <div className="flex gap-7 sm:gap-8 sm:border-l sm:border-white/25 sm:pl-8">
              {hero.stats.map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-light leading-none tracking-[-0.03em] tabular-nums md:text-3xl">
                    <span data-count={s.value}>{s.value}</span>
                    {s.suffix}
                  </div>
                  <div className="mt-1 text-[11px] text-white/70 sm:mt-1.5 sm:text-xs">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 grid gap-3 border-t border-white/20 pt-4 sm:grid-cols-3 sm:gap-4 md:mt-0 md:pt-6 lg:flex lg:items-center lg:gap-10">
          {hero.features.map((f) => {
            const Icon = featureIcons[f.icon];
            return (
              <div key={f.text} className="hero-feature flex items-center gap-3">
                <span className="hero-feature-icon grid h-8 w-8 shrink-0 md:h-10 md:w-10 place-items-center rounded-full bg-white/15 ring-1 ring-white/30 backdrop-blur">
                  <Icon size={16} strokeWidth={1.7} />
                </span>
                <span className="max-w-[220px] text-[13px] leading-snug text-white/85 sm:max-w-[190px] sm:text-sm">{f.text}</span>
              </div>
            );
          })}
          <a href="#about" className="ml-auto hidden items-center gap-2 text-sm text-white/80 hover:text-white lg:flex">
            Scroll down <ArrowDown size={15} className="animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
