"use client";

import { useRef } from "react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button/Button";
import { FAQ } from "@/components/sections/FAQ/FAQ";
import { useSocialMediaAnimation } from "./page.animation";
import styles from "./page.module.css";
import { HeroTitleLines } from "../HeroTitleLines";
import type { SocialMediaContent } from "@/i18n/dictionaries/types";

const iconProps = {
  width: 32,
  height: 32,
  viewBox: "0 0 32 32",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true as const,
};

function BenefitIcon({ name }: { name: number }) {
  if (name === 0) {
    return (
      <svg {...iconProps}>
        <rect x="4" y="6" width="24" height="22" rx="2" />
        <path d="M10 3v6M22 3v6M4 13h24M10 19h4M18 19h4M10 24h4" />
      </svg>
    );
  }

  if (name === 1) {
    return (
      <svg {...iconProps}>
        <path d="m16 3 12 7-12 7L4 10l12-7Z" />
        <path d="m4 16 12 7 12-7M4 22l12 7 12-7" />
      </svg>
    );
  }

  return (
    <svg {...iconProps}>
      <path d="M5 4v23h22" />
      <path d="M10 21v-6M16 21V10M22 21v-9" />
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

  if (name === "post") {
    return (
      <svg {...common}>
        <rect
          className={draw(0)}
          pathLength={1}
          x="4"
          y="4"
          width="22"
          height="22"
          rx="4"
        />
        <path
          className={draw(1)}
          pathLength={1}
          d="m4 20 6-5.5 5 4.5 4-3.5 7 5"
        />
        <circle
          className={pop(3)}
          cx="20"
          cy="10"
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
      <path
        className={draw(1)}
        pathLength={1}
        d="M13 11v8l6.5-4L13 11Z"
      />
      <path
        className={pop(3)}
        d="M25 1.5v5M22.5 4h5"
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

const packageMeta = [
  { number: "01", icon: "post", featured: false },
  { number: "02", icon: "reels", featured: true },
  { number: "03", icon: "story", featured: false },
];

type SocialMediaPageProps = {
  content: SocialMediaContent;
  contactHref: string;
};

export function SocialMediaPage({ content, contactHref }: SocialMediaPageProps) {
  const pageRef = useRef<HTMLElement>(null);

  useSocialMediaAnimation(pageRef);

  const packages = packageMeta.map((meta, index) => ({
    ...meta,
    ...content.packages.items[index],
  }));

  return (
    <main className={styles["social-media-page"]} ref={pageRef}>
      <section
        className={styles["hero-section"]}
        aria-labelledby="social-media-hero-title"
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
              id="social-media-hero-title"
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
              src="/images/socialmediaherov2.avif"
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
          {content.benefits.map((benefit, index) => (
            <article
              className={styles["benefit-item"]}
              key={benefit.title}
              data-benefit
            >
              <span className={styles["benefit-icon"]} data-benefit-icon>
                <BenefitIcon name={index} />
              </span>
              <div>
                <h2>{benefit.title}</h2>
                <p>{benefit.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        className={styles["packages-section"]}
        id="packages"
        aria-labelledby="social-media-packages-title"
      >
        <div className={styles["packages-heading"]}>
          <div>
            <span className={styles["eyebrow"]}>
              {content.packages.eyebrow}
            </span>
            <h2 id="social-media-packages-title">{content.packages.title}</h2>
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
                href={`${contactHref}?kanal=teklif&service=social-media#contact-form`}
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

      <section
        className={styles["process-section"]}
        aria-labelledby="social-media-process-title"
      >
        <div className={styles["process-heading"]}>
          <span className={styles["eyebrow"]}>{content.process.eyebrow}</span>
          <h2 id="social-media-process-title">{content.process.title}</h2>
        </div>

        <div className={styles["process-timeline"]}>
          <span className={styles["process-line"]} aria-hidden="true">
            <span className={styles["process-line-fill"]} data-process-line />
          </span>

          <ol className={styles["process-list"]}>
            {content.process.items.map((item, index) => {
              const number = String(index + 1).padStart(2, "0");

              return (
                <li
                  className={styles["process-step"]}
                  key={item.title}
                  data-process-step
                >
                  <span className={styles["process-dot"]} aria-hidden="true">
                    {index + 1}
                  </span>

                  <div className={styles["process-card"]}>
                    <span
                      className={styles["process-number"]}
                      aria-hidden="true"
                    >
                      {number}
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section
        className={styles["contact-section"]}
        id="contact"
        aria-labelledby="social-media-contact-title"
      >
        <span className={styles["eyebrow"]}>{content.contact.eyebrow}</span>
        <h2 id="social-media-contact-title">{content.contact.title}</h2>
        <p>{content.contact.description}</p>
        <ButtonLink
          href={`${contactHref}?kanal=teklif&service=social-media#contact-form`}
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
