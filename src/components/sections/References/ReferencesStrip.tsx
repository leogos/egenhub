import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button/Button";
import { CustomersMarquees } from "@/components/sections/Customers/CustomersMarquees";
import customersStyles from "@/components/sections/Customers/Customers.module.css";
import type { Locale } from "@/i18n/config";
import type { CustomersContent } from "@/i18n/dictionaries/types";
import { referencesLabels } from "./references.data";

type ReferencesStripProps = {
  lang: Locale;
  content: CustomersContent;
  contactHref: string;
  referencesHref: string;
};

export function ReferencesStrip({
  lang,
  content,
  contactHref,
  referencesHref,
}: ReferencesStripProps) {
  const labels = referencesLabels[lang];

  return (
    <section
      className={`${customersStyles["customers-stage"]} ${customersStyles["customers-strip"]}`}
      aria-labelledby="customers-strip-title"
      data-references-strip
    >
      <div className={customersStyles["customers-container"]}>
        <header
          className={customersStyles["customers-header"]}
          data-references-item
        >
          <span className={customersStyles["customers-eyebrow"]}>
            {content.eyebrow}
          </span>
          <h2
            id="customers-strip-title"
            className={customersStyles["customers-title"]}
          >
            {content.title}
          </h2>
          <p className={customersStyles["customers-description"]}>
            {content.description}
          </p>
        </header>

        <div data-references-item>
          <CustomersMarquees content={content} pauseOffscreen />
        </div>

        <div
          className={`${customersStyles["customers-cta"]} ${customersStyles["customers-strip-actions"]}`}
          data-references-item
        >
          <Link
            className={customersStyles["customers-strip-link"]}
            href={referencesHref}
          >
            {labels.stripAll}
          </Link>
          <ButtonLink
            href={`${contactHref}?kanal=online#contact-form`}
            variant="primary"
            theme="lime"
            size="lg"
          >
            {labels.stripAction}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
