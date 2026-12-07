import type { Lead } from "./leads";
import type { Template } from "./settings";

export const TEMPLATE_VARS = [
  { key: "firstName", help: "Contact's first name, or “there” if you don't have it" },
  { key: "brand", help: "Brand name" },
  { key: "website", help: "Their website (or the brand name if empty)" },
  { key: "niche", help: "Niche / industry you entered" },
  { key: "personalNote", help: "Your one-line personal observation; the line is removed if empty" },
  { key: "senderName", help: "Your name" },
  { key: "portfolioUrl", help: "Your portfolio link (set in Settings)" },
];

type Ctx = { senderName: string; portfolioUrl: string };

function vars(lead: Pick<Lead, "brand" | "contact_name" | "website" | "niche" | "personal_note">, ctx: Ctx) {
  const firstName = (lead.contact_name || "").trim().split(/\s+/)[0] || "there";
  const website = (lead.website || "").replace(/^https?:\/\//, "").replace(/\/$/, "") || lead.brand;
  return {
    firstName,
    brand: lead.brand,
    website,
    niche: lead.niche || "your niche",
    personalNote: (lead.personal_note || "").trim(),
    senderName: ctx.senderName,
    portfolioUrl: ctx.portfolioUrl,
  } as Record<string, string>;
}

function fill(text: string, v: Record<string, string>) {
  return text.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, k: string) => v[k] ?? "");
}

/**
 * Renders the email for a sequence step. Follow-ups with an empty subject are
 * sent as replies in the same thread ("Re: <first subject>").
 */
export function renderStep(
  templates: Template[],
  step: number,
  lead: Pick<Lead, "brand" | "contact_name" | "website" | "niche" | "personal_note">,
  ctx: Ctx
): { subject: string; body: string; isReply: boolean } {
  const v = vars(lead, ctx);
  const t = templates[step];
  const first = fill(templates[0]?.subject || "", v).trim();
  const own = fill(t.subject || "", v).trim();
  const isReply = step > 0 && !own;
  const subject = isReply ? `Re: ${first}` : own || first;

  // Drop a line that is only an empty {{personalNote}}, then tidy blank lines.
  const body = t.body
    .split("\n")
    .filter((line) => !(/^\s*\{\{\s*personalNote\s*\}\}\s*$/.test(line) && !v.personalNote))
    .join("\n");
  return {
    subject,
    body: fill(body, v).replace(/\n{3,}/g, "\n\n").trim(),
    isReply,
  };
}

export const SAMPLE_LEAD = {
  brand: "Aurora Living",
  contact_name: "Priya Sharma",
  website: "auroraliving.com",
  niche: "home decor",
  personal_note:
    "I loved the new festive collection on Aurora Living. The lifestyle photos on the homepage are gorgeous.",
};
