"use client";

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button/Button";
import { FAQ } from "@/components/sections/FAQ/FAQ";
import { useSeoGeoAnimation } from "./page.animation";
import styles from "./page.module.css";
import { HeroTitleLines } from "../HeroTitleLines";
import type { SeoGeoContent } from "@/i18n/dictionaries/types";

const packageMeta = [
  { number: "01", icon: "audit", featured: false },
  { number: "02", icon: "", featured: true },
  { number: "03", icon: "trend", featured: false },
  { number: "04", icon: "globe", featured: false },
];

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

  if (name === "audit") {
    return (
      <svg {...common}>
        <circle className={draw(0)} pathLength={1} cx="13" cy="13" r="9" />
        <path className={draw(1)} pathLength={1} d="m20 20 7 7" />
        <path className={draw(2)} pathLength={1} d="m9 13 3 3 5-6" />
      </svg>
    );
  }

  if (name === "trend") {
    return (
      <svg {...common}>
        <path className={draw(0)} pathLength={1} d="m3 22 8-8 5 5 11-12" />
        <path className={draw(1)} pathLength={1} d="M20 7h7v7" />
        <circle
          className={pop(3)}
          cx="3"
          cy="22"
          r="1.8"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <circle className={draw(0)} pathLength={1} cx="15" cy="15" r="11" />
      <path className={draw(1)} pathLength={1} d="M4 15h22" />
      <path
        className={draw(2)}
        pathLength={1}
        d="M15 4c3 3 4.5 6.5 4.5 11S18 23 15 26c-3-3-4.5-6.5-4.5-11S12 7 15 4Z"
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

type SeoGeoPageProps = {
  content: SeoGeoContent;
  contactHref: string;
  references: ReactNode;
};

export function SeoGeoPage({
  content,
  contactHref,
  references,
}: SeoGeoPageProps) {
  const pageRef = useRef<HTMLElement>(null);

  useSeoGeoAnimation(pageRef);

  const quoteHref = `${contactHref}?kanal=teklif&service=seo-geo#contact-form`;
  const packages = packageMeta.map((meta, index) => ({
    ...meta,
    ...content.packages.items[index],
  }));

  return (
    <main className={styles["seo-geo-page"]} ref={pageRef}>
      <section
        className={styles["hero-section"]}
        aria-labelledby="seo-geo-hero-title"
      >
        <div className={styles["hero-grid"]} aria-hidden="true" />
        <div className={styles["hero-glow"]} aria-hidden="true" />

        <div className={styles["hero-inner"]}>
          <div className={styles["hero-content"]}>
            <span className={styles["eyebrow"]} data-hero-item>
              {content.hero.eyebrow}
            </span>

            <h1
              className={styles["hero-title"]}
              id="seo-geo-hero-title"
              data-hero-item
            >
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
              src="/images/seogeo.avif"
              alt={content.hero.imageAlt}
              className={styles["hero-image"]}
              width={2048}
              height={1365}
              sizes="(max-width: 800px) min(100vw, 570px), min(50vw, 720px)"
              priority
            />
          </div>
        </div>
      </section>

      <section
        className={styles["intro-section"]}
        aria-labelledby="seo-geo-intro-title"
      >
        <div className={styles["intro-panel"]}>
          <div className={styles["intro-heading"]} data-intro-item>
            <span className={styles["eyebrow"]}>{content.intro.eyebrow}</span>
            <h2 id="seo-geo-intro-title">{content.intro.title}</h2>
          </div>
          <p className={styles["intro-text"]} data-intro-item>
            {content.intro.text}
          </p>
        </div>
      </section>

      <section
        className={styles["packages-section"]}
        id="packages"
        aria-labelledby="seo-geo-packages-title"
      >
        <div className={styles["packages-heading"]}>
          <div>
            <span className={styles["eyebrow"]}>
              {content.packages.eyebrow}
            </span>
            <h2 id="seo-geo-packages-title">{content.packages.title}</h2>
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
                href={quoteHref}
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

        <p className={styles["packages-note"]}>{content.packages.note}</p>
      </section>

      {references}

      <section
        className={styles["contact-section"]}
        id="contact"
        aria-labelledby="seo-geo-contact-title"
      >
        <span className={styles["eyebrow"]}>{content.contact.eyebrow}</span>
        <h2 id="seo-geo-contact-title">{content.contact.title}</h2>
        <p>{content.contact.description}</p>
        <ButtonLink
          href={quoteHref}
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
