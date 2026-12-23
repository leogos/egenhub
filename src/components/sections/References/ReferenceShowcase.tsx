import Image from "next/image";
import { AutoScrollView } from "./AutoScrollView";
import type { LiveReference, ReferencesLabels } from "./references.data";
import styles from "./References.module.css";

type ReferenceShowcaseProps = {
  reference: LiveReference;
  labels: ReferencesLabels;
  sizes: string;
  eager?: boolean;
};

export function ReferenceShowcase({
  reference,
  labels,
  sizes,
  eager = false,
}: ReferenceShowcaseProps) {
  return (
    <div className={styles["showcase"]}>
      <div className={styles["browser"]}>
        <div className={styles["browser-bar"]} aria-hidden="true">
          <span className={styles["browser-dots"]}>
            <span />
            <span />
            <span />
          </span>
          <span className={styles["browser-address"]}>{reference.domain}</span>
        </div>
        <AutoScrollView>
          <Image
            className={styles["browser-shot"]}
            src={`/references/${reference.slug}-full.webp`}
            alt={labels.desktopAlt.replace("{domain}", reference.domain)}
            width={1080}
            height={reference.fullHeight}
            sizes={sizes}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : "auto"}
          />
        </AutoScrollView>
      </div>
      <div className={styles["phone"]}>
        <Image
          className={styles["phone-shot"]}
          src={`/references/${reference.slug}-mobile.webp`}
          alt={labels.mobileAlt.replace("{domain}", reference.domain)}
          width={780}
          height={1688}
          sizes="(min-width: 768px) 10rem, 24vw"
          loading={eager ? "eager" : "lazy"}
        />
      </div>
    </div>
  );
}
