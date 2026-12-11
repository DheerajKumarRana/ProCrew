"use client";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { useInView } from "./use-in-view";
import { Stagger } from "./reveal";

// Two "fruits", each made of a left and right half. Heights follow the
// reference proportions (small ≈ 61%, large ≈ 79% of the capsule height);
// aspect-[1/2] + rounded-*-full keeps every piece a true half-circle.
const small = "h-[124px] sm:h-[156px] lg:h-[150px] short:h-[118px]";
const large = "h-[160px] sm:h-[180px] lg:h-[194px] short:h-[150px]";
const pieces = [
  { side: "l", size: small, color: "bg-pastel-sky", show: "hidden lg:block", delay: 800, hover: "group-hover:-rotate-[12deg]" },
  { side: "l", size: large, color: "bg-pastel-lavender", show: "hidden sm:block", delay: 300, hover: "group-hover:-rotate-[7deg]" },
  { side: "r", size: large, color: "bg-pastel-mint", show: "hidden sm:block", delay: 300, hover: "group-hover:rotate-[7deg]" },
  { side: "r", size: small, color: "bg-pastel-orange", show: "hidden lg:block", delay: 800, hover: "group-hover:rotate-[12deg]" },
] as const;

/**
 * Image capsule flanked by pastel half-circles. On scroll each pair drops in
 * joined as one whole fruit, then splits and each half falls open to its side
 * while the capsule opens from the middle.
 */
type Company = { name: string; initials: string; color: string; logo?: string };

export function AboutVisual({ image, companies }: { image: string; companies: Company[] }) {
  const [ref, inView] = useInView<HTMLDivElement>("0px 0px -18% 0px");
  const pieceRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [offsets, setOffsets] = useState<number[] | null>(null);

  // Measure how far each half must travel so its flat edge sits on the centre
  // line (where the pair forms a whole circle), then start the animation.
  useEffect(() => {
    if (!inView || !ref.current) return;
    const box = ref.current.getBoundingClientRect();
    const centre = box.left + box.width / 2;
    setOffsets(
      pieces.map((p, i) => {
        const r = pieceRefs.current[i]?.getBoundingClientRect();
        if (!r || r.width === 0) return 0;
        return p.side === "l" ? centre - r.right : centre - r.left;
      })
    );
  }, [inView, ref]);

  const piece = (i: number) => {
    const p = pieces[i];
    return (
      <span
        key={i}
        ref={(el) => {
          pieceRefs.current[i] = el;
        }}
        aria-hidden
        style={{ "--d": `${p.delay}ms`, "--dx": `${offsets?.[i] ?? 0}px` } as CSSProperties}
        className={cn(
          "leaf relative z-10 aspect-[1/2] shrink-0 transition-transform duration-700 ease-out",
          p.side === "l" ? "leaf-l origin-bottom-right rounded-l-full" : "leaf-r origin-bottom-left rounded-r-full",
          p.size,
          p.color,
          p.show,
          p.hover
        )}
      />
    );
  };

  return (
    <div className="mx-auto mt-8 w-full max-w-6xl md:mt-10 short:mt-7">
      <div ref={ref} className={cn("fall group relative flex w-full items-center justify-center gap-1.5", offsets && "in")}>
        {piece(0)}
        {piece(1)}
        <div className="capsule relative h-[176px] min-w-0 max-w-3xl flex-1 overflow-hidden rounded-full sm:h-[230px] lg:h-[245px] short:h-[190px]">
          <Image
            src={image}
            alt="Our team of working professionals collaborating around a table"
            fill
            sizes="(min-width:1024px) 768px, 100vw"
            className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
          />
        </div>
        {piece(2)}
        {piece(3)}
      </div>

      {/* Where the team has worked, always on show (no hover needed). */}
      <div className="mt-6 text-center sm:mt-8 short:mt-5">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-text-faint sm:text-xs">Our team comes from</p>
        <Stagger step={70} className="mx-auto mt-3 grid max-w-4xl grid-cols-3 gap-2 sm:mt-4 sm:flex sm:flex-wrap sm:justify-center sm:gap-2.5">
          {companies.map((c) => (
            <div key={c.name} className="group/co">
              <div className="flex h-11 items-center justify-center gap-2 rounded-xl border border-line bg-white px-2 transition-[border-color,box-shadow,transform] duration-300 group-hover/co:-translate-y-0.5 group-hover/co:border-transparent group-hover/co:shadow-[0_12px_28px_-14px_rgba(16,24,40,0.35)] sm:h-14 sm:rounded-2xl sm:px-5">
                {c.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.logo} alt={c.name} className="h-5 w-auto max-w-[90px] object-contain sm:h-6" />
                ) : (
                  <>
                    <span aria-hidden style={{ backgroundColor: c.color }} className="hidden h-2 w-2 shrink-0 rounded-full sm:block" />
                    <span style={{ color: c.color }} className="truncate text-[12px] font-semibold tracking-[-0.01em] sm:text-[15px]">
                      {c.name}
                    </span>
                  </>
                )}
              </div>
            </div>
          ))}
        </Stagger>
      </div>
    </div>
  );
}
