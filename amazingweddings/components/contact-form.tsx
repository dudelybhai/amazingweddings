"use client";
import {
  useLayoutEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { site } from "@/content/site";
import { Icon, type IconName } from "@/components/icon";

import {
  celebrationOptions,
  enquiryFields,
  earliestEventDate,
  validateEnquiry,
  validateField,
  type EnquiryValues,
  type EnquiryErrors,
  type FieldName,
} from "@/content/enquiry-validation";

function moveTo(element: HTMLElement | null) {
  if (!element) return;
  element.focus({ preventScroll: true });
  element.scrollIntoView({
    block: "center",
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
}
function Field({
  name,
  label,
  icon,
  error,
  required = false,
  full = false,
  children,
}: {
  name: FieldName;
  label: string;
  icon: IconName;
  error?: string;
  required?: boolean;
  full?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`form-field ${full ? "full" : ""}`}>
      <label htmlFor={`enquiry-${name}`}>
        <Icon name={icon} />
        <span>
          {label}
          {required && <span className="required-mark"> *</span>}
        </span>
      </label>
      {children}
      {error && (
        <p id={`enquiry-${name}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}
export function ContactForm() {
  const [success, setSuccess] = useState(false);
  const [draft, setDraft] = useState("");
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [navigation, setNavigation] = useState<{
    field?: FieldName;
    success?: boolean;
  } | null>(null);
  const touched = useRef(new Set<FieldName>());
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  // Run after the confirmation or inline errors are laid out, before scrolling.
  useLayoutEffect(() => {
    if (!navigation) return;
    const frame = requestAnimationFrame(() =>
      moveTo(
        navigation.success
          ? successRef.current
          : (formRef.current?.querySelector<HTMLElement>(
              `#enquiry-${navigation.field || "name"}`,
            ) ?? null),
      ),
    );
    return () => cancelAnimationFrame(frame);
  }, [navigation]);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = Object.fromEntries(
      enquiryFields.map((field) => [field, String(data.get(field) ?? "")]),
    ) as EnquiryValues;
    const nextErrors = validateEnquiry(values);
    // Date inputs can expose incomplete values as an empty string.
    const dateControl = form.elements.namedItem("date") as HTMLInputElement;
    if (dateControl.validity.badInput)
      nextErrors.date = "Please choose a valid event date.";
    enquiryFields.forEach((field) => touched.current.add(field));
    setErrors(nextErrors);
    const firstError = (Object.keys(nextErrors) as FieldName[])[0];
    if (firstError) {
      setNavigation({ field: firstError });
      return;
    }
    const message = `Hello Amazing Weddings,\n\nMy name is ${String(data.get("name")).trim()}.\nEmail: ${data.get("email")}\nPhone: ${data.get("phone")}\nCelebration: ${data.get("event")}\nEvent date: ${data.get("date") || "To be decided"}\n\n${String(data.get("message")).trim()}`;
    setDraft(
      `mailto:${site.email}?subject=${encodeURIComponent("Let’s plan our celebration")}&body=${encodeURIComponent(message)}`,
    );
    setSuccess(true);
    setNavigation({ success: true });
  }
  function validateControl(
    control: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
  ) {
    const field = control.name as FieldName;
    if (!enquiryFields.includes(field)) return;
    const error = control.validity.badInput
      ? "Please enter a valid value."
      : validateField(field, control.value);
    setErrors((previous) => {
      const next = { ...previous };
      if (error) next[field] = error;
      else delete next[field];
      return next;
    });
  }
  function onFieldBlur(event: React.FocusEvent<HTMLFormElement>) {
    const control = event.target;
    if (!(
      control instanceof HTMLInputElement ||
      control instanceof HTMLSelectElement ||
      control instanceof HTMLTextAreaElement
    ))
      return;
    touched.current.add(control.name as FieldName);
    validateControl(control);
  }
  function onFieldChange(event: FormEvent<HTMLFormElement>) {
    const control = event.target;
    if (
      control instanceof HTMLInputElement ||
      control instanceof HTMLSelectElement ||
      control instanceof HTMLTextAreaElement
    ) {
      if (touched.current.has(control.name as FieldName))
        validateControl(control);
    }
  }
  function accessible(name: FieldName) {
    return {
      id: `enquiry-${name}`,
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": errors[name] ? `enquiry-${name}-error` : undefined,
    };
  }
  return (
    <div className="form-panel">
      {success && (
        <div role="status" className="form-success">
          <span className="form-emblem">
            <Icon name="check" />
          </span>
          <p className="eyebrow">ONE STEP CLOSER</p>
          <h2 ref={successRef} tabIndex={-1}>
            Your enquiry is ready.
          </h2>
          <p>
            Your details have been prepared on this page. Nothing has been sent
            or saved to a server. Open your email app below to review and send
            your enquiry.
          </p>
          <a className="button" href={draft}>
            Open email draft <Icon name="mail" />
          </a>
          <button
            type="button"
            className="text-link"
            onClick={() => {
              setSuccess(false);
              setNavigation({ field: "name" });
            }}
          >
            <Icon name="edit" /> Edit my details
          </button>
        </div>
      )}
      <form
        ref={formRef}
        onSubmit={submit}
        onBlur={onFieldBlur}
        onChange={onFieldChange}
        hidden={success}
        noValidate
      >
        <span className="form-emblem">
          <Icon name="heart" />
        </span>
        <p className="eyebrow">A BEAUTIFUL BEGINNING</p>
        <h2>Tell us your story.</h2>
        <p className="form-intro">
          Share a few details. Let’s imagine your day together.
        </p>
        {Object.keys(errors).length > 0 && (
          <p role="alert" className="form-error-summary">
            Please check the highlighted fields below. Your details are still
            here.
          </p>
        )}
        <div className="form-grid">
          <Field
            name="name"
            label="Your name"
            icon="user"
            error={errors.name}
            required
          >
            <input
              {...accessible("name")}
              name="name"
              autoComplete="name"
              required
              maxLength={100}
              placeholder="How should we call you?"
            />
          </Field>
          <Field
            name="email"
            label="Email address"
            icon="mail"
            error={errors.email}
            required
          >
            <input
              {...accessible("email")}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              required
              maxLength={200}
              placeholder="you@example.com"
            />
          </Field>
          <Field
            name="phone"
            label="Phone number"
            icon="phone"
            error={errors.phone}
            required
          >
            <input
              {...accessible("phone")}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              maxLength={30}
              placeholder="+91"
            />
          </Field>
          <Field
            name="event"
            label="Your celebration"
            icon="sparkle"
            error={errors.event}
            required
          >
            <select
              {...accessible("event")}
              name="event"
              required
              defaultValue=""
            >
              <option value="" disabled>
                Select an event
              </option>
              {celebrationOptions.map((e) => (
                <option key={e}>{e}</option>
              ))}
            </select>
          </Field>
          <Field
            name="date"
            label="Event date (optional)"
            icon="calendar"
            error={errors.date}
            full
          >
            <input
              {...accessible("date")}
              name="date"
              type="date"
              onFocus={(event) => {
                event.currentTarget.min = earliestEventDate();
              }}
            />
          </Field>
          <Field
            name="message"
            label="What are you imagining?"
            icon="message"
            error={errors.message}
            required
            full
          >
            <textarea
              {...accessible("message")}
              name="message"
              rows={4}
              required
              minLength={10}
              maxLength={3000}
              placeholder="Your plans, location, guests and everything you’re dreaming of…"
            />
          </Field>
        </div>
        <p className="form-note">
          * Required fields. This form prepares an email draft for you to send.
          Your details are not stored on a server.
        </p>
        <button className="button form-submit" type="submit">
          Prepare my enquiry <Icon name="send" />
        </button>
      </form>
    </div>
  );
}
