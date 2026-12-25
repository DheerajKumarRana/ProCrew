import { z } from "zod";
import { env, smtpConfigured } from "@/lib/env";
import { sendMail } from "@/lib/mail";
import { saveApplicationToSheet, sheetConfigured, type SheetFile } from "@/lib/leads-sheet";
import { FILE_MAX_BYTES, answerText, getRole, isVisible, roleSteps, validate, type Answers } from "@/content/careers";

const FileIn = z.object({
  name: z.string().max(200),
  type: z.string().max(200),
  data: z.string().max(Math.ceil((FILE_MAX_BYTES * 4) / 3) + 16), // base64
});

const Body = z.object({
  role: z.string().max(60),
  answers: z
    .record(z.union([z.string().max(5000), z.array(z.string().max(200)).max(20)]))
    .refine((a) => Object.keys(a).length <= 60, "Too many answers."),
  files: z.record(FileIn).optional(),
  company: z.string().optional(), // honeypot
});

const MIME = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
} as const;

/** Checks the file's first bytes, so a renamed file can't pass as a resume. */
function looksLike(ext: keyof typeof MIME, buf: Buffer) {
  if (buf.length < 4) return false;
  if (ext === "pdf") return buf.subarray(0, 4).toString("latin1") === "%PDF";
  if (ext === "docx") return buf[0] === 0x50 && buf[1] === 0x4b; // zip container
  return buf.readUInt32BE(0) === 0xd0cf11e0; // old Word (.doc)
}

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

const fail = (error: string, status = 400) => Response.json({ error }, { status });

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return fail("Too many attempts. Please try again in a few minutes.", 429);

  const parsed = Body.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return fail("Something in the form looks off. Please check and try again.");
  const { role: slug, answers, files, company } = parsed.data;
  if (company) return Response.json({ ok: true }); // bot filled the honeypot

  const role = getRole(slug);
  if (!role) return fail("This role isn't open any more.", 404);

  // Same rules as the form, so nothing invalid reaches the sheet.
  const a = answers as Answers;
  const questions = roleSteps(role).flatMap((s) => s.questions);
  for (const q of questions) {
    const err = validate(q, a);
    if (err) return fail(`“${q.sheet ?? q.label}”: ${err}`);
  }

  // Every question gets a column, even when it was skipped or hidden, so rows line up.
  const columns = questions.map((q) => ({ header: q.sheet ?? q.label, value: isVisible(q, a) ? answerText(q, a) : "" }));
  const get = (h: string) => columns.find((c) => c.header === h)?.value ?? "";

  // Uploaded resumes: checked here, saved to Drive by the sheet script.
  const uploads: (SheetFile & { buffer: Buffer })[] = [];
  for (const q of questions) {
    if (q.type !== "file" || !isVisible(q, a) || !String(a[q.id] ?? "").trim()) continue;
    const f = files?.[q.id];
    if (!f) return fail("Please attach your resume again, or paste a link instead.");
    const ext = f.name.toLowerCase().match(/\.(pdf|docx?)$/)?.[1] as keyof typeof MIME | undefined;
    const buffer = Buffer.from(f.data, "base64");
    if (!buffer.length || buffer.length > FILE_MAX_BYTES) return fail("Your resume needs to be under 2 MB.");
    if (!ext || !looksLike(ext, buffer)) return fail("That file doesn't look like a PDF or Word document.");
    const base = `${get("Name")} - ${role.title.replace(/ Intern$/, "")}`.replace(/[^\w .&-]/g, "").replace(/\s+/g, " ").trim().slice(0, 80);
    uploads.push({ header: q.sheet ?? q.label, name: `${base || "Resume"}.${ext}`, mimeType: MIME[ext], data: buffer.toString("base64"), buffer });
  }

  const toSheet = sheetConfigured();
  const toEmail = smtpConfigured() && Boolean(env.ownerEmail);
  if (!toSheet && !toEmail) {
    console.error("[careers] Neither LEADS_SHEET_URL/SECRET nor SMTP_USER/PASS is set; application not delivered.");
    return fail("Applications aren't connected yet.", 503);
  }

  // Sheet and email at the same time; one working is enough.
  const jobs: Promise<unknown>[] = [];
  if (toSheet) {
    const sheetFiles = uploads.map(({ header, name, mimeType, data }) => ({ header, name, mimeType, data }));
    jobs.push(saveApplicationToSheet(role.sheetTab, columns, sheetFiles).catch((err) => { console.error("[careers] sheet save failed", err); throw err; }));
  }
  if (toEmail) {
    const lines = columns.map((c) => (uploads.some((u) => u.header === c.header) ? { ...c, value: "attached to this email" } : c));
    jobs.push(
      sendMail({
        to: env.ownerEmail,
        replyTo: get("Email") || undefined,
        subject: `New application: ${get("Name")} (${role.title})`,
        text: lines.filter((c) => c.value).map((c) => `${c.header}: ${c.value}`).join("\n"),
        attachments: uploads.map((u) => ({ filename: u.name, content: u.buffer, contentType: u.mimeType })),
      }).catch((err) => { console.error("[careers] email failed", err); throw err; }),
    );
  }
  const results = await Promise.allSettled(jobs);
  if (!results.some((r) => r.status === "fulfilled")) return fail("Couldn't send your application right now.", 502);
  return Response.json({ ok: true });
}
