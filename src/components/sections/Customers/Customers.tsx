
"use client";

import { useRef } from "react";
import { ButtonLink } from "@/components/ui/Button/Button";
import type { CustomersContent } from "@/i18n/dictionaries/types";
import {
  useCustomersAnimation,
  useCustomersParticles,
} from "./Customers.animation";
import { CustomersMarquees } from "./CustomersMarquees";
import styles from "./Customers.module.css";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12h14m-7-7 7 7-7 7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type CustomersProps = {
  content: CustomersContent;
  contactHref: string;
};

export function Customers({ content, contactHref }: CustomersProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useCustomersParticles(stageRef, canvasRef);
  useCustomersAnimation(sectionRef, pinRef, stageRef);

  return (
    <section
      ref={sectionRef}
      id="customers"
      className={styles["customers-section"]}
      aria-labelledby="customers-heading"
    >
      <div
        ref={pinRef}
        className={styles["customers-pin"]}
        data-customers-pin
      >
        <div
          ref={stageRef}
          className={styles["customers-stage"]}
          data-customers-stage
        >
          <canvas
            ref={canvasRef}
            className={styles["customers-particles"]}
            aria-hidden="true"
          />

          <div className={styles["customers-container"]}>
            <header
              className={styles["customers-header"]}
              data-customers-header
            >
              <span className={styles["customers-eyebrow"]}>
                {content.eyebrow}
              </span>

              <h2
                id="customers-heading"
                className={styles["customers-title"]}
              >
                {content.title}
              </h2>

              <p className={styles["customers-description"]}>
                {content.description}
              </p>
            </header>

            <CustomersMarquees content={content} />

            <div className={styles["customers-cta"]} data-customers-cta>
              <ButtonLink
                href={contactHref}
                variant="primary"
                theme="lime"
                size="md"
                icon={<ArrowIcon />}
                iconPosition="end"
              >
                {content.cta}
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
