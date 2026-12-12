import type { ServiceSlug } from "@/i18n/dictionaries/types";
import styles from "./ServiceIcon.module.css";

type ServiceIconProps = {
  slug: ServiceSlug;
  size: number;
  strokeWidth?: number;
};

function IconParts({ slug }: { slug: ServiceSlug }) {
  switch (slug) {
    case "web-design":
      return (
        <>
          <rect x="2.5" y="3.5" width="19" height="13" rx="2" />
          <path d="M8 20.5h8M12 16.5v4" />
          <rect
            className={styles["panel"]}
            x="5.5"
            y="6.5"
            width="7"
            height="4.5"
            rx="1"
          />
          <path className={styles["line"]} d="M5.5 13.5h6" />
        </>
      );
    case "e-commerce":
      return (
        <>
          <g className={styles["tilt"]}>
            <path d="M5 8.5h14l-1.2 11.5H6.2L5 8.5Z" />
            <path d="M9 8.5V7a3 3 0 0 1 6 0v1.5" />
          </g>
          <circle
            className={styles["drop"]}
            cx="12"
            cy="14"
            r="1.6"
            fill="currentColor"
          />
        </>
      );
    case "seo-geo":
      return (
        <>
          <circle cx="10.5" cy="10.5" r="6" />
          <path d="m20.5 20.5-5.6-5.6" />
          <circle className={styles["pulse"]} cx="10.5" cy="10.5" r="3" />
        </>
      );
    case "social-media":
      return (
        <>
          <path d="m8 11 8-3.8M8 13l8 3.8" />
          <circle className={styles["node"]} cx="6" cy="12" r="2.2" />
          <circle className={styles["node"]} cx="18" cy="6" r="2.2" />
          <circle className={styles["node"]} cx="18" cy="18" r="2.2" />
        </>
      );
    case "content-production":
      return (
        <>
          <path
            className={styles["draw"]}
            d="M3.5 20c2.5-.8 4.5-3.5 7.5-3.5s4 2.5 8.5 1.8"
          />
          <path
            className={styles["pen"]}
            d="m14.5 3.5 4 4-7 7h-4v-4l7-7Z"
          />
        </>
      );
    case "advertising":
      return (
        <>
          <circle className={styles["ring"]} cx="12" cy="12" r="9" />
          <circle className={styles["ring"]} cx="12" cy="12" r="5.5" />
          <circle
            className={styles["ring"]}
            cx="12"
            cy="12"
            r="2"
            fill="currentColor"
          />
        </>
      );
    case "photo-video":
      return (
        <>
          <path d="M3 8.5a2 2 0 0 1 2-2h2l1.5-2h7l1.5 2h2a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8.5Z" />
          <circle className={styles["lens"]} cx="12" cy="13" r="3.6" />
          <circle
            className={styles["rec"]}
            cx="18"
            cy="9.5"
            r="0.9"
            fill="currentColor"
          />
        </>
      );
    case "brand-identity":
      return (
        <>
          <rect
            className={styles["spin"]}
            x="3.5"
            y="3.5"
            width="9"
            height="9"
            rx="1.5"
          />
          <circle className={styles["orbit"]} cx="15.5" cy="15.5" r="5" />
        </>
      );
    case "brand-strategy":
      return (
        <>
          <circle cx="12" cy="12" r="9" />
          <path
            className={styles["needle"]}
            d="m15.5 8.5-2 5-5 2 2-5 5-2Z"
          />
        </>
      );
  }
}

export function ServiceIcon({ slug, size, strokeWidth = 1.7 }: ServiceIconProps) {
  return (
    <svg
      className={styles["icon"]}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <IconParts slug={slug} />
    </svg>
  );
}
