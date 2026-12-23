"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { getLocalizedPath, type Locale } from "@/i18n/config";
import type { ConsentContent } from "@/i18n/dictionaries/consent";
import {
  consentChangeEvent,
  consentOpenEvent,
  gaMeasurementId,
  readConsent,
  saveConsent,
  type ConsentChoice,
} from "@/lib/consent/consent";
import styles from "./CookieConsent.module.css";

type CookieConsentProps = {
  lang: Locale;
  content: ConsentContent["banner"];
};

type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

function subscribe(onChange: () => void) {
  window.addEventListener(consentChangeEvent, onChange);
  window.addEventListener("storage", onChange);

  return () => {
    window.removeEventListener(consentChangeEvent, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getSnapshot() {
  return readConsent() ?? "unset";
}

function getServerSnapshot() {
  return "pending";
}

function clearAnalyticsCookies() {
  const host = window.location.hostname;
  const parts = host.split(".");
  const domains = [host, `.${host}`];

  if (parts.length > 2) domains.push(`.${parts.slice(-2).join(".")}`);

  document.cookie
    .split(";")
    .map((cookie) => cookie.split("=")[0].trim())
    .filter(
      (name) => name === "_ga" || name === "_gid" || name.startsWith("_ga_"),
    )
    .forEach((name) => {
      const expired = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;

      document.cookie = expired;
      domains.forEach((domain) => {
        document.cookie = `${expired}; domain=${domain}`;
      });
    });
}

export function CookieConsent({ lang, content }: CookieConsentProps) {
  const choice = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [reopened, setReopened] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const visible = choice === "unset" || reopened;

  useEffect(() => {
    const open = () => {
      returnFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      setReopened(true);
    };

    window.addEventListener(consentOpenEvent, open);

    return () => window.removeEventListener(consentOpenEvent, open);
  }, []);

  useEffect(() => {
    if (reopened) titleRef.current?.focus();
  }, [reopened]);

  const decide = (value: ConsentChoice) => {
    saveConsent(value);

    (window as GtagWindow).gtag?.("consent", "update", {
      analytics_storage: value,
    });

    if (value === "denied") clearAnalyticsCookies();

    setReopened(false);
    returnFocusRef.current?.focus();
    returnFocusRef.current = null;
  };

  return (
    <>
      {choice === "granted" && gaMeasurementId ? (
        <>
          <Script
            id="ga-loader"
            src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
            strategy="afterInteractive"
          />
          <Script id="ga-config" strategy="afterInteractive">
            {`gtag("js",new Date());gtag("config","${gaMeasurementId}");`}
          </Script>
        </>
      ) : null}

      {visible ? (
        <div
          className={styles["banner"]}
          role="dialog"
          aria-modal="false"
          aria-label={content.label}
          aria-describedby="cookie-consent-description"
        >
          <h2
            className={styles["title"]}
            id="cookie-consent-title"
            ref={titleRef}
            tabIndex={-1}
          >
            {content.title}
          </h2>
          <p className={styles["description"]} id="cookie-consent-description">
            {content.description}{" "}
            <Link
              className={styles["link"]}
              href={getLocalizedPath(lang, "/cookies")}
            >
              {content.policyLink}
            </Link>
            .
          </p>
          <div className={styles["actions"]}>
            <button
              type="button"
              className={styles["action"]}
              onClick={() => decide("denied")}
            >
              {content.reject}
            </button>
            <button
              type="button"
              className={styles["action"]}
              onClick={() => decide("granted")}
            >
              {content.accept}
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
