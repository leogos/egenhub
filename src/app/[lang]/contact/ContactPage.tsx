import type { CSSProperties } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { FAQ } from "@/components/sections/FAQ/FAQ";
import { getLocalizedPath, type Locale } from "@/i18n/config";
import {
  contactAddressText,
  contactDetails,
  fillContactPlaceholders,
  getWhatsAppUrl,
} from "@/i18n/dictionaries/contact.details";
import type { ContactContent } from "@/i18n/dictionaries/types";
import type { ContactService } from "@/lib/contact/contact.data";
import { ContactForm } from "./ContactForm";
import { ContactMotion } from "./ContactMotion";
import { CopyButton } from "./CopyButton";
import { WhatsAppIcon } from "./WhatsAppIcon";
import styles from "./page.module.css";
import { HeroTitleLines } from "../HeroTitleLines";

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

type ContactPageProps = {
  lang: Locale;
  content: ContactContent;
  serviceLabels: Record<ContactService, string>;
};

export function ContactPage({
  lang,
  content,
  serviceLabels,
}: ContactPageProps) {
  const { info } = content;

  const cards = [
    {
      key: "phone",
      label: info.phoneLabel,
      icon: <Phone size={24} strokeWidth={1.6} />,
      copyValue: contactDetails.phone,
      value: (
        <a
          href={`tel:${contactDetails.phone}`}
          className={styles["info-value-link"]}
        >
          {contactDetails.phoneDisplay}
        </a>
      ),
    },
    {
      key: "email",
      label: info.emailLabel,
      icon: <Mail size={24} strokeWidth={1.6} />,
      copyValue: contactDetails.email,
      value: (
        <a
          href={`mailto:${contactDetails.email}`}
          className={styles["info-value-link"]}
        >
          {contactDetails.email}
        </a>
      ),
    },
  ];

  const orbitItems = [
    { key: "mail", icon: <Mail size={22} strokeWidth={1.6} /> },
    { key: "phone", icon: <Phone size={22} strokeWidth={1.6} /> },
    { key: "whatsapp", icon: <WhatsAppIcon size={22} /> },
    { key: "pin", icon: <MapPin size={22} strokeWidth={1.6} /> },
  ];

  return (
    <ContactMotion className={styles["contact-page"]}>
      <section
        className={styles["hero-section"]}
        aria-labelledby="contact-hero-title"
      >
        <div className={styles["hero-copy"]}>
          <span className={styles["eyebrow"]} data-hero-item>
            {content.hero.eyebrow}
          </span>

          <h1 id="contact-hero-title" className={styles["hero-title"]}>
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

        <div
          className={styles["hero-visual"]}
          aria-hidden="true"
          data-hero-visual
          data-loop
        >
          <span className={styles["orbit-ring"]} />
          <span className={`${styles["orbit-ring"]} ${styles["orbit-ring-inner"]}`} />
          <span className={styles["orbit-pulse"]} />
          <span className={styles["orbit-core"]}>
            <Send size={30} strokeWidth={1.6} />
          </span>
          <div className={styles["orbit"]}>
            {orbitItems.map((item, index) => (
              <span
                key={item.key}
                className={styles["orbit-slot"]}
                style={{ "--orbit-index": index } as CSSProperties}
              >
                <span className={styles["orbit-item"]} data-orbit-item>
                  {item.icon}
                </span>
              </span>
            ))}
          </div>
          <span className={`${styles["bubble"]} ${styles["bubble-left"]}`}>
            <span />
            <span />
            <span />
          </span>
          <span className={`${styles["bubble"]} ${styles["bubble-right"]}`}>
            <WhatsAppIcon size={16} />
            <span className={styles["bubble-line"]} />
          </span>
        </div>
      </section>

      <section
        className={styles["info-section"]}
        aria-labelledby="contact-info-title"
      >
        <div className={styles["section-heading"]}>
          <span className={styles["eyebrow"]}>{info.eyebrow}</span>
          <h2 id="contact-info-title">{info.title}</h2>
          <p>{info.description}</p>
        </div>

        <address className={styles["info-address"]}>
          <ul className={styles["info-grid"]} data-info-grid>
            {cards.map((card) => (
              <li
                key={card.key}
                className={styles["info-card"]}
                data-info-card
                data-icon={card.key}
              >
                <div className={styles["info-card-top"]}>
                  <span className={styles["info-icon"]} aria-hidden="true">
                    {card.icon}
                  </span>
                  <CopyButton
                    value={card.copyValue}
                    label={info.copyLabel.replace("{label}", card.label)}
                    copiedLabel={info.copied.replace("{label}", card.label)}
                  />
                </div>
                <span className={styles["info-label"]}>{card.label}</span>
                {card.value}
              </li>
            ))}
          </ul>
          <p className={styles["address-note"]}>
            <MapPin size={18} strokeWidth={1.8} aria-hidden="true" />
            <span>
              {info.addressLabel}: {contactAddressText}. {info.addressNote}
            </span>
          </p>
        </address>

        <div className={styles["whatsapp-card"]} data-whatsapp data-loop>
          <span className={styles["whatsapp-mark"]} aria-hidden="true">
            <span className={styles["whatsapp-wave"]} />
            <span className={styles["whatsapp-wave"]} />
            <WhatsAppIcon size={40} className={styles["whatsapp-mark-icon"]} />
          </span>

          <div className={styles["whatsapp-copy"]}>
            <span className={styles["eyebrow"]}>{info.whatsapp.eyebrow}</span>
            <h3>{info.whatsapp.title}</h3>
            <p>{info.whatsapp.text}</p>
          </div>

          <a
            href={getWhatsAppUrl(info.whatsapp.message)}
            target="_blank"
            rel="noopener noreferrer"
            className={styles["whatsapp-button"]}
            aria-label={info.whatsapp.actionLabel}
          >
            <span className={styles["whatsapp-button-icon"]} aria-hidden="true">
              <WhatsAppIcon size={22} />
            </span>
            <span>{info.whatsapp.action}</span>
            <ArrowIcon />
          </a>
        </div>
      </section>

      <section
        className={styles["form-section"]}
        id="contact-form"
        aria-labelledby="contact-form-title"
      >
        <div className={styles["form-shell"]} data-form-shell>
          <ContactForm
            lang={lang}
            serviceLabels={serviceLabels}
            privacyHref={getLocalizedPath(lang, "/privacy")}
            content={{
              ...content.form,
              consent: {
                ...content.form.consent,
                summary: fillContactPlaceholders(content.form.consent.summary),
              },
            }}
          >
            <span className={styles["eyebrow"]}>{content.form.eyebrow}</span>
            <h2 id="contact-form-title">{content.form.title}</h2>
            <p>{content.form.description}</p>
          </ContactForm>
        </div>
      </section>

      <FAQ content={content.faq} variant="reveal" />
    </ContactMotion>
  );
}
