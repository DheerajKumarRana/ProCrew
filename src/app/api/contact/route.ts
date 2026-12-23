import { z } from "zod";
import { env, smtpConfigured } from "@/lib/env";
import { sendMail } from "@/lib/mail";
import { saveLeadToSheet, sheetConfigured } from "@/lib/leads-sheet";

const Enquiry = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email."),
  website: z.string().trim().max(200).optional().default(""),
  service: z.string().trim().max(120).optional().default(""),
  budget: z.string().trim().max(60).optional().default(""),
  message: z.string().trim().min(10, "Please add a few more details.").max(5000),
  company: z.string().optional(), // honeypot
});

const hits = new Map<string, { n: number; reset: number }>();
function limited(ip: string) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now > h.reset) {
    hits.set(ip, { n: 1, reset: now + 10 * 60_000 });
    return false;
  }
  return ++h.n > 5;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return Response.json({ error: "Too many messages. Please try again in a few minutes." }, { status: 429 });

  const parsed = Enquiry.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return Response.json({ error: parsed.error.issues[0]?.message ?? "Invalid form." }, { status: 400 });
  const d = parsed.data;
  if (d.company) return Response.json({ ok: true }); // bot filled the honeypot

  const toSheet = sheetConfigured();
  const toEmail = smtpConfigured() && Boolean(env.ownerEmail);
  if (!toSheet && !toEmail) {
    console.error("[contact] Neither LEADS_SHEET_URL/SECRET nor SMTP_USER/PASS is set; enquiry not delivered.");
    return Response.json({ error: "The contact form isn't connected yet." }, { status: 503 });
  }

  // Save to the Google Sheet and email the owner at the same time. The visitor
  // sees success if at least one of them worked, so a lead is never lost.
  const lead = { name: d.name, email: d.email, website: d.website, service: d.service, budget: d.budget, message: d.message };
  const jobs: Promise<unknown>[] = [];
  if (toSheet) jobs.push(saveLeadToSheet(lead).catch((err) => { console.error("[contact] sheet save failed", err); throw err; }));
  if (toEmail) {
    jobs.push(
      sendMail({
        to: env.ownerEmail,
        replyTo: d.email,
        subject: `New enquiry: ${d.name}${d.website ? ` (${d.website})` : ""}`,
        text: [
          `Name: ${d.name}`,
          `Email: ${d.email}`,
          `Website: ${d.website || "-"}`,
          `Service: ${d.service || "-"}`,
          `Budget: ${d.budget || "-"}`,
          "",
          d.message,
        ].join("\n"),
      }).catch((err) => { console.error("[contact] send failed", err); throw err; }),
    );
  }
  const results = await Promise.allSettled(jobs);
  if (!results.some((r) => r.status === "fulfilled")) {
    return Response.json({ error: "Couldn't send your message right now." }, { status: 502 });
  }

  // On your machine, also log the enquiry in the outreach dashboard.
  if (env.outreachEnabled) {
    try {
      const { addLead, findLeadByEmail, updateLead } = await import("@/lib/outreach/leads");
      const note = `Website enquiry (${new Date().toLocaleDateString("en-IN")}): ${d.service}, budget ${d.budget}\n${d.message}`;
      const existing = findLeadByEmail(d.email);
      if (existing) {
        updateLead(existing.id, { status: "interested", next_send_at: null, notes: `${existing.notes ? existing.notes + "\n\n" : ""}${note}` });
      } else {
        addLead({ brand: d.website || d.name, contact_name: d.name, email: d.email, website: d.website, kind: "inbound", status: "inbound", source: "Website form", notes: note });
      }
    } catch (err) {
      console.error("[contact] couldn't record enquiry in dashboard", err);
    }
  }

  return Response.json({ ok: true });
}
