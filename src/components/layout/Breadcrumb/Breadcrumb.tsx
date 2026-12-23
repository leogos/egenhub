import Link from "next/link";
import type { AppRoute, Locale } from "@/i18n/config";
import { blogLabels } from "@/components/sections/Blog/blog.utils";
import {
  getPageBreadcrumbs,
  type BreadcrumbItem,
} from "./Breadcrumb.utils";
import styles from "./Breadcrumb.module.css";

type BreadcrumbProps = {
  lang: Locale;
  route?: AppRoute;
  items?: BreadcrumbItem[];
};

export function Breadcrumb({ lang, route, items }: BreadcrumbProps) {
  const list = items ?? (route ? getPageBreadcrumbs(lang, route) : []);

  if (list.length === 0) return null;

  return (
    <nav
      className={styles["breadcrumb"]}
      aria-label={blogLabels[lang].breadcrumbLabel}
    >
      <div className="container">
        <ol className={styles["list"]}>
          {list.map((item, index) => {
            const isLast = index === list.length - 1;

            return (
              <li
                key={item.path}
                className={isLast ? styles["item-current"] : styles["item"]}
              >
                {isLast ? (
                  <span className={styles["current"]} aria-current="page">
                    {item.label}
                  </span>
                ) : (
                  <Link className={styles["link"]} href={item.path}>
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
