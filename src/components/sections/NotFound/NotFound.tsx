"use client";

import { useEffect, useRef } from "react";
import { ButtonLink } from "@/components/ui/Button/Button";
import type { Locale } from "@/i18n/config";
import type { NotFoundContent } from "@/i18n/dictionaries/types";
import styles from "./NotFound.module.css";

type NotFoundProps = {
  lang: Locale;
  content: NotFoundContent;
  contactHref: string;
};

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

export function NotFound({ lang, content: text, contactHref }: NotFoundProps) {
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const visual = visualRef.current;

    if (!visual) return;

    const observer = new IntersectionObserver(([entry]) => {
      visual.dataset.active = entry.isIntersecting ? "true" : "false";
    });

    observer.observe(visual);

    return () => observer.disconnect();
  }, []);

  return (
    <main className={styles["not-found"]}>
      <section
        className={styles["not-found-section"]}
        aria-labelledby="not-found-title"
      >
        <div className={styles["not-found-grid"]} aria-hidden="true" />
        <div className={styles["not-found-glow"]} aria-hidden="true" />

        <div className={styles["not-found-inner"]}>
          <div className={styles["not-found-content"]}>
            <span className={styles.eyebrow}>{text.eyebrow}</span>

            <h1 id="not-found-title" className={styles.title}>
              {text.title}
            </h1>

            <p className={styles.description}>{text.description}</p>

            <div className={styles.actions}>
              <ButtonLink
                href={`/${lang}`}
                variant="primary"
                theme="lime"
                size="lg"
                icon={<ArrowIcon />}
                iconPosition="end"
              >
                {text.home}
              </ButtonLink>

              <ButtonLink
                href={contactHref}
                variant="secondary"
                theme="light"
                size="lg"
              >
                {text.contact}
              </ButtonLink>
            </div>
          </div>

          <div
            ref={visualRef}
            className={styles.visual}
            aria-hidden="true"
          >
            <span className={styles.code}>404</span>

            <div className={styles.searcher}>
              <svg
                className={styles.magnifier}
                viewBox="0 0 240 240"
                fill="none"
              >
                <circle
                  className={styles["lens-fill"]}
                  cx="100"
                  cy="100"
                  r="64"
                />
                <circle
                  className={styles["lens-scan"]}
                  cx="100"
                  cy="100"
                  r="50"
                />
                <circle
                  className={styles["lens-ring"]}
                  cx="100"
                  cy="100"
                  r="64"
                />
                <path
                  className={styles["lens-glint"]}
                  d="M64 88a40 40 0 0 1 24-26"
                />
                <path className={styles.handle} d="M150 150l52 52" />
              </svg>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
