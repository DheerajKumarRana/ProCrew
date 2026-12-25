"use client";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, Check, CloudUpload, FileText, LoaderCircle, Send, X } from "lucide-react";
import { profile } from "@/content/profile";
import {
  FILE_MAX_BYTES,
  OTHER,
  fileOk,
  getRole,
  linkKey,
  isAnswered,
  otherKey,
  roleSteps,
  validate,
  visibleQuestions,
  type Answers,
  type Question,
  type Step,
} from "@/content/careers";
import { cn } from "@/lib/utils";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };
type Errors = Record<string, string>;
type SetAnswer = (key: string, value: string | string[], questionId?: string) => void;
type Attached = { name: string; type: string; size: number; data: string };
type SetFile = (questionId: string, file: Attached | null) => void;

const mb = (bytes: number) => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`);

export function ApplicationForm({ slug }: { slug: string }) {
  const role = getRole(slug)!;
  const steps = useMemo(() => roleSteps(role), [role]);
  const draftKey = `snapp-apply:${slug}`;

  const [answers, setAnswers] = useState<Answers>({});
  const [files, setFiles] = useState<Record<string, Attached>>({});
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [errors, setErrors] = useState<Errors>({});
  const [shake, setShake] = useState(0);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [restored, setRestored] = useState(false);
  const ready = useRef(false);
  const topRef = useRef<HTMLDivElement>(null);
  const honeypot = useRef<HTMLInputElement>(null);

  // Pick up where the visitor left off on this device.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(draftKey) || "null") as { answers?: Answers; step?: number } | null;
      if (saved?.answers && Object.keys(saved.answers).length) {
        const restoredAnswers = { ...saved.answers };
        for (const q of steps.flatMap((s) => s.questions)) if (q.type === "file") delete restoredAnswers[q.id];
        setAnswers(restoredAnswers);
        setStep(Math.min(Math.max(0, saved.step ?? 0), steps.length - 1));
        setRestored(true);
      }
    } catch {
      /* private mode or bad JSON: start fresh */
    }
    ready.current = true;
  }, [draftKey, steps]);

  useEffect(() => {
    if (!ready.current || status.kind === "sent") return;
    try {
      localStorage.setItem(draftKey, JSON.stringify({ answers, step }));
    } catch {
      /* storage full or blocked: the form still works */
    }
  }, [answers, step, draftKey, status.kind]);

  // Progress counts the required questions, so 100% means ready to submit.
  const required = steps.flatMap((s) => visibleQuestions(s, answers)).filter((q) => q.required);
  const answered = required.filter((q) => isAnswered(q, answers)).length;
  const pct = required.length ? Math.round((answered / required.length) * 100) : 0;
  const left = required.length - answered;
  const stepValid = steps.map((s) => visibleQuestions(s, answers).every((q) => validate(q, answers) === null));

  const set: SetAnswer = (key, value, questionId = key) => {
    setAnswers((a) => ({ ...a, [key]: value }));
    setErrors((e) => {
      if (!e[questionId]) return e;
      const next = { ...e };
      delete next[questionId];
      return next;
    });
  };

  const setFile: SetFile = (id, file) => {
    setFiles((f) => {
      const next = { ...f };
      if (file) next[id] = file;
      else delete next[id];
      return next;
    });
    set(id, file ? file.name : "");
  };

  const errorsFor = (i: number) => {
    const out: Errors = {};
    for (const q of visibleQuestions(steps[i], answers)) {
      const msg = validate(q, answers);
      if (msg) out[q.id] = msg;
    }
    return out;
  };

  const scrollToTop = () => setTimeout(() => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 30);

  /** Shows a step's errors, shakes the fields and moves focus to the first one. */
  const flag = (i: number, errs: Errors) => {
    if (i !== step) {
      setDir(i < step ? -1 : 1);
      setStep(i);
    }
    setErrors(errs);
    setShake((n) => n + 1);
    setTimeout(() => {
      const el = document.getElementById(`q-${Object.keys(errs)[0]}`);
      el?.focus({ preventScroll: true });
      el?.closest("[data-q]")?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 80);
  };

  const goTo = (target: number) => {
    if (target === step || status.kind === "sending") return;
    // Moving forward checks every step on the way.
    for (let i = step; i < target; i++) {
      const errs = errorsFor(i);
      if (Object.keys(errs).length) return flag(i, errs);
    }
    setErrors({});
    setDir(target > step ? 1 : -1);
    setStep(target);
    scrollToTop();
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step < steps.length - 1) return goTo(step + 1);
    for (let i = 0; i < steps.length; i++) {
      const errs = errorsFor(i);
      if (Object.keys(errs).length) return flag(i, errs);
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/careers", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          role: slug,
          answers,
          files: Object.fromEntries(Object.entries(files).map(([id, f]) => [id, { name: f.name, type: f.type, data: f.data }])),
          company: honeypot.current?.value || "",
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Something went wrong.");
      try {
        localStorage.removeItem(draftKey);
      } catch {}
      setStatus({ kind: "sent" });
      scrollToTop();
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  if (status.kind === "sent") {
    const first = String(answers.name || "").trim().split(/\s+/)[0];
    return (
      <div ref={topRef} className="scroll-mt-28">
        <Success first={first} roleTitle={role.title} />
      </div>
    );
  }

  const current = steps[step];
  const questions = visibleQuestions(current, answers);
  const last = step === steps.length - 1;
  const sending = status.kind === "sending";

  return (
    <div ref={topRef} className="scroll-mt-24 sm:scroll-mt-28">
      <Progress steps={steps} step={step} pct={pct} left={left} valid={stepValid} onJump={goTo} />

      <form onSubmit={onSubmit} noValidate className="mt-6 sm:mt-8">
        {/* Honeypot: real visitors never see or fill this. */}
        <input ref={honeypot} type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

        {restored && step === 0 && (
          <p className="field-in mb-5 flex items-center gap-2 rounded-xl bg-brand-soft px-4 py-2.5 text-xs text-text sm:text-[13px]">
            <Check size={14} className="text-brand" strokeWidth={3} /> Welcome back! We kept the answers you started.
          </p>
        )}

        <div key={step} data-dir={dir} className="step-in">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand sm:text-xs">
            Step {step + 1} of {steps.length}
          </p>
          <h2 className="h-section mt-2">{current.title}</h2>
          <p className="lead mt-2">{current.intro}</p>

          <div className="mt-6 grid gap-x-4 gap-y-6 sm:mt-8 sm:gap-y-7 md:grid-cols-2">
            {questions.map((q, i) => (
              <Field key={q.id} q={q} index={i} answers={answers} file={files[q.id]} error={errors[q.id]} shake={shake} onChange={set} onFile={setFile} />
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-3 border-t border-line pt-6 sm:mt-10">
          {step > 0 ? (
            <button type="button" onClick={() => goTo(step - 1)} className="pill gap-2 border border-line bg-white text-text hover:border-text/30">
              <ArrowLeft size={16} /> Back
            </button>
          ) : (
            <span className="hidden text-xs text-text-faint sm:block">Your progress saves on this device.</span>
          )}
          <button type="submit" disabled={sending} className="pill-accent group ml-auto gap-2 disabled:opacity-60">
            {sending ? (
              <>
                Sending <LoaderCircle size={16} className="animate-spin" />
              </>
            ) : last ? (
              <>
                Submit application <Send size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </>
            ) : (
              <>
                Next: {steps[step + 1].title} <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </>
            )}
          </button>
        </div>

        {status.kind === "error" && (
          <p role="alert" className="field-in mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
            {status.message} You can also send your details to{" "}
            <a className="underline" href={`mailto:${profile.email}`}>{profile.email}</a>.
          </p>
        )}
      </form>
    </div>
  );
}

/* ───────────── Sticky progress bar ───────────── */

function Progress({
  steps,
  step,
  pct,
  left,
  valid,
  onJump,
}: {
  steps: Step[];
  step: number;
  pct: number;
  left: number;
  valid: boolean[];
  onJump: (i: number) => void;
}) {
  return (
    // Sits just under the fixed site header while the form scrolls.
    <div className="sticky top-[76px] z-30 sm:top-[84px]">
      <div className="rounded-2xl border border-line bg-white/90 p-2.5 shadow-[0_12px_32px_-16px_rgba(26,20,16,0.28)] backdrop-blur-md sm:p-3.5">
        <div className="flex items-center justify-between gap-2">
          <p className="min-w-0 truncate text-xs text-text-muted sm:hidden">
            <span className="font-semibold text-text">Step {step + 1} of {steps.length}</span> · {steps[step].title}
          </p>
          <ol className="hidden min-w-0 items-center gap-1.5 sm:flex">
            {steps.map((s, i) => {
              const done = valid[i] && i !== step;
              const now = i === step;
              return (
                <li key={s.id} className="flex items-center gap-1 sm:gap-1.5">
                  <button
                    type="button"
                    onClick={() => onJump(i)}
                    aria-current={now ? "step" : undefined}
                    aria-label={`Step ${i + 1}: ${s.title}${done ? " (done)" : ""}`}
                    className={cn(
                      "flex items-center gap-2 rounded-full py-1 pl-1 text-xs transition-all duration-300 sm:text-[13px]",
                      now ? "bg-brand-soft pr-3 text-text" : "pr-1 text-text-muted hover:text-text sm:pr-2.5"
                    )}
                  >
                    <span
                      className={cn(
                        "grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-semibold transition-all duration-300",
                        done ? "bg-brand text-white" : now ? "bg-accent text-white" : "bg-canvas text-text-muted"
                      )}
                    >
                      {done ? <Check size={13} strokeWidth={3} className="tick-pop" /> : i + 1}
                    </span>
                    <span className={cn("whitespace-nowrap", now ? "inline" : "hidden md:inline")}>{s.title}</span>
                  </button>
                  {i < steps.length - 1 && <span aria-hidden className={cn("h-px w-6 transition-colors duration-500", i < step ? "bg-brand" : "bg-line")} />}
                </li>
              );
            })}
          </ol>
          <p className="shrink-0 text-right text-[11px] text-text-muted sm:text-xs" aria-live="polite">
            <span className="text-sm font-semibold tabular-nums text-text sm:text-base">{pct}%</span>
            <span className="ml-1.5 hidden sm:inline">{left === 0 ? "· Ready to submit" : `· ${left} required left`}</span>
            <span className="ml-1 sm:hidden">{left === 0 ? "· ready" : `· ${left} left`}</span>
          </p>
        </div>
        <div
          className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-canvas sm:mt-3"
          role="progressbar"
          aria-label="Application progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
        >
          <div className="progress-fill h-full rounded-full" style={{ width: `${Math.max(pct, 2)}%` }} />
        </div>
        <div className="mt-2 flex gap-1.5 sm:hidden" aria-hidden>
          {steps.map((s, i) => (
            <button
              key={s.id}
              type="button"
              tabIndex={-1}
              onClick={() => onJump(i)}
              className={cn(
                "flex-1 truncate rounded-full py-1 text-[10px] transition-colors duration-300",
                i === step ? "bg-accent text-white" : valid[i] ? "bg-brand-soft text-brand" : "bg-canvas text-text-faint"
              )}
            >
              {valid[i] && i !== step ? "✓ " : `${i + 1}. `}
              {s.title}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ───────────── Questions ───────────── */

const autoComplete: Partial<Record<string, string>> = { name: "name", email: "email", phone: "tel", dob: "bday" };

function Field({
  q,
  index,
  answers,
  file,
  error,
  shake,
  onChange,
  onFile,
}: {
  q: Question;
  index: number;
  answers: Answers;
  file?: Attached;
  error?: string;
  shake: number;
  onChange: SetAnswer;
  onFile: SetFile;
}) {
  const choice = q.type === "multi" || q.type === "single" || q.type === "file";
  const hintId = `h-${q.id}`;
  const errId = `e-${q.id}`;
  const describedBy = [q.hint && hintId, error && errId].filter(Boolean).join(" ") || undefined;
  const value = typeof answers[q.id] === "string" ? (answers[q.id] as string) : "";
  const bad = error ? "border-red-400 focus:border-red-500 focus:ring-red-500/10" : "";

  return (
    <div data-q style={{ "--i": index } as CSSProperties} className={cn("q-in", !q.half && "md:col-span-2")}>
      {/* Swapping between two identical keyframes restarts the shake on every failed attempt. */}
      <div className={cn(error && (shake % 2 ? "shake-a" : "shake-b"))}>
        <label id={`l-${q.id}`} htmlFor={choice ? undefined : `q-${q.id}`} className="mb-2 block text-[13px] font-medium leading-snug text-text sm:text-sm">
          {q.label}
          {q.required ? <span className="text-brand"> *</span> : <span className="ml-1.5 text-xs font-normal text-text-faint">(optional)</span>}
        </label>

        {q.type === "file" ? (
          <FileDrop q={q} answers={answers} file={file} error={error} describedBy={describedBy} onChange={onChange} onFile={onFile} />
        ) : choice ? (
          <Choices q={q} answers={answers} error={error} describedBy={describedBy} onChange={onChange} />
        ) : q.type === "textarea" ? (
          <div className="relative">
            <textarea
              id={`q-${q.id}`}
              value={value}
              onChange={(e) => onChange(q.id, e.target.value)}
              rows={3}
              maxLength={q.maxLength}
              placeholder={q.placeholder}
              aria-invalid={Boolean(error)}
              aria-describedby={describedBy}
              className={cn("field min-h-[96px] resize-y pb-7", bad)}
            />
            {q.maxLength && (
              <span className={cn("pointer-events-none absolute bottom-2.5 right-3.5 text-[11px] tabular-nums", value.length > q.maxLength * 0.9 ? "text-brand" : "text-text-faint")}>
                {value.length}/{q.maxLength}
              </span>
            )}
          </div>
        ) : (
          <input
            id={`q-${q.id}`}
            type={q.type === "url" ? "text" : q.type}
            inputMode={q.type === "url" ? "url" : q.type === "tel" ? "tel" : undefined}
            autoComplete={autoComplete[q.id] ?? (q.type === "url" ? "url" : "off")}
            value={value}
            onChange={(e) => onChange(q.id, e.target.value)}
            max={q.type === "date" ? new Date().toISOString().slice(0, 10) : undefined}
            maxLength={q.maxLength}
            placeholder={q.placeholder}
            aria-invalid={Boolean(error)}
            aria-describedby={describedBy}
            className={cn("field", q.type === "date" && !value && "text-text-faint", bad)}
          />
        )}

        {q.hint && (
          <p id={hintId} className="mt-1.5 text-xs leading-relaxed text-text-faint">
            {q.hint}
          </p>
        )}
        {error && (
          <p id={errId} className="field-in mt-1.5 text-xs font-medium text-red-600">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

function Choices({
  q,
  answers,
  error,
  describedBy,
  onChange,
}: {
  q: Question;
  answers: Answers;
  error?: string;
  describedBy?: string;
  onChange: SetAnswer;
}) {
  const multi = q.type === "multi";
  const raw = answers[q.id];
  const picked = multi ? (Array.isArray(raw) ? raw : []) : typeof raw === "string" && raw ? [raw] : [];
  const other = typeof answers[otherKey(q.id)] === "string" ? (answers[otherKey(q.id)] as string) : "";

  const toggle = (opt: string) => {
    if (multi) onChange(q.id, picked.includes(opt) ? picked.filter((v) => v !== opt) : [...picked, opt]);
    else onChange(q.id, picked[0] === opt && !q.required ? "" : opt);
  };

  return (
    <>
      <div role={multi ? "group" : "radiogroup"} aria-labelledby={`l-${q.id}`} aria-describedby={describedBy} className="flex flex-wrap gap-2">
        {q.options!.map((opt, i) => {
          const on = picked.includes(opt);
          return (
            <button
              key={opt}
              id={i === 0 ? `q-${q.id}` : undefined}
              type="button"
              role={multi ? "checkbox" : "radio"}
              aria-checked={on}
              onClick={() => toggle(opt)}
              className={cn("chip", on && "chip-on", error && !on && "border-red-300")}
            >
              <span className={cn("chip-tick", !multi && "rounded-full")}>
                {on && <Check size={12} strokeWidth={3.2} />}
              </span>
              {opt}
            </button>
          );
        })}
      </div>
      {q.other && picked.includes(OTHER) && (
        <input
          autoFocus
          value={other}
          onChange={(e) => onChange(otherKey(q.id), e.target.value, q.id)}
          maxLength={120}
          placeholder={multi ? "Which ones? e.g. Filmora, Lightroom" : "Tell us where"}
          aria-label={`${q.label}: other`}
          className="field field-in mt-3 sm:max-w-md"
        />
      )}
    </>
  );
}

/** Drag-and-drop (or tap to browse) resume upload, with a link as the fallback. */
function FileDrop({
  q,
  answers,
  file,
  error,
  describedBy,
  onChange,
  onFile,
}: {
  q: Question;
  answers: Answers;
  file?: Attached;
  error?: string;
  describedBy?: string;
  onChange: SetAnswer;
  onFile: SetFile;
}) {
  const link = typeof answers[linkKey(q.id)] === "string" ? (answers[linkKey(q.id)] as string) : "";
  const [drag, setDrag] = useState(false);
  const [problem, setProblem] = useState("");
  const [showLink, setShowLink] = useState(Boolean(link));

  const pick = (f?: File | null) => {
    setProblem("");
    if (!f) return;
    if (!fileOk(f.name)) return setProblem("Please upload a PDF or Word file.");
    if (f.size > FILE_MAX_BYTES) {
      setShowLink(true);
      return setProblem(`That file is ${mb(f.size)}. Keep it under 2 MB, or paste a Drive link below.`);
    }
    const reader = new FileReader();
    reader.onload = () => onFile(q.id, { name: f.name, type: f.type, size: f.size, data: String(reader.result).split(",")[1] || "" });
    reader.onerror = () => setProblem("Couldn't read that file. Try another one.");
    reader.readAsDataURL(f);
  };

  if (file) {
    return (
      <div className="field-in flex items-center gap-3 rounded-2xl border border-brand/40 bg-brand-soft p-3 sm:gap-4 sm:p-4">
        <span className="tick-pop grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand text-white shadow-[0_8px_20px_-10px_rgba(255,102,0,0.8)]">
          <FileText size={20} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-text">{file.name}</p>
          <p className="mt-0.5 flex items-center gap-1 text-xs text-text-muted">
            {mb(file.size)} · <Check size={12} strokeWidth={3} className="text-brand" /> Attached
          </p>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-white">
            <div className="upload-fill h-full rounded-full bg-brand" />
          </div>
        </div>
        <button
          type="button"
          onClick={() => onFile(q.id, null)}
          aria-label={`Remove ${file.name}`}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-text-muted transition hover:bg-white hover:text-text"
        >
          <X size={16} />
        </button>
      </div>
    );
  }

  return (
    <>
      <label
        htmlFor={`q-${q.id}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          pick(e.dataTransfer.files?.[0]);
        }}
        className={cn(
          "group flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-4 py-6 text-center transition-all duration-300 sm:py-8",
          drag ? "scale-[1.01] border-brand bg-brand-soft" : "border-line bg-[#FBF7F3] hover:border-brand/50 hover:bg-brand-soft/60",
          (error || problem) && !drag && "border-red-300"
        )}
      >
        <span
          className={cn(
            "grid h-12 w-12 place-items-center rounded-2xl bg-white text-brand shadow-sm transition-transform duration-300 group-hover:-translate-y-1",
            drag && "-translate-y-1 scale-110"
          )}
        >
          <CloudUpload size={22} />
        </span>
        <span className="text-[13px] font-medium text-text sm:text-sm">
          {drag ? (
            "Drop it here"
          ) : (
            <>
              <span className="hidden sm:inline">Drag your resume here, or </span>
              <span className="text-brand underline underline-offset-4">
                <span className="sm:hidden">Tap to upload your resume</span>
                <span className="hidden sm:inline">browse</span>
              </span>
            </>
          )}
        </span>
        <span className="text-xs text-text-faint">PDF, DOC or DOCX · up to 2 MB</span>
        <input
          id={`q-${q.id}`}
          type="file"
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          aria-describedby={describedBy}
          className="sr-only"
          onChange={(e) => {
            pick(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
      </label>
      {problem && <p className="field-in mt-1.5 text-xs font-medium text-red-600">{problem}</p>}

      {showLink ? (
        <div className="field-in mt-3">
          <input
            inputMode="url"
            value={link}
            onChange={(e) => onChange(linkKey(q.id), e.target.value, q.id)}
            placeholder="drive.google.com/file/…"
            aria-label="Resume link"
            className="field"
          />
          <p className="mt-1.5 text-xs text-text-faint">Set sharing to “Anyone with the link” so we can open it.</p>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setShowLink(true)}
          className="mt-2.5 text-xs font-medium text-text-muted underline-offset-4 transition-colors hover:text-brand hover:underline"
        >
          Or paste a Google Drive link instead
        </button>
      )}
    </>
  );
}

/* ───────────── Done ───────────── */

function Success({ first, roleTitle }: { first: string; roleTitle: string }) {
  return (
    <div className="success-in flex flex-col items-center rounded-3xl bg-[#FBF7F3] px-6 py-12 text-center sm:px-10 sm:py-16">
      <svg viewBox="0 0 52 52" className="check-draw h-16 w-16 text-brand sm:h-20 sm:w-20" aria-hidden>
        <circle cx="26" cy="26" r="24" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <path d="M15 27l7 7 15-15" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <h2 className="h-section mt-6">Application sent{first ? `, ${first}` : ""}!</h2>
      <p className="lead mx-auto mt-3 max-w-md">
        {`Thanks for applying for the ${roleTitle} role. Our team will review it, and if it's a good fit we'll reach out on WhatsApp or email.`}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href="/careers" className="pill-accent gap-2">
          See other roles <ArrowRight size={16} />
        </a>
        <a href="/" className="pill border border-line bg-white text-text hover:border-text/30">
          Back to home
        </a>
      </div>
    </div>
  );
}
