"use client";
import { useRef, useState, type CSSProperties } from "react";
import { Activity, ClipboardList, MessagesSquare, Rocket } from "lucide-react";
import { stepSets } from "@/content/profile";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { StepMockup } from "./step-mockups";

const icons = [MessagesSquare, ClipboardList, Activity, Rocket];
// Desktop: how far each card sits below the top of the field, and how much its
// coloured back plate is tilted. The journey line passes through every number.
const offsets = [40, 130, 20, 110];
const tilts = [-6, 5, -4, 6];
// The line through the four step numbers (columns at 1/8, 3/8, 5/8, 7/8 of
// the width; y values match `offsets`). Horizontal tangents at each stop.
const PATH = `M -30 90 C 60 90 90 ${offsets[0]} 150 ${offsets[0]} S 360 ${offsets[1]} 450 ${offsets[1]} S 660 ${offsets[2]} 750 ${offsets[2]} S 960 ${offsets[3]} 1050 ${offsets[3]} S 1170 70 1230 70`;
const particles = [
  { pos: "left-[2%] top-[62%]", dot: "h-2.5 w-2.5 bg-brand" },
  { pos: "left-[27%] top-[4%]", dot: "h-3.5 w-3.5 bg-pastel-orange" },
  { pos: "left-[60%] top-[86%]", dot: "h-1.5 w-1.5 bg-text" },
  { pos: "left-[95%] top-[6%]", dot: "h-2 w-2 bg-pastel-lavender" },
];

/**
 * "Your project in 4 steps" as a journey: a line draws itself through the
 * step numbers while each card swings in along a curve, its tinted plate
 * settles at an angle, the number pops and the white card blooms open.
 * A dot then keeps travelling the route.
 */
