import { brand } from "@/content/profile";
import { cn } from "@/lib/utils";

// The mark's two interlocking halves, traced from the brand logo (drawn on a
// 1932-unit square). The second half is the first one turned 180°.
const HALF = "M902 214H1126L527 813A145 145 0 0 0 632 1057H787L628 1217A305 305 0 0 1 415 700Z";
const BAR = "M1378 214H1602L937 879H713Z";

/**
 * Snappy mark: a white monogram on a rounded orange tile, like the app icon.
 * `inverse` swaps it to an orange monogram on a white tile, for the orange hero.
 */
export function LogoMark({ className, inverse }: { className?: string; inverse?: boolean }) {
  return (
    <svg viewBox="0 0 1932 1932" aria-hidden className={cn("h-8 w-8 shrink-0 sm:h-9 sm:w-9", className)}>
      <rect width="1932" height="1932" rx="420" className={inverse ? "fill-white" : "fill-brand"} />
      <g className={inverse ? "fill-brand" : "fill-white"}>
        <path d={HALF} />
        <path d={BAR} />
        <g transform="rotate(180 966 968)">
          <path d={HALF} />
          <path d={BAR} />
        </g>
      </g>
    </svg>
  );
}

/** Mark + wordmark, set from `brand.wordmark` (regular, bold, lighter suffix). */
export function Logo({ className, markClassName, inverse }: { className?: string; markClassName?: string; inverse?: boolean }) {
  const [regular, bold, suffix] = brand.wordmark;
  return (
    <span className={cn("flex items-center gap-2 sm:gap-2.5", className)}>
      <LogoMark className={markClassName} inverse={inverse} />
      <span className="whitespace-nowrap text-[1.2rem] font-normal tracking-[-0.02em] sm:text-[1.35rem]">
        {regular}
        <span className="font-semibold">{bold}</span>
        {suffix && <span className="font-light opacity-70"> {suffix}</span>}
      </span>
    </span>
  );
}
