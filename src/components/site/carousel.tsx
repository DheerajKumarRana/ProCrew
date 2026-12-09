"use client";
import { useRef, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";
import { useInView } from "./use-in-view";

/** Horizontal scroll-snap row with previous / next buttons in the heading. */
export function Carousel({ title, aside, children }: { title: React.ReactNode; aside?: React.ReactNode; children: React.ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [seen, inView] = useInView<HTMLDivElement>();
  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-slide]");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 400) + 20), behavior: "smooth" });
  };
  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 md:mb-10 md:flex-row md:gap-6 md:items-end md:justify-between short:mb-6">
        <div className="max-w-2xl">{title}</div>
        <Reveal variant="fade" delay={250} className="flex items-center gap-6">
          {aside}
          <div className="flex gap-2">
            <button onClick={() => move(-1)} aria-label="Previous" className="circle h-10 w-10 border border-line bg-white text-text sm:h-12 sm:w-12 hover:border-brand hover:text-brand">
              <ArrowLeft size={18} />
            </button>
            <button onClick={() => move(1)} aria-label="Next" className="circle h-10 w-10 bg-brand text-white sm:h-12 sm:w-12 hover:bg-brand-dark">
              <ArrowRight size={18} />
            </button>
          </div>
        </Reveal>
      </div>
      <div ref={seen}>
      <div
        ref={track}
        data-rv="right"
        style={{ "--step": "110ms", "--d": "100ms" } as CSSProperties}
        className={cn("stagger", inView && "in", "no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 sm:-mx-6 sm:gap-5 sm:scroll-px-6 sm:px-6 md:-mx-12 md:scroll-px-12 md:px-12")}
      >
        {children}
      </div>
      </div>
    </div>
  );
}
