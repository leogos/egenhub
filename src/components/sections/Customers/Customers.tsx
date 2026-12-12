
"use client";

import Image from "next/image";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/Button/Button";
import type {
  CustomerCategory,
  CustomersContent,
} from "@/i18n/dictionaries/types";
import {
  useCustomersAnimation,
  useCustomersParticles,
} from "./Customers.animation";
import styles from "./Customers.module.css";

type Customer = {
  name: string;
  category: CustomerCategory;
  image: string;
};

const customers: Customer[] = [
  {
    name: "My Trend Markt",
    category: "brandIdentity",
    image: "/images/mtm@2x.avif",
  },
  {
    name: "Tropikal Meyve Sepetim",
    category: "socialMedia",
    image: "/images/tms@2px.avif",
  },
  {
    name: "Tarım Ekonomisi Derneği",
    category: "website",
    image: "/images/tarekoder@2x.avif",
  },
  {
    name: "Tayfun Özkaya",
    category: "website",
    image: "/images/tozkaya@2x.avif",
  },
  {
    name: "Klinik Psikolog Gülşah Sak",
    category: "website",
    image: "/images/gulsah-sak.png",
  },
  {
    name: "Klinik Psikolog Pınar Olsen",
    category: "website",
    image: "/images/pinar-olsen.png",
  },
];

function CustomerCard({
  customer,
  content,
  decorative = false,
}: {
  customer: Customer;
  content: CustomersContent;
  decorative?: boolean;
}) {
  return (
    <article className={styles["customer-card"]} data-customers-card>
      <div className={styles["customer-logo"]} data-customers-logo>
        <Image
          src={customer.image}
          alt={
            decorative ? "" : content.logoAlt.replace("{name}", customer.name)
          }
          fill
          sizes="(max-width: 640px) 120px, 160px"
        />
      </div>

      <div className={styles["customer-info"]} data-customers-content>
        <h3 className={styles["customer-name"]}>{customer.name}</h3>
        <p className={styles["customer-category"]}>
          {content.categories[customer.category]}
        </p>
      </div>
    </article>
  );
}

function CustomerMarquee({
  items,
  content,
  direction,
}: {
  items: Customer[];
  content: CustomersContent;
  direction: "right" | "left";
}) {
  const directionClass =
    direction === "right"
      ? styles["customers-marquee-right"]
      : styles["customers-marquee-left"];

  return (
    <div
      className={`${styles["customers-marquee"]} ${directionClass}`}
      data-customers-row
    >
      <div className={styles["customers-track"]}>
        <div className={styles["customers-track-group"]} role="list">
          {items.map((customer) => (
            <CustomerCard
              key={customer.name}
              customer={customer}
              content={content}
            />
          ))}
        </div>

        <div
          className={styles["customers-track-group"]}
          role="list"
          aria-hidden="true"
        >
          {items.map((customer) => (
            <CustomerCard
              key={`duplicate-${customer.name}`}
              customer={customer}
              content={content}
              decorative
            />
          ))}
        </div>
      </div>
    </div>
  );
}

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

  const reversedCustomers = [...customers].reverse();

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

            <div className={styles["customers-marquees"]}>
              <CustomerMarquee
                items={customers}
                content={content}
                direction="right"
              />
              <CustomerMarquee
                items={reversedCustomers}
                content={content}
                direction="left"
              />
            </div>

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
