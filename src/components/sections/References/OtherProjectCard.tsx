import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button/Button";
import type { Locale } from "@/i18n/config";
import type { OtherProject, ReferencesLabels } from "./references.data";
import styles from "./References.module.css";

type OtherProjectCardProps = {
  project: OtherProject;
  lang: Locale;
  labels: ReferencesLabels;
};

export function OtherProjectCard({
  project,
  lang,
  labels,
}: OtherProjectCardProps) {
  const headingId = `project-${project.slug}`;

  return (
    <article className={styles["other-card"]} aria-labelledby={headingId}>
      <div className={styles["browser"]}>
        <div className={styles["browser-bar"]} aria-hidden="true">
          <span className={styles["browser-dots"]}>
            <span />
            <span />
            <span />
          </span>
          <span className={styles["browser-address"]}>{project.name}</span>
        </div>
        <div className={styles["browser-view"]}>
          <Image
            className={styles["browser-shot"]}
            src={`/references/other/${project.slug}.webp`}
            alt={labels.otherAlt.replace("{name}", project.name)}
            width={1080}
            height={675}
            sizes="(min-width: 1440px) 26rem, (min-width: 1024px) 30vw, (min-width: 768px) 45vw, 90vw"
          />
        </div>
      </div>
      <h3 className={styles["other-name"]} id={headingId}>
        {project.name}
      </h3>
      <p className={styles["other-text"]}>{project.summary[lang]}</p>
      <ul className={styles["tags"]}>
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <ButtonLink
        className={styles["action"]}
        href={project.url}
        variant="secondary"
        theme="light"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${labels.visit}: ${project.name} ${labels.newTab}`}
      >
        {labels.visit}
      </ButtonLink>
    </article>
  );
}
