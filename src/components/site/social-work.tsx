import { ArrowUpRight, Plus } from "lucide-react";
import type { SocialAccount } from "@/content/profile";
import { InstagramIcon } from "./brand-icons";
import { Stagger } from "./reveal";

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");

// Soft tints so neighbouring avatars never look the same.
const tints = ["bg-pastel-sky/40", "bg-pastel-lavender/50", "bg-pastel-mint/50", "bg-pastel-yellow/50", "bg-pastel-lime/50"];

/**
 * Grid of Instagram accounts we manage. Each card links to the live profile;
 * the last card invites the visitor to be next.
 */
export function SocialWork({
  accounts,
  cta,
  ctaLabel = "See social media plans",
}: {
  accounts: SocialAccount[];
  cta: string;
  ctaLabel?: string;
}) {
  return (
    <Stagger step={60} className="grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-4">
      {accounts.map((a, i) => (
        <a
          key={a.handle}
          href={`https://www.instagram.com/${a.handle}/`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${a.name} on Instagram`}
          className="group block"
        >
          {/* Hover motion lives on this inner box: the outer link runs the reveal animation. */}
          <div className="relative flex h-full flex-col rounded-2xl border border-line bg-white p-3.5 transition-[transform,box-shadow,border-color] duration-300 group-hover:-translate-y-1 group-hover:border-brand/40 group-hover:shadow-[0_18px_40px_-22px_rgba(255,102,0,0.45)] sm:p-5">
            <div className="flex items-start justify-between gap-2">
              {/* Story-style ring in Instagram colours around the brand initials. */}
              <span className="rounded-full bg-[conic-gradient(from_210deg,#FEDA75,#FA7E1E,#D62976,#962FBF,#4F5BD5,#FEDA75)] p-[2px] transition-transform duration-500 group-hover:rotate-12">
                <span className="block rounded-full bg-white p-[2px]">
                  <span className={`grid h-10 w-10 place-items-center rounded-full text-[13px] font-semibold text-navy sm:h-12 sm:w-12 sm:text-sm ${tints[i % tints.length]}`}>
                    {initials(a.name)}
                  </span>
                </span>
              </span>
              <span className="grid h-7 w-7 place-items-center rounded-full bg-canvas text-text-muted transition-colors duration-300 group-hover:bg-brand group-hover:text-white sm:h-8 sm:w-8">
                <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:rotate-45" />
              </span>
            </div>
            <h3 className="mt-3 text-[13px] font-medium leading-snug tracking-[-0.01em] text-text sm:mt-4 sm:text-[15px]">{a.name}</h3>
            <p className="mt-0.5 flex min-w-0 items-center gap-1 text-[11px] text-text-faint sm:text-xs">
              <InstagramIcon className="h-3 w-3 shrink-0" />
              <span className="truncate">@{a.handle}</span>
            </p>
            <span className="mt-3 self-start rounded-full bg-brand-soft px-2.5 py-1 text-[10px] text-brand sm:mt-4 sm:text-[11px]">
              {a.category ?? "Social media"}
            </span>
          </div>
        </a>
      ))}
      <a href={cta} className="group block">
        <div className="flex h-full min-h-[150px] flex-col justify-between rounded-2xl bg-brand p-3.5 text-white transition-transform duration-300 group-hover:-translate-y-1 sm:p-5">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15 sm:h-12 sm:w-12">
            <Plus size={18} className="transition-transform duration-300 group-hover:rotate-90" />
          </span>
          <div>
            <h3 className="text-[13px] font-medium leading-snug sm:text-[15px]">Your brand next?</h3>
            <p className="mt-0.5 text-[11px] text-white/75 sm:text-xs">{ctaLabel}</p>
          </div>
        </div>
      </a>
    </Stagger>
  );
}
