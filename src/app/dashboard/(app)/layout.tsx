import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, FileText, LayoutDashboard, LogOut, Settings, Users } from "lucide-react";
import { requireAuth } from "@/lib/auth";
import { logoutAction } from "../actions";
import { getSettings } from "@/lib/outreach/settings";
import { NavLink } from "@/components/dash/nav-link";

export const metadata: Metadata = { title: "Outreach", robots: { index: false } };
export const dynamic = "force-dynamic";

const nav = [
  { href: "/dashboard", label: "Overview", icon: <LayoutDashboard size={17} /> },
  { href: "/dashboard/leads", label: "Leads", icon: <Users size={17} /> },
  { href: "/dashboard/templates", label: "Email templates", icon: <FileText size={17} /> },
  { href: "/dashboard/settings", label: "Settings", icon: <Settings size={17} /> },
  { href: "/dashboard/playbook", label: "Playbook", icon: <BookOpen size={17} /> },
];

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  await requireAuth();
  const on = getSettings().automationOn;

  return (
    <div className="dash lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="border-b border-hair bg-ink-900 lg:sticky lg:top-0 lg:h-dvh lg:border-b-0 lg:border-r">
        <div className="flex h-full flex-col gap-6 p-4 lg:p-5">
          <div className="flex items-center justify-between lg:block">
            <Link href="/dashboard" className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/40 font-display text-[10px] font-bold tracking-widest text-gold">
                PC
              </span>
              <span className="font-display text-sm font-semibold">Outreach</span>
            </Link>
            <span className={`mt-0 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] lg:mt-5 ${on ? "border-ok/30 text-ok" : "border-hair text-ivory-muted"}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${on ? "bg-ok" : "bg-ivory-faint"}`} />
              Automation {on ? "on" : "off"}
            </span>
          </div>
          <nav className="flex gap-1 overflow-x-auto lg:flex-col" aria-label="Dashboard">
            {nav.map((n) => (
              <NavLink key={n.href} href={n.href} icon={n.icon}>
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-auto hidden space-y-1 lg:block">
            <Link href="/" target="_blank" className="block rounded-lg px-3 py-2 text-sm text-ivory-muted hover:text-ivory">
              View portfolio ↗
            </Link>
            <form action={logoutAction}>
              <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-ivory-muted hover:bg-ink-800 hover:text-ivory">
                <LogOut size={16} /> Sign out
              </button>
            </form>
          </div>
        </div>
      </aside>
      <main className="min-w-0 p-5 md:p-8 lg:p-10">{children}</main>
    </div>
  );
}
