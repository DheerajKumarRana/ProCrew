"use client";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { useInView } from "./use-in-view";

// Two "fruits", each made of a left and right half. Heights follow the
// reference proportions (small ≈ 61%, large ≈ 79% of the capsule height);
// aspect-[1/2] + rounded-*-full keeps every piece a true half-circle.
const small = "h-[124px] sm:h-[156px] lg:h-[172px] short:h-[134px]";
const large = "h-[160px] sm:h-[180px] lg:h-[222px] short:h-[174px]";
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

  // Phones and touch screens can't hover, so once the capsule has opened the
  // companies appear by themselves.
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!offsets) return;
    if (!window.matchMedia("(hover: none), (max-width: 767px)").matches) return;
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setShown(true), instant ? 0 : 2300);
    return () => clearTimeout(t);
  }, [offsets]);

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
    <div
      ref={ref}
      data-show={shown}
      className={cn("fall group relative mx-auto mt-8 flex w-full md:mt-10 max-w-6xl items-center justify-center gap-1.5 short:mt-7", offsets && "in")}
    >
      {piece(0)}
      {piece(1)}
      <div
        tabIndex={0}
        className="capsule relative h-[176px] min-w-0 max-w-3xl flex-1 overflow-hidden rounded-full outline-none sm:h-[230px] lg:h-[280px] short:h-[220px]"
      >
        <Image
          src={image}
          alt="Our team of working professionals collaborating around a table"
          fill
          sizes="(min-width:1024px) 768px, 100vw"
          className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105 group-focus-within:scale-105 group-data-[show=true]:scale-105"
        />
        {/* Hover/tap (or automatically on phones): the companies our professionals come from. */}
        <div className="absolute inset-0 bg-black/55 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100 group-data-[show=true]:opacity-100" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-10 sm:gap-3.5 sm:px-20">
          <p className="translate-y-2 text-[9px] uppercase tracking-[0.18em] text-white/85 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-data-[show=true]:translate-y-0 group-data-[show=true]:opacity-100 sm:text-xs">
            Our team comes from
          </p>
          <ul className="grid grid-cols-3 gap-1.5 sm:gap-3 lg:grid-cols-6">
            {companies.map((c, i) => (
              <li
                key={c.name}
                style={{ transitionDelay: `${120 + i * 70}ms` }}
                className="flex size-[52px] scale-50 flex-col items-center justify-center gap-1 rounded-full bg-white text-center opacity-0 shadow-lg transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-100 group-hover:opacity-100 group-focus-within:scale-100 group-focus-within:opacity-100 group-data-[show=true]:scale-100 group-data-[show=true]:opacity-100 sm:size-[76px] lg:size-[92px]"
              >
                {c.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.logo} alt="" className="h-5 w-auto max-w-[70%] object-contain sm:h-6 lg:h-7" />
                ) : (
                  <span
                    aria-hidden
                    style={{ backgroundColor: c.color }}
                    className="grid size-4 place-items-center rounded-full text-[6px] font-semibold text-white sm:size-6 sm:text-[8px] lg:size-8 lg:text-[10px]"
                  >
                    {c.initials}
                  </span>
                )}
                <span className="px-1 text-[7px] font-medium leading-tight text-text sm:text-[9px] lg:text-[11px]">{c.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {piece(2)}
      {piece(3)}
    </div>
  );
}
