"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { profile, showPricing } from "@/content/profile";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";

// Absolute links ("/#about") so the menu works from every page; on the home
// page they still glide to the section.
const links = [
  { href: "/#about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/#work", label: "Work" },
  ...(showPricing ? [{ href: "/pricing", label: "Pricing" }] : []),
  { href: "/careers", label: "Careers" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const home = path === "/";
  // "Get Started" goes to the contact form on the current page; the careers
  // pages have no contact form, so there it goes to the home page's.
  const start = path.startsWith("/careers") ? "/#contact" : "#contact";
  const isActive = (href: string) => href === path || (href !== "/" && path.startsWith(`${href}/`));

  useEffect(() => {
    // Turn solid before the blue hero ends, so the white menu text never sits
    // on the white page (heroes are shorter on phones and on the pricing page).
    const onScroll = () => {
      const hero = document.querySelector<HTMLElement>("[data-hero]");
      const limit = Math.min(window.innerHeight * 0.6, hero ? hero.offsetHeight - 80 : Infinity);
      setSolid(window.scrollY > limit);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);

  return (
    // Over the hero the bar sits lower, with room above it; once it turns
    // solid on scroll it moves back up to the top.
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-[padding] duration-500 md:px-5",
        !(solid || open) && "pt-5 md:pt-10"
      )}
    >
      <div
        className={cn(
          "mx-auto flex h-14 max-w-[1400px] items-center justify-between rounded-2xl border px-3.5 transition-all duration-500 sm:h-16 sm:px-4 md:px-7 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-4",
          solid || open
            ? "border-brand/40 bg-white/95 text-text shadow-[0_8px_30px_-12px_rgba(255,102,0,0.25)]"
            : "border-transparent text-white"
        )}
      >
        <a href={home ? "#top" : "/"} onClick={() => setOpen(false)} aria-label="Home" className="lg:justify-self-start">
          <Logo inverse={!(solid || open)} />
        </a>

        <nav className="hidden items-center gap-1.5 whitespace-nowrap lg:flex lg:justify-self-center" aria-label="Main">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={cn(
                "rounded-full px-4 py-2 text-sm transition",
                solid ? "text-text-muted hover:bg-brand-soft hover:text-brand" : "bg-white/15 hover:bg-white/25",
                isActive(l.href) && (solid ? "bg-brand-soft text-brand" : "bg-white text-brand hover:bg-white")
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 lg:justify-self-end">
          {/* Phone: the full number on wide screens, a call button elsewhere. */}
          <a
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
            aria-label={`Call us on ${profile.phone}`}
            className={cn(
              "flex h-9 items-center justify-center gap-2 rounded-full text-sm font-medium transition-colors sm:h-10 xl:px-1",
              "w-9 sm:w-10 xl:w-auto",
              solid || open ? "bg-canvas text-text hover:text-brand xl:bg-transparent" : "bg-white/15 text-white hover:bg-white/25 xl:bg-transparent xl:hover:bg-transparent"
            )}
          >
            <span className={cn("grid place-items-center rounded-full xl:h-9 xl:w-9", solid || open ? "xl:bg-brand-soft xl:text-brand" : "xl:bg-white/15")}>
              <Phone size={16} />
            </span>
            <span className="hidden whitespace-nowrap xl:inline">{profile.phone}</span>
          </a>
          <a
            href={start}
            className="pill-accent hidden !px-5 !py-2.5 sm:inline-flex"
          >
            Get Started
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className={cn("grid h-9 w-9 place-items-center rounded-full sm:h-10 sm:w-10 lg:hidden", solid || open ? "bg-canvas" : "bg-white/15")}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="mx-auto mt-2 max-w-[1400px] rounded-2xl border border-brand/40 bg-white p-3 shadow-xl lg:hidden" aria-label="Mobile">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-2.5 text-base text-text hover:bg-canvas sm:py-3 sm:text-lg">
              {l.label}
            </a>
          ))}
          <a href={start} onClick={() => setOpen(false)} className="pill-accent mt-2 w-full">Get Started</a>
        </nav>
      )}
    </header>
  );
}
