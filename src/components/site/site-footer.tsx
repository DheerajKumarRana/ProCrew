import { MapPin } from "lucide-react";
import { brand, profile, showPricing } from "@/content/profile";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { Reveal, Stagger } from "./reveal";

/** Footer shared by every public page. Links point at the home page sections. */
export function SiteFooter({ cta }: { cta: string }) {
  return (
    <footer className="px-5 pb-7 pt-6 sm:px-6 sm:pb-8 sm:pt-8 md:px-12 md:pt-10">
      <div className="grid grid-cols-2 gap-x-5 gap-y-6 sm:gap-x-6 sm:gap-y-8 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr] lg:gap-x-10">
        <FooterCol
          links={[
            { label: "LinkedIn", href: profile.linkedin },
            { label: "GitHub", href: profile.github },
            { label: "WhatsApp", href: profile.whatsapp },
            ...(profile.instagram ? [{ label: "Instagram", href: profile.instagram }] : []),
            { label: "Get in Touch", href: "/#contact" },
          ]}
        />
        <FooterCol
          delay={120}
          links={[
            { label: "Home", href: "/#top" },
            { label: "About Us", href: "/#about" },
            { label: "Our Services", href: "/services" },
            ...(showPricing ? [{ label: "Pricing", href: "/pricing" }] : []),
          ]}
        />
        <FooterCol
          delay={240}
          className="col-span-2 lg:col-span-1"
          links={[
            { label: "Web Development", href: "/services#web" },
            { label: "Social Media", href: "/services#social" },
            { label: "Marketing", href: "/services#marketing" },
            { label: "FAQs", href: "/#contact" },
          ]}
        />
        <FooterCol
          delay={360}
          className="col-span-2 lg:col-span-1"
          links={[
            { label: profile.email, href: `mailto:${profile.email}` },
            { label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
            { label: profile.location, href: "/#contact" },
            { label: "Book a Free Call", href: cta },
          ]}
        />
      </div>
      <div className="mt-8 flex flex-col gap-6 md:mt-14 md:gap-8 lg:mt-16 lg:flex-row lg:items-end lg:justify-between">
        <Reveal variant="left" delay={200}>
          <Logo className="[&>span]:text-[1.6rem] sm:[&>span]:text-[2.6rem] md:[&>span]:text-[3.6rem]" markClassName="h-8 w-8 sm:h-12 sm:w-12 md:h-16 md:w-16" />
        </Reveal>
        <Stagger delay={400} step={110} margin="0px" className="grid grid-cols-2 gap-5 text-[11px] sm:grid-cols-3 sm:gap-8 sm:text-xs">
          <div>
            <div className="text-text-faint">{brand.name}</div>
            <div className="mt-1 text-text">© {new Date().getFullYear()} All rights reserved.</div>
          </div>
          <div>
            <div className="text-text-faint">Founded by</div>
            <div className="mt-1 text-text">{brand.founder}</div>
          </div>
          <div>
            <div className="text-text-faint">Based in</div>
            <div className="mt-1 flex items-center gap-1 text-text">
              <MapPin size={12} /> {profile.location}
            </div>
          </div>
        </Stagger>
      </div>
    </footer>
  );
}

function FooterCol({ links, delay = 0, className }: { links: { label: string; href: string }[]; delay?: number; className?: string }) {
  return (
    <Stagger as="ul" delay={delay} step={70} className={cn("min-w-0 border-t border-line", className)}>
      {links.map((l) => {
        const external = l.href.startsWith("http");
        return (
          <li key={l.label} className="border-b border-line">
            <a
              href={l.href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="block py-2.5 text-[13px] text-text transition [overflow-wrap:anywhere] hover:text-brand sm:py-3 sm:text-sm"
            >
              {l.label}
            </a>
          </li>
        );
      })}
    </Stagger>
  );
}
