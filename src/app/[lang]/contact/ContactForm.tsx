"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useTransition,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
} from "react";
import { gsap } from "gsap";
import { Button } from "@/components/ui/Button/Button";
import type { Locale } from "@/i18n/config";
import type { ContactContent, ServiceSlug } from "@/i18n/dictionaries/types";
import {
  contactLimits,
  contactSteps,
  emptyContactValues,
  getStepOfField,
  isSectorKey,
  isServiceValue,
  noServiceValue,
  sectorKeys,
  validateField,
  validateFields,
  type ContactErrors,
  type ContactField,
  type ContactFieldError,
  type ContactFormError,
  type ContactServiceValue,
  type ContactValues,
} from "@/lib/contact/validation";
import { ServiceIcon } from "../services/ServiceIcon";
import { buildWhatsAppMessage } from "@/lib/contact/whatsapp";
import { submitContact } from "./actions";
import { WhatsAppIcon } from "./WhatsAppIcon";
import styles from "./ContactForm.module.css";

const storageKey = "egenhub:contact-draft";
const lastStep = contactSteps.length - 1;

type Draft = {
  step: number;
  values: Omit<ContactValues, "consent">;
};

type ContactFormProps = {
  lang: Locale;
  whatsappNumber: string;
  content: ContactContent["form"];
  services: { slug: ServiceSlug; title: string }[];
  children: ReactNode;
};

type FocusTarget = "heading" | "success" | ContactField | null;

function clampText(value: unknown, max: number) {
  return typeof value === "string" ? value.slice(0, max) : "";
}

function readDraft(): Draft | null {
  try {
    const raw = window.sessionStorage.getItem(storageKey);

    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<Draft>;
    const values = (parsed.values ?? {}) as Partial<Draft["values"]>;
    const services = Array.isArray(values.services)
      ? values.services.filter(isServiceValue)
      : [];
    const step = Number(parsed.step);

    return {
      step: Number.isInteger(step) ? Math.min(Math.max(step, 0), lastStep) : 0,
      values: {
        services: services.includes(noServiceValue)
          ? [noServiceValue]
          : services,
        name: clampText(values.name, contactLimits.name.max),
        phone: clampText(values.phone, contactLimits.phone.max),
        email: clampText(values.email, contactLimits.email.max),
        sector: isSectorKey(values.sector) ? values.sector : "",
        message: clampText(values.message, contactLimits.message.max),
      },
    };
  } catch {
    return null;
  }
}

function writeDraft(draft: Draft | null) {
  try {
    if (!draft) {
      window.sessionStorage.removeItem(storageKey);
      return;
    }

    window.sessionStorage.setItem(storageKey, JSON.stringify(draft));
  } catch {}
}

function toDraft(step: number, values: ContactValues): Draft | null {
  const rest: Draft["values"] = {
    services: values.services,
    name: values.name,
    phone: values.phone,
    email: values.email,
    sector: values.sector,
    message: values.message,
  };
  const isEmpty =
    !rest.services.length &&
    !rest.name.trim() &&
    !rest.phone.trim() &&
    !rest.email.trim() &&
    !rest.sector &&
    !rest.message.trim();

  return isEmpty ? null : { step, values: rest };
}

