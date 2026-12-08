"use client";

import Link from "next/link";
import { startTransition, useActionState, useState, type FocusEvent, type FormEvent } from "react";

import { requestInspection } from "@/app/contact/actions";
import { Icon } from "@/components/ui/icon";
import { enquiryGroups } from "@/content/properties";
import {
  HUB_OPTIONS,
  REQUIRED_FIELDS,
  TIME_OPTIONS,
  initialBookingState,
  isRequiredField,
  readRequired,
  validateBooking,
  validateField,
  type FieldErrors,
} from "@/lib/booking";

/**
 * Inspection booking form. Validates on blur and on submit, then posts to the requestInspection
 * Server Action. Without JavaScript the form still posts to the same action.
 */
export function BookingForm({ defaultInterest }: { defaultInterest?: string }) {
  const [state, formAction, pending] = useActionState(requestInspection, initialBookingState);
  // Client-side results win over the last server response; `undefined` clears a field's error.
  const [clientErrors, setClientErrors] = useState<FieldErrors>({});
  const [clientStatus, setClientStatus] = useState("");

  const errors: FieldErrors = { ...state.fieldErrors, ...clientErrors };
  const sent = state.status === "success";
  const liveMessage = clientStatus || (pending ? "Sending your request…" : (state.message ?? ""));
  const generalError = state.status === "error" && !state.fieldErrors ? state.message : undefined;
  // After a failed submission without JavaScript, the page re-renders: refill what the visitor typed.
  // With JavaScript the inputs already hold these values, and new defaults don't overwrite typed input.
  const previous = state.values;

  const onBlur = (event: FocusEvent<HTMLFormElement>) => {
    const field = event.target;
    if (!(field instanceof HTMLInputElement || field instanceof HTMLSelectElement)) return;
    const name = field.name;
    if (!isRequiredField(name)) return;
    const value = field instanceof HTMLInputElement && field.type === "checkbox" ? (field.checked ? "on" : "") : field.value;
    setClientErrors((previous) => ({ ...previous, [name]: validateField(name, value) }));
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const found = validateBooking(readRequired(data));
    setClientErrors(Object.fromEntries(REQUIRED_FIELDS.map((field) => [field, found[field]])));

    const firstInvalid = REQUIRED_FIELDS.find((field) => found[field]);
    if (firstInvalid) {
      setClientStatus("Please fix the highlighted fields.");
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setClientStatus("");
    startTransition(() => formAction(data));
  };

  const fieldClass = (field: keyof FieldErrors, extra = "") => `field${extra}${errors[field] ? " has-error" : ""}`;
  const describe = (field: keyof FieldErrors) => (errors[field] ? `${field}-error` : undefined);

  return (
    <div className={sent ? "form-card is-sent" : "form-card"}>
      <h2 className="h3-display" id="form-title">
        Book a site inspection
      </h2>
      <p className="muted mt-4">
        Fields marked <span className="req-mark">*</span> are required.
      </p>
      <form className="mt-8" action={formAction} onSubmit={onSubmit} onBlur={onBlur} noValidate aria-labelledby="form-title">
        <div className="form-grid">
          <div className={fieldClass("name")}>
            <label htmlFor="name">
              Full name <span className="req">*</span>
            </label>
            <input
              className="input"
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              defaultValue={previous?.name}
              required
              aria-invalid={Boolean(errors.name)}
              aria-describedby={describe("name")}
            />
            <span className="field__error" id="name-error">
              {errors.name}
            </span>
          </div>
          <div className={fieldClass("phone")}>
            <label htmlFor="phone">
              Phone / WhatsApp <span className="req">*</span>
            </label>
            <input
              className="input"
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+234"
              defaultValue={previous?.phone}
              required
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={describe("phone")}
            />
            <span className="field__error" id="phone-error">
              {errors.phone}
            </span>
          </div>
          <div className={fieldClass("email", " field--full")}>
            <label htmlFor="email">
              Email <span className="req">*</span>
            </label>
            <input
              className="input"
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              defaultValue={previous?.email}
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={describe("email")}
            />
            <span className="field__error" id="email-error">
              {errors.email}
            </span>
          </div>
          <div className={fieldClass("interest", " field--full")}>
            <label htmlFor="interest">
              I&apos;m interested in <span className="req">*</span>
            </label>
            <select
              className="input"
              id="interest"
              name="interest"
              required
              defaultValue={previous?.interest ?? defaultInterest ?? ""}
              aria-invalid={Boolean(errors.interest)}
              aria-describedby={describe("interest")}
            >
              <option value="">Select an option</option>
              {enquiryGroups.map((group) => (
                <optgroup key={group.label} label={group.label}>
                  {group.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <span className="field__error" id="interest-error">
              {errors.interest}
            </span>
          </div>
          <fieldset className="field field--full segmented">
            <legend>Preferred location</legend>
            {HUB_OPTIONS.map((hub) => (
              <label key={hub.value}>
                <input
                  type="radio"
                  name="hub"
                  value={hub.value}
                  defaultChecked={hub.value === (previous?.hub || (defaultInterest === "virtual" ? "virtual" : "abuja"))}
                />
                <span>{hub.label}</span>
              </label>
            ))}
          </fieldset>
          <div className="field">
            <label htmlFor="date">Preferred date</label>
            <input className="input" id="date" name="date" type="date" defaultValue={previous?.date} />
          </div>
          <div className="field">
            <label htmlFor="time">Preferred time</label>
            <select className="input" id="time" name="time" defaultValue={previous?.time || TIME_OPTIONS[0]}>
              {TIME_OPTIONS.map((time) => (
                <option key={time}>{time}</option>
              ))}
            </select>
          </div>
          <div className="field field--full">
            <label htmlFor="message">Anything we should know?</label>
            <textarea
              className="input"
              id="message"
              name="message"
              maxLength={2000}
              defaultValue={previous?.message}
              placeholder="Budget, timeline, questions about titles or payment plans…"
            />
          </div>
          <div className="field--full">
            <label className="consent">
              <input type="checkbox" name="consent" defaultChecked={previous ? previous.consent === "on" : true} aria-invalid={Boolean(errors.consent)} aria-describedby={describe("consent")} />
              <span>I agree to be contacted by Golden Era Homes and Properties about my enquiry.</span>
            </label>
            {errors.consent ? (
              <span className="field__error mt-2 block" id="consent-error">
                {errors.consent}
              </span>
            ) : null}
          </div>
          {/* Honeypot for bots: hidden from people and assistive technology. */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="company">Company</label>
            <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
          </div>
        </div>
        {generalError ? (
          <p className="form-alert" role="alert">
            {generalError}
          </p>
        ) : null}
        <div className="form-foot mt-8">
          <small>We respond within business hours: Mon–Fri 8:30–5:30, Sat 10–3.</small>
          <button className="btn btn--gold" type="submit" disabled={pending} aria-disabled={pending}>
            {pending ? "Sending…" : "Request inspection"} <Icon name="arrow-right" />
          </button>
        </div>
        <p className="sr-only" aria-live="polite">
          {liveMessage}
        </p>
      </form>
      <div className="form-success" role="status">
        <span className="seal__badge">
          <Icon name="check" />
        </span>
        <h3 className="h3-display">Request received.</h3>
        <p className="muted mt-4">Thank you. A member of our sales team will call you to confirm your inspection slot.</p>
        <Link className="link-arrow mt-6" href="/properties">
          Browse properties meanwhile <Icon name="arrow-right" />
        </Link>
      </div>
    </div>
  );
}
