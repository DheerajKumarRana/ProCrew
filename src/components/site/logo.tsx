import { brand } from "@/content/profile";
import { cn } from "@/lib/utils";

/**
 * ProCrew mark: three overlapping circles, a small crew working as one.
 * The overlaps deepen where the circles meet, so it reads in a single colour
 * (currentColor) on both the blue hero and the white header.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn("h-7 w-7 shrink-0 sm:h-8 sm:w-8", className)}>
      <circle cx="16" cy="10.5" r="7.5" fill="currentColor" opacity="0.5" />
      <circle cx="10.5" cy="20" r="7.5" fill="currentColor" opacity="0.7" />
      <circle cx="21.5" cy="20" r="7.5" fill="currentColor" />
    </svg>
  );
}

/** Mark + wordmark: "Pro" regular, "Crew" bold, then a lighter "Digital". */
export function Logo({ className, markClassName }: { className?: string; markClassName?: string }) {
  const [regular, bold, suffix] = brand.wordmark;
  return (
    <span className={cn("flex items-center gap-2 sm:gap-2.5", className)}>
      <LogoMark className={markClassName} />
      <span className="whitespace-nowrap text-[1.2rem] font-normal tracking-[-0.02em] sm:text-[1.35rem]">
        {regular}
        <span className="font-semibold">{bold}</span>
        {suffix && <span className="font-light opacity-70"> {suffix}</span>}
      </span>
    </span>
  );
}
