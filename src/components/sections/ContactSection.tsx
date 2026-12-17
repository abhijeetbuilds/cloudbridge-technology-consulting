"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { BlurFade } from "@/components/effects/BlurFade";
import { MagneticButton } from "@/components/interactive/Magnetic";
import { HeadingReveal } from "@/components/sections/HeadingReveal";
import { MovingFrame } from "@/components/ui/MovingFrame";

type NeedOption =
  | "modernization-assessment"
  | "cloud-migration"
  | "ai-adoption"
  | "training"
  | "other";

type ContactFormState = {
  name: string;
  workEmail: string;
  company: string;
  need: NeedOption;
  message: string;
  website: string;
};

type ContactPrefillContext = {
  need?: NeedOption;
  messageHint?: string;
};

const initialFormState: ContactFormState = {
  name: "",
  workEmail: "",
  company: "",
  need: "modernization-assessment",
  message: "",
  website: "",
};

const needs = [
  { value: "modernization-assessment", label: "Modernization assessment" },
  { value: "cloud-migration", label: "Cloud migration" },
  { value: "ai-adoption", label: "AI adoption" },
  { value: "training", label: "Training" },
  { value: "other", label: "Other" },
] as const;

const validNeedValues = new Set<string>(needs.map((item) => item.value));

const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 160;
const MAX_COMPANY_LENGTH = 120;
const MAX_MESSAGE_LENGTH = 2000;

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateForm(form: ContactFormState) {
  const errors: Partial<Record<keyof ContactFormState, string>> = {};
  const name = form.name.trim();
  const workEmail = form.workEmail.trim();
  const company = form.company.trim();
  const message = form.message.trim();

  if (!name) errors.name = "Name is required.";
  else if (name.length > MAX_NAME_LENGTH) errors.name = "Name is too long.";

  if (!workEmail) errors.workEmail = "Work email is required.";
  else if (workEmail.length > MAX_EMAIL_LENGTH) errors.workEmail = "Email is too long.";
  else if (!isValidEmail(workEmail)) errors.workEmail = "Enter a valid email address.";

  if (!company) errors.company = "Company is required.";
  else if (company.length > MAX_COMPANY_LENGTH) errors.company = "Company is too long.";

  if (!message) errors.message = "Message is required.";
  else if (message.length > MAX_MESSAGE_LENGTH) errors.message = "Message is too long.";

  return errors;
}

