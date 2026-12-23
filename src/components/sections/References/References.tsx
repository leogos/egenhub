import type { Locale } from "@/i18n/config";
import {
  otherProjects,
  references,
  referencesLabels,
} from "./references.data";
import { OtherProjectCard } from "./OtherProjectCard";
import { ReferenceCard } from "./ReferenceCard";
import styles from "./References.module.css";

type ReferencesProps = {
  lang: Locale;
};

export function References({ lang }: ReferencesProps) {
  const labels = referencesLabels[lang];

  return (
    <main className={styles["references"]}>
      <div className="container">
        <header className={styles["header"]}>
          <span className={styles["eyebrow"]}>{labels.eyebrow}</span>
          <h1 className={styles["title"]} id="references-title">
            {labels.title}
          </h1>
          <p className={styles["description"]}>{labels.description}</p>
        </header>

        <section aria-labelledby="references-title">
          <ul className={styles["grid"]}>
            {references.map((reference, index) => {
              const headingId = `reference-${reference.slug}`;

              return (
                <li key={reference.slug}>
                  {reference.status === "live" ? (
                    <ReferenceCard
                      reference={reference}
                      lang={lang}
                      labels={labels}
                      sizes="(min-width: 1440px) 40rem, (min-width: 768px) 45vw, 90vw"
                      eager={index === 0}
                    />
                  ) : (
                    <article
                      className={styles["card"]}
                      aria-labelledby={headingId}
                    >
                      <div className={styles["showcase"]}>
                        <div className={styles["browser"]}>
                          <div
                            className={styles["browser-bar"]}
                            aria-hidden="true"
                          >
                            <span className={styles["browser-dots"]}>
                              <span />
                              <span />
                              <span />
                            </span>
                            <span className={styles["browser-address"]}>
                              {reference.domain}
                            </span>
                          </div>
                          <div
                            className={`${styles["browser-view"]} ${styles["browser-empty"]}`}
                          >
                            <p className={styles["badge"]}>{labels.planned}</p>
                          </div>
                        </div>
                      </div>
                      <h2 className={styles["card-title"]} id={headingId}>
                        {reference.text[lang].name}
                      </h2>
                      <p className={styles["text"]}>{reference.domain}</p>
                    </article>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <section
          className={styles["other"]}
          aria-labelledby="other-projects-title"
        >
          <h2 className={styles["other-title"]} id="other-projects-title">
            {labels.otherTitle}
          </h2>
          <ul className={styles["other-grid"]}>
            {otherProjects.map((project) => (
              <li key={project.slug}>
                <OtherProjectCard
                  project={project}
                  lang={lang}
                  labels={labels}
                />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
