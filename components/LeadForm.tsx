"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { captureAttribution, track } from "@/lib/tracking";
import { DOMAIN, PROJECT_NAME } from "@/lib/project-data";

const CONSENT_TEXT = `Email and text updates about ${PROJECT_NAME} from ${DOMAIN}. Unsubscribe anytime.`;

const MESSAGES = {
  first: "Enter your first name.",
  last: "Enter your last name.",
  email: "Enter a valid email address.",
  phone: "Enter a phone number with at least 7 digits.",
  broker: "Choose Yes or No.",
  consent: "Tick the box so we can send you updates.",
} as const;

type Errors = Partial<Record<keyof typeof MESSAGES, string>>;
type Status = "idle" | "submitting" | "success" | "error";

type LeadFormProps = { heading: string; location: string; anchorId?: string };

const INPUT_BASE =
  "block h-[52px] w-full min-w-0 rounded-xl border bg-surface px-3.5 text-[16px] leading-none text-ink placeholder:text-muted/60 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25";

export default function LeadForm({ heading, location, anchorId }: LeadFormProps) {
  const uid = useId();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [broker, setBroker] = useState<"yes" | "no" | "">("");
  const [consent, setConsent] = useState(false);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const startedRef = useRef(false);
  const successRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  function noteStart() {
    if (startedRef.current) return;
    startedRef.current = true;
    track("form_start", { form_location: location });
  }

  function validate(): Errors {
    const next: Errors = {};
    if (!firstName.trim() || firstName.trim().length > 80) next.first = MESSAGES.first;
    if (!lastName.trim() || lastName.trim().length > 80) next.last = MESSAGES.last;
    if (email.trim().length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()))
      next.email = MESSAGES.email;
    const digits = phone.replace(/\D/g, "");
    if (!/^[0-9+().\-\s]+$/.test(phone.trim()) || digits.length < 7 || digits.length > 20)
      next.phone = MESSAGES.phone;
    if (broker !== "yes" && broker !== "no") next.broker = MESSAGES.broker;
    if (!consent) next.consent = MESSAGES.consent;
    return next;
  }

  function focusFirstError() {
    const order: (keyof typeof MESSAGES)[] = ["first", "last", "email", "phone", "broker", "consent"];
    const form = formRef.current;
    if (!form) return;
    for (const key of order) {
      const target = form.querySelector<HTMLElement>(`[data-field="${key}"]`);
      if (target) {
        target.focus();
        return;
      }
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      requestAnimationFrame(focusFirstError);
      return;
    }

    track("form_submit", { form_location: location });
    setStatus("submitting");

    const attribution = captureAttribution();
    const payload = {
      first_name: firstName.trim(),
      last_name: lastName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      is_broker: broker === "yes",
      consent: true,
      consent_text: CONSENT_TEXT,
      utm_source: attribution.utm_source,
      utm_medium: attribution.utm_medium,
      utm_campaign: attribution.utm_campaign,
      utm_term: attribution.utm_term,
      utm_content: attribution.utm_content,
      landing_page_url: window.location.href.split("#")[0],
      website: trap,
    };

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json().catch(() => null)) as { ok?: boolean } | null;
      if (response.ok && data?.ok) {
        setStatus("success");
        track("generate_lead", {
          form_location: location,
          is_broker: broker === "yes" ? "yes" : "no",
        });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        id={anchorId}
        className="scroll-mt-24 rounded-2xl bg-surface p-5 shadow-[0_24px_60px_-28px_rgba(15,23,41,0.55)] ring-1 ring-line sm:p-6"
        data-lead-form
      >
        <div role="status" aria-live="polite">
          <h3 ref={successRef} tabIndex={-1} className="type-h3 text-ink outline-none">
            Thank you. You are registered.
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">
            Check your inbox for updates about {PROJECT_NAME}. If nothing arrives in the next few
            minutes, look in your promotions or spam folder.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      id={anchorId}
      className="scroll-mt-24 rounded-2xl bg-surface p-3 shadow-[0_24px_60px_-28px_rgba(15,23,41,0.55)] ring-1 ring-line sm:p-6"
      data-lead-form
    >
      <h2 className="type-h3 mb-1 text-ink sm:mb-4">{heading}</h2>
      <form ref={formRef} noValidate onSubmit={handleSubmit} onFocus={noteStart} className="relative">
        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          <div className="min-w-0">
            <label htmlFor={`${uid}-first`} className="mb-0.5 block text-[13px] font-medium text-ink">
              First name
            </label>
            <input
              id={`${uid}-first`}
              data-field="first"
              name="given-name"
              type="text"
              autoComplete="given-name"
              placeholder="Jordan"
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              aria-invalid={errors.first ? true : undefined}
              aria-describedby={errors.first ? `${uid}-first-err` : undefined}
              className={`${INPUT_BASE} ${errors.first ? "border-accent" : "border-line"}`}
            />
            {errors.first ? (
              <p id={`${uid}-first-err`} className="mt-1 text-[13px] leading-snug text-accent">
                {errors.first}
              </p>
            ) : null}
          </div>
          <div className="min-w-0">
            <label htmlFor={`${uid}-last`} className="mb-0.5 block text-[13px] font-medium text-ink">
              Last name
            </label>
            <input
              id={`${uid}-last`}
              data-field="last"
              name="family-name"
              type="text"
              autoComplete="family-name"
              placeholder="Nguyen"
              required
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              aria-invalid={errors.last ? true : undefined}
              aria-describedby={errors.last ? `${uid}-last-err` : undefined}
              className={`${INPUT_BASE} ${errors.last ? "border-accent" : "border-line"}`}
            />
            {errors.last ? (
              <p id={`${uid}-last-err`} className="mt-1 text-[13px] leading-snug text-accent">
                {errors.last}
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-1 sm:mt-3">
          <label htmlFor={`${uid}-email`} className="mb-0.5 block text-[13px] font-medium text-ink">
            Email
          </label>
          <input
            id={`${uid}-email`}
            data-field="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? `${uid}-email-err` : undefined}
            className={`${INPUT_BASE} ${errors.email ? "border-accent" : "border-line"}`}
          />
          {errors.email ? (
            <p id={`${uid}-email-err`} className="mt-1 text-[13px] leading-snug text-accent">
              {errors.email}
            </p>
          ) : null}
        </div>
        <div className="mt-1 sm:mt-3">
          <label htmlFor={`${uid}-phone`} className="mb-0.5 block text-[13px] font-medium text-ink">
            Phone
          </label>
          <input
            id={`${uid}-phone`}
            data-field="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="519-555-0142"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? `${uid}-phone-err` : undefined}
            className={`${INPUT_BASE} ${errors.phone ? "border-accent" : "border-line"}`}
          />
          {errors.phone ? (
            <p id={`${uid}-phone-err`} className="mt-1 text-[13px] leading-snug text-accent">
              {errors.phone}
            </p>
          ) : null}
        </div>

        <fieldset className="mt-2 sm:mt-3">
          <legend className="mb-0.5 text-[13px] font-medium text-ink">Are you a broker?</legend>
          <div className="grid grid-cols-2 gap-2">
            {(["yes", "no"] as const).map((value) => (
              <label
                key={value}
                className="flex h-[44px] cursor-pointer items-center justify-center rounded-xl border border-line bg-paper text-[15px] font-semibold text-ink transition-colors hover:border-brand has-[:checked]:border-brand has-[:checked]:bg-brand has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent sm:h-[52px]"
              >
                <input
                  type="radio"
                  name={`${uid}-broker`}
                  value={value}
                  data-field={value === "yes" ? "broker" : undefined}
                  checked={broker === value}
                  onChange={() => {
                    setBroker(value);
                    setErrors((prev) => ({ ...prev, broker: undefined }));
                  }}
                  className="sr-only"
                />
                {value === "yes" ? "Yes" : "No"}
              </label>
            ))}
          </div>
          {errors.broker ? (
            <p id={`${uid}-broker-err`} className="mt-1 text-[13px] leading-snug text-accent">
              {errors.broker}
            </p>
          ) : null}
        </fieldset>
        <div className="mt-1.5 flex items-start gap-2 sm:mt-4">
          <input
            id={`${uid}-consent`}
            data-field="consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              setErrors((prev) => ({ ...prev, consent: undefined }));
            }}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? `${uid}-consent-err` : undefined}
            className="mt-0.5 h-[22px] w-[22px] shrink-0 cursor-pointer accent-brand"
          />
          <div className="min-w-0">
            <label htmlFor={`${uid}-consent`} className="text-[12px] leading-[1.35] text-ink sm:text-[13px]">
              {CONSENT_TEXT}{" "}
            </label>
            <a href="/privacy" className="text-[12px] leading-[1.35] text-brand underline underline-offset-2 sm:text-[13px]">
              Privacy
            </a>
            {errors.consent ? (
              <p id={`${uid}-consent-err`} className="mt-1 text-[13px] leading-snug text-accent">
                {errors.consent}
              </p>
            ) : null}
          </div>
        </div>

        <div className="pointer-events-none absolute -left-[9999px] top-0 h-0 w-0 overflow-hidden" aria-hidden="true">
          <label htmlFor={`${uid}-website`}>Website</label>
          <input
            id={`${uid}-website`}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={trap}
            onChange={(e) => setTrap(e.target.value)}
          />
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="mt-2 flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-brand text-[16px] font-semibold text-white transition-colors hover:bg-brand-deep disabled:cursor-wait disabled:opacity-80 sm:mt-4"
        >
          {status === "submitting" ? (
            <>
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" aria-hidden="true" fill="none">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" />
                <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
              Registering…
            </>
          ) : (
            "Get VIP Access"
          )}
        </button>

        <p className="mt-1.5 text-center text-[13px] text-muted">Free. No obligation.</p>

        {status === "error" ? (
          <p role="alert" className="mt-2 rounded-lg bg-accent/10 px-3 py-2 text-[13px] leading-snug text-accent">
            Something went wrong while sending your registration. Please try again, or refresh the
            page and resubmit.
          </p>
        ) : null}
      </form>
    </div>
  );
}
