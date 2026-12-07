import { env } from "@/lib/env";
import { getSettings } from "@/lib/outreach/settings";
import { renderStep, SAMPLE_LEAD, TEMPLATE_VARS } from "@/lib/outreach/templates";
import { resetTemplatesAction, saveTemplatesAction, sendTestEmailAction } from "../../actions";
import { Flash, PageHead, Panel } from "@/components/dash/ui";
import { SubmitButton } from "@/components/dash/submit-button";

const NAMES = ["First email", "Follow-up 1", "Follow-up 2"];

export default async function TemplatesPage({ searchParams }: { searchParams: Promise<{ ok?: string; err?: string }> }) {
  const flash = await searchParams;
  const s = getSettings();
  const slots = [0, 1, 2].map((i) => s.templates[i] ?? { subject: "", body: "" });
  const ctx = { senderName: env.senderName, portfolioUrl: s.portfolioUrl };

  return (
    <>
      <PageHead
        title="Email templates"
        desc="Your 3-step sequence. Follow-ups with an empty subject are sent as replies in the same thread. Any reply stops the sequence automatically."
      >
        <form action={sendTestEmailAction}>
          <SubmitButton variant="ghost" pendingText="Sending…">Send me a test</SubmitButton>
        </form>
        <form action={resetTemplatesAction}>
          <SubmitButton variant="ghost" confirm="Replace your templates with the defaults?">Reset to defaults</SubmitButton>
        </form>
      </PageHead>

      <Flash ok={flash.ok} err={flash.err} />

      <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <form action={saveTemplatesAction} className="space-y-6">
          {slots.map((t, i) => (
            <Panel
              key={i}
              title={NAMES[i]}
              action={i > 0 && <span className="text-xs text-ivory-faint">sent {s.followUpDays[i - 1]} days after the previous email · leave body empty to skip</span>}
            >
              <div className="space-y-4">
                <div>
                  <label className="label" htmlFor={`subject_${i}`}>Subject{i > 0 && " (empty = reply in same thread)"}</label>
                  <input id={`subject_${i}`} name={`subject_${i}`} defaultValue={t.subject} className="input" required={i === 0} />
                </div>
                <div>
                  <label className="label" htmlFor={`body_${i}`}>Body</label>
                  <textarea id={`body_${i}`} name={`body_${i}`} defaultValue={t.body} rows={i === 0 ? 16 : 9} className="input font-mono text-[13px] leading-relaxed" required={i === 0} />
                </div>
              </div>
            </Panel>
          ))}
          <SubmitButton pendingText="Saving…">Save templates</SubmitButton>
        </form>

        <div className="space-y-6">
          <Panel title="Variables">
            <ul className="space-y-2 text-sm">
              {TEMPLATE_VARS.map((v) => (
                <li key={v.key} className="flex gap-3">
                  <code className="shrink-0 text-gold-light">{`{{${v.key}}}`}</code>
                  <span className="text-ivory-muted">{v.help}</span>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Preview" action={<span className="text-xs text-ivory-faint">sample lead: {SAMPLE_LEAD.brand}</span>}>
            <div className="space-y-4">
              {s.templates.map((_, i) => {
                const r = renderStep(s.templates, i, SAMPLE_LEAD, ctx);
                return (
                  <div key={i} className="rounded-xl border border-hair bg-ink-900 p-4">
                    <div className="text-[11px] uppercase tracking-[0.14em] text-ivory-faint">{NAMES[i]}</div>
                    <div className="mt-2 text-sm font-semibold">{r.subject}</div>
                    <pre className="mt-2 whitespace-pre-wrap font-sans text-[13px] leading-relaxed text-ivory/80">{r.body}</pre>
                  </div>
                );
              })}
            </div>
          </Panel>

          <Panel title="What makes cold emails work">
            <ul className="list-disc space-y-2 pl-5 text-sm text-ivory-muted">
              <li>Under 120 words. Plain text, no images or attachments.</li>
              <li>The first line is about <em>them</em> (the personal note), not you.</li>
              <li>One clear, low-effort ask: a short call, or “want me to send the ideas?”</li>
              <li>Offer something free and specific (a mini audit, 3 ideas, a Loom video).</li>
              <li>Always give an easy way out. It protects your sender reputation.</li>
            </ul>
          </Panel>
        </div>
      </div>
    </>
  );
}
