import { CalendarDays, Phone } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button/Button";
import { WhatsAppIcon } from "@/app/[lang]/contact/WhatsAppIcon";
import { getLocalizedPath, type Locale } from "@/i18n/config";
import {
  contactDetails,
  getWhatsAppUrl,
} from "@/i18n/dictionaries/contact.details";
import type { FloatingBarContent } from "@/i18n/dictionaries/types";
import { FloatingBarBehavior } from "./FloatingBarBehavior";
import styles from "./FloatingBar.module.css";

const FORM_ID = "contact-form";

function ArrowIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      focusable="false"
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

type FloatingBarProps = {
  lang: Locale;
  content: FloatingBarContent;
};

export function FloatingBar({ lang, content }: FloatingBarProps) {
  const contactPath = getLocalizedPath(lang, "/contact");

  return (
    <>
      <noscript>
        <style>{`.${styles["floating-bar"]}{opacity:1;visibility:visible;transform:translate(-50%,0)}.${styles["floating-bar"]}::before{clip-path:none}.${styles["floating-bar"]}::after{opacity:1}.${styles["floating-bar-icon"]}{opacity:1;scale:1}.${styles["floating-bar"]} .${styles["floating-bar-quote"]}{opacity:1;clip-path:none}.${styles["floating-bar-quote"]}::after{display:none}`}</style>
      </noscript>
      <nav
        className={styles["floating-bar"]}
        aria-label={content.navigationLabel}
        data-floating-bar
      >
        <a
          className={`${styles["floating-bar-icon"]} ${styles["floating-bar-phone"]}`}
          href={`tel:${contactDetails.phone}`}
          aria-label={content.phoneLabel}
        >
          <Phone size={20} strokeWidth={1.8} aria-hidden="true" />
        </a>

        <a
          className={styles["floating-bar-icon"]}
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={content.whatsappLabel}
        >
          <WhatsAppIcon size={20} />
          <span className={styles["floating-bar-dot"]} aria-hidden="true" />
        </a>

        <Link
          className={`${styles["floating-bar-icon"]} ${styles["floating-bar-meeting"]}`}
          href={`${contactPath}?kanal=online#${FORM_ID}`}
          aria-label={content.meetingLabel}
          data-meeting-link
        >
          <CalendarDays size={20} strokeWidth={1.8} aria-hidden="true" />
          <span className={styles["floating-bar-meeting-label"]}>
            {content.meeting}
          </span>
        </Link>

        <ButtonLink
          className={styles["floating-bar-quote"]}
          href={`${contactPath}?kanal=teklif#${FORM_ID}`}
          variant="primary"
          theme="lime"
          icon={<ArrowIcon />}
          iconPosition="end"
          aria-label={content.quoteLabel}
          data-quote-link
        >
          {content.quote}
        </ButtonLink>
      </nav>
      <FloatingBarBehavior contactPath={contactPath} formId={FORM_ID} />
    </>
  );
}