export function Journey() {
  const root = useRef<HTMLDivElement>(null);
  // Which service's steps are shown. After the first switch, the card text
  // fades in again on every change (before that, GSAP runs the entrance).
  const [k, setK] = useState(0);
  const [switched, setSwitched] = useState(false);
  const set = stepSets[k];
  const fade = (n: number) => (switched ? { className: "animate-fade-up", style: { animationDelay: `${n * 70}ms` } } : {});

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, (ctx) => {
        const { reduce, wide } = ctx.conditions as { reduce: boolean; wide: boolean };
        if (reduce) return;
        const q = gsap.utils.selector(root);
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: root.current, start: "top 78%", once: true },
        });

        if (wide) {
          tl.fromTo(q(".journey-trace"), { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.9, ease: "power1.inOut" }, 0.05);
          q(".journey-particle").forEach((dot, i) => {
            const side = i % 2 ? -1 : 1;
            tl.from(
              dot,
              {
                autoAlpha: 0,
                duration: 1.6,
                ease: "power2.out",
                motionPath: { path: [{ x: side * -120, y: 70 }, { x: side * -30, y: -50 - i * 8 }, { x: 0, y: 0 }], curviness: 1.4 },
              },
              0.1 + i * 0.08
            );
          });
        }

        q<HTMLElement>(".journey-item").forEach((item, i) => {
          const at = 0.15 + i * 0.3;
          const side = i < 2 ? -1 : 1;
          const card = item.querySelector(".journey-card");
          const plate = item.querySelector(".journey-plate");
          const avatar = item.querySelector(".journey-avatar");
          const body = item.querySelector(".journey-body");
          const content = item.querySelectorAll(".journey-content > *");
          if (wide) {
            const travel = (i === 0 || i === 3 ? 260 : 130) * side;
            tl.from(
              card,
              {
                scale: 0.72,
                duration: 1.05,
                motionPath: { path: [{ x: travel, y: 90 }, { x: travel * 0.4, y: -30 }, { x: 0, y: 0 }], curviness: 1.2 },
              },
              at
            );
          } else {
            tl.from(card, { y: 60, scale: 0.9, duration: 0.8 }, i * 0.15);
          }
          const t = wide ? at : i * 0.15;
          tl.from(plate, { autoAlpha: 0, rotation: tilts[i] + side * 18, duration: 0.9 }, t + 0.05)
            .from(avatar, { scale: 0.1, autoAlpha: 0, duration: 0.55, ease: "back.out(1.8)" }, t + 0.35)
            .fromTo(
              body,
              { clipPath: "circle(3% at 50% 0%)" },
              { clipPath: "circle(150% at 50% 0%)", duration: 0.7, ease: "power2.inOut", clearProps: "clipPath" },
              t + 0.42
            )
            .from(content, { y: 14, autoAlpha: 0, duration: 0.45, stagger: 0.07 }, t + 0.6);
        });

        // Once the route is drawn, a dot keeps travelling it.
        if (wide) {
          tl.fromTo(q(".journey-runner"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, ">-0.2").add(() => {
            gsap.to(q(".journey-runner"), {
              duration: 7,
              ease: "none",
              repeat: -1,
              motionPath: { path: q<SVGPathElement>(".journey-trace")[0], align: q<SVGPathElement>(".journey-trace")[0], alignOrigin: [0.5, 0.5] },
            });
          });
        }
      });
    },
    { scope: root }
  );

  return (
    <div ref={root} className="relative mx-auto mt-5 w-full max-w-[1240px] md:mt-7 short:mt-5">
      <div className="mb-8 flex justify-center md:mb-12 short:mb-7">
        <div role="tablist" aria-label="Service" className="no-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-full bg-canvas p-1">
          {stepSets.map((s, i) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={i === k}
              onClick={() => {
                setK(i);
                setSwitched(true);
              }}
              className={cn(
                "shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors duration-300 sm:px-5 sm:py-2 sm:text-sm",
                i === k ? "bg-brand text-white shadow-[0_8px_20px_-8px_rgba(11,107,242,0.7)]" : "text-text-muted hover:text-text"
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
      <div className="relative">
      {/* Desktop route line + drifting particles, behind the cards. */}
      <svg aria-hidden viewBox="0 0 1200 220" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 hidden h-[220px] w-full overflow-visible lg:block short:h-[121px]">
        <path className="journey-trace" d={PATH} fill="none" stroke="#0B6BF2" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="1 0" vectorEffect="non-scaling-stroke" />
        <circle className="journey-runner invisible" r="6" fill="#0B6BF2" stroke="white" strokeWidth="3" vectorEffect="non-scaling-stroke" />
      </svg>
      {particles.map((p, i) => (
        <span key={i} aria-hidden className={cn("journey-particle pointer-events-none absolute hidden lg:block", p.pos)}>
          <i className={cn("block rounded-full", p.dot)} />
        </span>
      ))}

      <ol className="relative grid gap-y-10 px-3 pt-7 sm:grid-cols-2 sm:px-0 sm:gap-x-6 lg:grid-cols-4 lg:gap-0 lg:pt-0">
        {set.steps.map((s, i) => {
          const Icon = icons[i];
          return (
            <li
              key={i}
              className="journey-item lg:px-3 lg:pt-[var(--off)] short:lg:pt-[calc(var(--off)*0.55)]"
              style={{ "--off": `${offsets[i]}px` } as CSSProperties}
            >
              <div className="journey-card group relative mx-auto max-w-[280px] lg:max-w-[300px]">
                <span
                  aria-hidden
                  className={cn(
                    "journey-plate absolute -inset-2.5 rounded-[26px] transition-[rotate] lg:rounded-[30px] duration-500 ease-out group-hover:[rotate:4deg]",
                    s.tint,
                    i % 3 === 0 && "[background-image:repeating-linear-gradient(35deg,rgba(255,255,255,0.32)_0_9px,transparent_9px_12px)]"
                  )}
                  style={{ transform: `rotate(${tilts[i]}deg)` }}
                />
                <span className="journey-avatar absolute left-[calc(50%-23px)] top-[-23px] z-10 grid h-[46px] w-[46px] place-items-center lg:left-[calc(50%-28px)] lg:top-[-28px] lg:h-14 lg:w-14 rounded-full bg-brand text-white shadow-[0_10px_24px_-8px_rgba(11,107,242,0.7)] ring-[5px] ring-white lg:ring-[6px]">
                  <Icon size={20} strokeWidth={1.7} />
                </span>
                <div className="journey-body relative rounded-[20px] bg-white px-4 pb-4 pt-8 text-center sm:px-5 sm:pb-5 lg:rounded-[22px] lg:pt-10 shadow-[0_12px_30px_-14px_rgba(16,24,40,0.25)] transition-[translate] duration-500 ease-out group-hover:[translate:0_-6px] short:pb-4 short:pt-9">
                  {/* key: new text mounts (and fades in) when the service changes. */}
                  <div key={set.id} className="journey-content">
                    <span className="inline-block rounded-full bg-canvas px-2.5 py-0.5 text-[10px] font-medium text-brand sm:px-3 sm:py-1 sm:text-[11px]">Step {i + 1}</span>
                    <h3 {...fade(0)} className={cn("mt-2 text-[1.15rem] font-normal leading-tight tracking-[-0.02em] sm:mt-3 sm:text-[1.35rem] short:mt-2 short:text-[1.2rem]", fade(0).className)}>{s.title}</h3>
                    <p {...fade(1)} className={cn("mt-1.5 text-[13px] leading-relaxed text-text-muted sm:mt-2 sm:text-sm", fade(1).className)}>{s.body}</p>
                    <div {...fade(2)} className={cn("mt-3.5 text-left sm:mt-4 short:mt-3 short:[&>div]:p-3", fade(2).className)}>
                      <StepMockup index={i} set={set} />
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      </div>
    </div>
  );
}
