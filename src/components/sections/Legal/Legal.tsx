import Link from "next/link";
import { getLocalizedPath, type Locale } from "@/i18n/config";
import {
  getLegalDocument,
  getLegalLabels,
  legalRoutes,
  type LegalKey,
} from "./legal.data";
import styles from "./Legal.module.css";

type LegalProps = {
  lang: Locale;
  documentKey: LegalKey;
};

const legalKeys = Object.keys(legalRoutes) as LegalKey[];

export function Legal({ lang, documentKey }: LegalProps) {
  const document = getLegalDocument(documentKey, lang);
  const labels = getLegalLabels(lang);
  const titleId = `legal-${documentKey}-title`;
  const contentsId = `legal-${documentKey}-contents`;
  const relatedId = `legal-${documentKey}-related`;
  const contactId = `legal-${documentKey}-contact`;

  return (
    <main className={styles["legal"]}>
      <div className={`container ${styles["legal-container"]}`}>
        <header className={styles["header"]}>
          <span className={styles["eyebrow"]}>{document.eyebrow}</span>
          <h1 className={styles["title"]} id={titleId}>
            {document.title}
          </h1>
          <p className={styles["updated"]}>
            {labels.updatedLabel}: {labels.updated}
          </p>
        </header>

        <section className={styles["intro"]} aria-labelledby={titleId}>
          {document.intro.map((paragraph) => (
            <p key={paragraph} className={styles["paragraph"]}>
              {paragraph}
            </p>
          ))}
        </section>

        <nav className={styles["contents"]} aria-labelledby={contentsId}>
          <h2 className={styles["contents-title"]} id={contentsId}>
            {labels.contentsLabel}
          </h2>
          <ol className={styles["contents-list"]}>
            {document.sections.map((section) => (
              <li key={section.id}>
                <a className={styles["link"]} href={`#${section.id}`}>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {document.sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className={styles["section"]}
            aria-labelledby={`${section.id}-title`}
          >
            <h2 className={styles["section-title"]} id={`${section.id}-title`}>
              {section.title}
            </h2>

            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph} className={styles["paragraph"]}>
                {paragraph}
              </p>
            ))}

            {section.list ? (
              <ul className={styles["list"]}>
                {section.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}

            {section.subsections?.map((subsection) => (
              <div key={subsection.title} className={styles["subsection"]}>
                <h3 className={styles["subsection-title"]}>
                  {subsection.title}
                </h3>

                {subsection.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className={styles["paragraph"]}>
                    {paragraph}
                  </p>
                ))}

                {subsection.list ? (
                  <ul className={styles["list"]}>
                    {subsection.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </section>
        ))}

        <section
          className={styles["section"]}
          aria-labelledby={contactId}
        >
          <h2 className={styles["section-title"]} id={contactId}>
            {labels.contactTitle}
          </h2>
          <p className={styles["paragraph"]}>
            {labels.contactText}{" "}
            <Link
              className={styles["link"]}
              href={getLocalizedPath(lang, "/contact")}
            >
              {labels.contactLink}
            </Link>
          </p>
        </section>

        <nav className={styles["related"]} aria-labelledby={relatedId}>
          <h2 className={styles["related-title"]} id={relatedId}>
            {labels.relatedLabel}
          </h2>
          <ul className={styles["related-list"]}>
            {legalKeys
              .filter((key) => key !== documentKey)
              .map((key) => (
                <li key={key}>
                  <Link
                    className={styles["link"]}
                    href={getLocalizedPath(lang, legalRoutes[key])}
                  >
                    {labels.related[key]}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
