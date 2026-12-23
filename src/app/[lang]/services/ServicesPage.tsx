import { type CSSProperties } from "react";
import Image from "next/image";
import { Layers, Sparkles, Users, type LucideIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button/Button";
import { FAQ } from "@/components/sections/FAQ/FAQ";
import type { ServiceSlug, ServicesContent } from "@/i18n/dictionaries/types";
import { ServicesMotion } from "./ServicesMotion";
import { ServicesNav } from "./ServicesNav";
import { ServiceIcon } from "./ServiceIcon";
import styles from "./page.module.css";
import { HeroTitleLines } from "../HeroTitleLines";

const benefitIcons: LucideIcon[] = [Users, Sparkles, Layers];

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

type ServicesPageProps = {
  content: ServicesContent;
  images: Record<ServiceSlug, string | null>;
  packagesHref: string;
  socialMediaHref: string;
  contactHref: string;
};

export function ServicesPage({
  content,
  images,
  packagesHref,
  socialMediaHref,
  contactHref,
}: ServicesPageProps) {
  const services = content.list.items.map((item, index) => ({
    ...item,
    number: String(index + 1).padStart(2, "0"),
    image: images[item.slug],
  }));

  return (
    <ServicesMotion className={styles["services-page"]}>
      <section
        className={styles["hero-section"]}
        aria-labelledby="services-hero-title"
      >
        <div className={styles["hero-inner"]}>
          <div className={styles["hero-heading"]}>
            <span className={styles["eyebrow"]} data-hero-item>
              {content.hero.eyebrow}
            </span>

            <h1 id="services-hero-title" className={styles["hero-title"]}>
              <HeroTitleLines
                lines={content.hero.titleLines}
                highlight={content.hero.titleHighlight}
                emphasis={content.hero.titleEmphasis}
                highlightClassName={styles["hero-highlight"]}
                emphasisClassName={styles["hero-emphasis"]}
              />
            </h1>
          </div>

          <p className={styles["hero-description"]} data-hero-item>
            {content.hero.description}
          </p>
        </div>

        <div className={styles["benefits"]}>
          {content.benefits.map((benefit, index) => {
            const Icon = benefitIcons[index] ?? Layers;

            return (
              <div
                className={styles["benefit-item"]}
                key={benefit.title}
                data-benefit
              >
                <span className={styles["benefit-icon"]} aria-hidden="true">
                  <Icon size={30} strokeWidth={1.5} />
                </span>
                <div>
                  <p className={styles["benefit-title"]}>{benefit.title}</p>
                  <p className={styles["benefit-text"]}>{benefit.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <div className={styles["services-wrap"]}>
        <ServicesNav
          className={styles["services-nav"]}
          label={content.hero.indexLabel}
          previousLabel={content.hero.scrollPrevious}
          nextLabel={content.hero.scrollNext}
        >
          <ol className={styles["nav-grid"]}>
            {services.map((service) => {
              return (
                <li
                  key={service.slug}
                  className={styles["nav-cell"]}
                  data-nav-cell
                >
                  <a
                    href={`#${service.slug}`}
                    className={styles["nav-link"]}
                    data-spy-link
                  >
                    <span className={styles["nav-icon"]} aria-hidden="true">
                      <ServiceIcon slug={service.slug} size={20} strokeWidth={1.8} />
                    </span>
                    <span className={styles["nav-title"]}>
                      {service.shortTitle}
                    </span>
                  </a>
                </li>
              );
            })}
          </ol>
        </ServicesNav>

        <section
          className={styles["services-section"]}
          id="services"
          aria-labelledby="services-list-title"
        >
          <div className={styles["services-heading"]}>
            <span className={styles["eyebrow"]}>{content.list.eyebrow}</span>
            <h2 id="services-list-title">{content.list.title}</h2>
            <p>{content.list.description}</p>
          </div>

          <div className={styles["services-grid"]}>
            {services.map((service, index) => {
                const titleId = `service-${service.slug}-title`;
                const hasPackages =
                  service.slug === "web-design" ||
                  service.slug === "social-media";

              return (
                <article
                  className={`${styles["service-card"]} ${
                    service.image ? styles["service-card-media"] : ""
                  }`}
                  key={service.slug}
                  id={service.slug}
                  aria-labelledby={titleId}
                  data-service-card
                >
                  <div className={styles["service-number-clip"]} aria-hidden="true">
                    <span className={styles["service-number"]}>{service.number}</span>
                  </div>

                  <span
                    className={styles["service-badge"]}
                    aria-hidden="true"
                    data-icon-stage
                    style={{ "--icon-delay": `${index * -0.45}s` } as CSSProperties}
                  >
                    <ServiceIcon slug={service.slug} size={32} strokeWidth={1.6} />
                  </span>

                  {service.image && (
                    <div className={styles["service-media"]}>
                      <Image
                        src={service.image}
                        alt={content.list.imageAlt.replace(
                          "{title}",
                          service.title,
                        )}
                        className={styles["service-image"]}
                        fill
                        sizes="(max-width: 560px) 40vw, 180px"
                      />
                    </div>
                  )}

                  <div className={styles["service-body"]}>
                    <div className={styles["service-card-top"]}>
                      <span className={styles["service-label"]}>
                        {service.label}
                      </span>
                    </div>

                    <h3 id={titleId}>{service.title}</h3>

                    <p className={styles["service-description"]}>
                      {service.description}
                    </p>

                    <div className={styles["service-divider"]} />

                    <span className={styles["features-label"]}>
                      {content.list.featuresLabel}
                    </span>

                    <ul className={styles["service-features"]}>
                      {service.features.map((feature) => (
                        <li key={feature}>
                          <CheckIcon />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <ButtonLink
                      href={
                        hasPackages
                          ? service.slug === "social-media"
                            ? socialMediaHref
                            : packagesHref
                          : `${contactHref}?kanal=teklif&service=${service.slug}#contact-form`
                      }
                      variant="primary"
                      theme="dark"
                      size="md"
                      icon={<ArrowIcon />}
                      iconPosition="end"
                      className={styles["service-action"]}
                      aria-label={(hasPackages
                        ? content.list.packagesActionLabel
                        : content.list.actionLabel
                      ).replace("{title}", service.title)}
                    >
                      {hasPackages
                        ? content.list.packagesAction
                        : content.list.action}
                    </ButtonLink>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>

      <section
        className={styles["contact-section"]}
        id="contact"
        aria-labelledby="services-contact-title"
        data-contact
      >
        <span className={styles["eyebrow"]}>{content.contact.eyebrow}</span>
        <h2 id="services-contact-title">{content.contact.title}</h2>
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
    </ServicesMotion>
  );
}
