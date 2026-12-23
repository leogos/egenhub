import Link from "next/link";
import type { FAQContent, ServiceSlug } from "@/i18n/dictionaries/types";
import { ServiceIcon } from "../services/ServiceIcon";
import styles from "./page.module.css";

type PackageItem = {
  slug: ServiceSlug;
  title: string;
  href: string;
};

type PackagesPageProps = {
  title: string;
  items: PackageItem[];
  action: string;
  actionLabel: string;
  faq: FAQContent;
};

export function PackagesPage({
  title,
  items,
  action,
  actionLabel,
  faq,
}: PackagesPageProps) {
  return (
    <main className={styles["packages-page"]}>
      <section
        className={styles["packages-section"]}
        aria-labelledby="packages-title"
      >
        <h1 id="packages-title" className={styles["title"]}>
          {title}
        </h1>

        <ul className={styles["grid"]}>
          {items.map((item) => (
            <li className={styles["card"]} key={item.slug}>
              <span className={styles["icon"]} aria-hidden="true">
                <ServiceIcon slug={item.slug} size={44} strokeWidth={1.5} />
              </span>
              <h2 className={styles["card-title"]}>{item.title}</h2>
              <Link
                className={styles["action"]}
                href={item.href}
                aria-label={actionLabel.replace("{title}", item.title)}
              >
                {action}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles["faq"]} aria-labelledby="packages-faq-title">
        <h2 id="packages-faq-title" className={styles["faq-title"]}>
          {faq.title}
        </h2>
        <p className={styles["faq-description"]}>{faq.description}</p>

        <div className={styles["faq-list"]}>
          {faq.items.map((item) => (
            <details className={styles["faq-item"]} key={item.question}>
              <summary className={styles["faq-question"]}>
                <span>{item.question}</span>
                <span className={styles["faq-icon"]} aria-hidden="true">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    focusable="false"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <p className={styles["faq-answer"]}>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
