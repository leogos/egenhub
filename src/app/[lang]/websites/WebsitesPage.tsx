"use client";

import { useRef, type ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button/Button";
import { FAQ } from "@/components/sections/FAQ/FAQ";
import { useServicesAnimation } from "./page.animation";
import styles from "./page.module.css";
import { HeroTitleLines } from "../HeroTitleLines";
import Image from "next/image";
import type { WebsitesContent } from "@/i18n/dictionaries/types";

const packageMeta = [
  { number: "01", icon: "layers", featured: false },
  { number: "02", icon: "store", featured: false },
  { number: "03", icon: "monitor", featured: true },
  { number: "04", icon: "bolt", featured: false },
  { number: "05", icon: "cart", featured: false },
];

const includedIcons = [
  "globe",
  "server",
  "lock",
  "phone",
  "gauge",
  "chart",
  "pin",
  "document",
  "backup",
  "support",
];

function PackageIcon({ name }: { name: string }) {
  const common = {
    width: 30,
    height: 30,
    viewBox: "0 0 30 30",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  if (name === "bolt") {
    return (
      <svg {...common}>
        <path d="M17 2 5 16h9l-1 12 12-16h-9l1-10Z" />
      </svg>
    );
  }

  if (name === "monitor") {
    return (
      <svg {...common}>
        <rect x="3" y="4" width="24" height="17" rx="2" />
        <path d="M11 26h8M15 21v5" />
      </svg>
    );
  }

  if (name === "calendar") {
    return (
      <svg {...common}>
        <rect x="3" y="5" width="24" height="22" rx="2" />
        <path d="M9 2v6M21 2v6M3 11h24M9 16h3M18 16h3M9 21h3" />
      </svg>
    );
  }

  if (name === "store") {
    return (
      <svg {...common}>
        <path d="M4 12 6 4h18l2 8" />
        <path d="M4 12c0 2 1.7 3 3.7 3S11.5 14 11.5 12c0 2 1.7 3 3.5 3s3.5-1 3.5-3c0 2 1.7 3 3.7 3S26 14 26 12" />
        <path d="M6 15v11h18V15M12 26v-6h6v6" />
      </svg>
    );
  }

  if (name === "profile") {
    return (
      <svg {...common}>
        <circle cx="15" cy="10" r="5" />
        <path d="M5 26c0-5.5 4.5-9 10-9s10 3.5 10 9" />
      </svg>
    );
  }

  if (name === "cart") {
    return (
      <svg {...common}>
        <path d="M3 4h3l3 16h14l4-11H8" />
        <circle cx="11" cy="25" r="1.5" />
        <circle cx="22" cy="25" r="1.5" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="m15 3 12 7-12 7L3 10l12-7Z" />
      <path d="m3 16 12 7 12-7M3 10v12M27 10v12" />
    </svg>
  );
}

function PackageCardIcon({ name }: { name: string }) {
  const common = {
    className: styles["package-icon-svg"],
    width: 30,
    height: 30,
    viewBox: "0 0 30 30",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
    focusable: false as const,
  };
  const draw = (delay: number) =>
    `${styles["pk-draw"]} ${styles[`pk-d${delay}`]}`;
  const pop = (delay: number) =>
    `${styles["pk-pop"]} ${styles[`pk-d${delay}`]}`;

  if (name === "bolt") {
    return (
      <svg {...common}>
        <path
          className={styles["pk-fill"]}
          d="M17 2 5 16h9l-1 12 12-16h-9l1-10Z"
          fill="currentColor"
          stroke="none"
        />
        <path
          className={draw(0)}
          pathLength={1}
          d="M17 2 5 16h9l-1 12 12-16h-9l1-10Z"
        />
      </svg>
    );
  }

  if (name === "monitor") {
    return (
      <svg {...common}>
        <rect
          className={draw(0)}
          pathLength={1}
          x="3"
          y="4"
          width="24"
          height="17"
          rx="2"
        />
        <path className={draw(1)} pathLength={1} d="M11 26h8M15 21v5" />
        <path className={draw(2)} pathLength={1} d="m8 16 4-4 3 2.5L21 9" />
        <circle
          className={pop(3)}
          cx="21"
          cy="9"
          r="1.3"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    );
  }

  if (name === "store") {
    return (
      <svg {...common}>
        <path className={draw(0)} pathLength={1} d="M4 12 6 4h18l2 8" />
        <path
          className={draw(1)}
          pathLength={1}
          d="M4 12c0 2 1.7 3 3.7 3S11.5 14 11.5 12c0 2 1.7 3 3.5 3s3.5-1 3.5-3c0 2 1.7 3 3.7 3S26 14 26 12"
        />
        <path className={draw(2)} pathLength={1} d="M6 15v11h18V15" />
        <path className={draw(3)} pathLength={1} d="M12 26v-6h6v6" />
      </svg>
    );
  }

  if (name === "profile") {
    return (
      <svg {...common}>
        <circle className={draw(0)} pathLength={1} cx="15" cy="10" r="5" />
        <path
          className={draw(1)}
          pathLength={1}
          d="M5 26c0-5.5 4.5-9 10-9s10 3.5 10 9"
        />
        <circle
          className={pop(3)}
          cx="24"
          cy="6"
          r="1.8"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    );
  }

  if (name === "cart") {
    return (
      <svg {...common}>
        <path className={draw(0)} pathLength={1} d="M3 4h3l3 16h14l4-11H8" />
        <rect
          className={`${styles["pk-drop"]} ${styles["pk-d2"]}`}
          x="13"
          y="11"
          width="5"
          height="5"
          rx="1"
        />
        <circle className={pop(1)} cx="11" cy="25" r="1.5" />
        <circle className={pop(2)} cx="22" cy="25" r="1.5" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path
        className={draw(0)}
        pathLength={1}
        d="m15 3 12 6.5-12 6.5L3 9.5 15 3Z"
      />
      <path
        className={draw(1)}
        pathLength={1}
        d="m3 14.5 12 6.5 12-6.5"
      />
      <path
        className={draw(2)}
        pathLength={1}
        d="m3 19.5 12 6.5 12-6.5"
      />
    </svg>
  );
}

function IncludedIcon({ name }: { name: string }) {
  const common = {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  if (name === "globe") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
      </svg>
    );
  }

  if (name === "server") {
    return (
      <svg {...common}>
        <rect x="3" y="4" width="18" height="7" rx="2" />
        <rect x="3" y="13" width="18" height="7" rx="2" />
        <path d="M7 7.5h.01M7 16.5h.01" />
      </svg>
    );
  }

  if (name === "lock") {
    return (
      <svg {...common}>
        <rect x="5" y="11" width="14" height="10" rx="2" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
      </svg>
    );
  }

  if (name === "phone") {
    return (
      <svg {...common}>
        <rect x="7" y="3" width="10" height="18" rx="2" />
        <path d="M11 18h2" />
      </svg>
    );
  }

  if (name === "gauge") {
    return (
      <svg {...common}>
        <path d="M4 17a8 8 0 1 1 16 0" />
        <path d="m12 17 4-5" />
      </svg>
    );
  }

  if (name === "chart") {
    return (
      <svg {...common}>
        <path d="M4 20V4M4 20h16" />
        <path d="M8 16v-4M12 16V8M16 16v-6" />
      </svg>
    );
  }

  if (name === "pin") {
    return (
      <svg {...common}>
        <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    );
  }

  if (name === "backup") {
    return (
      <svg {...common}>
        <path d="M7 18a4 4 0 0 1-.6-7.96A5.5 5.5 0 0 1 17 8.5 4.5 4.5 0 0 1 17.5 18H7Z" />
        <path d="M12 16v-5M9.8 13.2 12 11l2.2 2.2" />
      </svg>
    );
  }

  if (name === "support") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3.5" />
        <path d="m5.6 5.6 3.9 3.9M14.5 14.5l3.9 3.9M18.4 5.6l-3.9 3.9M9.5 14.5l-3.9 3.9" />
      </svg>
    );
  }

  if (name === "document") {
    return (
      <svg {...common}>
        <path d="M6 3h8l4 4v14H6V3Z" />
        <path d="M14 3v4h4M9 12h6M9 16h6" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="m2.5 7.5 3.2 3.2 6.8-7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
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

type WebsitesPageProps = {
  content: WebsitesContent;
  contactHref: string;
  references: ReactNode;
};

export function WebsitesPage({
  content,
  contactHref,
  references,
}: WebsitesPageProps) {
  const pageRef = useRef<HTMLElement>(null);

  useServicesAnimation(pageRef);

  const packages = packageMeta.map((meta, index) => ({
    ...meta,
    ...content.packages.items[index],
  }));
  const included = content.included;

  return (
    <main className={styles["websites-page"]} ref={pageRef}>
      <section className={styles["hero-section"]}>
        <div className={styles["hero-grid"]} aria-hidden="true" />
        <div className={styles["hero-glow"]} aria-hidden="true" />

        <div className={styles["hero-inner"]}>
          <div className={styles["hero-content"]}>
            <span className={styles["eyebrow"]} data-hero-item>
              {content.hero.eyebrow}
            </span>

            <h1 className={styles["hero-title"]} data-hero-item>
              <HeroTitleLines
                lines={content.hero.titleLines}
                highlight={content.hero.titleHighlight}
                emphasis={content.hero.titleEmphasis}
                highlightClassName={styles["hero-highlight"]}
                emphasisClassName={styles["hero-emphasis"]}
              />
            </h1>

            <p className={styles["hero-description"]} data-hero-item>
              {content.hero.description}
            </p>
          </div>

          <div className={styles["hero-visual"]} data-hero-visual>
            <Image
              src="/images/webpage-hero.avif"
              alt={content.hero.imageAlt}
              className={styles["hero-image"]}
              width={2048}
              height={1365}
              sizes="(max-width: 800px) min(100vw, 570px), min(50vw, 720px)"
              priority
            />
          </div>
        </div>

        <div className={styles["benefits"]}>
          <article className={styles["benefit-item"]} data-benefit>
            <span className={styles["benefit-icon"]} data-benefit-icon>
              <PackageIcon name="bolt" />
            </span>
            <div>
              <h2>{content.benefits[0].title}</h2>
              <p>{content.benefits[0].text}</p>
            </div>
          </article>

          <article className={styles["benefit-item"]} data-benefit>
            <span className={styles["benefit-icon"]} data-benefit-icon>
              <PackageIcon name="layers" />
            </span>
            <div>
              <h2>{content.benefits[1].title}</h2>
              <p>{content.benefits[1].text}</p>
            </div>
          </article>

          <article className={styles["benefit-item"]} data-benefit>
            <span className={styles["benefit-icon"]} data-benefit-icon>
              <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 16c4-8 9-8 13 0s9 8 13 0c-4-8-9-8-13 0S7 24 3 16Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <div>
              <h2>{content.benefits[2].title}</h2>
              <p>{content.benefits[2].text}</p>
            </div>
          </article>
        </div>
      </section>

      <section className={styles["packages-section"]} id="packages">
        <div className={styles["packages-heading"]}>
          <div>
            <span className={styles["eyebrow"]}>
              {content.packages.eyebrow}
            </span>
            <h2>{content.packages.title}</h2>
          </div>
        </div>

        <div className={styles["packages-grid"]}>
          {packages.map((item) => (
            <article
              className={`${styles["package-card"]} ${
                item.featured ? styles["package-card-featured"] : ""
              }`}
              key={item.number}
              data-package-card
            >
              <span className={styles["package-number"]} aria-hidden="true">
                {item.number}
              </span>

              <div className={styles["package-card-top"]}>
                {item.featured ? (
                  <span className={styles["featured-label"]}>
                    {content.packages.featuredLabel}
                  </span>
                ) : (
                  <span className={styles["package-icon"]}>
                    <PackageCardIcon name={item.icon} />
                  </span>
                )}
              </div>

              <span className={styles["package-label"]}>{item.label}</span>

              <h3>{item.title}</h3>
              <p className={styles["package-description"]}>
                {item.description}
              </p>

              <div className={styles["package-price"]}>
                <strong>{item.price}</strong>
                {item.priceNote && (
                  <span className={styles["price-note"]}>{item.priceNote}</span>
                )}
              </div>

              <div className={styles["package-divider"]} />

              <span className={styles["features-label"]}>
                {content.packages.featuresLabel}
              </span>

              <ul className={styles["package-features"]}>
                {item.features.map((feature) => (
                  <li key={feature}>
                    <CheckIcon />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <ButtonLink
                href={`${contactHref}?kanal=teklif&service=web-design#contact-form`}
                variant={item.featured ? "primary" : "secondary"}
                theme={item.featured ? "lime" : "light"}
                size="md"
                icon={<ArrowIcon />}
                iconPosition="end"
                className={styles["package-action"]}
                aria-label={content.packages.actionLabel.replace(
                  "{title}",
                  item.title,
                )}
              >
                {content.packages.action}
              </ButtonLink>
            </article>
          ))}
        </div>
      </section>

      {references}

      <section
        className={styles["included-section"]}
        aria-labelledby="included-title"
      >
        <div className={styles["included-panel"]} data-included-panel>
          <div className={styles["included-heading"]}>
            <span className={styles["eyebrow"]}>{included.eyebrow}</span>
            <h2 id="included-title">{included.title}</h2>
          </div>

          <ul className={styles["included-grid"]}>
            {included.items.map((item, index) => (
              <li
                className={styles["included-item"]}
                key={item}
                data-included-item
              >
                <span className={styles["included-icon"]}>
                  <IncludedIcon name={includedIcons[index]} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className={styles["included-note"]}>{included.note}</p>
        </div>
      </section>

      <section className={styles["contact-section"]} id="contact">
        <span className={styles["eyebrow"]}>{content.contact.eyebrow}</span>
        <h2>{content.contact.title}</h2>
        <p>{content.contact.description}</p>
        <ButtonLink
          href={contactHref}
          variant="primary"
          theme="lime"
          size="lg"
          icon={<ArrowIcon />}
          iconPosition="end"
        >
          {content.contact.action}
        </ButtonLink>
      </section>

      <FAQ content={content.faq} variant="reveal" />
    </main>
  );
}
