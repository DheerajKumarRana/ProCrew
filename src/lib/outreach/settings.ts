import "server-only";
import { db } from "./db";
import { profile } from "@/content/profile";

export type Template = { subject: string; body: string };

export type Settings = {
  automationOn: boolean;
  dailyLimit: number;
  gapMinMinutes: number;
  gapMaxMinutes: number;
  windowStartHour: number;
  windowEndHour: number;
  workdays: number[]; // 0 = Sunday … 6 = Saturday
  timezone: string;
  followUpDays: number[]; // wait before follow-up 1, follow-up 2 …
  inboxIntervalMinutes: number;
  portfolioUrl: string;
  templates: Template[]; // [initial, follow-up 1, follow-up 2]
};

export const DEFAULT_TEMPLATES: Template[] = [
  {
    subject: "Quick idea for {{brand}}'s store",
    body: `Hi {{firstName}},

{{personalNote}}

I'm Dheeraj, a Shopify developer. I've shipped 25+ live Shopify stores: custom product pages, headless Next.js storefronts, and catalog automation that uploaded 3,000+ products with zero manual entry.

If {{brand}} has anything on the roadmap (a new section, a faster product page, a migration or an integration), I'd love to help. Happy to send 2–3 quick, free suggestions for your store first.

Worth a 15-minute chat this week?

Best,
Dheeraj Kumar Rana
Shopify & Headless Commerce Developer
{{portfolioUrl}}

P.S. If this isn't relevant, just reply "no" and I won't email again.`,
  },
  {
    subject: "",
    body: `Hi {{firstName}},

Just bumping this in case it got buried. I took another look at {{website}} and noted a couple of small ideas for the product page and mobile experience that could help conversions.

Want me to send them over? No cost, no strings.

Dheeraj`,
  },
  {
    subject: "",
    body: `Hi {{firstName}},

I'll close the loop here so I don't crowd your inbox. If you ever need a hand with Shopify (custom sections, apps, headless builds or automation), my work is at {{portfolioUrl}}.

Wishing {{brand}} a great season!

Dheeraj`,
  },
];

export const DEFAULT_SETTINGS: Settings = {
  automationOn: false,
  dailyLimit: 20,
  gapMinMinutes: 6,
  gapMaxMinutes: 14,
  windowStartHour: 10,
  windowEndHour: 18,
  workdays: [1, 2, 3, 4, 5],
  timezone: "Asia/Kolkata",
  followUpDays: [3, 5],
  inboxIntervalMinutes: 10,
  portfolioUrl: profile.siteUrl,
  templates: DEFAULT_TEMPLATES,
};

export function getSettings(): Settings {
  const rows = db().prepare("SELECT key, value FROM settings").all() as { key: string; value: string }[];
  const stored: Record<string, unknown> = {};
  for (const r of rows) {
    if (r.key.startsWith("state:")) continue;
    try {
      stored[r.key] = JSON.parse(r.value);
    } catch {
      /* ignore a corrupt value and fall back to the default */
    }
  }
  return { ...DEFAULT_SETTINGS, ...(stored as Partial<Settings>) };
}

export function saveSettings(patch: Partial<Settings>) {
  const stmt = db().prepare(
    "INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
  );
  for (const [key, value] of Object.entries(patch)) {
    if (value !== undefined) stmt.run(key, JSON.stringify(value));
  }
}

// Small key/value store for automation bookkeeping (last run times, etc.).
export function getState(key: string): string | null {
  const row = db().prepare("SELECT value FROM settings WHERE key = ?").get(`state:${key}`) as
    | { value: string }
    | undefined;
  return row ? (JSON.parse(row.value) as string) : null;
}
export function setState(key: string, value: string) {
  db()
    .prepare("INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value")
    .run(`state:${key}`, JSON.stringify(value));
}
