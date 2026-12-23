"use client";

import {
  useEffect,
  useRef,
  useState,
  useTransition,
  type FormEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button/Button";
import type { Locale } from "@/i18n/config";
import type { ContactContent } from "@/i18n/dictionaries/types";
import {
  channelQueryValues,
  contactChannels,
  contactPeriods,
  contactPlatforms,
  contactServices,
  izmirDistricts,
  type ContactService,
} from "@/lib/contact/contact.data";
import {
  contactFieldOrder,
  contactLimits,
  emptyContactValues,
  getMaxDateIso,
  getTodayIso,
  isDistrict,
  isService,
  validateContact,
  validateField,
  type ContactErrors,
  type ContactField,
  type ContactFieldError,
  type ContactFormError,
  type ContactValues,
} from "@/lib/contact/validation";
import { submitContact } from "./actions";
import styles from "./ContactForm.module.css";

type ContactFormProps = {
  lang: Locale;
  content: ContactContent["form"];
  serviceLabels: Record<ContactService, string>;
  privacyHref: string;
  children: ReactNode;
};

const fieldTargets: Record<ContactField, string> = {
  channel: "contact-channel-visit",
  district: "contact-district",
  address: "contact-address",
  platform: "contact-platform-meet",
  date: "contact-date",
  period: "contact-period-morning",
  name: "contact-name",
  phone: "contact-phone",
  email: "contact-email",
  service: "contact-service",
  business: "contact-business",
  sector: "contact-sector",
  message: "contact-message",
  consent: "contact-consent",
};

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

function SubmitSpinner() {
  return (
    <svg
      className={styles["spinner"]}
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="9"
        cy="9"
        r="6.5"
        stroke="currentColor"
        strokeOpacity="0.3"
        strokeWidth="2"
      />
      <path
        d="M9 2.5a6.5 6.5 0 0 1 6.5 6.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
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
  content,
  serviceLabels,
  privacyHref,
  children,
}: ContactFormProps) {
  const [values, setValues] = useState<ContactValues>(emptyContactValues);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<ContactField, boolean>>
  >({});
  const [formError, setFormError] = useState<ContactFormError | null>(null);
  const [success, setSuccess] = useState(false);
  const [sentChannel, setSentChannel] = useState<ContactValues["channel"]>("");
  const [announcement, setAnnouncement] = useState("");
  const [today, setToday] = useState("");
  const [isSending, startTransition] = useTransition();
  const startedAtRef = useRef(0);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const focusRef = useRef<string | null>(null);

  const submitLabel = values.channel
    ? content.channel[values.channel].title
    : content.submit;

  const maxDate = today ? getMaxDateIso(today) : undefined;

  const getErrorText = (error: ContactFieldError | ContactFormError) =>
    content.errors[error]
      .replace("{min}", String(contactLimits.message.min))
      .replace("{max}", String(contactLimits.message.max));

  useEffect(() => {
    startedAtRef.current = Date.now();

    const frame = window.requestAnimationFrame(() => {
      setToday(getTodayIso());

      const url = new URL(window.location.href);
      const serviceParam = url.searchParams.get("service");
      const service = isService(serviceParam) ? serviceParam : undefined;
      const channel =
        channelQueryValues[url.searchParams.get("kanal") ?? ""] ??
        (service ? "quote" : undefined);

      if (channel) {
        setValues((current) => ({
          ...current,
          channel,
          service: channel === "quote" && service ? service : current.service,
        }));
      }

      if (url.searchParams.has("kanal") || url.searchParams.has("service")) {
        url.searchParams.delete("kanal");
        url.searchParams.delete("service");
        window.history.replaceState(window.history.state, "", url);
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const target = focusRef.current;

    focusRef.current = null;

    if (target) document.getElementById(target)?.focus();
  }, [errors, success]);

  useEffect(() => {
    if (success) successRef.current?.focus();
  }, [success]);

  const revalidate = (
    field: ContactField,
    nextValues: ContactValues,
    force = false,
  ) => {
    if (!force && !touched[field] && !errors[field]) return;

    const error = validateField(field, nextValues, today);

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

  const selectChannel = (channel: ContactValues["channel"]) => {
    const nextValues = { ...values, channel };

    setValues(nextValues);
    setFormError(null);
    setErrors((current) => {
      const next = { ...current };

      delete next.channel;
      delete next.district;
      delete next.platform;
      delete next.service;

      return next;
    });
  };

  useEffect(() => {
    const handleChannel = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;

      if (detail === "online" || detail === "visit" || detail === "quote") {
        selectChannel(detail);
      }
    };

    window.addEventListener("contact:channel", handleChannel);

    return () => window.removeEventListener("contact:channel", handleChannel);
  });

  const handleBlur = (field: ContactField) => {
    setTouched((current) => ({ ...current, [field]: true }));
    revalidate(field, values, true);
  };

  const showErrors = (nextErrors: ContactErrors) => {
    const fields = Object.keys(nextErrors) as ContactField[];
    const first = contactFieldOrder.find((field) => fields.includes(field));

    setErrors(nextErrors);
    setTouched((current) => ({
      ...current,
      ...Object.fromEntries(fields.map((field) => [field, true])),
    }));

    if (first) focusRef.current = fieldTargets[first];
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSending) return;

    const allErrors = validateContact(values, today);

    if (Object.keys(allErrors).length) {
      showErrors(allErrors);
      setAnnouncement(content.errors.invalid);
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
          setValues(emptyContactValues);
          setErrors({});
          setTouched({});
          setSentChannel(values.channel);
          setSuccess(true);
          setAnnouncement(content.success.title);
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
    setSuccess(false);
    setAnnouncement("");
  };

  const describedBy = (field: ContactField, hint?: boolean) =>
    [
      hint ? `contact-${field}-hint` : "",
      errors[field] ? `contact-${field}-error` : "",
    ]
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
    field: "name" | "phone" | "email" | "business" | "sector",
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
  const isQuote = values.channel === "quote";
  const isMeeting = values.channel === "visit" || values.channel === "online";

  return (
    <div className={styles["form-layout"]}>
      <div className={styles["form-aside"]}>
        <div className={styles["form-intro"]}>{children}</div>

        {!success && (
          <fieldset
            className={styles["fieldset"]}
            aria-describedby={
              ["contact-channel-intro", errors.channel ? "contact-channel-error" : ""]
                .filter(Boolean)
                .join(" ")
            }
          >
            <legend className={styles["legend"]}>
              <h3>{content.channel.legend}</h3>
            </legend>
            <p id="contact-channel-intro" className={styles["step-hint"]}>
              {content.channel.intro}
            </p>

            <ul className={styles["channels"]}>
              {contactChannels.map((channel) => (
                <li key={channel} className={styles["channel"]}>
                  <input
                    id={`contact-channel-${channel}`}
                    type="radio"
                    name="channel"
                    value={channel}
                    className={styles["channel-input"]}
                    checked={values.channel === channel}
                    required
                    onChange={() => selectChannel(channel)}
                  />
                  <label
                    htmlFor={`contact-channel-${channel}`}
                    className={styles["channel-card"]}
                  >
                    <span className={styles["channel-title"]}>
                      {content.channel[channel].title}
                    </span>
                    <span className={styles["channel-text"]}>
                      {content.channel[channel].description}
                    </span>
                    <span className={styles["channel-check"]} aria-hidden="true">
                      <CheckMark />
                    </span>
                  </label>
                </li>
              ))}
            </ul>
            {values.channel !== "" && (
              <p className={styles["channel-info"]} role="status">
                {content.channel[values.channel].info}
              </p>
            )}
            {renderError("channel")}
          </fieldset>
        )}
      </div>

      <div className={styles["form-panel"]}>
        <p
          className={styles["visually-hidden"]}
          role="status"
          aria-live="polite"
        >
          {announcement}
        </p>

        {success ? (
          <div className={styles["success"]}>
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
            <h3
              ref={successRef}
              tabIndex={-1}
              className={styles["success-title"]}
            >
              {content.success.title}
            </h3>
            <p className={styles["success-text"]}>
              {sentChannel === "quote"
                ? content.quote.successText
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

            <fieldset className={styles["fieldset"]}>
              <legend className={styles["visually-hidden"]}>
                {content.detailsLegend}
              </legend>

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
                {isQuote && (
                  <div
                    className={styles["field"]}
                    data-invalid={Boolean(errors.service)}
                  >
                    <label
                      htmlFor="contact-service"
                      className={styles["field-label"]}
                    >
                      {content.quote.serviceLabel}
                      <span
                        className={styles["field-required"]}
                        aria-hidden="true"
                      >
                        *
                      </span>
                    </label>
                    <div className={styles["select-wrap"]}>
                      <select
                        id="contact-service"
                        name="service"
                        required
                        aria-required="true"
                        className={styles["field-input"]}
                        value={values.service}
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={describedBy("service")}
                        onChange={(event) =>
                          updateValue(
                            "service",
                            isService(event.target.value)
                              ? event.target.value
                              : "",
                          )
                        }
                        onBlur={() => handleBlur("service")}
                      >
                        <option value="">
                          {content.quote.servicePlaceholder}
                        </option>
                        {contactServices.map((service) => (
                          <option key={service} value={service}>
                            {serviceLabels[service]}
                          </option>
                        ))}
                      </select>
                    </div>
                    {renderError("service")}
                  </div>
                )}
                {renderInput("business", {
                  type: "text",
                  autoComplete: "organization",
                  maxLength: contactLimits.business.max,
                })}
                {renderInput("sector", {
                  type: "text",
                  autoComplete: "off",
                  maxLength: contactLimits.sector.max,
                })}

                {isMeeting && (
                  <div
                    className={styles["field"]}
                    data-invalid={Boolean(errors.date)}
                  >
                    <label
                      htmlFor="contact-date"
                      className={styles["field-label"]}
                    >
                      {content.schedule.dateLabel}
                      <span className={styles["field-optional"]}>
                        {content.optional}
                      </span>
                    </label>
                    <input
                      id="contact-date"
                      name="date"
                      type="date"
                      min={today || undefined}
                      max={maxDate}
                      className={styles["field-input"]}
                      value={values.date}
                      aria-invalid={Boolean(errors.date)}
                      aria-describedby={describedBy("date", true)}
                      onChange={(event) =>
                        updateValue("date", event.target.value)
                      }
                      onBlur={() => handleBlur("date")}
                    />
                    <p id="contact-date-hint" className={styles["field-hint"]}>
                      {content.schedule.dateHint}
                    </p>
                    {renderError("date")}
                  </div>
                )}

                {values.channel === "visit" && (
                  <div
                    className={styles["field"]}
                    data-invalid={Boolean(errors.district)}
                  >
                    <label
                      htmlFor="contact-district"
                      className={styles["field-label"]}
                    >
                      {content.visit.districtLabel}
                      <span
                        className={styles["field-required"]}
                        aria-hidden="true"
                      >
                        *
                      </span>
                    </label>
                    <div className={styles["select-wrap"]}>
                      <select
                        id="contact-district"
                        name="district"
                        required
                        aria-required="true"
                        className={styles["field-input"]}
                        value={values.district}
                        aria-invalid={Boolean(errors.district)}
                        aria-describedby={describedBy("district")}
                        onChange={(event) =>
                          updateValue(
                            "district",
                            isDistrict(event.target.value)
                              ? event.target.value
                              : "",
                          )
                        }
                        onBlur={() => handleBlur("district")}
                      >
                        <option value="">
                          {content.visit.districtPlaceholder}
                        </option>
                        {izmirDistricts.map((district) => (
                          <option key={district} value={district}>
                            {district}
                          </option>
                        ))}
                      </select>
                    </div>
                    {renderError("district")}
                  </div>
                )}

                {values.channel === "online" && (
                  <fieldset
                    className={`${styles["fieldset"]} ${styles["subset"]}`}
                    aria-describedby={describedBy("platform")}
                  >
                    <legend className={styles["field-label"]}>
                      {content.online.legend}
                      <span
                        className={styles["field-required"]}
                        aria-hidden="true"
                      >
                        *
                      </span>
                    </legend>
                    <ul className={styles["chips"]}>
                      {contactPlatforms.map((platform) => (
                        <li key={platform}>
                          <input
                            id={`contact-platform-${platform}`}
                            type="radio"
                            name="platform"
                            value={platform}
                            className={styles["chip-input"]}
                            checked={values.platform === platform}
                            required
                            onChange={() => updateValue("platform", platform)}
                          />
                          <label
                            htmlFor={`contact-platform-${platform}`}
                            className={`${styles["chip"]} ${styles["chip-plain"]}`}
                          >
                            <span className={styles["chip-text"]}>
                              {content.online.platforms[platform]}
                            </span>
                          </label>
                        </li>
                      ))}
                    </ul>
                    {renderError("platform")}
                  </fieldset>
                )}

                {isMeeting && (
                  <fieldset
                    className={`${styles["fieldset"]} ${styles["subset"]}`}
                    aria-describedby={describedBy("period")}
                  >
                    <legend className={styles["field-label"]}>
                      {content.schedule.periodLegend}
                      <span className={styles["field-optional"]}>
                        {content.optional}
                      </span>
                    </legend>
                    <ul className={styles["chips"]}>
                      {contactPeriods.map((period) => (
                        <li key={period}>
                          <input
                            id={`contact-period-${period}`}
                            type="radio"
                            name="period"
                            value={period}
                            className={styles["chip-input"]}
                            checked={values.period === period}
                            onChange={() => updateValue("period", period)}
                            onClick={() => {
                              if (values.period === period) {
                                updateValue("period", "");
                              }
                            }}
                          />
                          <label
                            htmlFor={`contact-period-${period}`}
                            className={`${styles["chip"]} ${styles["chip-plain"]}`}
                          >
                            <span className={styles["chip-text"]}>
                              {content.schedule.periods[period]}
                            </span>
                          </label>
                        </li>
                      ))}
                    </ul>
                    {renderError("period")}
                  </fieldset>
                )}

                {values.channel === "visit" && (
                  <div
                    className={`${styles["field"]} ${styles["field-wide"]}`}
                    data-invalid={Boolean(errors.address)}
                  >
                    <label
                      htmlFor="contact-address"
                      className={styles["field-label"]}
                    >
                      {content.visit.addressLabel}
                      <span className={styles["field-optional"]}>
                        {content.optional}
                      </span>
                    </label>
                    <input
                      id="contact-address"
                      name="address"
                      type="text"
                      autoComplete="street-address"
                      maxLength={contactLimits.address.max}
                      placeholder={content.visit.addressPlaceholder}
                      className={styles["field-input"]}
                      value={values.address}
                      aria-invalid={Boolean(errors.address)}
                      aria-describedby={describedBy("address", true)}
                      onChange={(event) =>
                        updateValue("address", event.target.value)
                      }
                      onBlur={() => handleBlur("address")}
                    />
                    <p
                      id="contact-address-hint"
                      className={styles["field-hint"]}
                    >
                      {content.visit.addressHint}
                    </p>
                    {renderError("address")}
                  </div>
                )}
              </div>

              {isMeeting && (
                <p className={styles["note"]}>{content.schedule.note}</p>
              )}

              <div
                className={styles["field"]}
                data-invalid={Boolean(errors.message)}
              >
                <label
                  htmlFor="contact-message"
                  className={styles["field-label"]}
                >
                  {isQuote
                    ? content.quote.noteLabel
                    : content.fields.message.label}
                  {isQuote ? (
                    <span className={styles["field-optional"]}>
                      {content.optional}
                    </span>
                  ) : (
                    <span
                      className={styles["field-required"]}
                      aria-hidden="true"
                    >
                      *
                    </span>
                  )}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  required={!isQuote}
                  aria-required={!isQuote}
                  maxLength={contactLimits.message.max}
                  placeholder={
                    isQuote
                      ? content.quote.notePlaceholder
                      : content.fields.message.placeholder
                  }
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
                    {(isQuote
                      ? content.quote.noteHint
                      : content.fields.message.hint
                    )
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
                <div className={styles["consent-extra"]}>
                  <details className={styles["consent-details"]}>
                    <summary>{content.consent.summaryTitle}</summary>
                    <p>{content.consent.summary}</p>
                  </details>
                  <Link
                    href={privacyHref}
                    className={styles["consent-link"]}
                  >
                    {content.consent.linkLabel}
                  </Link>
                </div>
                {renderError("consent")}
              </div>
            </fieldset>

            {formError && (
              <p className={styles["form-error"]} role="alert">
                {getErrorText(formError)}
              </p>
            )}

            <div className={styles["actions"]}>
              <Button
                type="submit"
                variant="primary"
                theme="lime"
                size="md"
                icon={isSending ? <SubmitSpinner /> : <ArrowIcon />}
                iconPosition="end"
                disabled={isSending}
                aria-busy={isSending}
                className={styles["submit"]}
              >
                <span className={styles["submit-label"]}>
                  <span>{isSending ? content.sending : submitLabel}</span>
                  <span
                    className={styles["submit-label-ghost"]}
                    aria-hidden="true"
                  >
                    {isSending ? submitLabel : content.sending}
                  </span>
                </span>
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
