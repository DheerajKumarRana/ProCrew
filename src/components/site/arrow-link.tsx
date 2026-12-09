import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const styles = {
  blue: { pill: "bg-brand text-white group-hover:bg-brand-dark", circle: "bg-brand text-white group-hover:bg-brand-dark" },
  // Lead-generating actions (book a call, get a quote, start a project).
  accent: {
    pill: "bg-accent font-semibold text-white shadow-[0_10px_28px_-10px_rgba(242,106,10,0.75)] group-hover:bg-accent-dark",
    circle: "bg-accent text-white shadow-[0_10px_28px_-10px_rgba(242,106,10,0.75)] group-hover:bg-accent-dark",
  },
  white: { pill: "bg-white text-text", circle: "bg-white text-text" },
  glass: { pill: "bg-white/85 text-text backdrop-blur", circle: "bg-white/30 text-white backdrop-blur border border-white/40" },
};

/** Pill label + round arrow button, used for every main call to action. */
export function ArrowLink({
  href,
  children,
  variant = "blue",
  className,
  external,
}: {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof styles;
  className?: string;
  external?: boolean;
}) {
  const s = styles[variant];
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn("group inline-flex items-center gap-1", className)}
    >
      <span className={cn("rounded-full px-5 py-2.5 text-[13px] font-medium transition-colors duration-300 sm:px-6 sm:py-3 sm:text-sm", s.pill)}>{children}</span>
      <span className={cn("circle transition-transform duration-300 group-hover:rotate-45", s.circle)}>
        <ArrowUpRight size={16} />
      </span>
    </a>
  );
}
