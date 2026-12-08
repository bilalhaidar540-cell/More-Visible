"use client";

/**
 * Professional contact / lead form with full client-side validation.
 *
 * Submits to /api/contact — a demo endpoint that validates payloads.
 * IMPORTANT: no message is actually delivered until a real backend
 * (email service / CRM) is configured. The UI states this clearly.
 */
import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2, Send, ShieldCheck, AlertCircle } from "lucide-react";
import { serviceCategories } from "@/data/services";
import { siteConfig } from "@/data/site-config";

interface FormState {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
  consent: boolean;
}

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  budget: "",
  message: "",
  consent: false,
};

const budgets = [
  "Under $1,000 / month",
  "$1,000 – $3,000 / month",
  "$3,000 – $8,000 / month",
  "$8,000 – $20,000 / month",
  "$20,000+ / month",
  "Project-based",
];

type Errors = Partial<Record<keyof FormState, string>>;

function validate(state: FormState): Errors {
  const errors: Errors = {};
  if (state.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (state.phone.trim() && !/^[+\d][\d\s\-()]{6,}$/.test(state.phone.trim()))
    errors.phone = "Please enter a valid phone number.";
  if (!state.service) errors.service = "Please choose the service you need.";
  if (state.message.trim().length < 12) errors.message = "Please tell us a little about your project (12+ characters).";
  if (!state.consent) errors.consent = "Please accept the privacy policy to continue.";
  return errors;
}

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validation = validate(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setStatus("submitting");
    setServerMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { ok: boolean; message: string };
      if (!res.ok) throw new Error(data.message || "Something went wrong.");
      setStatus("success");
      setServerMessage(data.message);
      setForm(initialState);
    } catch (err) {
      setStatus("error");
      setServerMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

  const inputCls = (key: keyof FormState) =>
    `w-full rounded-[6px] border px-4 py-3.5 text-[15px] text-fg placeholder:text-fg/35 outline-none transition-all duration-300 focus:border-brand-red-dark focus:ring-4 focus:ring-brand-red/20 ${
      errors[key] ? "border-brand-red bg-brand-red/5" : "border-line bg-card"
    }`;

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-fg/60">
            Name <span className="text-brand-red-dark">*</span>
          </label>
          <input
            id="cf-name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            className={inputCls("name")}
            aria-invalid={Boolean(errors.name)}
          />
          <FieldError message={errors.name} />
        </div>
        <div>
          <label htmlFor="cf-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-fg/60">
            Email <span className="text-brand-red-dark">*</span>
          </label>
          <input
            id="cf-email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            className={inputCls("email")}
            aria-invalid={Boolean(errors.email)}
          />
          <FieldError message={errors.email} />
        </div>
        <div>
          <label htmlFor="cf-phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-fg/60">
            Phone
          </label>
          <input
            id="cf-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+1 555 000 0000"
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
            className={inputCls("phone")}
            aria-invalid={Boolean(errors.phone)}
          />
          <FieldError message={errors.phone} />
        </div>
        <div>
          <label htmlFor="cf-company" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-fg/60">
            Company
          </label>
          <input
            id="cf-company"
            type="text"
            autoComplete="organization"
            placeholder="Your company"
            value={form.company}
            onChange={(e) => set("company", e.target.value)}
            className={inputCls("company")}
          />
        </div>
        <div>
          <label htmlFor="cf-service" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-fg/60">
            Required Service <span className="text-brand-red-dark">*</span>
          </label>
          <select
            id="cf-service"
            value={form.service}
            onChange={(e) => set("service", e.target.value)}
            className={`${inputCls("service")} appearance-none`}
            aria-invalid={Boolean(errors.service)}
          >
            <option value="">Select a service…</option>
            {serviceCategories.map((cat) => (
              <optgroup key={cat.slug} label={cat.title}>
                {(cat.services ?? cat.subCategories?.flatMap((sc) => sc.services) ?? []).map((s) => (
                  <option key={s.slug} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </optgroup>
            ))}
            <option value="Not sure yet">Not sure yet</option>
          </select>
          <FieldError message={errors.service} />
        </div>
        <div>
          <label htmlFor="cf-budget" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-fg/60">
            Project Budget
          </label>
          <select
            id="cf-budget"
            value={form.budget}
            onChange={(e) => set("budget", e.target.value)}
            className={`${inputCls("budget")} appearance-none`}
          >
            <option value="">Select a range…</option>
            {budgets.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="cf-message" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-fg/60">
          Message <span className="text-brand-red-dark">*</span>
        </label>
        <textarea
          id="cf-message"
          rows={compact ? 4 : 5}
          placeholder="Tell us about your goals, current challenges and timeline…"
          value={form.message}
          onChange={(e) => set("message", e.target.value)}
          className={`${inputCls("message")} resize-none`}
          aria-invalid={Boolean(errors.message)}
        />
        <FieldError message={errors.message} />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => set("consent", e.target.checked)}
            className="mt-0.5 h-4.5 w-4.5 rounded border-line accent-[#E32636]"
            aria-invalid={Boolean(errors.consent)}
          />
          <span className="text-xs leading-relaxed text-fg/60">
            I agree with the terms of the{" "}
            <a href="/privacy-policy" className="font-semibold text-brand-red-dark underline underline-offset-2">
              Privacy Policy
            </a>
            . Your information is 100% secure and confidential.
          </span>
        </label>
        <FieldError message={errors.consent} />
      </div>

      {/* honest status messaging */}
      <div className="flex items-start gap-2.5 rounded-[6px] border border-brand-red-dark/25 bg-brand-red/8 px-4 py-3">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-red-dark" />
        <p className="text-xs leading-relaxed text-fg/60">
          {siteConfig.formDemoMode ? (
            <>
              <strong className="text-fg/80">Demo form:</strong> your message is validated
              and sent to the local demo endpoint only. Configure the API route with your email
              or CRM provider to begin receiving real submissions.
            </>
          ) : (
            <>Your details are encrypted in transit and never shared with third parties.</>
          )}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="group/submit relative inline-flex items-center gap-2.5 overflow-hidden rounded-[6px] bg-brand-red px-8 py-4 text-[15px] font-bold text-white transition-all duration-300 hover:-translate-y-1 disabled:opacity-60"
        >
          <span
            aria-hidden
            className="absolute inset-0 translate-y-full rounded-[6px] bg-brand-red-dark transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/submit:translate-y-0"
          />
          <span className="relative z-10 flex items-center gap-2.5 transition-colors duration-300 group-hover/submit:text-white">
            {status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending…
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Submit Enquiry
              </>
            )}
          </span>
        </button>

        <AnimatePresence>
          {(status === "success" || status === "error") && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              role="status"
              className={`flex items-start gap-2 text-sm font-medium ${
                status === "success" ? "text-green-700" : "text-red-600"
              }`}
            >
              {status === "success" ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              )}
              <span>{serverMessage}</span>
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
      <AlertCircle className="h-3 w-3" />
      {message}
    </p>
  );
}
