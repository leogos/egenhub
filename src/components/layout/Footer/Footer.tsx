import Link from "next/link";
import { cacheLife } from "next/cache";
import { CookiePreferencesButton } from "@/components/layout/CookieConsent/CookiePreferencesButton";
import { getLocalizedPath, type Locale } from "@/i18n/config";
import {
  contactDetails,
  getWhatsAppUrl,
  socialProfiles,
} from "@/i18n/dictionaries/contact.details";
import type { ConsentContent } from "@/i18n/dictionaries/consent";
import { getLatestBlogPosts } from "@/components/sections/Blog/blog.utils";
import styles from "./Footer.module.css";

type FooterProps = {
  lang: Locale;
  content: ConsentContent["footer"];
};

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

function SocialIcon({ id }: { id: (typeof socialProfiles)[number]["id"] }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {id === "facebook" ? (
        <path d="M14 8.5h2.5V5H14a3.5 3.5 0 0 0-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.5l.5-3.5h-3V8.5a.5.5 0 0 1 .5-.5Z" />
      ) : id === "instagram" ? (
        <>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
        </>
      ) : (
        <>
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
          <path d="M8 10.5V16M8 7.8v.1M11.5 16v-5.5M11.5 13c0-1.5 1-2.5 2.5-2.5s2 1 2 2.5v3" />
        </>
      )}
    </svg>
  );
}

async function CurrentYear() {
  "use cache";
  cacheLife("days");

  return new Date().getFullYear();
}

export function Footer({ lang, content }: FooterProps) {
  return (
    <footer className={styles["footer"]}>
      <div className={`container ${styles["footer-inner"]}`}>
        <div className={styles["cta"]}>
          <div className={styles["cta-text"]}>
            <p className={styles["cta-eyebrow"]}>{content.ctaEyebrow}</p>
            <p className={styles["cta-title"]}>{content.ctaTitle}</p>
          </div>
          <Link
            className={styles["cta-action"]}
            href={getLocalizedPath(lang, "/contact")}
          >
            <span>{content.ctaAction}</span>
            <ArrowIcon />
          </Link>
        </div>

        <div className={styles["grid"]}>
          <div className={styles["brand-block"]}>
            <Link
              className={styles["brand"]}
              href={`/${lang}`}
              aria-label={content.homeLabel}
            >
              <span className={styles["brand-mark"]} aria-hidden="true" />
              <span className={styles["brand-wordmark"]}>{content.brand}</span>
            </Link>
            <p className={styles["description"]}>{content.description}</p>
            <ul className={styles["social-list"]}>
              {socialProfiles.map((profile) => (
                <li key={profile.id}>
                  <a
                    className={styles["social-link"]}
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${content.brand} ${profile.label}`}
                  >
                    <SocialIcon id={profile.id} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {content.groups.map((group) => (
            <nav
              key={group.title}
              className={styles["group"]}
              aria-label={group.title}
            >
              <p className={styles["group-title"]}>{group.title}</p>
              <ul className={styles["list"]}>
                {group.links.map((link) => (
                  <li key={link.route}>
                    <Link
                      className={styles["link"]}
                      href={getLocalizedPath(lang, link.route)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                {group.includePosts &&
                  getLatestBlogPosts(lang).map((post) => (
                    <li key={post.href} className={styles["post-item"]}>
                      <Link
                        className={`${styles["link"]} ${styles["post-link"]}`}
                        href={post.href}
                      >
                        <span className={styles["post-title"]}>{post.title}</span>
                      </Link>
                    </li>
                  ))}
              </ul>
            </nav>
          ))}

          <div className={styles["group"]}>
            <p className={styles["group-title"]}>{content.contactTitle}</p>
            <ul className={styles["list"]}>
              <li>
                <a
                  className={styles["link"]}
                  href={`tel:${contactDetails.phone}`}
                  aria-label={`${content.phoneLabel}: ${contactDetails.phoneDisplay}`}
                >
                  {contactDetails.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  className={styles["link"]}
                  href={`mailto:${contactDetails.email}`}
                  aria-label={`${content.emailLabel}: ${contactDetails.email}`}
                >
                  {contactDetails.email}
                </a>
              </li>
              <li>
                <a
                  className={styles["link"]}
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={content.whatsappLabel}
                >
                  {content.whatsapp}
                </a>
              </li>
            </ul>
            <address className={styles["address"]}>
              <span className={styles["address-label"]}>
                {content.addressLabel}
              </span>
              {contactDetails.addressLines.map((line) => (
                <span key={line} className={styles["address-line"]}>
                  {line}
                </span>
              ))}
            </address>
          </div>
        </div>

        <div className={styles["bottom"]}>
          <p className={styles["copyright"]}>
            © <CurrentYear /> {content.brand}. {content.rights}
          </p>
          <nav aria-label={content.navigationLabel}>
            <ul className={styles["legal-list"]}>
              <li>
                <Link
                  className={styles["legal-link"]}
                  href={getLocalizedPath(lang, "/privacy")}
                >
                  {content.privacy}
                </Link>
              </li>
              <li>
                <Link
                  className={styles["legal-link"]}
                  href={getLocalizedPath(lang, "/cookies")}
                >
                  {content.cookies}
                </Link>
              </li>
              <li>
                <Link
                  className={styles["legal-link"]}
                  href={getLocalizedPath(lang, "/terms")}
                >
                  {content.terms}
                </Link>
              </li>
              <li>
                <CookiePreferencesButton className={styles["legal-link"]}>
                  {content.preferences}
                </CookiePreferencesButton>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
