"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";

const links = [
  { href: "#about", label: "About Us" },
  { href: "#services", label: "Services" },
  { href: "#clients", label: "Clients" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5">
      <div
        className={cn(
          "mx-auto flex h-16 max-w-[1400px] items-center justify-between rounded-2xl border px-4 transition-all duration-500 md:px-7",
          solid || open
            ? "border-brand/40 bg-white/95 text-text shadow-[0_8px_30px_-12px_rgba(11,107,242,0.25)]"
            : "border-transparent text-white"
        )}
      >
        <a href="#top" onClick={() => setOpen(false)} aria-label="Home">
          <Logo markClassName={solid || open ? "text-brand" : "text-white"} />
        </a>

        <nav className="hidden items-center gap-1.5 lg:flex" aria-label="Main">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "rounded-full px-4 py-2 text-sm transition",
                solid ? "text-text-muted hover:bg-brand-soft hover:text-brand" : "bg-white/15 hover:bg-white/25"
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className={cn("pill hidden !px-5 !py-2.5 sm:inline-flex", solid ? "bg-brand text-white hover:bg-brand-dark" : "bg-white text-text")}
          >
            Get Started
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className={cn("grid h-10 w-10 place-items-center rounded-full lg:hidden", solid || open ? "bg-canvas" : "bg-white/15")}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="mx-auto mt-2 max-w-[1400px] rounded-2xl border border-brand/40 bg-white p-3 shadow-xl lg:hidden" aria-label="Mobile">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-lg text-text hover:bg-canvas">
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="pill-blue mt-2 w-full">Get Started</a>
        </nav>
      )}
    </header>
  );
}