export function ContactSection() {
  const [form, setForm] = useState(initialFormState);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [messageHint, setMessageHint] = useState("Share a bit about your goals, systems, and timeline.");

  useEffect(() => {
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<NeedOption>).detail;
      if (!detail) {
        return;
      }

      setForm((current) => ({ ...current, need: detail }));
    };

    window.addEventListener("contact:prefill-need", handler);
    return () => window.removeEventListener("contact:prefill-need", handler);
  }, []);

  useEffect(() => {
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<ContactPrefillContext>).detail;
      if (!detail) {
        return;
      }

      if (detail.need) {
        setForm((current) => ({ ...current, need: detail.need as NeedOption }));
      }

      if (detail.messageHint) {
        setMessageHint(detail.messageHint);
      }
    };

    window.addEventListener("contact:prefill-context", handler);
    return () => window.removeEventListener("contact:prefill-context", handler);
  }, []);

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("need");
    if (!param || !validNeedValues.has(param)) {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      setForm((current) => ({ ...current, need: param as NeedOption }));
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const messageLength = useMemo(() => form.message.length, [form.message.length]);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);
    setIsSuccess(false);

    const nextErrors = validateForm(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !payload.ok) {
        setSubmitError(payload.error || "Something went wrong. Please try again.");
        return;
      }

      setForm(initialFormState);
      setErrors({});
      setIsSuccess(true);
    } catch {
      setSubmitError("Unable to submit right now. Please try again in a moment.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      data-nav-theme="light"
      className="scroll-mt-28 bg-[#faf9f7] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:gap-20 lg:px-12">
        <div className="max-w-xl lg:sticky lg:top-28 lg:self-start">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-[#7a5f2e]">
            Contact
          </p>
          <HeadingReveal>
            <h2 id="contact-heading" className="text-5xl leading-[0.98] text-[#14110d] [text-wrap:balance] sm:text-6xl">
              Tell us what you need
            </h2>
          </HeadingReveal>
        </div>

        <BlurFade>
          <MovingFrame
            tone="light"
            tilt3d={false}
            showBeam={false}
            showBrackets
            spotlight
            innerClassName="bg-white/80 px-6 py-8 sm:px-9 sm:py-10"
          >
            <form noValidate onSubmit={onSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="text-sm font-medium text-[#5a5249]">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    maxLength={MAX_NAME_LENGTH}
                    required
                    suppressHydrationWarning
                    value={form.name}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, name: event.target.value }))
                    }
                    className="mt-2 h-12 w-full rounded-sm border-0 border-b border-[rgba(20,17,13,0.22)] bg-transparent px-1 text-sm text-[#14110d] placeholder:text-[#5a5249]/70 focus:border-[#7a5f2e]"
                  />
                  {errors.name ? (
                    <p className="mt-2 text-xs font-medium text-[#9f1239]">{errors.name}</p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="contact-work-email" className="text-sm font-medium text-[#5a5249]">
                    Work email
                  </label>
                  <input
                    id="contact-work-email"
                    name="workEmail"
                    type="email"
                    maxLength={MAX_EMAIL_LENGTH}
                    required
                    suppressHydrationWarning
                    value={form.workEmail}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, workEmail: event.target.value }))
                    }
                    className="mt-2 h-12 w-full rounded-sm border-0 border-b border-[rgba(20,17,13,0.22)] bg-transparent px-1 text-sm text-[#14110d] placeholder:text-[#5a5249]/70 focus:border-[#7a5f2e]"
                  />
                  {errors.workEmail ? (
                    <p className="mt-2 text-xs font-medium text-[#9f1239]">{errors.workEmail}</p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="contact-company" className="text-sm font-medium text-[#5a5249]">
                    Company
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    maxLength={MAX_COMPANY_LENGTH}
                    required
                    suppressHydrationWarning
                    value={form.company}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, company: event.target.value }))
                    }
                    className="mt-2 h-12 w-full rounded-sm border-0 border-b border-[rgba(20,17,13,0.22)] bg-transparent px-1 text-sm text-[#14110d] placeholder:text-[#5a5249]/70 focus:border-[#7a5f2e]"
                  />
                  {errors.company ? (
                    <p className="mt-2 text-xs font-medium text-[#9f1239]">{errors.company}</p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="contact-need" className="text-sm font-medium text-[#5a5249]">
                    What do you need?
                  </label>
                  <select
                    id="contact-need"
                    name="need"
                    required
                    suppressHydrationWarning
                    value={form.need}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        need: event.target.value as NeedOption,
                      }))
                    }
                    className="mt-2 h-12 w-full rounded-sm border-0 border-b border-[rgba(20,17,13,0.22)] bg-transparent px-1 text-sm text-[#14110d] focus:border-[#7a5f2e]"
                  >
                    {needs.map((need) => (
                      <option key={need.value} value={need.value}>
                        {need.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-6">
                <label htmlFor="contact-message" className="text-sm font-medium text-[#5a5249]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  maxLength={MAX_MESSAGE_LENGTH}
                  suppressHydrationWarning
                  value={form.message}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, message: event.target.value }))
                  }
                  rows={6}
                  placeholder={messageHint}
                  className="mt-2 w-full rounded-xl border border-[rgba(20,17,13,0.18)] bg-white px-4 py-3 text-sm text-[#14110d] placeholder:text-[#5a5249]/70 focus:border-[#7a5f2e]"
                />
                <div className="mt-2 flex items-center justify-between">
                  {errors.message ? (
                    <p className="text-xs font-medium text-[#9f1239]">{errors.message}</p>
                  ) : (
                    <span />
                  )}
                  <p className="text-xs text-[#5a5249]/80">
                    {messageLength}/{MAX_MESSAGE_LENGTH}
                  </p>
                </div>
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  suppressHydrationWarning
                  value={form.website}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, website: event.target.value }))
                  }
                />
              </div>

              {isSuccess ? (
                <p
                  role="status"
                  className="mt-5 rounded-xl border border-emerald-700/25 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-950"
                >
                  Thanks — your message has been sent. We&apos;ll follow up soon.
                </p>
              ) : null}
              {submitError ? (
                <p
                  role="alert"
                  className="mt-5 rounded-xl border border-rose-700/25 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-950"
                >
                  {submitError}
                </p>
              ) : null}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-5 text-[#5a5249]/90">
                  We use this information only to respond to your request. No marketing spam.
                </p>
                <MagneticButton
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex h-14 items-center justify-center rounded-full bg-[#14110d] px-8 text-sm font-semibold text-[#f5f3ef] transition-all duration-300 hover:-translate-y-0.5 hover:bg-black disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? "Sending..." : "Send message"}
                </MagneticButton>
              </div>
            </form>
          </MovingFrame>
        </BlurFade>
      </div>
    </section>
  );
}
