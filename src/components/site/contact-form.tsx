"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";
import { profile } from "@/content/profile";

const services = [
  "Social media management",
  "Marketing & ads",
  "Website / Shopify store",
  "SEO",
  "Website + marketing",
  "Something else",
];
const budgets = ["Under ₹25,000", "₹25,000 – ₹75,000", "₹75,000 – ₹2,00,000", "₹2,00,000+", "Not sure yet"];

/** Fired (on window) when a visitor picks a plan, to pre-fill this form. */
export const PLAN_EVENT = "procrew:plan";
export type PlanDetail = { service: string; message: string };

type State = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

export function ContactForm() {
  const [state, setState] = useState<State>({ kind: "idle" });
  const serviceRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  // A chosen plan sets the service and starts the message, unless the
  // visitor has already written their own.
  useEffect(() => {
    const onPlan = (e: Event) => {
      const d = (e as CustomEvent<PlanDetail>).detail;
      if (serviceRef.current && services.includes(d.service)) serviceRef.current.value = d.service;
      const m = messageRef.current;
      if (m && (!m.value.trim() || m.value === m.dataset.prefilled)) {
        m.value = d.message;
        m.dataset.prefilled = d.message;
      }
    };
    window.addEventListener(PLAN_EVENT, onPlan);
    return () => window.removeEventListener(PLAN_EVENT, onPlan);
  }, [state.kind]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Something went wrong.");
      form.reset();
      setState({ kind: "sent" });
    } catch (err) {
      setState({ kind: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  if (state.kind === "sent") {
    return (
      <div className="flex flex-col items-start gap-4 rounded-2xl bg-canvas p-8 md:p-10">
        <CircleCheck className="text-brand" size={36} />
        <h3 className="text-2xl font-normal">Thanks, message received.</h3>
        <p className="text-text-muted">
          I&apos;ll reply within 24 hours with next steps. If it&apos;s urgent, message me on{" "}
          <a className="text-brand underline-offset-4 hover:underline" href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          .
        </p>
        <button className="pill mt-2 border border-line bg-white text-text" onClick={() => setState({ kind: "idle" })}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2">
      {/* Honeypot: real visitors never see or fill this. */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div>
        <label className="field-label" htmlFor="name">Your name</label>
        <input id="name" name="name" required minLength={2} className="field" placeholder="Your full name" />
      </div>
      <div>
        <label className="field-label" htmlFor="email">Work email</label>
        <input id="email" name="email" type="email" required className="field" placeholder="jane@brand.com" />
      </div>
      <div className="md:col-span-2">
        <label className="field-label" htmlFor="website">Brand / website</label>
        <input id="website" name="website" className="field" placeholder="brand.com" />
      </div>
      <div>
        <label className="field-label" htmlFor="service">What do you need?</label>
        <select ref={serviceRef} id="service" name="service" className="field" defaultValue={services[0]}>
          {services.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="field-label" htmlFor="budget">Budget</label>
        <select id="budget" name="budget" className="field" defaultValue="Not sure yet">
          {budgets.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </div>
      <div className="md:col-span-2">
        <label className="field-label" htmlFor="message">Project details</label>
        <textarea
          ref={messageRef}
          id="message"
          name="message"
          required
          minLength={10}
          rows={5}
          className="field resize-y"
          placeholder="Tell us about your brand and what you need."
        />
      </div>

      <div className="flex flex-col gap-4 md:col-span-2 md:flex-row md:items-center md:justify-between">
        <p className="text-xs text-text-faint">We reply within 24 hours. Your details are never shared.</p>
        <button type="submit" className="pill-accent gap-2 disabled:opacity-60" disabled={state.kind === "sending"}>
          {state.kind === "sending" ? "Sending…" : "Send enquiry"}
          <ArrowRight size={16} />
        </button>
      </div>

      {state.kind === "error" && (
        <p role="alert" className="text-sm text-red-600 md:col-span-2">
          {state.message} You can also email me directly at{" "}
          <a className="underline" href={`mailto:${profile.email}`}>{profile.email}</a>.
        </p>
      )}
    </form>
  );
}
