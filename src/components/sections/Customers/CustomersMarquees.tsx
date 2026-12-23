"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type {
  CustomerCategory,
  CustomersContent,
} from "@/i18n/dictionaries/types";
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
    <article className={styles["customer-card"]} role="listitem" data-customers-card>
      <div className={styles["customer-logo"]} data-customers-logo>
        <Image
          src={customer.image}
          alt={
            decorative ? "" : content.logoAlt.replace("{name}", customer.name)
          }
          fill
          sizes="(max-width: 639px) 180px, (max-width: 1023px) 220px, 240px"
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

type CustomersMarqueesProps = {
  content: CustomersContent;
  pauseOffscreen?: boolean;
};

export function CustomersMarquees({
  content,
  pauseOffscreen = false,
}: CustomersMarqueesProps) {
  const marqueesRef = useRef<HTMLDivElement>(null);
  const reversedCustomers = [...customers].reverse();

  useEffect(() => {
    const marquees = marqueesRef.current;

    if (!pauseOffscreen || !marquees) return;

    const observer = new IntersectionObserver(([entry]) => {
      marquees.dataset.paused = String(!entry.isIntersecting);
    });

    observer.observe(marquees);

    return () => observer.disconnect();
  }, [pauseOffscreen]);

  return (
    <div ref={marqueesRef} className={styles["customers-marquees"]}>
      <CustomerMarquee items={customers} content={content} direction="right" />
      <CustomerMarquee
        items={reversedCustomers}
        content={content}
        direction="left"
      />
    </div>
  );
}
