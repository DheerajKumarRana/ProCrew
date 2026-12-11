import { ArrowRight } from "lucide-react";

/** One contact method (email, WhatsApp, phone) as a full-width link row. */
export function ContactRow({ href, icon, label, external }: { href: string; icon: React.ReactNode; label: string; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex items-center gap-3 rounded-xl border border-line px-3.5 py-3 text-[13px] transition hover:border-brand sm:px-4 sm:py-3.5 sm:text-sm short:py-2.5"
    >
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-soft text-brand sm:h-8 sm:w-8">{icon}</span>
      <span className="min-w-0 truncate">{label}</span>
      <ArrowRight size={15} className="ml-auto shrink-0 text-text-faint transition group-hover:translate-x-0.5 group-hover:text-brand" />
    </a>
  );
}
