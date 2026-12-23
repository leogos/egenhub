import { ButtonLink } from "@/components/ui/Button/Button";
import type { Locale } from "@/i18n/config";
import type { LiveReference, ReferencesLabels } from "./references.data";
import { ProjectDialog } from "./ProjectDialog";
import { ReferenceShowcase } from "./ReferenceShowcase";
import styles from "./References.module.css";

type ReferenceCardProps = {
  reference: LiveReference;
  lang: Locale;
  labels: ReferencesLabels;
  sizes: string;
  eager?: boolean;
  compact?: boolean;
  headingLevel?: "h2" | "h3";
};

function VisitLink({
  reference,
  labels,
}: {
  reference: LiveReference;
  labels: ReferencesLabels;
}) {
  return (
    <ButtonLink
      className={styles["action"]}
      href={reference.url}
      variant="secondary"
      theme="light"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${labels.visit}: ${reference.domain} ${labels.newTab}`}
    >
      {labels.visit}
    </ButtonLink>
  );
}

export function ReferenceCard({
  reference,
  lang,
  labels,
  sizes,
  eager = false,
  compact = false,
  headingLevel = "h2",
}: ReferenceCardProps) {
  const Heading = headingLevel;
  const headingId = `reference-${reference.slug}`;
  const text = reference.text[lang];

  return (
    <article className={styles["card"]} aria-labelledby={headingId}>
      <ReferenceShowcase
        reference={reference}
        labels={labels}
        sizes={sizes}
        eager={eager}
      />
      <p className={styles["sector"]}>{text.sector}</p>
      <Heading className={styles["card-title"]} id={headingId}>
        {text.name}
      </Heading>
      {!compact && <p className={styles["text"]}>{text.summary}</p>}
      <div className={styles["actions"]}>
        {!compact && <VisitLink reference={reference} labels={labels} />}
        <ProjectDialog
          titleId={`${headingId}-dialog`}
          title={text.name}
          triggerLabel={labels.view}
          triggerAriaLabel={`${labels.view}: ${text.name}`}
          closeLabel={labels.close}
        >
          <dl className={styles["facts"]}>
            <div>
              <dt>{labels.sector}</dt>
              <dd>{text.sector}</dd>
            </div>
            <div>
              <dt>{labels.work}</dt>
              <dd>{text.work}</dd>
            </div>
          </dl>
          {text.story.map((paragraph) => (
            <p key={paragraph} className={styles["text"]}>
              {paragraph}
            </p>
          ))}
          <VisitLink reference={reference} labels={labels} />
        </ProjectDialog>
      </div>
    </article>
  );
}
