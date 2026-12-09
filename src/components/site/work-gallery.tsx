"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { AppWindow, Globe, Maximize2, MapPin, Pause, Play, ShoppingBag } from "lucide-react";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { WorkPreview, type Site } from "./work-preview";

const tagIcon = (tag: string) => (/shopify|store/i.test(tag) ? ShoppingBag : /app/i.test(tag) ? AppWindow : Globe);
// Pixels per millisecond each lane glides by itself.
const SPEED = 0.034;

/**
 * Two tilted rows of client sites that glide in opposite directions. Each row
 * is a real horizontal scroller (three identical copies, kept in the middle
 * one), so visitors can drag, swipe or trackpad it, and the glide picks up
 * again a moment later. Clicking a site opens a large preview.
 */
export function WorkGallery({ sites }: { sites: Site[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const half = Math.ceil(sites.length / 2);
  const rows = [sites.slice(0, half), sites.slice(half)];

  // Live flags the ticker reads without re-subscribing.
  const halt = useRef(false);
  halt.current = paused || open !== null;

  // Cards slide in from the side as the section arrives, then badges pop.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, (ctx) => {
        if (ctx.conditions!.reduce) return;
        const q = gsap.utils.selector(root);
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: "top 85%", once: true } })
          .from(q(".work-card"), {
            x: (_, el: HTMLElement) => (el.dataset.row === "0" ? 1 : -1) * Math.min(innerWidth, 1300) * 0.7,
            autoAlpha: 0,
            duration: 1.1,
            ease: "power3.out",
            stagger: (_, el: HTMLElement) => Number(el.dataset.i) * 0.06,
          })
          .from(
            q(".work-badge"),
            {
              scale: 0,
              autoAlpha: 0,
              duration: 0.45,
              ease: "back.out(1.6)",
              stagger: (_, el: HTMLElement) => Number(el.closest<HTMLElement>(".work-card")!.dataset.i) * 0.05,
            },
            "-=0.5"
          );
      });
    },
    { scope: root }
  );

  // The glide: advance each lane's scrollLeft on GSAP's ticker while visible.
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia(MOTION.reduce).matches) return;
    const lanes = [...el.querySelectorAll<HTMLElement>("[data-lane]")].map((lane, i) => ({
      lane,
      group: lane.firstElementChild as HTMLElement,
      dir: i === 0 ? 1 : -1,
      period: 0,
      pos: 0,
      rendered: 0,
      resumeAt: 0,
      speed: 1,
      hover: false,
      drag: null as null | { x: number; left: number; moved: boolean },
    }));

    const measure = () => {
      for (const t of lanes) {
        const period = t.group.offsetWidth;
        if (!period || period === t.period) continue;
        t.pos = t.period ? period + ((t.pos - t.period) / t.period) * period : period;
        t.period = period;
        t.lane.scrollLeft = t.pos;
        t.rendered = t.lane.scrollLeft;
      }
    };

    const tick = (_time: number, delta: number) => {
      const now = performance.now();
      for (const t of lanes) {
        if (!t.period || t.drag) continue;
        // Someone scrolled the lane (drag, swipe, trackpad): follow it, then
        // resume gliding shortly after they let go.
        if (Math.abs(t.lane.scrollLeft - t.rendered) > 1) {
          t.pos = t.lane.scrollLeft;
          t.resumeAt = now + 900;
        }
        const target = halt.current || document.hidden || now < t.resumeAt ? 0 : t.hover ? 0.25 : 1;
        t.speed += (target - t.speed) * 0.06;
        t.pos = gsap.utils.wrap(t.period, t.period * 2, t.pos + t.dir * Math.min(delta, 48) * SPEED * t.speed);
        t.lane.scrollLeft = t.pos;
        t.rendered = t.lane.scrollLeft;
      }
    };

    // Mouse drag (touch and trackpads scroll the lane natively).
    const cleanups: (() => void)[] = [];
    for (const t of lanes) {
      // After a real drag, the click that ends it must not open a preview.
      const swallow = (e: Event) => {
        e.stopPropagation();
        e.preventDefault();
        t.lane.removeEventListener("click", swallow, true);
      };
      const down = (e: PointerEvent) => {
        t.lane.removeEventListener("click", swallow, true);
        if (e.pointerType !== "mouse" || e.button !== 0) return;
        t.drag = { x: e.clientX, left: t.lane.scrollLeft, moved: false };
      };
      const move = (e: PointerEvent) => {
        if (!t.drag) return;
        const dx = e.clientX - t.drag.x;
        if (Math.abs(dx) > 4) t.drag.moved = true;
        t.lane.scrollLeft = t.drag.left - dx;
      };
      const up = () => {
        if (!t.drag) return;
        const moved = t.drag.moved;
        t.drag = null;
        t.pos = gsap.utils.wrap(t.period, t.period * 2, t.lane.scrollLeft);
        t.lane.scrollLeft = t.pos;
        t.rendered = t.lane.scrollLeft;
        t.resumeAt = performance.now() + 900;
        if (moved) t.lane.addEventListener("click", swallow, true);
      };
      const enter = (e: PointerEvent) => (t.hover = e.pointerType === "mouse" && !!(e.target as Element).closest?.(".work-card"));
      const leave = () => (t.hover = false);
      t.lane.addEventListener("pointerdown", down);
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
      t.lane.addEventListener("pointerover", enter);
      t.lane.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        t.lane.removeEventListener("pointerdown", down);
        t.lane.removeEventListener("click", swallow, true);
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        t.lane.removeEventListener("pointerover", enter);
        t.lane.removeEventListener("pointerleave", leave);
      });
    }

    measure();
    const resize = new ResizeObserver(measure);
    lanes.forEach((t) => resize.observe(t.group));
    const view = new IntersectionObserver(([entry]) => {
      gsap.ticker.remove(tick);
      if (entry.isIntersecting) gsap.ticker.add(tick);
    });
    view.observe(el);
    return () => {
      resize.disconnect();
      view.disconnect();
      gsap.ticker.remove(tick);
      cleanups.forEach((c) => c());
    };
  }, []);

  const step = useCallback((dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + sites.length) % sites.length)), [sites.length]);

  return (
    <div ref={root}>
      <div className="-mx-5 overflow-hidden py-4 sm:-mx-6 md:-mx-12" style={{ "--card": "clamp(200px, 23vw, 330px)" } as CSSProperties}>
        <div className="grid rotate-[-2deg] gap-2 [margin-inline:-40px] sm:gap-3 short:[--card:280px]">
          {rows.map((row, r) => (
            <div
              key={r}
              data-lane
              data-lenis-prevent-horizontal
              aria-label={r === 0 ? "Client websites, first row" : "Client websites, second row"}
              className="no-scrollbar flex cursor-grab overflow-x-auto overflow-y-hidden py-2 [overflow-anchor:none] [overscroll-behavior-x:contain] active:cursor-grabbing"
            >
              {[0, 1, 2].map((copy) => (
                <div key={copy} aria-hidden={copy !== 1 || undefined} className="flex flex-none gap-3 pr-3 sm:gap-4 sm:pr-4">
                  {row.map((s, i) => {
                    const index = r * half + i;
                    const Icon = tagIcon(s.tag);
                    return (
                      <button
                        key={s.name}
                        type="button"
                        data-row={r}
                        data-i={i}
                        tabIndex={copy === 1 ? undefined : -1}
                        onClick={() => setOpen(index)}
                        onDragStart={(e) => e.preventDefault()}
                        aria-label={`Preview ${s.name}`}
                        className="work-card group relative aspect-[16/10] w-[var(--card)] flex-none select-none overflow-hidden rounded-xl sm:rounded-2xl bg-canvas text-left shadow-[0_14px_34px_-18px_rgba(16,24,40,0.45)] ring-1 ring-black/5"
                      >
                        <Image
                          src={s.image}
                          alt={copy === 1 ? `${s.name} website` : ""}
                          fill
                          draggable={false}
                          sizes="330px"
                          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                        />
                        <span className="absolute inset-0 bg-gradient-to-t from-[#06183d]/80 via-[#06183d]/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
                        <span className="work-badge absolute left-2.5 top-2.5 grid h-7 w-7 place-items-center sm:left-3 sm:top-3 sm:h-8 sm:w-8 rounded-full bg-white text-brand shadow-sm">
                          <Icon size={14} />
                        </span>
                        <span className="work-badge absolute bottom-2.5 right-2.5 sm:bottom-3 sm:right-3">
                          <span className="grid h-8 w-8 sm:h-9 sm:w-9 place-items-center rounded-full bg-brand text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                            <Maximize2 size={14} />
                          </span>
                        </span>
                        <span className="absolute bottom-3 left-4 right-14 translate-y-2 text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                          <span className="block truncate text-[15px]">{s.name}</span>
                          <span className="flex items-center gap-1 text-[11px] text-white/75">
                            {s.tag}
                            {s.country && (
                              <>
                                <span aria-hidden>·</span>
                                <MapPin size={10} /> {s.country}
                              </>
                            )}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-4 text-[13px] text-text-muted sm:mt-4 sm:text-sm short:mt-2">
        <span>
          <span className="lg:hidden">Swipe</span>
          <span className="hidden lg:inline">Drag</span> the rows or click any site to preview it.
        </span>
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-pressed={paused}
          aria-label={paused ? "Resume the moving rows" : "Pause the moving rows"}
          className="flex shrink-0 items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-[11px] sm:gap-2 sm:px-4 sm:py-2 sm:text-xs text-text transition hover:border-brand hover:text-brand motion-reduce:hidden"
        >
          {paused ? <Play size={13} /> : <Pause size={13} />}
          {paused ? "Resume" : "Pause"}
        </button>
      </div>

      {open !== null && <WorkPreview site={sites[open]} onClose={() => setOpen(null)} onStep={step} />}
    </div>
  );
}