function CheckMark() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="m3.5 8.5 3 3 6-7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 9h12M9 3l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ContactForm({
  lang,
  whatsappNumber,
  content,
  services,
  children,
}: ContactFormProps) {
  const [values, setValues] = useState<ContactValues>(emptyContactValues);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<ContactField, boolean>>
  >({});
  const [formError, setFormError] = useState<ContactFormError | null>(null);
  const [success, setSuccess] = useState<"sent" | "whatsapp" | null>(null);
  const isSuccess = success !== null;
  const [announcement, setAnnouncement] = useState("");
  const [isSending, startTransition] = useTransition();
  const startedAtRef = useRef(0);
  const restoredRef = useRef(false);
  const draftRef = useRef<Draft | null>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const stepRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const focusRef = useRef<FocusTarget>(null);
  const animateRef = useRef(false);

  const total = contactSteps.length;

  const formatStep = useCallback(
    (index: number) =>
      content.stepLabel
        .replace("{current}", String(index + 1))
        .replace("{total}", String(total)),
    [content.stepLabel, total],
  );

  const getErrorText = (error: ContactFieldError | ContactFormError) =>
    content.errors[error]
      .replace("{min}", String(contactLimits.message.min))
      .replace("{max}", String(contactLimits.message.max));

  useEffect(() => {
    startedAtRef.current = Date.now();

    const frame = window.requestAnimationFrame(() => {
      const draft = readDraft();

      if (draft) {
        setValues({ ...emptyContactValues, ...draft.values });
        setStep(draft.step);
      } else {
        const service = new URLSearchParams(window.location.search).get(
          "service",
        );

        if (isServiceValue(service) && service !== noServiceValue) {
          setValues((current) => ({ ...current, services: [service] }));
        }
      }

      const url = new URL(window.location.href);

      if (url.searchParams.has("service")) {
        url.searchParams.delete("service");
        window.history.replaceState(window.history.state, "", url);
      }

      restoredRef.current = true;
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!restoredRef.current || isSuccess) return;

    draftRef.current = toDraft(step, values);

    const timer = window.setTimeout(() => writeDraft(draftRef.current), 300);

    return () => window.clearTimeout(timer);
  }, [values, step, isSuccess]);

  useEffect(() => {
    const flush = () => {
      if (restoredRef.current) writeDraft(draftRef.current);
    };

    window.addEventListener("pagehide", flush);

    return () => window.removeEventListener("pagehide", flush);
  }, []);

  useEffect(() => {
    const target = focusRef.current;

    focusRef.current = null;

    if (target === "heading") headingRef.current?.focus();
    if (target === "success") successRef.current?.focus();

    if (target && target !== "heading" && target !== "success") {
      const id =
        target === "services"
          ? `contact-service-${values.services[0] ?? services[0]?.slug}`
          : `contact-${target}`;

      document.getElementById(id)?.focus();
    }

    const panel = stepRef.current;

    if (
      animateRef.current &&
      panel &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      animateRef.current = false;

      const tween = gsap.fromTo(
        panel,
        { autoAlpha: 0, clipPath: "inset(0% 0% 0% 12%)" },
        {
          autoAlpha: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.55,
          ease: "power3.out",
          clearProps: "clipPath,opacity,visibility",
        },
      );

      return () => {
        tween.kill();
      };
    }

    animateRef.current = false;
  }, [step, isSuccess, errors, services, values.services]);

  const revalidate = (
    field: ContactField,
    nextValues: ContactValues,
    force = false,
  ) => {
    if (!force && !touched[field] && !errors[field]) return;

    const error = validateField(field, nextValues);

    setErrors((current) => {
      if (current[field] === error) return current;

      const next = { ...current };

      if (error) next[field] = error;
      else delete next[field];

      return next;
    });
  };

  const updateValue = <K extends keyof ContactValues>(
    field: K,
    value: ContactValues[K],
  ) => {
    const nextValues = { ...values, [field]: value };

    setValues(nextValues);
    setFormError(null);
    revalidate(field as ContactField, nextValues);
  };

  const handleBlur = (field: ContactField) => {
    setTouched((current) => ({ ...current, [field]: true }));
    revalidate(field, values, true);
  };

  const toggleService = (value: ContactServiceValue) => {
    let next: ContactServiceValue[];

    if (value === noServiceValue) {
      next = values.services.includes(noServiceValue) ? [] : [noServiceValue];
    } else {
      const withoutNone = values.services.filter(
        (item) => item !== noServiceValue,
      );

      next = withoutNone.includes(value)
        ? withoutNone.filter((item) => item !== value)
        : [...withoutNone, value];
    }

    const nextValues = { ...values, services: next };

    setValues(nextValues);
    setFormError(null);
    setTouched((current) => ({ ...current, services: true }));
    revalidate("services", nextValues, true);
  };

  const showErrors = (nextErrors: ContactErrors) => {
    const fields = Object.keys(nextErrors) as ContactField[];
    const first = contactSteps
      .flat()
      .find((field) => fields.includes(field));

    setErrors((current) => ({ ...current, ...nextErrors }));
    setTouched((current) => ({
      ...current,
      ...Object.fromEntries(fields.map((field) => [field, true])),
    }));

    if (!first) return;

    const targetStep = getStepOfField(first);

    if (targetStep !== step) {
      animateRef.current = true;
      setStep(targetStep);
    }

    focusRef.current = first;
  };

  const goToStep = (index: number) => {
    animateRef.current = true;
    focusRef.current = "heading";
    setFormError(null);
    setStep(index);
    setAnnouncement(`${formatStep(index)}: ${content.steps[index]}`);
  };

  const handleNext = () => {
    const stepErrors = validateFields(contactSteps[step], values);

    if (Object.keys(stepErrors).length) {
      showErrors(stepErrors);
      return;
    }

    goToStep(Math.min(step + 1, lastStep));
  };

  const completeForm = (kind: "sent" | "whatsapp") => {
    draftRef.current = null;
    writeDraft(null);
    setValues(emptyContactValues);
    setErrors({});
    setTouched({});
    setFormError(null);
    setStep(0);
    setSuccess(kind);
    setAnnouncement(
      kind === "sent" ? content.success.title : content.whatsapp.successTitle,
    );
    focusRef.current = "success";
    animateRef.current = true;

    if (honeypotRef.current) honeypotRef.current.value = "";
  };

  const handleWhatsApp = () => {
    if (isSending) return;

    const allErrors = validateFields(contactSteps.flat(), values);

    if (Object.keys(allErrors).length) {
      showErrors(allErrors);
      return;
    }

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      buildWhatsAppMessage(values, content.whatsapp, lang),
    )}`;
    const opened = window.open(url, "_blank");

    if (opened) {
      opened.opener = null;
    } else {
      const link = document.createElement("a");

      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.click();
    }

    completeForm("whatsapp");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSending) return;

    if (step < lastStep) {
      handleNext();
      return;
    }

    const allErrors = validateFields(contactSteps.flat(), values);

    if (Object.keys(allErrors).length) {
      showErrors(allErrors);
      return;
    }

    setFormError(null);
    setAnnouncement(content.sending);

    startTransition(async () => {
      try {
        const result = await submitContact(
          {
            ...values,
            company: honeypotRef.current?.value ?? "",
            startedAt: startedAtRef.current,
          },
          lang,
        );

        if (result.status === "success") {
          completeForm("sent");
          return;
        }

        if (result.errors && Object.keys(result.errors).length) {
          showErrors(result.errors);
          setAnnouncement(content.errors.invalid);
          return;
        }

        setFormError(result.formError ?? "server");
        setAnnouncement("");
      } catch {
        setFormError("server");
        setAnnouncement("");
      }
    });
  };

  const handleRestart = () => {
    startedAtRef.current = Date.now();
    setSuccess(null);
    setAnnouncement(`${formatStep(0)}: ${content.steps[0]}`);
    focusRef.current = "heading";
    animateRef.current = true;
  };

  const describedBy = (field: ContactField, hint?: boolean) =>
    [hint ? `contact-${field}-hint` : "", errors[field] ? `contact-${field}-error` : ""]
      .filter(Boolean)
      .join(" ") || undefined;

  const renderError = (field: ContactField) =>
    errors[field] ? (
      <p id={`contact-${field}-error`} className={styles["field-error"]}>
        <span className={styles["error-dot"]} aria-hidden="true" />
        {getErrorText(errors[field])}
      </p>
    ) : null;

  const renderInput = (
    field: "name" | "phone" | "email",
    options: {
      type: string;
      autoComplete: string;
      inputMode?: "text" | "tel" | "email";
      hint?: string;
      maxLength: number;
    },
  ) => {
    const fieldContent = content.fields[field];

    return (
      <div className={styles["field"]} data-invalid={Boolean(errors[field])}>
        <label htmlFor={`contact-${field}`} className={styles["field-label"]}>
          {fieldContent.label}
          <span className={styles["field-required"]} aria-hidden="true">
            *
          </span>
        </label>
        <input
          id={`contact-${field}`}
          name={field}
          type={options.type}
          inputMode={options.inputMode}
          autoComplete={options.autoComplete}
          placeholder={fieldContent.placeholder}
          maxLength={options.maxLength}
          required
          aria-required="true"
          aria-invalid={Boolean(errors[field])}
          aria-describedby={describedBy(field, Boolean(options.hint))}
          className={styles["field-input"]}
          value={values[field]}
          onChange={(event) => updateValue(field, event.target.value)}
          onBlur={() => handleBlur(field)}
        />
        {options.hint && (
          <p id={`contact-${field}-hint`} className={styles["field-hint"]}>
            {options.hint}
          </p>
        )}
        {renderError(field)}
      </div>
    );
  };

  const messageLength = values.message.trim().length;

  return (
    <div className={styles["form-layout"]}>
      <div className={styles["form-aside"]}>
        <div className={styles["form-intro"]}>{children}</div>

        <ol
          className={styles["steps"]}
          aria-label={content.stepsLabel}
          style={
            {
              "--progress": isSuccess ? 1 : step / (total - 1),
            } as CSSProperties
          }
        >
          {content.steps.map((title, index) => {
            const state = isSuccess
              ? "done"
              : index < step
                ? "done"
                : index === step
                  ? "current"
                  : "upcoming";

            return (
              <li
                key={title}
                className={styles["step"]}
                data-state={state}
                aria-current={state === "current" ? "step" : undefined}
              >
                <span className={styles["step-index"]} aria-hidden="true">
                  <span className={styles["step-number"]}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles["step-check"]}>
                    <CheckMark />
                  </span>
                </span>
                <span className={styles["step-title"]}>{title}</span>
              </li>
            );
          })}
        </ol>
      </div>

      <div className={styles["form-panel"]}>
        <p className={styles["visually-hidden"]} aria-live="polite">
          {announcement}
        </p>

        {isSuccess ? (
          <div className={styles["success"]} ref={stepRef}>
            <span className={styles["success-mark"]} aria-hidden="true">
              <span className={styles["success-burst"]} />
              <svg viewBox="0 0 64 64" fill="none">
                <circle
                  className={styles["success-circle"]}
                  cx="32"
                  cy="32"
                  r="29"
                />
                <path
                  className={styles["success-check"]}
                  d="m20 33 8 8 16-18"
                />
              </svg>
            </span>
            <h3 ref={successRef} tabIndex={-1} className={styles["success-title"]}>
              {success === "whatsapp"
                ? content.whatsapp.successTitle
                : content.success.title}
            </h3>
            <p className={styles["success-text"]}>
              {success === "whatsapp"
                ? content.whatsapp.successText
                : content.success.text}
            </p>
            <Button
              type="button"
              variant="secondary"
              theme="light"
              size="md"
              onClick={handleRestart}
            >
              {content.success.again}
            </Button>
          </div>
        ) : (
          <form
            className={styles["form"]}
            noValidate
            onSubmit={handleSubmit}
            aria-labelledby="contact-form-title"
          >
            <div className={styles["honeypot"]} aria-hidden="true">
              <label htmlFor="contact-company">{content.honeypot}</label>
              <input
                ref={honeypotRef}
                id="contact-company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <p className={styles["step-counter"]}>
              <span>{formatStep(step)}</span>
              <span className={styles["step-bar"]} aria-hidden="true">
                <span
                  style={
                    { "--progress": (step + 1) / total } as CSSProperties
                  }
                />
              </span>
            </p>

            <div className={styles["step-panel"]} ref={stepRef} key={step}>
              {step === 0 && (
                <fieldset
                  className={styles["fieldset"]}
                  aria-describedby={describedBy("services", true)}
                >
                  <legend className={styles["legend"]}>
                    <h3 ref={headingRef} tabIndex={-1}>
                      {content.services.legend}
                    </h3>
                  </legend>
                  <p
                    id="contact-services-hint"
                    className={styles["step-hint"]}
                  >
                    {content.stepHints[0]} {content.services.hint}
                  </p>

                  <ul className={styles["chips"]}>
                    {services.map((service) => {
                      const checked = values.services.includes(service.slug);

                      return (
                        <li key={service.slug}>
                          <input
                            id={`contact-service-${service.slug}`}
                            type="checkbox"
                            name="services"
                            value={service.slug}
                            className={styles["chip-input"]}
                            checked={checked}
                            onChange={() => toggleService(service.slug)}
                          />
                          <label
                            htmlFor={`contact-service-${service.slug}`}
                            className={styles["chip"]}
                          >
                            <span className={styles["chip-icon"]} aria-hidden="true">
                              <ServiceIcon
                                slug={service.slug}
                                size={18}
                                strokeWidth={1.7}
                              />
                            </span>
                            <span className={styles["chip-text"]}>
                              {service.title}
                            </span>
                            <span className={styles["chip-check"]} aria-hidden="true">
                              <CheckMark />
                            </span>
                          </label>
                        </li>
                      );
                    })}
                    <li className={styles["chip-none"]}>
                      <input
                        id={`contact-service-${noServiceValue}`}
                        type="checkbox"
                        name="services"
                        value={noServiceValue}
                        className={styles["chip-input"]}
                        checked={values.services.includes(noServiceValue)}
                        onChange={() => toggleService(noServiceValue)}
                      />
                      <label
                        htmlFor={`contact-service-${noServiceValue}`}
                        className={styles["chip"]}
                      >
                        <span className={styles["chip-text"]}>
                          {content.services.none}
                        </span>
                        <span className={styles["chip-check"]} aria-hidden="true">
                          <CheckMark />
                        </span>
                      </label>
                    </li>
                  </ul>
                  {renderError("services")}
                </fieldset>
              )}

              {step === 1 && (
                <fieldset className={styles["fieldset"]}>
                  <legend className={styles["legend"]}>
                    <h3 ref={headingRef} tabIndex={-1}>
                      {content.steps[1]}
                    </h3>
                  </legend>
                  <p className={styles["step-hint"]}>{content.stepHints[1]}</p>

                  <div className={styles["field-grid"]}>
                    {renderInput("name", {
                      type: "text",
                      autoComplete: "name",
                      maxLength: contactLimits.name.max,
                    })}
                    {renderInput("phone", {
                      type: "tel",
                      inputMode: "tel",
                      autoComplete: "tel",
                      hint: content.fields.phone.hint,
                      maxLength: contactLimits.phone.max,
                    })}
                    {renderInput("email", {
                      type: "email",
                      inputMode: "email",
                      autoComplete: "email",
                      maxLength: contactLimits.email.max,
                    })}

                    <div
                      className={styles["field"]}
                      data-invalid={Boolean(errors.sector)}
                    >
                      <label
                        htmlFor="contact-sector"
                        className={styles["field-label"]}
                      >
                        {content.fields.sector.label}
                        <span className={styles["field-optional"]}>
                          {content.optional}
                        </span>
                      </label>
                      <div className={styles["select-wrap"]}>
                        <select
                          id="contact-sector"
                          name="sector"
                          autoComplete="organization-title"
                          className={styles["field-input"]}
                          value={values.sector}
                          aria-invalid={Boolean(errors.sector)}
                          aria-describedby={describedBy("sector")}
                          onChange={(event) =>
                            updateValue(
                              "sector",
                              isSectorKey(event.target.value)
                                ? event.target.value
                                : "",
                            )
                          }
                          onBlur={() => handleBlur("sector")}
                        >
                          <option value="">
                            {content.fields.sector.placeholder}
                          </option>
                          {sectorKeys.map((key) => (
                            <option key={key} value={key}>
                              {content.fields.sector.options[key]}
                            </option>
                          ))}
                        </select>
                      </div>
                      {renderError("sector")}
                    </div>
                  </div>
                </fieldset>
              )}

              {step === 2 && (
                <fieldset className={styles["fieldset"]}>
                  <legend className={styles["legend"]}>
                    <h3 ref={headingRef} tabIndex={-1}>
                      {content.steps[2]}
                    </h3>
                  </legend>
                  <p className={styles["step-hint"]}>{content.stepHints[2]}</p>

                  <div
                    className={styles["field"]}
                    data-invalid={Boolean(errors.message)}
                  >
                    <label
                      htmlFor="contact-message"
                      className={styles["visually-hidden"]}
                    >
                      {content.fields.message.label}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      aria-required="true"
                      maxLength={contactLimits.message.max}
                      placeholder={content.fields.message.placeholder}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={describedBy("message", true)}
                      className={`${styles["field-input"]} ${styles["field-textarea"]}`}
                      value={values.message}
                      onChange={(event) =>
                        updateValue("message", event.target.value)
                      }
                      onBlur={() => handleBlur("message")}
                    />
                    <div className={styles["field-meta"]}>
                      <p id="contact-message-hint" className={styles["field-hint"]}>
                        {content.fields.message.hint
                          .replace("{min}", String(contactLimits.message.min))
                          .replace("{max}", String(contactLimits.message.max))}
                      </p>
                      <span
                        className={styles["field-counter"]}
                        data-ready={messageLength >= contactLimits.message.min}
                        aria-hidden="true"
                      >
                        {content.fields.message.counter
                          .replace("{count}", String(messageLength))
                          .replace("{max}", String(contactLimits.message.max))}
                      </span>
                    </div>
                    {renderError("message")}
                  </div>

                  <div
                    className={styles["consent"]}
                    data-invalid={Boolean(errors.consent)}
                  >
                    <div className={styles["consent-row"]}>
                      <input
                        id="contact-consent"
                        name="consent"
                        type="checkbox"
                        className={styles["consent-input"]}
                        checked={values.consent}
                        required
                        aria-required="true"
                        aria-invalid={Boolean(errors.consent)}
                        aria-describedby={describedBy("consent")}
                        onChange={(event) =>
                          updateValue("consent", event.target.checked)
                        }
                      />
                      <label
                        htmlFor="contact-consent"
                        className={styles["consent-label"]}
                      >
                        <span className={styles["consent-box"]} aria-hidden="true">
                          <CheckMark />
                        </span>
                        <span>{content.consent.label}</span>
                      </label>
                    </div>
                    <details className={styles["consent-details"]}>
                      <summary>{content.consent.summaryTitle}</summary>
                      <p>{content.consent.summary}</p>
                    </details>
                    {renderError("consent")}
                  </div>
                </fieldset>
              )}
            </div>

            {formError && (
              <p className={styles["form-error"]} role="alert">
                {getErrorText(formError)}
              </p>
            )}

            <div className={styles["actions"]}>
              {step > 0 && (
                <Button
                  type="button"
                  variant="secondary"
                  theme="light"
                  size="md"
                  onClick={() => goToStep(step - 1)}
                  disabled={isSending}
                >
                  {content.back}
                </Button>
              )}
              {step === lastStep && (
                <Button
                  type="button"
                  variant="secondary"
                  theme="light"
                  size="md"
                  icon={<WhatsAppIcon size={18} />}
                  iconPosition="start"
                  onClick={handleWhatsApp}
                  disabled={isSending}
                  aria-label={content.whatsapp.actionLabel}
                  className={styles["whatsapp"]}
                >
                  {content.whatsapp.action}
                </Button>
              )}
              <Button
                type="submit"
                variant="primary"
                theme="lime"
                size="md"
                icon={<ArrowIcon />}
                iconPosition="end"
                disabled={isSending}
                aria-busy={isSending}
                className={styles["submit"]}
              >
                {step < lastStep
                  ? content.next
                  : isSending
                    ? content.sending
                    : content.submit}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
