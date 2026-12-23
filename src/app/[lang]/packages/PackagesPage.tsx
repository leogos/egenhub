import Link from "next/link";
import type { ServiceSlug } from "@/i18n/dictionaries/types";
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
};

export function PackagesPage({
  title,
  items,
  action,
  actionLabel,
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
    </main>
  );
}
