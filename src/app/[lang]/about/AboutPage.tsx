import { Fragment } from "react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button/Button";
import { FAQ } from "@/components/sections/FAQ/FAQ";
import { AboutMotion } from "./AboutMotion";
import styles from "./page.module.css";
import type { AboutContent } from "@/i18n/dictionaries/types";

function QuoteIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M6 36c0-12 6-20 17-24l2 5c-6 3-9 7-9 11h8v18H6V36Zm27 0c0-12 6-20 17-24l2 5c-6 3-9 7-9 11h8v18H33V36Z" />
    </svg>
  );
}

function WhyIcon({ index }: { index: number }) {
  const common = {
    width: 28,
    height: 28,
    viewBox: "0 0 32 32",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
    focusable: false as const,
  };

  if (index === 0) {
    return (
      <svg {...common}>
        <path d="M3 16s5-9 13-9 13 9 13 9-5 9-13 9S3 16 3 16Z" />
        <circle
          className={styles["ic-pulse"]}
          cx="16"
          cy="16"
          r="4"
          fill="currentColor"
        />
      </svg>
    );
  }

  if (index === 1) {
    return (
      <svg {...common}>
        <circle cx="16" cy="11" r="4" />
        <path d="M8 26c0-5 3.5-8 8-8s8 3 8 8" />
        <circle
          className={styles["ic-bob-a"]}
          cx="6.5"
          cy="13"
          r="2.5"
        />
        <circle
          className={styles["ic-bob-b"]}
          cx="25.5"
          cy="13"
          r="2.5"
        />
      </svg>
    );
  }

  if (index === 2) {
    return (
      <svg {...common} strokeWidth={4}>
        <path className={styles["ic-bar-1"]} d="M8 26v-6" />
        <path className={styles["ic-bar-2"]} d="M16 26V14" />
        <path className={styles["ic-bar-3"]} d="M24 26V6" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <circle cx="16" cy="16" r="11" />
      <path className={styles["ic-hand"]} d="M16 16V9" />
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

type AboutPageProps = {
  content: AboutContent;
  contactHref: string;
  servicesHref: string;
};

export function AboutPage({
  content,
  contactHref,
  servicesHref,
}: AboutPageProps) {
  const { hero, who, why, vision, cta } = content;

  return (
    <AboutMotion className={styles["about-page"]}>
      <section
        className={styles["hero-section"]}
        aria-labelledby="about-hero-title"
      >
        <div className={styles["hero-grid"]} aria-hidden="true" />
        <div className={styles["hero-glow"]} aria-hidden="true" />

        <div className={styles["hero-inner"]}>
          <div className={styles["hero-content"]}>
            <span className={styles["eyebrow"]} data-hero-item>
              {hero.eyebrow}
            </span>

            <h1
              className={styles["hero-title"]}
              id="about-hero-title"
              data-hero-item
            >
              {hero.titleParts.map((part, index) => (
                <Fragment key={part.text}>
                  {index > 0 && " "}
                  {part.tone === "highlight" ? (
                    <span className={styles["hero-highlight"]}>{part.text}</span>
                  ) : part.tone === "emphasis" ? (
                    <em className={styles["hero-emphasis"]}>{part.text}</em>
                  ) : (
                    part.text
                  )}
                </Fragment>
              ))}
            </h1>

            <p className={styles["hero-description"]} data-hero-item>
              {hero.description}
            </p>

            <div className={styles["hero-actions"]} data-hero-item>
              <ButtonLink
                href={contactHref}
                variant="primary"
                theme="lime"
                size="md"
                icon={<ArrowIcon />}
                iconPosition="end"
              >
                {hero.primaryAction}
              </ButtonLink>
              <ButtonLink
                href={servicesHref}
                variant="secondary"
                theme="light"
                size="md"
              >
                {hero.secondaryAction}
              </ButtonLink>
            </div>
          </div>

          <div className={styles["hero-visual"]}>
            <Image
              src="/images/abouthero.avif"
              alt={hero.imageAlt}
              className={styles["hero-image"]}
              width={2048}
              height={1365}
              sizes="(max-width: 800px) min(100vw, 570px), min(50vw, 720px)"
              priority
            />
          </div>
        </div>

        <ul className={styles["stats"]} aria-label={hero.statsLabel}>
          {hero.stats.map((stat) => (
            <li className={styles["stat-item"]} key={stat.label} data-stat>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section
        className={styles["who-section"]}
        aria-labelledby="about-who-title"
      >
        <div className={styles["who-inner"]}>
          <div className={styles["who-text"]}>
            <h2
              className={styles["who-eyebrow"]}
              id="about-who-title"
              data-who-item
            >
              {who.eyebrow}
            </h2>
            <p className={styles["who-lead"]} data-who-item>
              {who.lead}
            </p>
            {who.paragraphs.map((paragraph) => (
              <p
                className={styles["who-paragraph"]}
                key={paragraph}
                data-who-item
              >
                {paragraph}
              </p>
            ))}
          </div>

          <figure className={styles["founder-card"]} data-who-item>
            <span className={styles["founder-icon-clip"]} aria-hidden="true">
              <span className={styles["founder-icon"]}>
                <QuoteIcon />
              </span>
            </span>
            <blockquote className={styles["founder-quote"]}>
              <p>{who.founder.quote}</p>
            </blockquote>
            <figcaption className={styles["founder-caption"]}>
              <span className={styles["founder-avatar"]} aria-hidden="true">
                {who.founder.initials}
              </span>
              <span className={styles["founder-meta"]}>
                <strong>{who.founder.name}</strong>
                <span>{who.founder.role}</span>
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section
        className={styles["why-section"]}
        aria-labelledby="about-why-title"
      >
        <div className={styles["why-head"]}>
          <h2
            className={styles["who-eyebrow"]}
            id="about-why-title"
            data-why-head
          >
            {why.eyebrow}
          </h2>
          <p className={styles["why-lead"]} data-why-head>
            {why.lead}
          </p>
        </div>

        <div className={styles["why-tree"]} data-why>
          <span className={styles["why-root"]} aria-hidden="true" />
          <svg
            className={styles["why-lines"]}
            viewBox="0 0 1200 100"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
            focusable="false"
            data-why-lines
          >
            <path
              className={styles["why-line"]}
              d="M600 0C600 55 150 45 150 100"
            />
            <path
              className={styles["why-flow-path"]}
              d="M600 0C600 55 150 45 150 100"
              pathLength={1}
              style={{ animationDelay: "0.00s" }}
            />
            <path
              className={styles["why-line"]}
              d="M600 0C600 55 450 45 450 100"
            />
            <path
              className={styles["why-flow-path"]}
              d="M600 0C600 55 450 45 450 100"
              pathLength={1}
              style={{ animationDelay: "0.45s" }}
            />
            <path
              className={styles["why-line"]}
              d="M600 0C600 55 750 45 750 100"
            />
            <path
              className={styles["why-flow-path"]}
              d="M600 0C600 55 750 45 750 100"
              pathLength={1}
              style={{ animationDelay: "0.90s" }}
            />
            <path
              className={styles["why-line"]}
              d="M600 0C600 55 1050 45 1050 100"
            />
            <path
              className={styles["why-flow-path"]}
              d="M600 0C600 55 1050 45 1050 100"
              pathLength={1}
              style={{ animationDelay: "1.35s" }}
            />
          </svg>
          <span className={styles["why-rail"]} aria-hidden="true">
            <span className={styles["why-rail-flow"]} />
          </span>

          <ol className={styles["why-grid"]}>
            {why.items.map((item, index) => (
              <li className={styles["why-item"]} key={item.title}>
                <article className={styles["why-card"]} data-why-card>
                  <span className={styles["why-icon"]} aria-hidden="true">
                    <WhyIcon index={index} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className={styles["vision-section"]}
        aria-labelledby="about-vision-title"
      >
        <h2
          className={styles["vision-eyebrow"]}
          id="about-vision-title"
          data-vision-item
        >
          {vision.eyebrow}
        </h2>

        <div className={styles["vision-grid"]}>
          {vision.items.map((item, index) => (
            <Fragment key={item.label}>
              {index > 0 && (
                <span
                  className={styles["vision-divider"]}
                  aria-hidden="true"
                  data-vision-divider
                />
              )}
              <div className={styles["vision-col"]} data-vision-item>
                <h3>{item.label}</h3>
                <p className={styles["vision-lead"]}>
                  {item.lead.map((part, partIndex) =>
                    part.tone === "highlight" ? (
                      <span
                        className={styles["vision-highlight"]}
                        key={partIndex}
                      >
                        {part.text}
                      </span>
                    ) : (
                      <Fragment key={partIndex}>{part.text}</Fragment>
                    ),
                  )}
                </p>
                <p className={styles["vision-text"]}>{item.text}</p>
              </div>
            </Fragment>
          ))}
        </div>
      </section>

      <section
        className={styles["cta-section"]}
        aria-labelledby="about-cta-title"
        data-cta
      >
        <span className={styles["cta-eyebrow"]}>{cta.eyebrow}</span>
        <h2 id="about-cta-title">{cta.title}</h2>
        <p>{cta.description}</p>
        <ButtonLink
          href={contactHref}
          variant="primary"
          theme="dark"
          size="lg"
          icon={<ArrowIcon />}
          iconPosition="end"
        >
          {cta.action}
        </ButtonLink>
      </section>

      <FAQ content={content.faq} variant="reveal" />
    </AboutMotion>
  );
}
