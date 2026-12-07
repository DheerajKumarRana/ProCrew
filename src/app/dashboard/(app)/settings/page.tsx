import { env, imapConfigured, smtpConfigured } from "@/lib/env";
import { getSettings } from "@/lib/outreach/settings";
import { saveSettingsAction, testConnectionAction } from "../../actions";
import { Flash, PageHead, Panel } from "@/components/dash/ui";
import { SubmitButton } from "@/components/dash/submit-button";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ ok?: string; err?: string }> }) {
  const flash = await searchParams;
  const s = getSettings();

  return (
    <>
      <PageHead title="Settings" desc="Sending limits, schedule and your email connection." />
      <Flash ok={flash.ok} err={flash.err} />

      <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <form action={saveSettingsAction} className="space-y-6">
          <Panel title="Sending limits">
            <div className="grid gap-4 sm:grid-cols-3">
              <Num name="dailyLimit" label="Emails per day" value={s.dailyLimit} min={1} max={200} hint="Start at 15–20; raise slowly." />
              <Num name="gapMinMinutes" label="Min gap (minutes)" value={s.gapMinMinutes} min={2} max={120} />
              <Num name="gapMaxMinutes" label="Max gap (minutes)" value={s.gapMaxMinutes} min={2} max={240} hint="Random gap between emails." />
            </div>
          </Panel>

          <Panel title="Sending window">
            <div className="grid gap-4 sm:grid-cols-3">
              <Num name="windowStartHour" label="From hour (0–23)" value={s.windowStartHour} min={0} max={23} />
              <Num name="windowEndHour" label="Until hour (1–24)" value={s.windowEndHour} min={1} max={24} />
              <div>
                <label className="label" htmlFor="timezone">Time zone</label>
                <input id="timezone" name="timezone" defaultValue={s.timezone} className="input" list="tz" />
                <datalist id="tz">
                  {["Asia/Kolkata", "Asia/Dubai", "Europe/London", "Europe/Berlin", "America/New_York", "America/Los_Angeles", "Australia/Sydney"].map((z) => (
                    <option key={z} value={z} />
                  ))}
                </datalist>
              </div>
            </div>
            <fieldset className="mt-5">
              <legend className="label">Days</legend>
              <div className="flex flex-wrap gap-2">
                {WEEKDAYS.map((d, i) => (
                  <label key={d} className="flex cursor-pointer items-center gap-2 rounded-full border border-hair px-3 py-1.5 text-sm has-[:checked]:border-gold/50 has-[:checked]:bg-gold/10 has-[:checked]:text-gold-light">
                    <input type="checkbox" name="workdays" value={i} defaultChecked={s.workdays.includes(i)} className="sr-only" />
                    {d}
                  </label>
                ))}
              </div>
            </fieldset>
            <p className="mt-4 text-xs text-ivory-faint">
              Tip: match the time zone to the brands you&apos;re emailing. Emails sent during their morning get read first.
            </p>
          </Panel>

          <Panel title="Follow-ups & inbox">
            <div className="grid gap-4 sm:grid-cols-3">
              <Num name="followUp1" label="Days until follow-up 1" value={s.followUpDays[0] ?? 3} min={1} max={30} />
              <Num name="followUp2" label="Days until follow-up 2" value={s.followUpDays[1] ?? 5} min={1} max={30} />
              <Num name="inboxIntervalMinutes" label="Check replies every (min)" value={s.inboxIntervalMinutes} min={2} max={240} />
            </div>
            <div className="mt-4">
              <label className="label" htmlFor="portfolioUrl">Portfolio link used in emails</label>
              <input id="portfolioUrl" name="portfolioUrl" defaultValue={s.portfolioUrl} className="input" />
            </div>
          </Panel>

          <SubmitButton pendingText="Saving…">Save settings</SubmitButton>
        </form>

        <div className="space-y-6">
          <Panel title="Email connection">
            <dl className="space-y-3 text-sm">
              <Row label="Sending (SMTP)" ok={smtpConfigured()} value={smtpConfigured() ? `${env.smtp.user} via ${env.smtp.host}` : "not set"} />
              <Row label="Reply tracking (IMAP)" ok={imapConfigured()} value={imapConfigured() ? env.imap.host : "not set"} />
              <Row label="Sender name" ok value={env.senderName} />
            </dl>
            <form action={testConnectionAction} className="mt-5">
              <SubmitButton variant="ghost" pendingText="Testing…">Test connection</SubmitButton>
            </form>
            <p className="mt-4 text-xs leading-relaxed text-ivory-faint">
              These come from <code>.env.local</code>. Change them there and restart the server.
            </p>
          </Panel>

          <Panel title="Stay out of spam">
            <ul className="list-disc space-y-2 pl-5 text-sm text-ivory-muted">
              <li>New Gmail account? Send 10/day for the first week, then add ~5/day each week.</li>
              <li>Keep bounces under 3%. Verify emails before importing.</li>
              <li>Use a Google Workspace address on your own domain once you can; it looks more professional and delivers better.</li>
              <li>Never buy email lists. Email only businesses where your offer is genuinely relevant.</li>
            </ul>
          </Panel>
        </div>
      </div>
    </>
  );
}

function Num({ name, label, value, min, max, hint }: { name: string; label: string; value: number; min: number; max: number; hint?: string }) {
  return (
    <div>
      <label className="label" htmlFor={name}>{label}</label>
      <input id={name} name={name} type="number" defaultValue={value} min={min} max={max} className="input" />
      {hint && <p className="mt-1.5 text-xs text-ivory-faint">{hint}</p>}
    </div>
  );
}

function Row({ label, value, ok }: { label: string; value: string; ok: boolean }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="text-ivory-muted">{label}</dt>
      <dd className={`text-right ${ok ? "text-ivory" : "text-bad"}`}>{ok ? "✓ " : "✗ "}{value}</dd>
    </div>
  );
}
